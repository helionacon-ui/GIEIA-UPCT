package io.github.helionacon.apuntes;

import android.content.res.AssetManager;
import android.net.Uri;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.LinkedHashSet;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Recorre todas las páginas de la APK, busca los recursos externos que cargan
 * (fuentes, librerías, imágenes) y los descarga a la caché para que todo funcione sin conexión.
 */
final class Preparador {
    interface Progreso { void hecho(int i, int total); }

    private static final Pattern URL = Pattern.compile("https?://[A-Za-z0-9.-]+\\.[A-Za-z]{2,}(?:/[^\\s\"'`<>()\\\\]*)?");
    private static final Pattern CSS_URL = Pattern.compile("url\\(\\s*['\"]?(https?://[^'\")\\s]+)['\"]?\\s*\\)");
    private static final Pattern RECURSO = Pattern.compile(
        ".*\\.(?:js|mjs|css|woff2?|ttf|otf|png|jpe?g|webp|gif|svg)(?:\\?.*)?$", Pattern.CASE_INSENSITIVE);

    private final AssetManager assets;
    private final Boveda boveda;
    private final Servidor servidor;

    Preparador(AssetManager assets, Boveda boveda, Servidor servidor) {
        this.assets = assets;
        this.boveda = boveda;
        this.servidor = servidor;
    }

    /** Devuelve cuántos recursos quedaron en la caché. */
    int preparar(Progreso p) {
        Set<String> urls = new LinkedHashSet<>();
        recorrer("web", urls);
        int i = 0, ok = 0, total = urls.size();
        for (String u : urls) {
            i++;
            if (p != null) p.hecho(i, total);
            if (servidor.enCache(u)) { ok++; continue; }
            byte[] b = servidor.descargar(u, true);
            if (b == null) continue;
            ok++;
            String path = Uri.parse(u).getPath();
            if (u.contains("fonts.googleapis.com") || (path != null && path.endsWith(".css"))) {
                Matcher m = CSS_URL.matcher(new String(b, StandardCharsets.UTF_8));
                while (m.find()) {
                    String f = m.group(1);
                    if (!servidor.enCache(f)) servidor.descargar(f, true);
                }
            }
        }
        return ok;
    }

    private void recorrer(String dir, Set<String> urls) {
        String[] hijos;
        try { hijos = assets.list(dir); } catch (IOException e) { return; }
        if (hijos == null) return;
        for (String h : hijos) {
            String ruta = dir + "/" + h;
            String n = h.toLowerCase(Locale.ROOT);
            boolean cif = n.endsWith(".cif");
            String base = cif ? n.substring(0, n.length() - 4) : n;
            if (base.endsWith(".html") || base.endsWith(".js") || base.endsWith(".css") || base.endsWith(".json")) {
                byte[] b = leer(ruta);
                if (b == null) continue;
                if (cif) {
                    try { b = boveda.descifrar(b); } catch (Exception e) { continue; }
                }
                buscar(new String(b, StandardCharsets.UTF_8), urls);
            } else if (h.indexOf('.') < 0) {
                recorrer(ruta, urls);   // probablemente una carpeta
            }
        }
    }

    private byte[] leer(String ruta) {
        try (InputStream in = assets.open(ruta)) { return Boveda.leerTodo(in); }
        catch (IOException e) { return null; }
    }

    private void buscar(String texto, Set<String> urls) {
        Matcher m = URL.matcher(texto);
        while (m.find()) {
            String u = m.group().replaceAll("[.,;:]+$", "");
            Uri uri = Uri.parse(u);
            String host = uri.getHost() == null ? "" : uri.getHost().toLowerCase(Locale.ROOT);
            if (host.equals(Servidor.HOST) || !Servidor.cacheable(host)) continue;
            if (u.contains("mathjax@3") || u.contains("/mathjax/3")) continue;   // va dentro de la APK
            boolean cdn = host.equals("cdn.jsdelivr.net") || host.equals("cdnjs.cloudflare.com")
                || host.equals("unpkg.com") || host.equals("fonts.googleapis.com") || host.equals("fonts.gstatic.com");
            if (host.equals("fonts.googleapis.com") && !u.contains("css")) continue;
            if (cdn || RECURSO.matcher(u).matches()) urls.add(Servidor.quitarFragmento(u.replace("&amp;", "&")));
        }
    }
}
