package io.github.helionacon.apuntes;

import android.content.Context;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.zip.GZIPInputStream;

import javax.crypto.Cipher;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.PBEKeySpec;
import javax.crypto.spec.SecretKeySpec;

/**
 * La llave de los apuntes. Hace lo mismo que cerradura.js y sw.js de la web:
 * comprueba la contraseña del periodo contra gate.json, desenvuelve la llave AES-256
 * del contenido y descifra los .cif (12 bytes de IV + AES-GCM, a veces con gzip dentro).
 * La llave se guarda solo en el almacenamiento privado de la app.
 */
final class Boveda {
    static final String GATE_URL = "https://helionacon-ui.github.io/jeralab/gate.json";

    private final Context ctx;
    private final SharedPreferences prefs;
    private volatile SecretKeySpec llave;
    private volatile long periodo = Long.MIN_VALUE;

    Boveda(Context ctx) {
        this.ctx = ctx.getApplicationContext();
        this.prefs = this.ctx.getSharedPreferences("boveda", Context.MODE_PRIVATE);
        String k = prefs.getString("k", null);
        if (k != null) {
            llave = new SecretKeySpec(hex(k), "AES");
            periodo = prefs.getLong("period", Long.MIN_VALUE);
        }
    }

    boolean abierta() { return llave != null; }
    long periodo() { return periodo; }

    void cerrar() {
        llave = null;
        periodo = Long.MIN_VALUE;
        prefs.edit().remove("k").remove("period").apply();
    }

    /* ---------------- gate.json ---------------- */

    /** gate.json en vivo (y lo guarda), o null sin conexión. */
    JSONObject gateEnVivo() {
        try {
            HttpURLConnection c = (HttpURLConnection) new URL(GATE_URL).openConnection();
            c.setConnectTimeout(5000);
            c.setReadTimeout(5000);
            c.setUseCaches(false);
            if (c.getResponseCode() != 200) return null;
            byte[] b = leerTodo(c.getInputStream());
            JSONObject g = new JSONObject(new String(b, StandardCharsets.UTF_8));
            if (!g.has("hashes")) return null;
            try (FileOutputStream o = new FileOutputStream(new File(ctx.getFilesDir(), "gate.json"))) { o.write(b); }
            return g;
        } catch (Exception e) {
            return null;
        }
    }

    /** El mejor gate.json disponible: en vivo, el último descargado o el que trae la APK. */
    JSONObject gate() {
        JSONObject g = gateEnVivo();
        if (g != null) return g;
        try {
            File f = new File(ctx.getFilesDir(), "gate.json");
            if (f.exists()) {
                try (InputStream in = new java.io.FileInputStream(f)) {
                    return new JSONObject(new String(leerTodo(in), StandardCharsets.UTF_8));
                }
            }
        } catch (Exception ignored) { }
        try (InputStream in = ctx.getAssets().open("gate.json")) {
            return new JSONObject(new String(leerTodo(in), StandardCharsets.UTF_8));
        } catch (Exception e) {
            return null;
        }
    }

    /* ---------------- contraseña ---------------- */

    static final int OK = 0, MAL = 1, SIN_GATE = 2, ERROR = 3;

    /** Comprueba la contraseña y, si vale, guarda la llave. Lento (PBKDF2): llamar fuera del hilo principal. */
    int abrir(String escrita) {
        String pw = escrita.toLowerCase(java.util.Locale.ROOT).replaceAll("[^a-z0-9]", "");
        if (pw.isEmpty()) return MAL;
        JSONObject g = gate();
        if (g == null || !g.has("llave")) return SIN_GATE;
        try {
            int it = g.getInt("iterations");
            String h = aHex(pbkdf2(pw, hex(g.getString("salt")), it));
            JSONArray hashes = g.getJSONArray("hashes");
            int i = -1;
            for (int j = 0; j < hashes.length(); j++) if (h.equals(hashes.getString(j))) { i = j; break; }
            if (i < 0) return MAL;

            JSONObject ll = g.getJSONObject("llave");
            byte[] w = pbkdf2(pw, hex(ll.getString("salt")), it);
            byte[] pad = sha256(unir("wrap".getBytes(StandardCharsets.UTF_8), w));
            byte[] env = hex(ll.getJSONArray("envueltas").getString(i));
            byte[] k = new byte[32];
            for (int j = 0; j < 32; j++) k[j] = (byte) (env[j] ^ pad[j]);
            String chk = aHex(sha256(unir(k, "check".getBytes(StandardCharsets.UTF_8)))).substring(0, 16);
            if (!chk.equals(ll.getString("check"))) return ERROR;

            long p = g.getLong("period");
            prefs.edit().putString("k", aHex(k)).putLong("period", p).apply();
            llave = new SecretKeySpec(k, "AES");
            periodo = p;
            return OK;
        } catch (Exception e) {
            return ERROR;
        }
    }

    /* ---------------- descifrado ---------------- */

    byte[] descifrar(byte[] cif) throws Exception {
        SecretKeySpec k = llave;
        if (k == null) throw new IllegalStateException("cerrada");
        Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
        c.init(Cipher.DECRYPT_MODE, k, new GCMParameterSpec(128, cif, 0, 12));
        byte[] claro = c.doFinal(cif, 12, cif.length - 12);
        if (claro.length > 2 && (claro[0] & 0xff) == 0x1f && (claro[1] & 0xff) == 0x8b) {
            try (InputStream in = new GZIPInputStream(new java.io.ByteArrayInputStream(claro))) {
                return leerTodo(in);
            }
        }
        return claro;
    }

    /* ---------------- utilidades ---------------- */

    static byte[] pbkdf2(String pw, byte[] sal, int it) throws Exception {
        SecretKeyFactory f = SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256");
        return f.generateSecret(new PBEKeySpec(pw.toCharArray(), sal, it, 256)).getEncoded();
    }

    static byte[] sha256(byte[] b) throws Exception {
        return MessageDigest.getInstance("SHA-256").digest(b);
    }

    static byte[] unir(byte[] a, byte[] b) {
        byte[] r = Arrays.copyOf(a, a.length + b.length);
        System.arraycopy(b, 0, r, a.length, b.length);
        return r;
    }

    static byte[] hex(String h) {
        byte[] a = new byte[h.length() / 2];
        for (int i = 0; i < a.length; i++) a[i] = (byte) Integer.parseInt(h.substring(i * 2, i * 2 + 2), 16);
        return a;
    }

    static String aHex(byte[] b) {
        StringBuilder s = new StringBuilder(b.length * 2);
        for (byte x : b) s.append(String.format("%02x", x & 0xff));
        return s.toString();
    }

    static byte[] leerTodo(InputStream in) throws java.io.IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        byte[] buf = new byte[65536];
        int n;
        while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
        return o.toByteArray();
    }
}
