package io.github.helionacon.apuntes;

import android.content.Context;
import android.content.res.AssetManager;
import android.net.Uri;
import android.webkit.WebResourceResponse;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Sirve las guías desde dentro de la APK como si fueran helionacon-ui.github.io:
 *   /GIEIA-UPCT/fisica-i/tema-01.html  →  assets/web/GIEIA-UPCT/fisica-i/tema-01.html.cif (descifrado)
 * Lo que no viene dentro (MathJax, fuentes, imágenes externas…) se descarga la primera vez
 * y se guarda en la caché propia para poder abrirlo luego sin conexión.
 */
final class Servidor {
    static final String HOST = "helionacon-ui.github.io";
    static final String INICIO = "https://" + HOST + "/GIEIA-UPCT/";

    private static final Map<String, String> TIPOS = new HashMap<>();
    static {
        String[][] t = {
            {"html", "text/html"}, {"htm", "text/html"}, {"js", "text/javascript"}, {"mjs", "text/javascript"},
            {"css", "text/css"}, {"json", "application/json"}, {"txt", "text/plain"}, {"md", "text/plain"},
            {"m", "text/plain"}, {"csv", "text/csv"}, {"svg", "image/svg+xml"}, {"webp", "image/webp"},
            {"png", "image/png"}, {"jpg", "image/jpeg"}, {"jpeg", "image/jpeg"}, {"gif", "image/gif"},
            {"ico", "image/x-icon"}, {"pdf", "application/pdf"}, {"woff", "font/woff"}, {"woff2", "font/woff2"},
            {"ttf", "font/ttf"}, {"otf", "font/otf"}, {"mp4", "video/mp4"}, {"webm", "video/webm"},
            {"mp3", "audio/mpeg"}, {"wasm", "application/wasm"}, {"webmanifest", "application/manifest+json"},
            {"xml", "application/xml"}
        };
        for (String[] p : t) TIPOS.put(p[0], p[1]);
    }
    private static final Pattern MATHJAX = Pattern.compile(
        "^/(?:npm/mathjax@3[^/]*|ajax/libs/mathjax/3[^/]*|mathjax@3[^/]*)/(.+)$");

    private final Context ctx;
    private final AssetManager assets;
    private final Boveda boveda;
    private final Map<String, String> raices = new HashMap<>();   // "gieia-upct" → "GIEIA-UPCT"
    private final File cache;
    volatile String userAgent;

    Servidor(Context ctx, Boveda boveda) {
        this.ctx = ctx.getApplicationContext();
        this.assets = this.ctx.getAssets();
        this.boveda = boveda;
        this.cache = new File(this.ctx.getFilesDir(), "red");
        cache.mkdirs();
        try {
            String[] r = assets.list("web");
            if (r != null) for (String s : r) raices.put(s.toLowerCase(Locale.ROOT), s);
        } catch (IOException ignored) { }
    }

    static String tipo(String ruta) {
        int i = ruta.lastIndexOf('.');
        String ext = i < 0 ? "" : ruta.substring(i + 1).toLowerCase(Locale.ROOT);
        String t = TIPOS.get(ext);
        return t != null ? t : "application/octet-stream";
    }

    static boolean esTexto(String mime) {
        return mime.startsWith("text/") || mime.endsWith("json") || mime.endsWith("xml") || mime.endsWith("javascript");
    }

    private static WebResourceResponse respuesta(String mime, byte[] b) {
        return respuesta(mime, new ByteArrayInputStream(b));
    }

    private static WebResourceResponse respuesta(String mime, InputStream in) {
        Map<String, String> h = new HashMap<>();
        h.put("Access-Control-Allow-Origin", "*");
        h.put("Cache-Control", "no-store");
        return new WebResourceResponse(mime, esTexto(mime) ? "utf-8" : null, 200, "OK", h, in);
    }

    private static WebResourceResponse noEsta() {
        Map<String, String> h = new HashMap<>();
        h.put("Access-Control-Allow-Origin", "*");
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h,
            new ByteArrayInputStream("No encontrado".getBytes(StandardCharsets.UTF_8)));
    }

    /* ---------------- guías empaquetadas ---------------- */

    /** Ruta del asset para una URL de helionacon-ui.github.io, o null si esa guía no viene en la APK. */
    String rutaAsset(Uri u) {
        String p = u.getEncodedPath();
        if (p == null || p.length() < 2) return null;
        try { p = URLDecoder.decode(p.replace("+", "%2B"), "UTF-8"); } catch (Exception ignored) { }
        String resto = p.substring(1);
        int i = resto.indexOf('/');
        String seg = i < 0 ? resto : resto.substring(0, i);
        String raiz = raices.get(seg.toLowerCase(Locale.ROOT));
        if (raiz == null) return null;
        String rel = i < 0 ? "" : resto.substring(i + 1);
        if (rel.isEmpty() || rel.endsWith("/")) rel += "index.html";
        if (rel.contains("..")) return null;
        return "web/" + raiz + "/" + rel;
    }

    private byte[] asset(String ruta) {
        try (InputStream in = assets.open(ruta)) { return Boveda.leerTodo(in); }
        catch (IOException e) { return null; }
    }

    private boolean existeAsset(String ruta) {
        try (InputStream in = assets.open(ruta)) { return true; }
        catch (IOException e) { return false; }
    }

    /** ¿Hay un directorio con index.html (para URLs sin barra final)? */
    String rutaConIndice(Uri u) {
        String r = rutaAsset(u);
        if (r == null || r.endsWith("index.html")) return null;
        String d = r + "/index.html";
        return (existeAsset(d) || existeAsset(d + ".cif")) ? d : null;
    }

    /** Contenido en claro de una URL de las guías (para PDFs y para preparar sin conexión). */
    byte[] contenido(Uri u) {
        String r = rutaAsset(u);
        if (r != null) {
            byte[] c = asset(r + ".cif");
            if (c != null) {
                try { return boveda.descifrar(c); } catch (Exception e) { return null; }
            }
            byte[] b = asset(r);
            if (b != null) return b;
        }
        String url = u.toString();
        byte[] c = descargar(quitarFragmento(url) + ".cif", false);
        if (c != null) {
            try { return boveda.descifrar(c); } catch (Exception ignored) { }
        }
        return descargar(quitarFragmento(url), true);
    }

    WebResourceResponse servir(Uri u, Map<String, String> cabeceras) {
        String host = u.getHost() == null ? "" : u.getHost().toLowerCase(Locale.ROOT);
        if (host.equals(HOST)) return servirGuia(u);
        return servirExterno(u, cabeceras);
    }

    private WebResourceResponse servirGuia(Uri u) {
        String path = u.getPath() == null ? "/" : u.getPath();
        // JeraMath web y su gate.json: siempre por la red.
        if (path.startsWith("/jeralab/")) return null;

        String r = rutaAsset(u);
        if (r != null) {
            String mime = tipo(r);
            byte[] c = asset(r + ".cif");
            if (c != null) {
                if (!boveda.abierta()) return noEsta();
                try { return respuesta(mime, boveda.descifrar(c)); }
                catch (Exception e) { return noEsta(); }
            }
            try {
                return respuesta(mime, assets.open(r));
            } catch (IOException e) {
                // ¿Carpeta sin barra final? La web la redirige; aquí servimos su índice.
                String d = rutaConIndice(u);
                if (d != null) {
                    byte[] cc = asset(d + ".cif");
                    try { return respuesta("text/html", cc != null ? boveda.descifrar(cc) : asset(d)); }
                    catch (Exception ex) { return noEsta(); }
                }
                return noEsta();
            }
        }
        // Una guía que no viene en la APK: se intenta por la red (y se guarda descifrada solo en memoria).
        String url = quitarFragmento(u.toString());
        String mime = tipo(path.endsWith("/") ? path + "index.html" : path);
        if (boveda.abierta()) {
            String cifUrl = path.endsWith("/") ? url + "index.html.cif" : url + ".cif";
            byte[] c = descargar(cifUrl, false);
            if (c != null) {
                try { return respuesta(mime, boveda.descifrar(c)); } catch (Exception ignored) { }
            }
        }
        byte[] b = descargar(url, true);
        return b != null ? respuesta(mime, b) : null;
    }

    /* ---------------- recursos externos ---------------- */

    private WebResourceResponse servirExterno(Uri u, Map<String, String> cab) {
        String host = u.getHost() == null ? "" : u.getHost().toLowerCase(Locale.ROOT);
        String path = u.getPath() == null ? "" : u.getPath();

        // MathJax 3 viene dentro de la APK.
        if (host.equals("cdn.jsdelivr.net") || host.equals("cdnjs.cloudflare.com") || host.equals("unpkg.com")) {
            Matcher m = MATHJAX.matcher(path);
            if (m.matches()) {
                String r = "mathjax/" + m.group(1);
                if (existeAsset(r)) {
                    try { return respuesta(tipo(r), assets.open(r)); } catch (IOException ignored) { }
                }
            }
        }
        if (!cacheable(host) || (cab != null && (cab.containsKey("Range") || cab.containsKey("range")))) return null;

        String url = quitarFragmento(u.toString());
        File f = archivoCache(url);
        File fm = new File(f.getPath() + ".tipo");
        if (!f.exists()) {
            if (descargar(url, true) == null) return null;
        }
        if (!f.exists()) return null;
        try {
            String mime = fm.exists() ? new String(Boveda.leerTodo(new FileInputStream(fm)), StandardCharsets.UTF_8) : tipo(path);
            return respuesta(mime, new FileInputStream(f));
        } catch (IOException e) {
            return null;
        }
    }

    static boolean cacheable(String host) {
        return !(host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")
            || host.endsWith("googlevideo.com") || host.endsWith("doubleclick.net")
            || host.endsWith("google-analytics.com") || host.endsWith("googletagmanager.com")
            || host.endsWith("workers.dev") || host.endsWith("ko-fi.com"));
    }

    private File archivoCache(String url) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-1");
            return new File(cache, Boveda.aHex(md.digest(url.getBytes(StandardCharsets.UTF_8))));
        } catch (Exception e) {
            return new File(cache, Integer.toHexString(url.hashCode()));
        }
    }

    static String quitarFragmento(String url) {
        int i = url.indexOf('#');
        return i < 0 ? url : url.substring(0, i);
    }

    /**
     * Descarga una URL (máx. 30 MB). Si guardar es true, la deja en la caché de la app;
     * si ya estaba en la caché y no hay red, devuelve la copia guardada.
     */
    byte[] descargar(String url, boolean guardar) {
        File f = archivoCache(url);
        try {
            HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
            c.setConnectTimeout(8000);
            c.setReadTimeout(15000);
            c.setInstanceFollowRedirects(true);
            if (userAgent != null) c.setRequestProperty("User-Agent", userAgent);
            int code = c.getResponseCode();
            if (code != 200) return guardar && f.exists() ? Boveda.leerTodo(new FileInputStream(f)) : null;
            int len = c.getContentLength();
            if (len > 30 * 1024 * 1024) return null;
            byte[] b = Boveda.leerTodo(c.getInputStream());
            if (guardar) {
                File tmp = new File(f.getPath() + ".tmp");
                try (FileOutputStream o = new FileOutputStream(tmp)) { o.write(b); }
                tmp.renameTo(f);
                String ct = c.getContentType();
                if (ct != null) {
                    String mime = ct.split(";")[0].trim();
                    try (FileOutputStream o = new FileOutputStream(f.getPath() + ".tipo")) {
                        o.write(mime.getBytes(StandardCharsets.UTF_8));
                    }
                }
            }
            return b;
        } catch (Exception e) {
            try { return guardar && f.exists() ? Boveda.leerTodo(new FileInputStream(f)) : null; }
            catch (IOException ex) { return null; }
        }
    }

    boolean enCache(String url) {
        return archivoCache(quitarFragmento(url)).exists();
    }
}
