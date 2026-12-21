package io.github.helionacon.apuntes;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.text.InputType;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputMethodManager;
import android.webkit.ServiceWorkerClient;
import android.webkit.ServiceWorkerController;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.Locale;

public final class MainActivity extends Activity {
    private static final int AZUL_FONDO = 0xFF0C2340, AZUL = 0xFF2F6FB0, TEXTO = 0xFFCFE0F2;

    private Boveda boveda;
    private Servidor servidor;
    private SharedPreferences prefs;
    private final Handler ui = new Handler(Looper.getMainLooper());

    private FrameLayout raiz;
    private WebView web;
    private View cerradura;
    private TextView estado;
    private View pantallaCompleta;
    private WebChromeClient.CustomViewCallback finPantallaCompleta;
    private boolean preparando;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().setStatusBarColor(AZUL_FONDO);
        getWindow().setNavigationBarColor(AZUL_FONDO);
        prefs = getSharedPreferences("app", MODE_PRIVATE);
        boveda = new Boveda(this);
        servidor = new Servidor(this, boveda);

        raiz = new FrameLayout(this);
        raiz.setBackgroundColor(AZUL_FONDO);
        setContentView(raiz);

        crearWeb();
        estado = new TextView(this);
        estado.setTextColor(Color.WHITE);
        estado.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        estado.setPadding(dp(14), dp(8), dp(14), dp(8));
        GradientDrawable fe = new GradientDrawable();
        fe.setColor(0xDD0C2340);
        fe.setCornerRadius(dp(18));
        estado.setBackground(fe);
        estado.setVisibility(View.GONE);
        FrameLayout.LayoutParams le = new FrameLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT,
            Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL);
        le.bottomMargin = dp(16);
        raiz.addView(estado, le);

        if (boveda.abierta()) abrirApuntes(b);
        else mostrarCerradura(null);

        // ¿Ha rotado la contraseña? (igual que la web: con conexión, se vuelve a pedir)
        new Thread(() -> {
            JSONObject g = boveda.gateEnVivo();
            if (g == null || !boveda.abierta()) return;
            long p = g.optLong("period", boveda.periodo());
            if (p != boveda.periodo()) ui.post(() -> {
                boveda.cerrar();
                mostrarCerradura("La contraseña del periodo ha cambiado. Escribe la nueva.");
            });
        }).start();
    }

    private int dp(int v) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()));
    }

    /* ---------------- cerradura ---------------- */

    private void mostrarCerradura(String aviso) {
        if (cerradura != null) raiz.removeView(cerradura);
        web.setVisibility(View.INVISIBLE);

        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        c.setGravity(Gravity.CENTER);
        c.setBackgroundColor(AZUL_FONDO);
        c.setPadding(dp(28), dp(28), dp(28), dp(28));
        c.setClickable(true);

        TextView runa = new TextView(this);
        runa.setText("ᛃ");
        runa.setTextColor(AZUL);
        runa.setTextSize(TypedValue.COMPLEX_UNIT_SP, 56);
        runa.setTypeface(Typeface.DEFAULT_BOLD);
        runa.setGravity(Gravity.CENTER);
        c.addView(runa);

        TextView titulo = new TextView(this);
        titulo.setText("Apuntes");
        titulo.setTextColor(TEXTO);
        titulo.setTextSize(TypedValue.COMPLEX_UNIT_SP, 22);
        titulo.setLetterSpacing(0.08f);
        titulo.setGravity(Gravity.CENTER);
        c.addView(titulo);

        TextView sub = new TextView(this);
        sub.setText("Escribe la contraseña de JeraMath. Solo hace falta una vez: después las guías se abren sin conexión.");
        sub.setTextColor(TEXTO);
        sub.setAlpha(0.8f);
        sub.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14);
        sub.setGravity(Gravity.CENTER);
        sub.setPadding(0, dp(10), 0, dp(18));
        c.addView(sub);

        EditText campo = new EditText(this);
        campo.setHint("Contraseña");
        campo.setHintTextColor(0x88CFE0F2);
        campo.setTextColor(0xFFEAF2FB);
        campo.setGravity(Gravity.CENTER);
        campo.setSingleLine(true);
        campo.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD | InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
        campo.setImeOptions(EditorInfo.IME_ACTION_DONE);
        GradientDrawable fc = new GradientDrawable();
        fc.setColor(0xFF0A1B31);
        fc.setStroke(dp(1), AZUL);
        fc.setCornerRadius(dp(10));
        campo.setBackground(fc);
        campo.setPadding(dp(12), dp(12), dp(12), dp(12));
        c.addView(campo, new LinearLayout.LayoutParams(dp(300), ViewGroup.LayoutParams.WRAP_CONTENT));

        Button boton = new Button(this);
        boton.setText("Entrar");
        boton.setAllCaps(false);
        boton.setTextColor(Color.WHITE);
        GradientDrawable fb = new GradientDrawable();
        fb.setColor(AZUL);
        fb.setCornerRadius(dp(10));
        boton.setBackground(fb);
        LinearLayout.LayoutParams lb = new LinearLayout.LayoutParams(dp(300), dp(48));
        lb.topMargin = dp(12);
        c.addView(boton, lb);

        TextView msg = new TextView(this);
        msg.setTextColor(0xFFFF9A9A);
        msg.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14);
        msg.setGravity(Gravity.CENTER);
        msg.setPadding(0, dp(12), 0, 0);
        if (aviso != null) msg.setText(aviso);
        c.addView(msg);

        Runnable entrar = () -> {
            String pw = campo.getText().toString();
            if (pw.trim().isEmpty()) return;
            msg.setText("");
            boton.setEnabled(false);
            boton.setText("Comprobando…");
            new Thread(() -> {
                int r = boveda.abrir(pw);
                ui.post(() -> {
                    boton.setEnabled(true);
                    boton.setText("Entrar");
                    if (r == Boveda.OK) {
                        InputMethodManager imm = (InputMethodManager) getSystemService(INPUT_METHOD_SERVICE);
                        if (imm != null) imm.hideSoftInputFromWindow(campo.getWindowToken(), 0);
                        raiz.removeView(cerradura);
                        cerradura = null;
                        abrirApuntes(null);
                    } else if (r == Boveda.MAL) {
                        msg.setText("Contraseña incorrecta.");
                        campo.selectAll();
                    } else if (r == Boveda.SIN_GATE) {
                        msg.setText("No se pudo cargar la verificación. Conéctate a internet y reintenta.");
                    } else {
                        msg.setText("No se pudo abrir con esa contraseña.");
                    }
                });
            }).start();
        };
        boton.setOnClickListener(v -> entrar.run());
        campo.setOnEditorActionListener((v, id, e) -> { entrar.run(); return true; });

        cerradura = c;
        raiz.addView(c, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        campo.requestFocus();
        getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE | WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
    }

    /* ---------------- guías ---------------- */

    private void abrirApuntes(Bundle estadoGuardado) {
        web.setVisibility(View.VISIBLE);
        if (estadoGuardado == null || web.restoreState(estadoGuardado) == null) {
            String u = prefs.getString("ultima", Servidor.INICIO);
            if (u == null || !u.startsWith("https://" + Servidor.HOST + "/")) u = Servidor.INICIO;
            web.loadUrl(u);
        }
        prepararSinConexion();
    }

    /** Una vez por versión de la APK: descarga fuentes y librerías externas para leer sin red. */
    private void prepararSinConexion() {
        int version = 0;
        try { version = getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; } catch (Exception ignored) { }
        final int v = version;
        if (preparando || prefs.getInt("preparado", -1) == v) return;
        preparando = true;
        new Thread(() -> {
            if (boveda.gateEnVivo() == null) { ui.post(() -> preparando = false); return; }   // sin red: otro día
            Preparador p = new Preparador(getAssets(), boveda, servidor);
            p.preparar((i, total) -> {
                if (i == 1 || i % 5 == 0 || i == total) ui.post(() -> {
                    estado.setText("Preparando para usar sin conexión… " + i + "/" + total);
                    estado.setVisibility(View.VISIBLE);
                });
            });
            ui.post(() -> {
                preparando = false;
                estado.setVisibility(View.GONE);
                prefs.edit().putInt("preparado", v).apply();
            });
        }).start();
    }

    private void crearWeb() {
        WebView.setWebContentsDebuggingEnabled(false);
        try {
            ServiceWorkerController swc = ServiceWorkerController.getInstance();
            swc.getServiceWorkerWebSettings().setBlockNetworkLoads(true);
            swc.setServiceWorkerClient(new ServiceWorkerClient() {
                @Override
                public WebResourceResponse shouldInterceptRequest(WebResourceRequest r) {
                    // Los service workers de la web (sw.js) no hacen falta aquí: la app ya descifra.
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new java.util.HashMap<>(),
                        new ByteArrayInputStream(new byte[0]));
                }
            });
        } catch (Exception ignored) { }

        web = new WebView(this);
        web.setBackgroundColor(AZUL_FONDO);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setTextZoom(100);
        s.setSupportMultipleWindows(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        servidor.userAgent = s.getUserAgentString();

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                if (!"GET".equalsIgnoreCase(req.getMethod())) return null;
                try {
                    WebResourceResponse r = servidor.servir(req.getUrl(), req.getRequestHeaders());
                    if (r != null && r.getMimeType() != null && r.getMimeType().startsWith("text/html")
                        && Servidor.HOST.equalsIgnoreCase(req.getUrl().getHost()) && r.getStatusCode() == 200) {
                        r.setData(inyectar(r.getData()));
                    }
                    return r;
                } catch (Exception e) {
                    return null;
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                return manejarEnlace(req.getUrl(), req.isForMainFrame());
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                if (url != null && url.startsWith("https://" + Servidor.HOST + "/") && !url.contains("/jeralab/"))
                    prefs.edit().putString("ultima", url).apply();
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onShowCustomView(View view, CustomViewCallback cb) {
                if (pantallaCompleta != null) { cb.onCustomViewHidden(); return; }
                pantallaCompleta = view;
                finPantallaCompleta = cb;
                raiz.addView(view, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
                getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
            }

            @Override
            public void onHideCustomView() {
                salirPantallaCompleta();
            }
        });

        web.setDownloadListener((url, ua, cd, mime, len) -> manejarEnlace(Uri.parse(url), true));
        raiz.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    }

    /** Antes que cualquier script de la página: sin service workers y JeraMath web ya desbloqueado. */
    private InputStream inyectar(InputStream in) throws java.io.IOException {
        String html = new String(Boveda.leerTodo(in), StandardCharsets.UTF_8);
        String js = "<script>(function(){try{var s=navigator.serviceWorker;if(s){"
            + "s.register=function(){return new Promise(function(){})};"
            + "s.getRegistrations=function(){return Promise.resolve([])};}}catch(e){}"
            + "try{localStorage.setItem('helionacon_gate','" + boveda.periodo() + "')}catch(e){}"
            + "})();</script>";
        String bajo = html.toLowerCase(Locale.ROOT);
        int h = bajo.indexOf("<head");
        int fin = h < 0 ? -1 : bajo.indexOf('>', h);
        String r = fin < 0 ? js + html : html.substring(0, fin + 1) + js + html.substring(fin + 1);
        return new ByteArrayInputStream(r.getBytes(StandardCharsets.UTF_8));
    }

    private boolean manejarEnlace(Uri u, boolean marcoPrincipal) {
        String esquema = u.getScheme() == null ? "" : u.getScheme().toLowerCase(Locale.ROOT);
        String host = u.getHost() == null ? "" : u.getHost().toLowerCase(Locale.ROOT);
        if ((esquema.equals("http") || esquema.equals("https")) && host.equals(Servidor.HOST)) {
            String p = u.getPath() == null ? "" : u.getPath().toLowerCase(Locale.ROOT);
            if (p.endsWith(".pdf")) { abrirPdf(u); return true; }
            return false;   // se queda dentro de la app
        }
        if (!marcoPrincipal) return false;
        if (esquema.equals("about") || esquema.equals("data") || esquema.equals("blob") || esquema.equals("javascript")) return false;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, u));
        } catch (ActivityNotFoundException e) {
            Toast.makeText(this, "No hay ninguna app para abrir este enlace.", Toast.LENGTH_SHORT).show();
        }
        return true;
    }

    private void abrirPdf(Uri u) {
        Toast.makeText(this, "Abriendo PDF…", Toast.LENGTH_SHORT).show();
        new Thread(() -> {
            byte[] b = servidor.contenido(u);
            ui.post(() -> {
                if (b == null) {
                    Toast.makeText(this, "No se pudo abrir el PDF.", Toast.LENGTH_LONG).show();
                    return;
                }
                try {
                    File dir = new File(getCacheDir(), "pdf");
                    dir.mkdirs();
                    String n = u.getLastPathSegment();
                    if (n == null || n.isEmpty()) n = "apuntes.pdf";
                    n = n.replaceAll("[^A-Za-z0-9._-]", "_");
                    File f = new File(dir, n);
                    try (FileOutputStream o = new FileOutputStream(f)) { o.write(b); }
                    Intent i = new Intent(Intent.ACTION_VIEW);
                    i.setDataAndType(PdfProvider.uri(f), "application/pdf");
                    i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    startActivity(Intent.createChooser(i, "Abrir PDF"));
                } catch (Exception e) {
                    Toast.makeText(this, "No hay visor de PDF instalado.", Toast.LENGTH_LONG).show();
                }
            });
        }).start();
    }

    private void salirPantallaCompleta() {
        if (pantallaCompleta == null) return;
        raiz.removeView(pantallaCompleta);
        pantallaCompleta = null;
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_VISIBLE);
        if (finPantallaCompleta != null) finPantallaCompleta.onCustomViewHidden();
        finPantallaCompleta = null;
    }

    @Override
    public void onBackPressed() {
        if (pantallaCompleta != null) { salirPantallaCompleta(); return; }
        if (cerradura == null && web.canGoBack()) { web.goBack(); return; }
        super.onBackPressed();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }

    @Override
    protected void onDestroy() {
        if (web != null) { web.stopLoading(); web.destroy(); }
        super.onDestroy();
    }
}
