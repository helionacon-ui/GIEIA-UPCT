/* Reels generados a partir del desarrollo teórico de cada tema. */
window.REELS = [
{
"id": "t1-1",
"tema": "T1",
"title": "La integral de Riemann en 30 s",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "La integral de Riemann en 30 s",
"sub": "Objetivo: Calcular primitivas con los cuatro métodos, aplicar la regla de Barrow, estudiar integrales impropias y…",
"d": 6,
"cap": "Objetivo: Calcular primitivas con los cuatro métodos, aplicar la regla de Barrow, estudiar integrales impropias y resolver áreas, volúmenes de…",
"say": "En un minuto, lo esencial de la integral de Riemann. Objetivo: Calcular primitivas con los cuatro métodos, aplicar la regla de Barrow, estudiar integrales impropias y resolver áreas, volúmenes de revolución y longitudes de arco. Integral definida: límite de las sumas de Riemann Σ f(c_{i})Δ x_{i} al afinar la partición."
},
{
"t": "img",
"src": "reels-img/t1-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Con pocas tiras la diferencia entre suma superior e inferior (el borde sombreado más claro) es grande; al afinar la partición se aprieta y deja un…",
"say": "Mira esta figura del tema. Con pocas tiras la diferencia entre suma superior e inferior (el borde sombreado más claro) es grande; al afinar la partición se aprieta y deja un único valor posible: la integral."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Inmediatas : reconocer ∫ f'(x)g(f(x))dx; la mitad de los exámenes se resuelve ajustando una…",
"Cambio de variable : para raíces √(a^{2}-x^{2}) (x = a sen u), √(a^{2}+x^{2}) (x = a tg u)…",
"Por partes ∫ udv=uv-∫ vdu: regla ALPES (Arcos, Logaritmos, Polinomios, Exponenciales, Senos)…",
"Racionales : descomposición en fracciones simples. Con raíces complejas múltiples se usa el…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, inmediatas : reconocer ∫ f'(x)g(f(x))dx; la mitad de los exámenes se resuelve ajustando una constante. Después, cambio de variable : para raíces √(a^{2}-x^{2}) (x = a sen u), √(a^{2}+x^{2}) (x = a tg u), √(x^{2}-a^{2}) (x = a sec u), exponenciales y trigonométricas. Al cambiar la variable en una integral definida hay que cambiar también los límites. Luego, por partes ∫ udv=uv-∫ vdu: regla ALPES (Arcos, Logaritmos, Polinomios, Exponenciales, Senos) para elegir u. Y por último, racionales : descomposición en fracciones simples. Con raíces complejas múltiples se usa el método de Hermite, que aparece en el examen de 2021: P/Q=(Ax+B)/(x^{2}+px+q)+d/dx((Cx+D)/(x^{2}+px+q))."
},
{
"t": "end",
"items": [
"Objetivo: Calcular primitivas con los cuatro métodos, aplicar la regla de Barrow…",
"Inmediatas : reconocer ∫ f'(x)g(f(x))dx; la mitad de los exámenes se resuelve ajustando…",
"Cambio de variable : para raíces √(a^{2}-x^{2}) (x = a sen u), √(a^{2}+x^{2}) (x = a tg…"
],
"d": 7,
"say": "Repasemos. Objetivo: Calcular primitivas con los cuatro métodos, aplicar la regla de Barrow, estudiar integrales impropias y resolver áreas, volúmenes de revolución y longitudes de arco. Inmediatas : reconocer ∫ f'(x)g(f(x))dx; la mitad de los exámenes se resuelve ajustando una constante. Con esto ya tienes lo importante de la integral de Riemann."
}
]
},
{
"id": "t1-2",
"tema": "T1",
"title": "¿Qué es realmente una integral? El rectángulo…",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "¿Qué es realmente una integral? El rectángulo que no…",
"sub": "Un rectángulo de base b y altura h tiene área bh: eso lo sabemos desde el colegio.",
"d": 6,
"cap": "Un rectángulo de base b y altura h tiene área bh: eso lo sabemos desde el colegio.",
"say": "Vamos con ¿Qué es realmente una integral? El rectángulo que no sabemos medir. Un rectángulo de base b y altura h tiene área bh: eso lo sabemos desde el colegio. El problema aparece cuando la «altura» cambia a lo largo de la base, como bajo la curva y=x^{2}."
},
{
"t": "img",
"src": "reels-img/t1-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "En discos cada rebanada es un círculo de radio f(x); en capas cada rebanada es un cilindro hueco de radio x, altura f(x) y grosor dx.",
"say": "Mira esta figura del tema. En discos cada rebanada es un círculo de radio f(x); en capas cada rebanada es un cilindro hueco de radio x, altura f(x) y grosor dx."
},
{
"t": "mapa",
"head": "¿Qué es realmente una integral?…",
"items": [
"Un rectángulo de base b y altura h tiene área bh: eso lo sabemos desde el…",
"El problema aparece cuando la «altura» cambia a lo largo de la base, como bajo…",
"La idea de Riemann es rendirse de forma inteligente: si no sé medir la región…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un rectángulo de base b y altura h tiene área bh: eso lo sabemos desde el colegio. La segunda: el problema aparece cuando la «altura» cambia a lo largo de la base, como bajo la curva y=x^{2}. Y la tercera: la idea de Riemann es rendirse de forma inteligente: si no sé medir la región entera, la troceo en tiras tan finas que cada tira sea casi un rectángulo.",
"_head": "En pocas ideas",
"_items": [
"Un rectángulo de base b y altura h tiene área bh: eso lo sabemos desde el colegio.",
"El problema aparece cuando la «altura» cambia a lo largo de la base, como bajo la curva…",
"La idea de Riemann es rendirse de forma inteligente: si no sé medir la región entera, la…"
]
},
{
"t": "end",
"items": [
"Un rectángulo de base b y altura h tiene área bh: eso lo sabemos desde el colegio.",
"El problema aparece cuando la «altura» cambia a lo largo de la base, como bajo la curva…",
"La idea de Riemann es rendirse de forma inteligente: si no sé medir la región entera…"
],
"d": 7,
"say": "Repasemos. Un rectángulo de base b y altura h tiene área bh: eso lo sabemos desde el colegio. El problema aparece cuando la «altura» cambia a lo largo de la base, como bajo la curva y=x^{2}. Con esto ya tienes lo importante de ¿Qué es realmente una integral? El rectángulo que no sabemos medir."
}
]
},
{
"id": "t1-3",
"tema": "T1",
"title": "Por qué derivar e integrar son operaciones…",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Por qué derivar e integrar son operaciones inversas",
"sub": "Define F(x)=∫_{a}^{x} f(t)dt: el área acumulada desde a hasta x.",
"d": 6,
"cap": "Define F(x)=∫_{a}^{x} f(t)dt: el área acumulada desde a hasta x.",
"say": "Vamos con por qué derivar e integrar son operaciones inversas. Define F(x)=∫_{a}^{x} f(t)dt: el área acumulada desde a hasta x. Al pasar al límite, F'(x)=f(x)."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"F(x+h)-F(x)\\approx f(x)\\cdot h\\quad\\Longrightarrow\\quad \\frac{F(x+h)-F(x)}{h}\\approx f(x)."
],
"alt": "F(x+h)-F(x)≈ f(x)· h Longrightarrow (F(x+h)-F(x))/h≈ f(x).",
"note": "Define F(x)=∫_{a}^{x} f(t)dt: el área acumulada desde a hasta x.",
"d": 9,
"cap": "Al pasar al límite, F'(x)=f(x).",
"say": "Ahora, la fórmula que tienes que dominar. Esto es el teorema fundamental del cálculo : la función «área acumulada» tiene como derivada la propia f. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "mapa",
"head": "Por qué derivar e integrar son…",
"items": [
"Al pasar al límite, F'(x)=f(x).",
"Esto es el teorema fundamental del cálculo : la función «área acumulada» tiene…",
"Dicho de otro modo, acumular y variar son operaciones inversas ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: al pasar al límite, F'(x)=f(x). La segunda: esto es el teorema fundamental del cálculo : la función «área acumulada» tiene como derivada la propia f. Y la tercera: dicho de otro modo, acumular y variar son operaciones inversas.",
"_head": "En pocas ideas",
"_items": [
"Al pasar al límite, F'(x)=f(x).",
"Esto es el teorema fundamental del cálculo : la función «área acumulada» tiene como derivada…",
"Dicho de otro modo, acumular y variar son operaciones inversas ."
]
},
{
"t": "end",
"items": [
"F(x+h)-F(x)≈ f(x)· h Longrightarrow (F(x+h)-F(x))/h≈ f(x).",
"Define F(x)=∫_{a}^{x} f(t)dt: el área acumulada desde a hasta x.",
"Al pasar al límite, F'(x)=f(x)."
],
"d": 7,
"say": "Repasemos. Define F(x)=∫_{a}^{x} f(t)dt: el área acumulada desde a hasta x. Al pasar al límite, F'(x)=f(x). Con esto ya tienes lo importante de por qué derivar e integrar son operaciones inversas."
}
]
},
{
"id": "t1-4",
"tema": "T1",
"title": "El árbol de decisión de los métodos de…",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "El árbol de decisión de los métodos de integración",
"sub": "El error más caro del examen no es calcular mal: es empezar por el método equivocado y gastar veinte minutos.",
"d": 6,
"cap": "El error más caro del examen no es calcular mal: es empezar por el método equivocado y gastar veinte minutos.",
"say": "Vamos con el árbol de decisión de los métodos de integración. El error más caro del examen no es calcular mal: es empezar por el método equivocado y gastar veinte minutos. Las dos reglas de oro de las definidas: (1) si cambias de variable, cambias los límites y no deshaces el cambio; (2) si la primitiva o el integrando se rompe dentro del intervalo, es impropia y hay que partirla y escribir límites."
},
{
"t": "img",
"src": "reels-img/t1-4.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"¿Es inmediata disfrazada? Busca la derivada de algo dentro de la integral. Si ves ∫ (f')/f…",
"¿Hay una raíz con a^{2}± x^{2}? Cambio trigonométrico: √(a^{2}-x^{2})→ x=asenu…",
"¿Hay un producto de familias distintas? (polinomio × exponencial, polinomio × logaritmo…",
"¿Es un cociente de polinomios? Fracciones simples. Si el grado de arriba es mayor o igual que…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, ¿Es inmediata disfrazada? Busca la derivada de algo dentro de la integral. Si ves ∫ (f')/f (logaritmo), ∫ f'e^{f} o ∫ f'f^{n}, se resuelve ajustando una constante. Ejemplo: ∫(sen(1/x))/(x^{2})dx parece difícil, pero (1/x)'=-1/(x^{2}), así que es ∫ -sen(u)du=cos u. Después, ¿Hay una raíz con a^{2}± x^{2}? Cambio trigonométrico: √(a^{2}-x^{2})→ x=asenu; √(a^{2}+x^{2})→ x=atan u; √(x^{2}-a^{2})→ x=asec u. El objetivo es que la raíz desaparezca. Luego, ¿Hay un producto de familias distintas? (polinomio × exponencial, polinomio × logaritmo, exponencial × seno). Por partes, con ALPES para elegir u: A rcos, L ogaritmos, P olinomios, E xponenciales, S enos. El que aparezca antes en la lista es u. Y por último, ¿Es un cociente de polinomios? Fracciones simples. Si el grado de arriba es mayor o igual que el de abajo, divide primero. Con raíces complejas repetidas, Hermite."
},
{
"t": "end",
"items": [
"El error más caro del examen no es calcular mal: es empezar por el método equivocado y…",
"¿Es inmediata disfrazada? Busca la derivada de algo dentro de la integral. Si ves ∫…",
"¿Hay una raíz con a^{2}± x^{2}? Cambio trigonométrico: √(a^{2}-x^{2})→ x=asenu…"
],
"d": 7,
"say": "Repasemos. El error más caro del examen no es calcular mal: es empezar por el método equivocado y gastar veinte minutos. ¿Hay una raíz con a^{2}± x^{2}? Cambio trigonométrico: √(a^{2}-x^{2})→ x=asenu; √(a^{2}+x^{2})→ x=atan u; √(x^{2}-a^{2})→ x=asec u. El objetivo es que la raíz desaparezca. Con esto ya tienes lo importante de el árbol de decisión de los métodos de integración."
}
]
},
{
"id": "t1-5",
"tema": "T1",
"title": "Impropias: el límite es lo que puntúa",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Impropias: el límite es lo que puntúa",
"sub": "Una integral impropia no es «una integral un poco más difícil»: es un límite de integrales.",
"d": 6,
"cap": "Una integral impropia no es «una integral un poco más difícil»: es un límite de integrales.",
"say": "Vamos con impropias: el límite es lo que puntúa. Una integral impropia no es «una integral un poco más difícil»: es un límite de integrales. Escribirlo mal cuesta puntos aunque el número final salga bien."
},
{
"t": "img",
"src": "reels-img/t1-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Elige el tipo de impropia y mueve p: la curva de la derecha se aplana si converge y sigue subiendo si diverge.",
"say": "Mira esta figura del tema. Elige el tipo de impropia y mueve p: la curva de la derecha se aplana si converge y sigue subiendo si diverge."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\int_1^{\\infty}\\frac{dx}{x^{p}}\\ \\text{converge}\\iff p>1,\\qquad \\int_0^{1}\\frac{dx}{x^{p}}\\ \\text{converge}\\iff p<1."
],
"alt": "∫_{1}^{∞}dx/(x^{p}) converge⇔ p>1, ∫_{0}^{1}dx/(x^{p})…",
"note": "Una integral impropia no es «una integral un poco más difícil»: es un límite de integrales.",
"d": 9,
"cap": "Escribirlo mal cuesta puntos aunque el número final salga bien.",
"say": "Ahora, la fórmula que tienes que dominar. Primera especie: (el intervalo no está acotado): ∫_{a}^{∞}f=lím_{t→∞}∫_{a}^{t}f. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "mapa",
"head": "Impropias: el límite es lo que…",
"items": [
"Escribirlo mal cuesta puntos aunque el número final salga bien.",
"Primera especie: (el intervalo no está acotado): ∫_{a}^{∞}f=lím_{t→∞}∫_{a}^{t}f.",
"Segunda especie (la función explota dentro o en un extremo): si el problema…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: escribirlo mal cuesta puntos aunque el número final salga bien. La segunda: primera especie: (el intervalo no está acotado): ∫_{a}^{∞}f=lím_{t→∞}∫_{a}^{t}f. Y la tercera: segunda especie (la función explota dentro o en un extremo): si el problema está en b, ∫_{a}^{b}f=lím_{t→ b^{-}}∫_{a}^{t}f.",
"_head": "En pocas ideas",
"_items": [
"Escribirlo mal cuesta puntos aunque el número final salga bien.",
"Primera especie: (el intervalo no está acotado): ∫_{a}^{∞}f=lím_{t→∞}∫_{a}^{t}f.",
"Segunda especie (la función explota dentro o en un extremo): si el problema está en b…"
]
},
{
"t": "end",
"items": [
"∫_{1}^{∞}dx/(x^{p}) converge⇔ p>1, ∫_{0}^{1}dx/(x^{p}) converge⇔ p<1.",
"Una integral impropia no es «una integral un poco más difícil»: es un límite de…",
"Escribirlo mal cuesta puntos aunque el número final salga bien."
],
"d": 7,
"say": "Repasemos. Una integral impropia no es «una integral un poco más difícil»: es un límite de integrales. Escribirlo mal cuesta puntos aunque el número final salga bien. Con esto ya tienes lo importante de impropias: el límite es lo que puntúa."
}
]
},
{
"id": "t1-7",
"tema": "T1",
"title": "La integral como límite de sumas",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "La integral como límite de sumas",
"sub": "∫_{a}^{b}fdx es el área con signo bajo la curva: el límite de sumas de rectángulos cuando su ancho tiende a cero.",
"d": 6,
"cap": "∫_{a}^{b}fdx es el área con signo bajo la curva: el límite de sumas de rectángulos cuando su ancho tiende a cero.",
"say": "Vamos con la integral como límite de sumas. ∫_{a}^{b}fdx es el área con signo bajo la curva: el límite de sumas de rectángulos cuando su ancho tiende a cero."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\int_a^bf(x)\\,\\mathrm dx=G(b)-G(a)",
"\\int_a^bf(x)\\,\\mathrm dx=\\lim_{n\\to\\infty}\\sum_{i=1}^{n}f(x_i)\\,\\Delta x"
],
"alt": "∫_{a}^{b}f(x)dx=G(b)-G(a)",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que ∫_{a}^{b}f(x)dx=G(b)-G(a). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Toda función continua en [a,b] es integrable.",
"El área por debajo del eje cuenta negativa.",
"Lineal: ∫(α f+β g)=α∫ f+β∫ g."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, toda función continua en [a,b] es integrable. Después, el área por debajo del eje cuenta negativa. Y por último, lineal: ∫(α f+β g)=α∫ f+β∫ g."
},
{
"t": "text",
"head": "Teorema fundamental del cálculo",
"body": "Define F(x)=∫_{a}^{x}f(t)dt.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Define F(x)=∫_{a}^{x}f(t)dt. Entonces F'(x)=f(x): integrar y derivar son operaciones inversas. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"∫_{a}^{b}f(x)dx=G(b)-G(a)",
"∫_{a}^{b}fdx es el área con signo bajo la curva: el límite de sumas de rectángulos…",
"Toda función continua en [a,b] es integrable."
],
"d": 7,
"say": "Repasemos. ∫_{a}^{b}fdx es el área con signo bajo la curva: el límite de sumas de rectángulos cuando su ancho tiende a cero. Toda función continua en [a,b] es integrable. Con esto ya tienes lo importante de la integral como límite de sumas."
}
]
},
{
"id": "t1-8",
"tema": "T1",
"title": "Técnicas de integración",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Técnicas de integración",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con técnicas de integración."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Sustitución: si aparece una función y su derivada, u=g(x). No olvides cambiar los límites.",
"Por partes: ∫ udv=uv-∫ vdu. Elige u en el orden LIATE : logarítmica, inversa trigonométrica…",
"Fracciones simples: para cocientes de polinomios, factoriza el denominador y descompón.",
"Trigonométricas: identidades sin^{2}+cos^{2}=1 y del ángulo doble."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, sustitución: si aparece una función y su derivada, u=g(x). No olvides cambiar los límites. Después, por partes: ∫ udv=uv-∫ vdu. Elige u en el orden LIATE : logarítmica, inversa trigonométrica, algebraica, trigonométrica, exponencial. Luego, fracciones simples: para cocientes de polinomios, factoriza el denominador y descompón. Y por último, trigonométricas: identidades sin^{2}+cos^{2}=1 y del ángulo doble."
},
{
"t": "end",
"items": [
"Sustitución: si aparece una función y su derivada, u=g(x). No olvides cambiar los…",
"Por partes: ∫ udv=uv-∫ vdu. Elige u en el orden LIATE : logarítmica, inversa…",
"Fracciones simples: para cocientes de polinomios, factoriza el denominador y descompón."
],
"d": 7,
"say": "Repasemos. Sustitución: si aparece una función y su derivada, u=g(x). No olvides cambiar los límites. Por partes: ∫ udv=uv-∫ vdu. Elige u en el orden LIATE : logarítmica, inversa trigonométrica, algebraica, trigonométrica, exponencial. Con esto ya tienes lo importante de técnicas de integración."
}
]
},
{
"id": "t1-9",
"tema": "T1",
"title": "Aplicaciones geométricas",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Aplicaciones geométricas",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con aplicaciones geométricas."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Área entre curvas: ∫_{a}^{b}[f(x)-g(x)]dx con f≥ g.",
"Volumen de revolución (discos): V=π∫_{a}^{b} f(x)^{2}dx; con huecos (arandelas)…",
"Longitud de curva: ∫_{a}^{b}√(1+f'(x)^{2})dx."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, área entre curvas: ∫_{a}^{b}[f(x)-g(x)]dx con f≥ g. Después, volumen de revolución (discos): V=π∫_{a}^{b} f(x)^{2}dx; con huecos (arandelas), π∫(R^{2}-r^{2}). Y por último, longitud de curva: ∫_{a}^{b}√(1+f'(x)^{2})dx."
},
{
"t": "text",
"head": "Cuidado",
"body": "Integrales impropias (límites infinitos o integrando no acotado): se definen como un límite. ∫_{1}^{∞} x^{-p}dx converge solo si p>1.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Integrales impropias (límites infinitos o integrando no acotado): se definen como un límite. ∫_{1}^{∞} x^{-p}dx converge solo si p>1."
},
{
"t": "end",
"items": [
"Área entre curvas: ∫_{a}^{b}[f(x)-g(x)]dx con f≥ g.",
"Volumen de revolución (discos): V=π∫_{a}^{b} f(x)^{2}dx; con huecos (arandelas)…",
"Longitud de curva: ∫_{a}^{b}√(1+f'(x)^{2})dx."
],
"d": 7,
"say": "Repasemos. Área entre curvas: ∫_{a}^{b}[f(x)-g(x)]dx con f≥ g. Volumen de revolución (discos): V=π∫_{a}^{b} f(x)^{2}dx; con huecos (arandelas), π∫(R^{2}-r^{2}). Con esto ya tienes lo importante de aplicaciones geométricas."
}
]
},
{
"id": "t1-11",
"tema": "T1",
"title": "Cómo se resuelve",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Mira si la integral es inmediata (¿aparece la derivada de algo dentro?).",
"Si hay raíces de la forma √(a^{2}± x^{2}), cambio trigonométrico; si hay producto de tipos…",
"En una definida con cambio de variable, cambia los límites y no deshagas el cambio.",
"Impropias: escribe el límite explícitamente, calcula la primitiva y toma el límite. Di si…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, mira si la integral es inmediata (¿aparece la derivada de algo dentro?). Después, si hay raíces de la forma √(a^{2}± x^{2}), cambio trigonométrico; si hay producto de tipos distintos, por partes; si es un cociente de polinomios, fracciones simples (Hermite si hay complejas múltiples). Luego, en una definida con cambio de variable, cambia los límites y no deshagas el cambio. Y por último, impropias: escribe el límite explícitamente, calcula la primitiva y toma el límite. Di si converge y a qué valor."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar cambiar los límites de integración tras un cambio de variable. Tratar una impropia como una integral normal: hay que escribir el límite (es lo que puntúa). En volúmenes, olvidar el cuadrado de f o el…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar cambiar los límites de integración tras un cambio de variable. Tratar una impropia como una integral normal: hay que escribir el límite (es lo que puntúa)."
},
{
"t": "end",
"items": [
"Mira si la integral es inmediata (¿aparece la derivada de algo dentro?).",
"Si hay raíces de la forma √(a^{2}± x^{2}), cambio trigonométrico; si hay producto de…",
"En una definida con cambio de variable, cambia los límites y no deshagas el cambio."
],
"d": 7,
"say": "Repasemos. Mira si la integral es inmediata (¿aparece la derivada de algo dentro?). En una definida con cambio de variable, cambia los límites y no deshagas el cambio. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t1-12",
"tema": "T1",
"title": "Problema tipo",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Problema tipo",
"sub": "Enunciado (Examen Matemáticas II, parcial 1, abril 2021) a) Estudiar la convergencia y calcular…",
"d": 6,
"cap": "Enunciado (Examen Matemáticas II, parcial 1, abril 2021) a) Estudiar la convergencia y calcular ∫_{1}^{∞}(sen1/x)/(x^{2})dx y…",
"say": "Vamos con problema tipo. Enunciado (Examen Matemáticas II, parcial 1, abril 2021) a) Estudiar la convergencia y calcular ∫_{1}^{∞}(sen1/x)/(x^{2})dx y ∫_{0}^{3}(x^{3})/(√(9-x^{2}))dx. b) Calcular el volumen del sólido generado al girar alrededor de OX la superficie limitada por y=1/(x^{2}-4x+8) y las rectas x=0 y x=2. ✓ Ver solución paso a paso a1) Es impropia de primera especie (intervalo no acotado): ∫_{1}^{t}(sen(1/x))/(x^{2})dx. Con f(x)=1/x, f'(x)=-1/(x^{2}) ⇒ primitiva cos1/x: ∫_{1}^{t}(sen(1/x))/(x^{2})dx=[cos1/x]_{1}^{t}=cos1/t-cos1 ⇒ lím_{t→∞}=1-cos1≈0,4597: converge. a2) Es impropia de segunda especie (el integrando no está acotado en x = 3)."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021) a) Estudiar la…",
"Con f(x)=1/x, f'(x)=-1/(x^{2}) ⇒ primitiva cos1/x…",
"Cambio x=3senu, dx=3cos udu, √(9-x^{2})=3cos u; límites: x=0→ u=0, x=3→ u=π/2…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Examen Matemáticas II, parcial 1, abril 2021) a) Estudiar la convergencia y calcular ∫_{1}^{∞}(sen1/x)/(x^{2})dx y ∫_{0}^{3}(x^{3})/(√(9-x^{2}))dx. b) Calcular el volumen del sólido generado al girar alrededor de OX la superficie limitada por y=1/(x^{2}-4x+8) y las rectas x=0 y x=2. ✓ Ver solución paso a paso a1) Es impropia de primera especie (intervalo no acotado): ∫_{1}^{t}(sen(1/x))/(x^{2})dx. La segunda: con f(x)=1/x, f'(x)=-1/(x^{2}) ⇒ primitiva cos1/x: ∫_{1}^{t}(sen(1/x))/(x^{2})dx=[cos1/x]_{1}^{t}=cos1/t-cos1 ⇒ lím_{t→∞}=1-cos1≈0,4597: converge. a2) Es impropia de segunda especie (el integrando no está acotado en x = 3). Y la tercera: cambio x=3senu, dx=3cos udu, √(9-x^{2})=3cos u; límites: x=0→ u=0, x=3→ u=π/2: ∫_{0}^{π/2}(27sen^{3}u)/(3cos u)3cos udu=27∫_{0}^{π/2}sen^{3}udu=27[-cos u+(cos^{3}u)/3]_{0}^{π/2}=27(0-(-1+1/3))=18: converge. b) V_{OX}=π∫_{0}^{2}dx/((x^{2}-4x+8)^{2}).",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021) a) Estudiar la convergencia y…",
"Con f(x)=1/x, f'(x)=-1/(x^{2}) ⇒ primitiva cos1/x…",
"Cambio x=3senu, dx=3cos udu, √(9-x^{2})=3cos u; límites: x=0→ u=0, x=3→ u=π/2…"
]
},
{
"t": "end",
"items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021) a) Estudiar la convergencia y…",
"Con f(x)=1/x, f'(x)=-1/(x^{2}) ⇒ primitiva cos1/x…",
"Cambio x=3senu, dx=3cos udu, √(9-x^{2})=3cos u; límites: x=0→ u=0, x=3→ u=π/2…"
],
"d": 7,
"say": "Repasemos. El denominador tiene raíces complejas dobles (x=2±2i) ⇒ método de Hermite. Completando cuadrados, x^{2}-4x+8=(x-2)^{2}+4, y con x-2=2tan u: ∫dx/(((x-2)^{2}+4)^{2})=1/16∫(2sec^{2}udu)/(sec^{4}u)=1/8∫cos^{2}udu=1/16(u+senucos u). Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t2-1",
"tema": "T2",
"title": "Topología, límites y continuidad en varias…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Topología, límites y continuidad en varias variables en 30 s",
"sub": "Objetivo: Manejar bolas, interior, frontera, abiertos y cerrados en Rⁿ, y decidir la existencia de límites con…",
"d": 6,
"cap": "Objetivo: Manejar bolas, interior, frontera, abiertos y cerrados en Rⁿ, y decidir la existencia de límites con iterados, direccionales, curvas y…",
"say": "En un minuto, lo esencial de topología, límites y continuidad en varias variables. Objetivo: Manejar bolas, interior, frontera, abiertos y cerrados en Rⁿ, y decidir la existencia de límites con iterados, direccionales, curvas y polares. Topología en R^{n}: la bola abierta \\(B(\\vec a,r)=\\{\\vec x:\\|\\vec x-\\vec a\\| abierto si todo punto suyo tiene una bola contenida en él, y cerrado si su complementario es abierto (equivalentemente, si contiene a su frontera)."
},
{
"t": "img",
"src": "reels-img/t2-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Ejemplo x²y/(x⁴+y²): todas las rectas dan 0, pero la parábola y = λx² da λ/(1+λ²). Mil caminos que coinciden no demuestran nada; dos que difieren lo…",
"say": "Mira esta figura del tema. Ejemplo x²y/(x⁴+y²): todas las rectas dan 0, pero la parábola y = λx² da λ/(1+λ²). Mil caminos que coinciden no demuestran nada; dos que difieren lo demuestran todo."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Límites iterados lím_{x→ a}lím_{y→ b}f y lím_{y→ b}lím_{x→ a}f: si existen y son distintos …",
"Límites direccionales por rectas y=λ x: si el resultado depende de λ , el límite no existe.",
"Por curvas (y=λ x^{2}, x=λ y^{3}…): el recurso cuando las rectas dan todas lo mismo. Es lo que…",
"Coordenadas polares x=a+rcosθ, y=b+rsinθ: el límite existe y vale L si |f-L|≤ g(r)→0…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, límites iterados lím_{x→ a}lím_{y→ b}f y lím_{y→ b}lím_{x→ a}f: si existen y son distintos, el límite doble no existe. Si coinciden, no se puede concluir nada (es sólo una condición necesaria). Después, límites direccionales por rectas y=λ x: si el resultado depende de λ, el límite no existe. Luego, por curvas (y=λ x^{2}, x=λ y^{3}…): el recurso cuando las rectas dan todas lo mismo. Es lo que resuelve el ejercicio de examen con (xy^{3})/(x^{2}+y^{6}), donde todas las rectas dan 0 pero la curva x=λ y^{3} da λ/(λ^{2}+1). Y por último, coordenadas polares x=a+rcosθ, y=b+rsinθ: el límite existe y vale L si |f-L|≤ g(r)→0 independientemente de θ. Si al hacer r→0 queda algo que depende de θ, no existe."
},
{
"t": "end",
"items": [
"Objetivo: Manejar bolas, interior, frontera, abiertos y cerrados en Rⁿ, y decidir la…",
"Límites iterados lím_{x→ a}lím_{y→ b}f y lím_{y→ b}lím_{x→ a}f: si existen y son…",
"Límites direccionales por rectas y=λ x: si el resultado depende de λ , el límite no…"
],
"d": 7,
"say": "Repasemos. Objetivo: Manejar bolas, interior, frontera, abiertos y cerrados en Rⁿ, y decidir la existencia de límites con iterados, direccionales, curvas y polares. Límites iterados lím_{x→ a}lím_{y→ b}f y lím_{y→ b}lím_{x→ a}f: si existen y son distintos, el límite doble no existe. Si coinciden, no se puede concluir nada (es sólo una condición necesaria). Con esto ya tienes lo importante de topología, límites y continuidad en varias variables."
}
]
},
{
"id": "t2-2",
"tema": "T2",
"title": "De la recta real al plano: qué cambia y qué no",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "De la recta real al plano: qué cambia y qué no",
"sub": "En una variable, «acercarse a a» sólo se puede hacer de dos maneras: por la izquierda o por la derecha.",
"d": 6,
"cap": "En una variable, «acercarse a a» sólo se puede hacer de dos maneras: por la izquierda o por la derecha.",
"say": "Vamos con de la recta real al plano: qué cambia y qué no. En una variable, «acercarse a a» sólo se puede hacer de dos maneras: por la izquierda o por la derecha. Por eso los límites laterales lo deciden todo."
},
{
"t": "img",
"src": "reels-img/t2-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"|f(r,\\theta)-L|\\le g(r)\\quad\\text{con}\\quad g(r)\\xrightarrow[r\\to0]{}0,"
],
"alt": "|f(r,θ)-L|≤ g(r) con g(r)xrightarrow[r→0]0,",
"note": "En una variable, «acercarse a a» sólo se puede hacer de dos maneras: por la izquierda o por la derecha.",
"d": 9,
"cap": "Por eso los límites laterales lo deciden todo.",
"say": "Ahora, la fórmula que tienes que dominar. Sustituyes y simplificas; si queda algo que depende de λ, no existe. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "mapa",
"head": "De la recta real al plano: qué…",
"items": [
"Por eso los límites laterales lo deciden todo.",
"En el plano hay infinitas formas de acercarse a un punto: por rectas con…",
"Esa es la única diferencia conceptual de verdad, y de ella salen casi todos los…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: por eso los límites laterales lo deciden todo. La segunda: en el plano hay infinitas formas de acercarse a un punto: por rectas con cualquier pendiente, por parábolas, por espirales... y el límite sólo existe si todas dan el mismo valor. Y la tercera: esa es la única diferencia conceptual de verdad, y de ella salen casi todos los ejercicios del tema: en una variable los ejercicios piden calcular límites; en varias variables, la mayoría piden demostrar que no existen.",
"_head": "En pocas ideas",
"_items": [
"Por eso los límites laterales lo deciden todo.",
"En el plano hay infinitas formas de acercarse a un punto: por rectas con cualquier pendiente…",
"Esa es la única diferencia conceptual de verdad, y de ella salen casi todos los ejercicios del…"
]
},
{
"t": "end",
"items": [
"|f(r,θ)-L|≤ g(r) con g(r)xrightarrow[r→0]0,",
"En una variable, «acercarse a a» sólo se puede hacer de dos maneras: por la izquierda o…",
"Por eso los límites laterales lo deciden todo."
],
"d": 7,
"say": "Repasemos. En una variable, «acercarse a a» sólo se puede hacer de dos maneras: por la izquierda o por la derecha. Por eso los límites laterales lo deciden todo. Con esto ya tienes lo importante de de la recta real al plano: qué cambia y qué no."
}
]
},
{
"id": "t2-4",
"tema": "T2",
"title": "Un poco de topología de R^{n}",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Un poco de topología de R^{n}",
"sub": "Importa por un teorema: una función continua en un compacto alcanza su máximo y su mínimo (Weierstrass).",
"d": 6,
"cap": "Importa por un teorema: una función continua en un compacto alcanza su máximo y su mínimo (Weierstrass).",
"say": "Vamos con un poco de topología de R^{n}. Importa por un teorema: una función continua en un compacto alcanza su máximo y su mínimo (Weierstrass)."
},
{
"t": "img",
"src": "reels-img/t2-4.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "La bola de prueba decide el tipo de cada punto. Abierto = todo punto es interior; cerrado = contiene su frontera; compacto = cerrado y acotado. Un…",
"say": "Mira esta figura del tema. La bola de prueba decide el tipo de cada punto. Abierto = todo punto es interior; cerrado = contiene su frontera; compacto = cerrado y acotado. Un conjunto puede no ser ni abierto ni cerrado."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Bola abierta B(a,r): puntos a distancia menor que r de a.",
"Abierto: cada punto tiene una bola dentro del conjunto. Cerrado: contiene su frontera.",
"Acotado: cabe en una bola. Cerrado y acotado se llama compacto ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, bola abierta B(a,r): puntos a distancia menor que r de a. Después, abierto: cada punto tiene una bola dentro del conjunto. Cerrado: contiene su frontera. Y por último, acotado: cabe en una bola. Cerrado y acotado se llama compacto."
},
{
"t": "end",
"items": [
"Importa por un teorema: una función continua en un compacto alcanza su máximo y su…",
"Bola abierta B(a,r): puntos a distancia menor que r de a.",
"Abierto: cada punto tiene una bola dentro del conjunto. Cerrado: contiene su frontera."
],
"d": 7,
"say": "Repasemos. Importa por un teorema: una función continua en un compacto alcanza su máximo y su mínimo (Weierstrass). Bola abierta B(a,r): puntos a distancia menor que r de a. Con esto ya tienes lo importante de un poco de topología de R^{n}."
}
]
},
{
"id": "t2-5",
"tema": "T2",
"title": "Límites en varias variables",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Límites en varias variables",
"sub": "En una variable hay dos formas de llegar a un punto (izquierda y derecha).",
"d": 6,
"cap": "En varias hay infinitas , y el límite solo existe si todas dan el mismo valor.",
"say": "Vamos con límites en varias variables. En una variable hay dos formas de llegar a un punto (izquierda y derecha). En varias hay infinitas, y el límite solo existe si todas dan el mismo valor."
},
{
"t": "img",
"src": "reels-img/t2-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Coloca el punto sobre un borde y baja el radio de la bola: nunca llega a decidirse. Eso es ser punto frontera.",
"say": "Mira esta figura del tema. Coloca el punto sobre un borde y baja el radio de la bola: nunca llega a decidirse. Eso es ser punto frontera."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para ver que NO existe: prueba trayectorias distintas (rectas y=mx, parábolas y=x^{2}, los…",
"Para ver que existe: si lo sospechas, demuéstralo con la definición, el criterio de acotación…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, para ver que NO existe: prueba trayectorias distintas (rectas y=mx, parábolas y=x^{2}, los ejes). Si dos dan límites diferentes, no existe. Y por último, para ver que existe: si lo sospechas, demuéstralo con la definición, el criterio de acotación (|f|≤ g→0) o pasando a coordenadas polares."
},
{
"t": "text",
"head": "Ejemplo clásico: xy/(x^{2}+y^{2}) en el origen",
"body": "Por la recta y=mx: (mx^{2})/(x^{2}(1+m^{2}))=m/(1+m^{2}).",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Por la recta y=mx: (mx^{2})/(x^{2}(1+m^{2}))=m/(1+m^{2}). El valor depende de la pendiente m: por el eje x da 0, por y=x da 1/2. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"En una variable hay dos formas de llegar a un punto (izquierda y derecha).",
"Para ver que NO existe: prueba trayectorias distintas (rectas y=mx, parábolas y=x^{2}…",
"Para ver que existe: si lo sospechas, demuéstralo con la definición, el criterio de…"
],
"d": 7,
"say": "Repasemos. En una variable hay dos formas de llegar a un punto (izquierda y derecha). Para ver que NO existe: prueba trayectorias distintas (rectas y=mx, parábolas y=x^{2}, los ejes). Si dos dan límites diferentes, no existe. Con esto ya tienes lo importante de límites en varias variables."
}
]
},
{
"id": "t2-6",
"tema": "T2",
"title": "Continuidad",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Continuidad",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con continuidad."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"f es continua en a si lím_{x→ a}f(x)=f(a).",
"Suma, producto y composición de continuas son continuas.",
"Cuidado: que existan los límites iterados (primero x, luego y) no basta para que exista el…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, f es continua en a si lím_{x→ a}f(x)=f(a). Después, suma, producto y composición de continuas son continuas. Y por último, cuidado: que existan los límites iterados (primero x, luego y) no basta para que exista el límite doble."
},
{
"t": "end",
"items": [
"f es continua en a si lím_{x→ a}f(x)=f(a).",
"Suma, producto y composición de continuas son continuas.",
"Cuidado: que existan los límites iterados (primero x, luego y) no basta para que exista…"
],
"d": 7,
"say": "Repasemos. f es continua en a si lím_{x→ a}f(x)=f(a). Suma, producto y composición de continuas son continuas. Con esto ya tienes lo importante de continuidad."
}
]
},
{
"id": "t2-8",
"tema": "T2",
"title": "Cómo se resuelve",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Prueba primero los iterados : si salen distintos, has terminado (no existe).",
"Si coinciden, prueba rectas y=λ x.",
"Si todas las rectas dan lo mismo, busca una curva adaptada a los grados del numerador y el…",
"Si sospechas que SÍ existe, pasa a polares y acota: |f-L|≤ g(r) con g(r)→0 sin depender de θ."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, prueba primero los iterados : si salen distintos, has terminado (no existe). Después, si coinciden, prueba rectas y=λ x. Luego, si todas las rectas dan lo mismo, busca una curva adaptada a los grados del numerador y el denominador (si aparece y^{6} frente a x^{2}, prueba x=λ y^{3}). Y por último, si sospechas que SÍ existe, pasa a polares y acota: |f-L|≤ g(r) con g(r)→0 sin depender de θ."
},
{
"t": "text",
"head": "Cuidado",
"body": "Concluir que el límite existe porque los iterados coinciden: sólo es una condición NECESARIA. Lo mismo con las rectas: que todas den lo mismo no garantiza la existencia. En polares, dejar un resultado que…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Concluir que el límite existe porque los iterados coinciden: sólo es una condición NECESARIA. Lo mismo con las rectas: que todas den lo mismo no garantiza la existencia."
},
{
"t": "end",
"items": [
"Prueba primero los iterados : si salen distintos, has terminado (no existe).",
"Si coinciden, prueba rectas y=λ x.",
"Si todas las rectas dan lo mismo, busca una curva adaptada a los grados del numerador y…"
],
"d": 7,
"say": "Repasemos. Prueba primero los iterados : si salen distintos, has terminado (no existe). Si coinciden, prueba rectas y=λ x. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t2-9",
"tema": "T2",
"title": "Problema tipo",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Problema tipo",
"sub": "Enunciado (Examen Matemáticas II, parcial 1, abril 2021) Sea f(x,y)=(xy^{3})/(x^{2}+y^{6}) si (x,y)≠(0,0) y f(0,0)=0.…",
"d": 6,
"cap": "Enunciado (Examen Matemáticas II, parcial 1, abril 2021) Sea f(x,y)=(xy^{3})/(x^{2}+y^{6}) si (x,y)≠(0,0) y f(0,0)=0. a) Límites iterados en (0,0).…",
"say": "Vamos con problema tipo. Enunciado (Examen Matemáticas II, parcial 1, abril 2021) Sea f(x,y)=(xy^{3})/(x^{2}+y^{6}) si (x,y)≠(0,0) y f(0,0)=0. a) Límites iterados en (0,0). b) Límites direccionales por rectas. c) Límite en polares. d) ¿Es continua en (0,0)? ✓ Ver solución paso a paso a) lím_{y→0}lím_{x→0}(xy^{3})/(x^{2}+y^{6})=lím_{y→0}0/(y^{6})=0 y lím_{x→0}lím_{y→0}=lím_{x→0}0/(x^{2})=0. Todos los apartados anteriores son condiciones necesarias, no suficientes."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021) Sea…",
"Ambos valen 0 . b) Con y=λ x: (x(λ…",
"Todos los apartados anteriores son condiciones necesarias, no suficientes."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Examen Matemáticas II, parcial 1, abril 2021) Sea f(x,y)=(xy^{3})/(x^{2}+y^{6}) si (x,y)≠(0,0) y f(0,0)=0. a) Límites iterados en (0,0). b) Límites direccionales por rectas. c) Límite en polares. d) ¿Es continua en (0,0)? ✓ Ver solución paso a paso a) lím_{y→0}lím_{x→0}(xy^{3})/(x^{2}+y^{6})=lím_{y→0}0/(y^{6})=0 y lím_{x→0}lím_{y→0}=lím_{x→0}0/(x^{2})=0. La segunda: ambos valen 0. b) Con y=λ x: (x(λ x)^{3})/(x^{2}+λ^{6}x^{6})=(λ^{3}x^{4})/(x^{2}(1+λ^{6}x^{4}))=(λ^{3}x^{2})/(1+λ^{6}x^{4})xrightarrow[x→0]0 para toda λ. c) En polares: f=(rcosθr^{3}sen^{3}θ)/(r^{2}cos^{2}θ+r^{6}sen^{6}θ)=(r^{2}cosθsen^{3}θ)/(cos^{2}θ+r^{4}sen^{6}θ)xrightarrow[r→0]0 siempre que cosθ≠0. d) NO es continua. Y la tercera: todos los apartados anteriores son condiciones necesarias, no suficientes.",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021) Sea f(x,y)=(xy^{3})/(x^{2}+y^{6}) si…",
"Ambos valen 0 . b) Con y=λ x: (x(λ…",
"Todos los apartados anteriores son condiciones necesarias, no suficientes."
]
},
{
"t": "end",
"items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021) Sea…",
"Ambos valen 0 . b) Con y=λ x: (x(λ…",
"Todos los apartados anteriores son condiciones necesarias, no suficientes."
],
"d": 7,
"say": "Repasemos. Todos los apartados anteriores son condiciones necesarias, no suficientes. Moraleja del examen: cuando los grados «casan» (aquí x con y^{3}), hay que probar la curva x=λ y^{3}; en polares el fallo se esconde en la dirección cosθ→0. Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t3-1",
"tema": "T3",
"title": "Cálculo diferencial de funciones de varias…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Cálculo diferencial de funciones de varias variables en 30 s",
"sub": "Objetivo: Calcular derivadas parciales y direccionales, estudiar la diferenciabilidad, aplicar la regla de la cadena y…",
"d": 6,
"cap": "Objetivo: Calcular derivadas parciales y direccionales, estudiar la diferenciabilidad, aplicar la regla de la cadena y el teorema de la función…",
"say": "En un minuto, lo esencial de cálculo diferencial de funciones de varias variables. Objetivo: Calcular derivadas parciales y direccionales, estudiar la diferenciabilidad, aplicar la regla de la cadena y el teorema de la función implícita, y clasificar extremos libres y condicionados. Derivadas parciales: (∂ f)/(∂ x) se deriva tratando las demás variables como constantes."
},
{
"t": "img",
"src": "reels-img/t3-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Alrededor de un mínimo o un máximo las curvas de nivel son óvalos cerrados; en una silla se cruzan formando hipérbolas.",
"say": "Mira esta figura del tema. Alrededor de un mínimo o un máximo las curvas de nivel son óvalos cerrados; en una silla se cruzan formando hipérbolas."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Δ>0 y f_{xx}>0 ⇒ mínimo relativo · Δ>0 y f_{xx}<0 ⇒ máximo .",
"Δ<0 ⇒ punto de silla · Δ=0 ⇒ caso dudoso (hay que estudiarlo aparte)."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, δ>0 y f_{xx}>0 ⇒ mínimo relativo · Δ>0 y f_{xx}<0 ⇒ máximo. Y por último, δ<0 ⇒ punto de silla · Δ=0 ⇒ caso dudoso (hay que estudiarlo aparte)."
},
{
"t": "end",
"items": [
"Objetivo: Calcular derivadas parciales y direccionales, estudiar la diferenciabilidad…",
"Δ>0 y f_{xx}>0 ⇒ mínimo relativo · Δ>0 y f_{xx}<0 ⇒ máximo .",
"Δ<0 ⇒ punto de silla · Δ=0 ⇒ caso dudoso (hay que estudiarlo aparte)."
],
"d": 7,
"say": "Repasemos. Δ>0 y f_{xx}>0 ⇒ mínimo relativo · Δ>0 y f_{xx}<0 ⇒ máximo. Δ<0 ⇒ punto de silla · Δ=0 ⇒ caso dudoso (hay que estudiarlo aparte). Con esto ya tienes lo importante de cálculo diferencial de funciones de varias variables."
}
]
},
{
"id": "t3-2",
"tema": "T3",
"title": "Las parciales son derivadas de una variable…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Las parciales son derivadas de una variable disfrazadas",
"sub": "Calcular (∂ f)/(∂ x) es derivar como siempre, congelando las demás variables como si fueran números.",
"d": 6,
"cap": "Calcular (∂ f)/(∂ x) es derivar como siempre, congelando las demás variables como si fueran números.",
"say": "Vamos con las parciales son derivadas de una variable disfrazadas. Calcular (∂ f)/(∂ x) es derivar como siempre, congelando las demás variables como si fueran números. Si f(x,y)=x^{2}y^{3}+sen(xy), entonces f_{x}=2xy^{3}+ycos(xy) (la y es una constante que sale multiplicando) y f_{y}=3x^{2}y^{2}+xcos(xy)."
},
{
"t": "img",
"src": "reels-img/t3-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Sube el paso: parciales, gradiente, plano tangente y derivada direccional.",
"say": "Mira esta figura del tema. Sube el paso: parciales, gradiente, plano tangente y derivada direccional."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\frac{\\partial f}{\\partial x}(0,0)=\\lim_{t\\to0}\\frac{f(t,0)-f(0,0)}{t},\\qquad \\frac{\\partial f}{\\partial y}(0,0)=\\lim_{t\\to0}\\frac{f(0,t)-f(0,0)}{t}."
],
"alt": "(∂ f)/(∂ x)(0,0)=lím_{t→0}(f(t,0)-f(0,0))/t, (∂ f)/(∂…",
"note": "Calcular (∂ f)/(∂ x) es derivar como siempre, congelando las demás variables como si fueran números.",
"d": 9,
"cap": "Si f(x,y)=x^{2}y^{3}+sen(xy), entonces f_{x}=2xy^{3}+ycos(xy) (la y es una constante que sale multiplicando) y f_{y}=3x^{2}y^{2}+xcos(xy).",
"say": "Ahora, la fórmula que tienes que dominar. Geométricamente: f_{x}(a,b) es la pendiente de la curva que se obtiene al cortar la superficie con el plano y=b. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "mapa",
"head": "Las parciales son derivadas de…",
"items": [
"Si f(x,y)=x^{2}y^{3}+sen(xy), entonces f_{x}=2xy^{3}+ycos(xy) (la y es una…",
"Geométricamente: f_{x}(a,b) es la pendiente de la curva que se obtiene al…",
"Son dos pendientes, una por dirección de los ejes."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: si f(x,y)=x^{2}y^{3}+sen(xy), entonces f_{x}=2xy^{3}+ycos(xy) (la y es una constante que sale multiplicando) y f_{y}=3x^{2}y^{2}+xcos(xy). La segunda: geométricamente: f_{x}(a,b) es la pendiente de la curva que se obtiene al cortar la superficie con el plano y=b. Y la tercera: son dos pendientes, una por dirección de los ejes.",
"_head": "En pocas ideas",
"_items": [
"Si f(x,y)=x^{2}y^{3}+sen(xy), entonces f_{x}=2xy^{3}+ycos(xy) (la y es una constante que sale…",
"Geométricamente: f_{x}(a,b) es la pendiente de la curva que se obtiene al cortar la superficie…",
"Son dos pendientes, una por dirección de los ejes."
]
},
{
"t": "end",
"items": [
"(∂ f)/(∂ x)(0,0)=lím_{t→0}(f(t,0)-f(0,0))/t, (∂ f)/(∂…",
"Calcular (∂ f)/(∂ x) es derivar como siempre, congelando las demás variables como si…",
"Si f(x,y)=x^{2}y^{3}+sen(xy), entonces f_{x}=2xy^{3}+ycos(xy) (la y es una constante…"
],
"d": 7,
"say": "Repasemos. Calcular (∂ f)/(∂ x) es derivar como siempre, congelando las demás variables como si fueran números. Si f(x,y)=x^{2}y^{3}+sen(xy), entonces f_{x}=2xy^{3}+ycos(xy) (la y es una constante que sale multiplicando) y f_{y}=3x^{2}y^{2}+xcos(xy). Con esto ya tienes lo importante de las parciales son derivadas de una variable disfrazadas."
}
]
},
{
"id": "t3-3",
"tema": "T3",
"title": "Diferenciable es mucho más que «tener parciales»",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Diferenciable es mucho más que «tener parciales»",
"sub": "En una variable, derivable ⇒ continua, y la derivada lo resume todo.",
"d": 6,
"cap": "En una variable, derivable ⇒ continua, y la derivada lo resume todo.",
"say": "Vamos con diferenciable es mucho más que «tener parciales». En una variable, derivable ⇒ continua, y la derivada lo resume todo. En varias variables eso se rompe : puede haber funciones con las dos parciales perfectamente definidas en un punto y que ni siquiera sean continuas allí."
},
{
"t": "img",
"src": "reels-img/t3-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Compara las cuatro curvas de error: si se superponen, el plano tangente no mejora al acercarse y la funcion no es diferenciable.",
"say": "Mira esta figura del tema. Compara las cuatro curvas de error: si se superponen, el plano tangente no mejora al acercarse y la funcion no es diferenciable."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\lim_{\\vec h\\to\\vec0}\\frac{f(\\vec x_0+\\vec h)-f(\\vec x_0)-\\nabla f(\\vec x_0)\\cdot\\vec h}{\\|\\vec h\\|}=0."
],
"alt": "lím_{h→0}(f(x_{0}+h)-f(x_{0})-∇ f(x_{0})·h)/(‖h‖)=0.",
"note": "En una variable, derivable ⇒ continua, y la derivada lo resume todo.",
"d": 9,
"cap": "El motivo es que las parciales sólo miran dos direcciones , y hay infinitas.",
"say": "Ahora, la fórmula que tienes que dominar. El motivo es que las parciales sólo miran dos direcciones, y hay infinitas. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "mapa",
"head": "Diferenciable es mucho más que…",
"items": [
"En varias variables eso se rompe : puede haber funciones con las dos parciales…",
"El motivo es que las parciales sólo miran dos direcciones , y hay infinitas.",
"El denominador ‖h‖ es la clave: exige que el error sea más pequeño que la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: en varias variables eso se rompe : puede haber funciones con las dos parciales perfectamente definidas en un punto y que ni siquiera sean continuas allí. La segunda: el motivo es que las parciales sólo miran dos direcciones, y hay infinitas. Y la tercera: el denominador ‖h‖ es la clave: exige que el error sea más pequeño que la propia distancia, no simplemente que tienda a 0.",
"_head": "En pocas ideas",
"_items": [
"En varias variables eso se rompe : puede haber funciones con las dos parciales perfectamente…",
"El motivo es que las parciales sólo miran dos direcciones , y hay infinitas.",
"El denominador ‖h‖ es la clave: exige que el error sea más pequeño que la propia distancia …"
]
},
{
"t": "end",
"items": [
"lím_{h→0}(f(x_{0}+h)-f(x_{0})-∇ f(x_{0})·h)/(‖h‖)=0.",
"En una variable, derivable ⇒ continua, y la derivada lo resume todo.",
"En varias variables eso se rompe : puede haber funciones con las dos parciales…"
],
"d": 7,
"say": "Repasemos. En una variable, derivable ⇒ continua, y la derivada lo resume todo. En varias variables eso se rompe : puede haber funciones con las dos parciales perfectamente definidas en un punto y que ni siquiera sean continuas allí. Con esto ya tienes lo importante de diferenciable es mucho más que «tener parciales»."
}
]
},
{
"id": "t3-4",
"tema": "T3",
"title": "Gradiente: la brújula de la función",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Gradiente: la brújula de la función",
"sub": "Si f es diferenciable, la derivada en la dirección del vector unitario v es un simple producto escalar: D_{v}f=∇ f·v.",
"d": 6,
"cap": "Si f es diferenciable, la derivada en la dirección del vector unitario v es un simple producto escalar: D_{v}f=∇ f·v.",
"say": "Vamos con gradiente: la brújula de la función. Si f es diferenciable, la derivada en la dirección del vector unitario v es un simple producto escalar: D_{v}f=∇ f·v. Dos avisos de examen.: Primero: v debe ser unitario; si te dan «la dirección de (3,4)», divide por 5."
},
{
"t": "img",
"src": "reels-img/t3-4.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La dirección de máximo crecimiento es la del gradiente, y la tasa es ‖∇ f‖ (cuando φ=0).",
"La de máximo decrecimiento es -∇ f, con tasa -‖∇ f‖.",
"Perpendicularmente al gradiente la derivada es cero : ésas son las curvas de nivel . De ahí…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la dirección de máximo crecimiento es la del gradiente, y la tasa es ‖∇ f‖ (cuando φ=0). Después, la de máximo decrecimiento es -∇ f, con tasa -‖∇ f‖. Y por último, perpendicularmente al gradiente la derivada es cero : ésas son las curvas de nivel. De ahí que el gradiente sea siempre perpendicular a las curvas de nivel, el hecho que se usa en Lagrange."
},
{
"t": "end",
"items": [
"Si f es diferenciable, la derivada en la dirección del vector unitario v es un simple…",
"La dirección de máximo crecimiento es la del gradiente, y la tasa es ‖∇ f‖ (cuando φ=0).",
"La de máximo decrecimiento es -∇ f, con tasa -‖∇ f‖."
],
"d": 7,
"say": "Repasemos. Si f es diferenciable, la derivada en la dirección del vector unitario v es un simple producto escalar: D_{v}f=∇ f·v. La dirección de máximo crecimiento es la del gradiente, y la tasa es ‖∇ f‖ (cuando φ=0). Con esto ya tienes lo importante de gradiente: la brújula de la función."
}
]
},
{
"id": "t3-5",
"tema": "T3",
"title": "Extremos: puntos críticos, hessiano y Lagrange",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Extremos: puntos críticos, hessiano y Lagrange",
"sub": "Extremos libres.: Donde hay un máximo o un mínimo interior, el plano tangente es horizontal ⇒ ∇ f=0.",
"d": 6,
"cap": "Extremos libres.: Donde hay un máximo o un mínimo interior, el plano tangente es horizontal ⇒ ∇ f=0.",
"say": "Vamos con extremos: puntos críticos, hessiano y Lagrange. Extremos libres.: Donde hay un máximo o un mínimo interior, el plano tangente es horizontal ⇒ ∇ f=0. Eso da los puntos críticos (condición necesaria)."
},
{
"t": "img",
"src": "reels-img/t3-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Las curvas de nivel están más juntas donde f cambia deprisa. Es la imagen que justifica Lagrange: en el óptimo condicionado, ∇f y ∇g son paralelos.",
"say": "Mira esta figura del tema. Las curvas de nivel están más juntas donde f cambia deprisa. Es la imagen que justifica Lagrange: en el óptimo condicionado, ∇f y ∇g son paralelos."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\Delta=f_{xx}f_{yy}-f_{xy}^{\\,2}."
],
"alt": "Δ=f_{xx}f_{yy}-f_{xy}^{2}.",
"note": "Extremos libres.: Donde hay un máximo o un mínimo interior, el plano tangente es horizontal ⇒ ∇ f=0.",
"d": 9,
"cap": "Eso da los puntos críticos (condición necesaria).",
"say": "Ahora, la fórmula que tienes que dominar. Extremos condicionados (Lagrange).: Si hay una restricción g(x,y)=0, en el óptimo la curva de nivel de f es tangente a la restricción, es decir, los gradientes son paralelos: ∇ f=λ∇ g. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Δ>0: las dos curvaturas tienen el mismo signo ⇒ es un extremo, y lo dice f_{xx}: positivo =…",
"Δ<0: curvaturas opuestas ⇒ punto de silla (sube en una dirección y baja en otra).",
"Δ=0: el criterio no decide . Hay que estudiar el signo de f-f(x_{0}) a mano, normalmente…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, δ>0: las dos curvaturas tienen el mismo signo ⇒ es un extremo, y lo dice f_{xx}: positivo = mínimo (cuenco), negativo = máximo (cúpula). Después, δ<0: curvaturas opuestas ⇒ punto de silla (sube en una dirección y baja en otra). Y por último, δ=0: el criterio no decide. Hay que estudiar el signo de f-f(x_{0}) a mano, normalmente probando caminos. Decir «es un mínimo porque f_{xx}>0» aquí es un error."
},
{
"t": "end",
"items": [
"Δ=f_{xx}f_{yy}-f_{xy}^{2}.",
"Extremos libres.: Donde hay un máximo o un mínimo interior, el plano tangente es…",
"Δ>0: las dos curvaturas tienen el mismo signo ⇒ es un extremo, y lo dice f_{xx}…"
],
"d": 7,
"say": "Repasemos. Extremos libres.: Donde hay un máximo o un mínimo interior, el plano tangente es horizontal ⇒ ∇ f=0. Δ>0: las dos curvaturas tienen el mismo signo ⇒ es un extremo, y lo dice f_{xx}: positivo = mínimo (cuenco), negativo = máximo (cúpula). Con esto ya tienes lo importante de extremos: puntos críticos, hessiano y Lagrange."
}
]
},
{
"id": "t3-7",
"tema": "T3",
"title": "Derivadas parciales y diferenciabilidad",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Derivadas parciales y diferenciabilidad",
"sub": "Que existan las parciales no basta para que f sea diferenciable (ni siquiera continua).",
"d": 6,
"cap": "Sí basta que las parciales sean continuas .",
"say": "Vamos con derivadas parciales y diferenciabilidad. Que existan las parciales no basta para que f sea diferenciable (ni siquiera continua). Sí basta que las parciales sean continuas."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Parcial ∂ f/∂ x: deriva respecto a x tratando las demás variables como constantes. Mide la…",
"Gradiente: ∇ f=((∂ f)/(∂ x),(∂ f)/(∂ y))."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, parcial ∂ f/∂ x: deriva respecto a x tratando las demás variables como constantes. Mide la pendiente en la dirección del eje. Y por último, gradiente: ∇ f=((∂ f)/(∂ x),(∂ f)/(∂ y))."
},
{
"t": "text",
"head": "Qué te dice el gradiente",
"body": "Apunta en la dirección de máximo crecimiento , y su módulo es esa tasa.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Apunta en la dirección de máximo crecimiento, y su módulo es esa tasa. Es perpendicular a las curvas de nivel. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Que existan las parciales no basta para que f sea diferenciable (ni siquiera continua).",
"Parcial ∂ f/∂ x: deriva respecto a x tratando las demás variables como constantes. Mide…",
"Gradiente: ∇ f=((∂ f)/(∂ x),(∂ f)/(∂ y))."
],
"d": 7,
"say": "Repasemos. Que existan las parciales no basta para que f sea diferenciable (ni siquiera continua). Parcial ∂ f/∂ x: deriva respecto a x tratando las demás variables como constantes. Mide la pendiente en la dirección del eje. Con esto ya tienes lo importante de derivadas parciales y diferenciabilidad."
}
]
},
{
"id": "t3-8",
"tema": "T3",
"title": "Regla de la cadena",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Regla de la cadena",
"sub": "Dibuja el «árbol» de dependencias y suma un término por cada camino de la variable final hasta f.",
"d": 6,
"cap": "Dibuja el «árbol» de dependencias y suma un término por cada camino de la variable final hasta f.",
"say": "Vamos con regla de la cadena. Dibuja el «árbol» de dependencias y suma un término por cada camino de la variable final hasta f."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\frac{\\mathrm d}{\\mathrm dt}f\\big(x(t),y(t)\\big)=\\frac{\\partial f}{\\partial x}\\frac{\\mathrm dx}{\\mathrm dt}+\\frac{\\partial f}{\\partial y}\\frac{\\mathrm dy}{\\mathrm dt}"
],
"alt": "d/dtf(x(t),y(t))=(∂ f)/(∂ x)dx/dt+(∂ f)/(∂ y)dy/dt",
"note": "Dibuja el «árbol» de dependencias y suma un término por cada camino de la variable final hasta f.",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "end",
"items": [
"d/dtf(x(t),y(t))=(∂ f)/(∂ x)dx/dt+(∂ f)/(∂ y)dy/dt",
"Dibuja el «árbol» de dependencias y suma un término por cada camino de la variable…"
],
"d": 7,
"say": "Repasemos. Dibuja el «árbol» de dependencias y suma un término por cada camino de la variable final hasta f. Con esto ya tienes lo importante de regla de la cadena."
}
]
},
{
"id": "t3-9",
"tema": "T3",
"title": "Extremos",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Extremos",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con extremos."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Puntos críticos: ∇ f=0.",
"Hessiana H=f_{xx} f_{xy} f_{xy} f_{yy} y su determinante D=f_{xx}f_{yy}-f_{xy}^{2}.",
"D>0 y f_{xx}>0: mínimo . D>0 y f_{xx}<0: máximo . D<0: punto de silla . D=0: no se puede…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, puntos críticos: ∇ f=0. Después, hessiana H=f_{xx} f_{xy} f_{xy} f_{yy} y su determinante D=f_{xx}f_{yy}-f_{xy}^{2}. Y por último, D>0 y f_{xx}>0: mínimo. D>0 y f_{xx}<0: máximo. D<0: punto de silla. D=0: no se puede decidir con esto."
},
{
"t": "text",
"head": "Extremos condicionados: multiplicadores de Lagrange",
"body": "Para optimizar f con la restricción g=0, forma L=f-λ g.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Para optimizar f con la restricción g=0, forma L=f-λ g. Resuelve ∇ f=λ∇ g y g=0. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Puntos críticos: ∇ f=0.",
"Hessiana H=f_{xx} f_{xy} f_{xy} f_{yy} y su determinante D=f_{xx}f_{yy}-f_{xy}^{2}.",
"D>0 y f_{xx}>0: mínimo . D>0 y f_{xx}<0: máximo . D<0: punto de silla . D=0: no se…"
],
"d": 7,
"say": "Repasemos. Puntos críticos: ∇ f=0. Hessiana H=f_{xx} f_{xy} f_{xy} f_{yy} y su determinante D=f_{xx}f_{yy}-f_{xy}^{2}. Con esto ya tienes lo importante de extremos."
}
]
},
{
"id": "t3-11",
"tema": "T3",
"title": "Cómo se resuelve",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Parciales: deriva tratando lo demás como constante; en puntos conflictivos, usa la DEFINICIÓN…",
"Diferenciabilidad: si las parciales son continuas en un entorno, ya es diferenciable; si no…",
"Cadena: dibuja el árbol de dependencias y suma un producto por cada camino.",
"Extremos: resuelve ∇ f=0, calcula el hessiano en cada punto crítico y clasifica con Δ y f_{xx}."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, parciales: deriva tratando lo demás como constante; en puntos conflictivos, usa la DEFINICIÓN con el límite. Después, diferenciabilidad: si las parciales son continuas en un entorno, ya es diferenciable; si no, aplica la definición con el límite y acota en polares. Luego, cadena: dibuja el árbol de dependencias y suma un producto por cada camino. Y por último, extremos: resuelve ∇ f=0, calcula el hessiano en cada punto crítico y clasifica con Δ y f_{xx}."
},
{
"t": "text",
"head": "Cuidado",
"body": "Suponer que si existen las parciales la función es diferenciable (¡o continua!): es falso. Usar D_{v}f=∇ f·v sin normalizar v o sin comprobar la diferenciabilidad. Olvidar el signo menos en y'=-F_{x}/F_{y}.…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Suponer que si existen las parciales la función es diferenciable (¡o continua!): es falso. Usar D_{v}f=∇ f·v sin normalizar v o sin comprobar la diferenciabilidad."
},
{
"t": "end",
"items": [
"Parciales: deriva tratando lo demás como constante; en puntos conflictivos, usa la…",
"Diferenciabilidad: si las parciales son continuas en un entorno, ya es diferenciable…",
"Cadena: dibuja el árbol de dependencias y suma un producto por cada camino."
],
"d": 7,
"say": "Repasemos. Parciales: deriva tratando lo demás como constante; en puntos conflictivos, usa la DEFINICIÓN con el límite. Diferenciabilidad: si las parciales son continuas en un entorno, ya es diferenciable; si no, aplica la definición con el límite y acota en polares. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t3-12",
"tema": "T3",
"title": "Problema tipo",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Problema tipo",
"sub": "Enunciado (Examen Matemáticas II, parcial 1, abril 2021 + ejercicios de extremos) a) Para g(x,y)=(x,y,y^{2}) y…",
"d": 6,
"cap": "Enunciado (Examen Matemáticas II, parcial 1, abril 2021 + ejercicios de extremos) a) Para g(x,y)=(x,y,y^{2}) y f(x,y,z)=…, calcular la jacobiana de…",
"say": "Vamos con problema tipo. Enunciado (Examen Matemáticas II, parcial 1, abril 2021 + ejercicios de extremos) a) Para g(x,y)=(x,y,y^{2}) y f(x,y,z)=…, calcular la jacobiana de f° g por la regla de la cadena. b) Hallar y clasificar los extremos relativos de f(x,y)=x^{3}+y^{3}-3xy. ✓ Ver solución paso a paso a) La regla de la cadena en forma matricial es J_{f° g}(x,y)=J_{f}(g(x,y))· J_{g}(x,y), con J_{g}=1 0 0 1 0 2y (3×2) y J_{f}=(f_{x} f_{y} f_{z}) (1×3) ⇒ el producto es 1×2: J_{f° g}=(f_{x}, f_{y}+2yf_{z}) evaluado en (x,y,y^{2}). Es decir, (∂(f° g))/(∂ y)=f_{y}+2yf_{z}: hay dos caminos de y a f y se suman. b) f(x,y)=x^{3}+y^{3}-3xy."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021 + ejercicios de…",
"Es decir, (∂(f° g))/(∂ y)=f_{y}+2yf_{z}: hay dos caminos de y a f y se suman.…",
"Puntos críticos: f_{x}=3x^{2}-3y=0 y f_{y}=3y^{2}-3x=0 ⇒ y=x^{2} y…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Examen Matemáticas II, parcial 1, abril 2021 + ejercicios de extremos) a) Para g(x,y)=(x,y,y^{2}) y f(x,y,z)=…, calcular la jacobiana de f° g por la regla de la cadena. b) Hallar y clasificar los extremos relativos de f(x,y)=x^{3}+y^{3}-3xy. ✓ Ver solución paso a paso a) La regla de la cadena en forma matricial es J_{f° g}(x,y)=J_{f}(g(x,y))· J_{g}(x,y), con J_{g}=1 0 0 1 0 2y (3×2) y J_{f}=(f_{x} f_{y} f_{z}) (1×3) ⇒ el producto es 1×2: J_{f° g}=(f_{x}, f_{y}+2yf_{z}) evaluado en (x,y,y^{2}). La segunda: es decir, (∂(f° g))/(∂ y)=f_{y}+2yf_{z}: hay dos caminos de y a f y se suman. b) f(x,y)=x^{3}+y^{3}-3xy. Y la tercera: puntos críticos: f_{x}=3x^{2}-3y=0 y f_{y}=3y^{2}-3x=0 ⇒ y=x^{2} y x=y^{2}=x^{4} ⇒ x(x^{3}-1)=0 ⇒ (0,0) y (1,1).",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021 + ejercicios de extremos) a) Para…",
"Es decir, (∂(f° g))/(∂ y)=f_{y}+2yf_{z}: hay dos caminos de y a f y se suman. b)…",
"Puntos críticos: f_{x}=3x^{2}-3y=0 y f_{y}=3y^{2}-3x=0 ⇒ y=x^{2} y x=y^{2}=x^{4} ⇒…"
]
},
{
"t": "end",
"items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021 + ejercicios de extremos) a)…",
"Es decir, (∂(f° g))/(∂ y)=f_{y}+2yf_{z}: hay dos caminos de y a f y se suman. b)…",
"Puntos críticos: f_{x}=3x^{2}-3y=0 y f_{y}=3y^{2}-3x=0 ⇒ y=x^{2} y x=y^{2}=x^{4} ⇒…"
],
"d": 7,
"say": "Repasemos. Es decir, (∂(f° g))/(∂ y)=f_{y}+2yf_{z}: hay dos caminos de y a f y se suman. b) f(x,y)=x^{3}+y^{3}-3xy. Puntos críticos: f_{x}=3x^{2}-3y=0 y f_{y}=3y^{2}-3x=0 ⇒ y=x^{2} y x=y^{2}=x^{4} ⇒ x(x^{3}-1)=0 ⇒ (0,0) y (1,1). Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t4-1",
"tema": "T4",
"title": "La integral múltiple en 30 s",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "La integral múltiple en 30 s",
"sub": "Objetivo: Calcular integrales dobles y triples en recintos, cambiar el orden de integración, usar coordenadas polares…",
"d": 6,
"cap": "Objetivo: Calcular integrales dobles y triples en recintos, cambiar el orden de integración, usar coordenadas polares, cilíndricas y esféricas con su…",
"say": "En un minuto, lo esencial de la integral múltiple. Objetivo: Calcular integrales dobles y triples en recintos, cambiar el orden de integración, usar coordenadas polares, cilíndricas y esféricas con su jacobiano, y aplicarlas a áreas, volúmenes y centros de masa. Integral doble: sobre un recinto: si f es continua en un recinto básico, es integrable, y para f≥0 la integral es el volumen bajo la superficie."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Polares x=rcosθ, y=rsenθ ⇒ |J|=r: el dxdy se convierte en rdrdθ. Imprescindible con círculos…",
"Cilíndricas (r,θ,z) ⇒ |J|=r · esféricas x=ρsenφcosθ, y=ρsenφsenθ, z=ρcosφ ⇒ |J|=ρ^{2}senφ."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, polares x=rcosθ, y=rsenθ ⇒ |J|=r: el dxdy se convierte en rdrdθ. Imprescindible con círculos, coronas y con x^{2}+y^{2} en el integrando. Y por último, cilíndricas (r,θ,z) ⇒ |J|=r · esféricas x=ρsenφcosθ, y=ρsenφsenθ, z=ρcosφ ⇒ |J|=ρ^{2}senφ."
},
{
"t": "end",
"items": [
"Objetivo: Calcular integrales dobles y triples en recintos, cambiar el orden de…",
"Polares x=rcosθ, y=rsenθ ⇒ |J|=r: el dxdy se convierte en rdrdθ. Imprescindible con…",
"Cilíndricas (r,θ,z) ⇒ |J|=r · esféricas x=ρsenφcosθ, y=ρsenφsenθ, z=ρcosφ ⇒…"
],
"d": 7,
"say": "Repasemos. Polares x=rcosθ, y=rsenθ ⇒ |J|=r: el dxdy se convierte en rdrdθ. Imprescindible con círculos, coronas y con x^{2}+y^{2} en el integrando. Cilíndricas (r,θ,z) ⇒ |J|=r · esféricas x=ρsenφcosθ, y=ρsenφsenθ, z=ρcosφ ⇒ |J|=ρ^{2}senφ. Con esto ya tienes lo importante de la integral múltiple."
}
]
},
{
"id": "t4-2",
"tema": "T4",
"title": "Una integral doble es un «barrido»: primero una…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Una integral doble es un «barrido»: primero una rebanada…",
"sub": "iint_{Ω} fdA mide el volumen bajo la superficie z=f(x,y) sobre el recinto Ω (cuando f≥0).",
"d": 6,
"cap": "iint_{Ω} fdA mide el volumen bajo la superficie z=f(x,y) sobre el recinto Ω (cuando f≥0).",
"say": "Vamos con una integral doble es un «barrido»: primero una rebanada, luego todas. iint_{Ω} fdA mide el volumen bajo la superficie z=f(x,y) sobre el recinto Ω (cuando f≥0). La forma de calcularlo es la misma que usarías para medir el volumen de una barra de pan: cortas una rebanada, calculas su área, y luego sumas todas las rebanadas."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\iint_\\Omega f\\,dA=\\int_a^b\\left(\\int_{g_1(x)}^{g_2(x)}f(x,y)\\,dy\\right)dx."
],
"alt": "iint_{Ω} fdA=∫_{a}^{b}(∫_{g_{1}(x)}^{g_{2}(x)}f(x,y)dy)dx.",
"note": "iint_{Ω} fdA mide el volumen bajo la superficie z=f(x,y) sobre el recinto Ω (cuando f≥0).",
"d": 9,
"cap": "Eso es el teorema de Fubini .",
"say": "Ahora, la fórmula que tienes que dominar. Eso es el teorema de Fubini. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "mapa",
"head": "Una integral doble es un…",
"items": [
"La forma de calcularlo es la misma que usarías para medir el volumen de una…",
"Eso es el teorema de Fubini .",
"En la integral interior, x es una constante : se está moviendo sólo la y."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la forma de calcularlo es la misma que usarías para medir el volumen de una barra de pan: cortas una rebanada, calculas su área, y luego sumas todas las rebanadas. La segunda: eso es el teorema de Fubini. Y la tercera: en la integral interior, x es una constante : se está moviendo sólo la y.",
"_head": "En pocas ideas",
"_items": [
"La forma de calcularlo es la misma que usarías para medir el volumen de una barra de pan…",
"Eso es el teorema de Fubini .",
"En la integral interior, x es una constante : se está moviendo sólo la y."
]
},
{
"t": "end",
"items": [
"iint_{Ω} fdA=∫_{a}^{b}(∫_{g_{1}(x)}^{g_{2}(x)}f(x,y)dy)dx.",
"iint_{Ω} fdA mide el volumen bajo la superficie z=f(x,y) sobre el recinto Ω (cuando…",
"La forma de calcularlo es la misma que usarías para medir el volumen de una barra de…"
],
"d": 7,
"say": "Repasemos. iint_{Ω} fdA mide el volumen bajo la superficie z=f(x,y) sobre el recinto Ω (cuando f≥0). La forma de calcularlo es la misma que usarías para medir el volumen de una barra de pan: cortas una rebanada, calculas su área, y luego sumas todas las rebanadas. Con esto ya tienes lo importante de una integral doble es un «barrido»: primero una rebanada, luego todas."
}
]
},
{
"id": "t4-3",
"tema": "T4",
"title": "Cambiar el orden de integración: el truco que…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Cambiar el orden de integración: el truco que desbloquea…",
"sub": "A veces la integral interior no se puede calcular con primitivas elementales: e^{y^{2}}, seny/y, e^{x^{2}}...",
"d": 6,
"cap": "A veces la integral interior no se puede calcular con primitivas elementales: e^{y^{2}}, seny/y, e^{x^{2}}...",
"say": "Vamos con cambiar el orden de integración: el truco que desbloquea integrales imposibles. A veces la integral interior no se puede calcular con primitivas elementales: e^{y^{2}}, seny/y, e^{x^{2}}... Cuando eso pasa en un ejercicio, no es mala suerte: es la pista de que hay que cambiar el orden."
},
{
"t": "img",
"src": "reels-img/t4-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "La rebanada resaltada es la integral interior (con la otra variable congelada); la integral exterior las suma todas. Cambiar el orden es describir el…",
"say": "Mira esta figura del tema. La rebanada resaltada es la integral interior (con la otra variable congelada); la integral exterior las suma todas. Cambiar el orden es describir el mismo recinto con la rebanada girada."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\int_0^1\\!\\!\\int_0^y e^{y^2}dx\\,dy=\\int_0^1 y\\,e^{y^2}dy=\\left[\\tfrac12e^{y^2}\\right]_0^1=\\frac{e-1}{2}."
],
"alt": "∫_{0}^{1}∫_{0}^{y} e^{y^{2}}dxdy=∫_{0}^{1}…",
"note": "A veces la integral interior no se puede calcular con primitivas elementales: e^{y^{2}}, seny/y, e^{x^{2}}...",
"d": 9,
"cap": "Cuando eso pasa en un ejercicio, no es mala suerte: es la pista de que hay que cambiar el orden .",
"say": "Ahora, la fórmula que tienes que dominar. Al hacerlo aparece un factor que falta para que la integral se vuelva inmediata. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Dibuja el recinto a partir de los límites que te dan. Sin dibujo, el cambio de orden sale mal…",
"Identifica el rango total de la otra variable (mirando la proyección del recinto sobre su…",
"Para un valor genérico de esa variable, mira entre qué dos curvas se mueve la otra. Ésos son…",
"Comprueba si hay que partir el recinto: ocurre siempre que la «entrada» o la «salida» de las…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, dibuja el recinto a partir de los límites que te dan. Sin dibujo, el cambio de orden sale mal más de la mitad de las veces. Después, identifica el rango total de la otra variable (mirando la proyección del recinto sobre su eje). Ésos serán los nuevos límites exteriores, y son constantes. Luego, para un valor genérico de esa variable, mira entre qué dos curvas se mueve la otra. Ésos son los nuevos límites interiores. Y por último, comprueba si hay que partir el recinto: ocurre siempre que la «entrada» o la «salida» de las rebanadas cambia de curva a mitad del recorrido."
},
{
"t": "end",
"items": [
"∫_{0}^{1}∫_{0}^{y} e^{y^{2}}dxdy=∫_{0}^{1} ye^{y^{2}}dy=[1/2e^{y^{2}}]_{0}^{1}=(e-1)/2.",
"A veces la integral interior no se puede calcular con primitivas elementales…",
"Dibuja el recinto a partir de los límites que te dan. Sin dibujo, el cambio de orden…"
],
"d": 7,
"say": "Repasemos. A veces la integral interior no se puede calcular con primitivas elementales: e^{y^{2}}, seny/y, e^{x^{2}}... Dibuja el recinto a partir de los límites que te dan. Sin dibujo, el cambio de orden sale mal más de la mitad de las veces. Con esto ya tienes lo importante de cambiar el orden de integración: el truco que desbloquea integrales imposibles."
}
]
},
{
"id": "t4-4",
"tema": "T4",
"title": "Por qué el jacobiano es un factor de área (y de…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Por qué el jacobiano es un factor de área (y de dónde sale…",
"sub": "Cuando cambias de variables, el pequeño rectángulo dudv se transforma en un pequeño paralelogramo en el plano xy, y ese…",
"d": 6,
"cap": "Cuando cambias de variables, el pequeño rectángulo dudv se transforma en un pequeño paralelogramo en el plano xy, y ese paralelogramo no tiene la…",
"say": "Vamos con por qué el jacobiano es un factor de área (y de dónde sale la r de las polares). Cuando cambias de variables, el pequeño rectángulo dudv se transforma en un pequeño paralelogramo en el plano xy, y ese paralelogramo no tiene la misma área. En polares: x=rcosθ, y=rsenθ ⇒."
},
{
"t": "img",
"src": "reels-img/t4-4.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Una celda entre r y r+dr y entre θ y θ+dθ es casi un rectángulo de lados dr y r·dθ. Olvidar la r es el error más caro del tema.",
"say": "Mira esta figura del tema. Una celda entre r y r+dr y entre θ y θ+dθ es casi un rectángulo de lados dr y r·dθ. Olvidar la r es el error más caro del tema."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"dx\\,dy=\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|du\\,dv,\\qquad \\frac{\\partial(x,y)}{\\partial(u,v)}=\\begin{vmatrix}x_u&x_v\\\\y_u&y_v\\end{vmatrix}.",
"J=\\begin{vmatrix}\\cos\\theta&-r\\operatorname{sen}\\theta\\\\ \\operatorname{sen}\\theta&r\\cos\\theta\\end{vmatrix}=r\\cos^2\\theta+r\\operatorname{sen}^2\\theta=r."
],
"alt": "dxdy=|(∂(x,y))/(∂(u,v))|dudv, (∂(x,y))/(∂(u,v))=x_{u} x_{v}…",
"note": "En polares: x=rcosθ, y=rsenθ ⇒",
"d": 9,
"cap": "Las celdas de fuera son más grandes que las de dentro: por eso aparece la r.",
"say": "Ahora, la fórmula que tienes que dominar. Y se entiende sin cuentas: una celda polar entre los radios r y r+dr y los ángulos θ y θ+dθ es casi un rectángulo de lados dr y rdθ (el arco crece con el radio), luego su área es rdrdθ. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "mapa",
"head": "Por qué el jacobiano es un…",
"items": [
"Cuando cambias de variables, el pequeño rectángulo dudv se transforma en un…",
"Y se entiende sin cuentas: una celda polar entre los radios r y r+dr y los…",
"Las celdas de fuera son más grandes que las de dentro: por eso aparece la r."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: cuando cambias de variables, el pequeño rectángulo dudv se transforma en un pequeño paralelogramo en el plano xy, y ese paralelogramo no tiene la misma área. La segunda: Y se entiende sin cuentas: una celda polar entre los radios r y r+dr y los ángulos θ y θ+dθ es casi un rectángulo de lados dr y rdθ (el arco crece con el radio), luego su área es rdrdθ. Y la tercera: las celdas de fuera son más grandes que las de dentro: por eso aparece la r.",
"_head": "En pocas ideas",
"_items": [
"Cuando cambias de variables, el pequeño rectángulo dudv se transforma en un pequeño…",
"Y se entiende sin cuentas: una celda polar entre los radios r y r+dr y los ángulos θ y θ+dθ es…",
"Las celdas de fuera son más grandes que las de dentro: por eso aparece la r."
]
},
{
"t": "end",
"items": [
"dxdy=|(∂(x,y))/(∂(u,v))|dudv, (∂(x,y))/(∂(u,v))=x_{u} x_{v} y_{u} y_{v}.",
"Cuando cambias de variables, el pequeño rectángulo dudv se transforma en un pequeño…",
"Y se entiende sin cuentas: una celda polar entre los radios r y r+dr y los ángulos θ y…"
],
"d": 7,
"say": "Repasemos. Cuando cambias de variables, el pequeño rectángulo dudv se transforma en un pequeño paralelogramo en el plano xy, y ese paralelogramo no tiene la misma área. Y se entiende sin cuentas: una celda polar entre los radios r y r+dr y los ángulos θ y θ+dθ es casi un rectángulo de lados dr y rdθ (el arco crece con el radio), luego su área es rdrdθ. Con esto ya tienes lo importante de por qué el jacobiano es un factor de área (y de dónde sale la r de las polares)."
}
]
},
{
"id": "t4-5",
"tema": "T4",
"title": "Qué se pide de verdad: áreas, volúmenes, masas…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Qué se pide de verdad: áreas, volúmenes, masas y centros",
"sub": "Dos ahorros enormes por simetría.: (1) Si el recinto y la densidad son simétricos respecto de un eje, el centro de…",
"d": 6,
"cap": "Dos ahorros enormes por simetría.: (1) Si el recinto y la densidad son simétricos respecto de un eje, el centro de masas está en ese eje: no hace…",
"say": "Vamos con qué se pide de verdad: áreas, volúmenes, masas y centros. Dos ahorros enormes por simetría.: (1) Si el recinto y la densidad son simétricos respecto de un eje, el centro de masas está en ese eje: no hace falta calcular esa coordenada. (2) Si el integrando es impar respecto de una variable y el recinto es simétrico en ella, la integral es cero sin calcular nada (por ejemplo, iint_{x^{2}+y^{2}≤1}xdA=0)."
},
{
"t": "img",
"src": "reels-img/t4-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen."
},
{
"t": "mapa",
"head": "Qué se pide de verdad: áreas…",
"items": [
"Dos ahorros enormes por simetría.: (1) Si el recinto y la densidad son…",
"(2) Si el integrando es impar respecto de una variable y el recinto es…",
"Reconocerlo ahorra media hora de examen."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: dos ahorros enormes por simetría.: (1) Si el recinto y la densidad son simétricos respecto de un eje, el centro de masas está en ese eje: no hace falta calcular esa coordenada. La segunda: (2) Si el integrando es impar respecto de una variable y el recinto es simétrico en ella, la integral es cero sin calcular nada (por ejemplo, iint_{x^{2}+y^{2}≤1}xdA=0). Y la tercera: reconocerlo ahorra media hora de examen.",
"_head": "En pocas ideas",
"_items": [
"Dos ahorros enormes por simetría.: (1) Si el recinto y la densidad son simétricos respecto de…",
"(2) Si el integrando es impar respecto de una variable y el recinto es simétrico en ella, la…",
"Reconocerlo ahorra media hora de examen."
]
},
{
"t": "end",
"items": [
"Dos ahorros enormes por simetría.: (1) Si el recinto y la densidad son simétricos…",
"(2) Si el integrando es impar respecto de una variable y el recinto es simétrico en…",
"Reconocerlo ahorra media hora de examen."
],
"d": 7,
"say": "Repasemos. Dos ahorros enormes por simetría.: (1) Si el recinto y la densidad son simétricos respecto de un eje, el centro de masas está en ese eje: no hace falta calcular esa coordenada. (2) Si el integrando es impar respecto de una variable y el recinto es simétrico en ella, la integral es cero sin calcular nada (por ejemplo, iint_{x^{2}+y^{2}≤1}xdA=0). Con esto ya tienes lo importante de qué se pide de verdad: áreas, volúmenes, masas y centros."
}
]
},
{
"id": "t4-7",
"tema": "T4",
"title": "La integral doble como volumen",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "La integral doble como volumen",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con la integral doble como volumen."
},
{
"t": "img",
"src": "reels-img/t4-7.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Comprueba la formula en los casos conocidos: esfera completa, media esfera, un cuarto, cono con tapa esferica.",
"say": "Mira esta figura del tema. Comprueba la formula en los casos conocidos: esfera completa, media esfera, un cuarto, cono con tapa esferica."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\iint_Rf\\,\\mathrm dA=\\int_a^b\\left(\\int_{g_1(x)}^{g_2(x)}f(x,y)\\,\\mathrm dy\\right)\\mathrm dx",
"\\iint_Rf(x,y)\\,\\mathrm dA=\\text{volumen bajo la superficie }z=f(x,y)"
],
"alt": "iint_{R}fdA=∫_{a}^{b}(∫_{g_{1}(x)}^{g_{2}(x)}f(x,y)dy)dx",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Si f=1, la integral da el área de R.",
"Con densidad ρ, da la masa ; ponderada con x o y, el centro de masas."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, si f=1, la integral da el área de R. Y por último, con densidad ρ, da la masa; ponderada con x o y, el centro de masas."
},
{
"t": "text",
"head": "Cómo calcularla: Fubini",
"body": "Dibuja la región R y decide el orden de integración.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Dibuja la región R y decide el orden de integración. Si R={a≤ x≤ b, g_{1}(x)≤ y≤ g_{2}(x)}: Los límites interiores pueden depender de la variable exterior; los exteriores son números. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"iint_{R}fdA=∫_{a}^{b}(∫_{g_{1}(x)}^{g_{2}(x)}f(x,y)dy)dx",
"Si f=1, la integral da el área de R.",
"Con densidad ρ, da la masa ; ponderada con x o y, el centro de masas."
],
"d": 7,
"say": "Repasemos. Si f=1, la integral da el área de R. Con densidad ρ, da la masa; ponderada con x o y, el centro de masas. Con esto ya tienes lo importante de la integral doble como volumen."
}
]
},
{
"id": "t4-8",
"tema": "T4",
"title": "Cambio de variables y el jacobiano",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Cambio de variables y el jacobiano",
"sub": "Al cambiar de coordenadas hay que corregir el elemento de área por cuánto «estira» el cambio: el determinante jacobiano…",
"d": 6,
"cap": "Al cambiar de coordenadas hay que corregir el elemento de área por cuánto «estira» el cambio: el determinante jacobiano…",
"say": "Vamos con cambio de variables y el jacobiano. Al cambiar de coordenadas hay que corregir el elemento de área por cuánto «estira» el cambio: el determinante jacobiano."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\iint f\\,\\mathrm dx\\,\\mathrm dy=\\iint f\\,\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|\\mathrm du\\,\\mathrm dv"
],
"alt": "iint fdxdy=iint f|(∂(x,y))/(∂(u,v))|dudv",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Polares: x=rcosθ, y=rsinθ, dA=rdrdθ. Úsalas con círculos o expresiones en x^{2}+y^{2}.",
"Cilíndricas: dV=rdrdθdz.",
"Esféricas: dV=ρ^{2}sinφdρdφdθ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, polares: x=rcosθ, y=rsinθ, dA=rdrdθ. Úsalas con círculos o expresiones en x^{2}+y^{2}. Después, cilíndricas: dV=rdrdθdz. Y por último, esféricas: dV=ρ^{2}sinφdρdφdθ."
},
{
"t": "text",
"head": "Cuidado",
"body": "El factor r (o ρ^{2}sinφ) es lo que más se olvida.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. El factor r (o ρ^{2}sinφ) es lo que más se olvida."
},
{
"t": "end",
"items": [
"iint fdxdy=iint f|(∂(x,y))/(∂(u,v))|dudv",
"Al cambiar de coordenadas hay que corregir el elemento de área por cuánto «estira» el…",
"Polares: x=rcosθ, y=rsinθ, dA=rdrdθ. Úsalas con círculos o expresiones en x^{2}+y^{2}."
],
"d": 7,
"say": "Repasemos. Al cambiar de coordenadas hay que corregir el elemento de área por cuánto «estira» el cambio: el determinante jacobiano. Polares: x=rcosθ, y=rsinθ, dA=rdrdθ. Úsalas con círculos o expresiones en x^{2}+y^{2}. Con esto ya tienes lo importante de cambio de variables y el jacobiano."
}
]
},
{
"id": "t4-10",
"tema": "T4",
"title": "Cómo se resuelve",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Dibuja el recinto : sin el dibujo, los límites salen mal.",
"Decide el orden: si al integrar primero en y los límites son funciones sencillas, tipo I; si…",
"Si aparecen círculos o x^{2}+y^{2}, pasa a polares y no olvides el jacobiano r ; expresa el…",
"Para cambiar el orden: describe el recinto con la otra variable, partiéndolo si hace falta."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, dibuja el recinto : sin el dibujo, los límites salen mal. Después, decide el orden: si al integrar primero en y los límites son funciones sencillas, tipo I; si no, tipo II. Luego, si aparecen círculos o x^{2}+y^{2}, pasa a polares y no olvides el jacobiano r; expresa el recinto como θ∈[α,β], r∈[r_{1}(θ),r_{2}(θ)]. Y por último, para cambiar el orden: describe el recinto con la otra variable, partiéndolo si hace falta."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar el jacobiano r (polares) o ρ^{2}senφ (esféricas). Poner límites que dependen de la variable exterior en la integral exterior (los límites exteriores son SIEMPRE constantes). Cambiar el orden sin…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar el jacobiano r (polares) o ρ^{2}senφ (esféricas). Poner límites que dependen de la variable exterior en la integral exterior (los límites exteriores son SIEMPRE constantes)."
},
{
"t": "end",
"items": [
"Dibuja el recinto : sin el dibujo, los límites salen mal.",
"Decide el orden: si al integrar primero en y los límites son funciones sencillas, tipo…",
"Si aparecen círculos o x^{2}+y^{2}, pasa a polares y no olvides el jacobiano r …"
],
"d": 7,
"say": "Repasemos. Dibuja el recinto : sin el dibujo, los límites salen mal. Decide el orden: si al integrar primero en y los límites son funciones sencillas, tipo I; si no, tipo II. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t4-11",
"tema": "T4",
"title": "Problema tipo",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Problema tipo",
"sub": "Enunciado (Tipo examen, hoja de integral múltiple) a) Calcular ∫_{0}^{1}∫_{x}^{1}e^{y^{2}}dydx cambiando el orden de…",
"d": 6,
"cap": "Enunciado (Tipo examen, hoja de integral múltiple) a) Calcular ∫_{0}^{1}∫_{x}^{1}e^{y^{2}}dydx cambiando el orden de integración. b) Calcular…",
"say": "Vamos con problema tipo. Enunciado (Tipo examen, hoja de integral múltiple) a) Calcular ∫_{0}^{1}∫_{x}^{1}e^{y^{2}}dydx cambiando el orden de integración. b) Calcular iint_{D}(x^{2}+y^{2})dA donde D es la corona 1≤ x^{2}+y^{2}≤4. ✓ Ver solución paso a paso a) Tal como está no se puede: e^{y^{2}} no tiene primitiva elemental. El recinto es 0≤ x≤1, x≤ y≤1: el triángulo de vértices (0,0), (0,1) y (1,1), el que queda por encima de la diagonal."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Tipo examen, hoja de integral múltiple) a) Calcular…",
"El recinto es 0≤ x≤1, x≤ y≤1: el triángulo de vértices (0,0), (0,1) y (1,1), el…",
"Descrito del otro modo: 0≤ y≤1, 0≤ x≤ y ⇒…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Tipo examen, hoja de integral múltiple) a) Calcular ∫_{0}^{1}∫_{x}^{1}e^{y^{2}}dydx cambiando el orden de integración. b) Calcular iint_{D}(x^{2}+y^{2})dA donde D es la corona 1≤ x^{2}+y^{2}≤4. ✓ Ver solución paso a paso a) Tal como está no se puede: e^{y^{2}} no tiene primitiva elemental. La segunda: el recinto es 0≤ x≤1, x≤ y≤1: el triángulo de vértices (0,0), (0,1) y (1,1), el que queda por encima de la diagonal. Y la tercera: descrito del otro modo: 0≤ y≤1, 0≤ x≤ y ⇒ ∫_{0}^{1}∫_{0}^{y}e^{y^{2}}dxdy=∫_{0}^{1}e^{y^{2}}[x]_{0}^{y} dy=∫_{0}^{1}ye^{y^{2}}dy=[1/2e^{y^{2}}]_{0}^{1}=(e-1)/2≈0,8591.",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Tipo examen, hoja de integral múltiple) a) Calcular ∫_{0}^{1}∫_{x}^{1}e^{y^{2}}dydx…",
"El recinto es 0≤ x≤1, x≤ y≤1: el triángulo de vértices (0,0), (0,1) y (1,1), el que queda por…",
"Descrito del otro modo: 0≤ y≤1, 0≤ x≤ y ⇒…"
]
},
{
"t": "end",
"items": [
"Enunciado (Tipo examen, hoja de integral múltiple) a) Calcular…",
"El recinto es 0≤ x≤1, x≤ y≤1: el triángulo de vértices (0,0), (0,1) y (1,1), el que…",
"Descrito del otro modo: 0≤ y≤1, 0≤ x≤ y ⇒…"
],
"d": 7,
"say": "Repasemos. El recinto es 0≤ x≤1, x≤ y≤1: el triángulo de vértices (0,0), (0,1) y (1,1), el que queda por encima de la diagonal. Descrito del otro modo: 0≤ y≤1, 0≤ x≤ y ⇒ ∫_{0}^{1}∫_{0}^{y}e^{y^{2}}dxdy=∫_{0}^{1}e^{y^{2}}[x]_{0}^{y} dy=∫_{0}^{1}ye^{y^{2}}dy=[1/2e^{y^{2}}]_{0}^{1}=(e-1)/2≈0,8591. Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t5-1",
"tema": "T5",
"title": "Ecuaciones diferenciales ordinarias en 30 s",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Ecuaciones diferenciales ordinarias en 30 s",
"sub": "Objetivo: Clasificar una EDO, resolver las de primer orden (separables, homogéneas, exactas, lineales y de Bernoulli) y…",
"d": 6,
"cap": "Objetivo: Clasificar una EDO, resolver las de primer orden (separables, homogéneas, exactas, lineales y de Bernoulli) y las lineales de segundo orden…",
"say": "En un minuto, lo esencial de ecuaciones diferenciales ordinarias. Objetivo: Clasificar una EDO, resolver las de primer orden (separables, homogéneas, exactas, lineales y de Bernoulli) y las lineales de segundo orden con coeficientes constantes, y plantear problemas de valor inicial. Una EDO relaciona una función con sus derivadas; su orden es el de la derivada más alta."
},
{
"t": "img",
"src": "reels-img/t5-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Variables separables y'=f(x)g(y): se separa dy/(g(y))=f(x)dx y se integran los dos lados.",
"Homogéneas y'=F(y/x) (todos los términos del mismo grado): cambio u=y/x ⇒ y=ux, y'=u+xu', y…",
"Exactas Mdx+Ndy=0 con M_{y}=N_{x}: existe U con U_{x}=M, U_{y}=N y la solución es U(x,y)=C. Si…",
"Lineales y'+P(x)y=Q(x): factor integrante μ=e^{∫ Pdx} ⇒ y=1/μ(∫μ Qdx+C)."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, variables separables y'=f(x)g(y): se separa dy/(g(y))=f(x)dx y se integran los dos lados. Después, homogéneas y'=F(y/x) (todos los términos del mismo grado): cambio u=y/x ⇒ y=ux, y'=u+xu', y queda separable. Luego, exactas Mdx+Ndy=0 con M_{y}=N_{x}: existe U con U_{x}=M, U_{y}=N y la solución es U(x,y)=C. Si no es exacta, a veces hay un factor integrante μ(x) o μ(y). Y por último, lineales y'+P(x)y=Q(x): factor integrante μ=e^{∫ Pdx} ⇒ y=1/μ(∫μ Qdx+C)."
},
{
"t": "end",
"items": [
"Objetivo: Clasificar una EDO, resolver las de primer orden (separables, homogéneas…",
"Variables separables y'=f(x)g(y): se separa dy/(g(y))=f(x)dx y se integran los dos…",
"Homogéneas y'=F(y/x) (todos los términos del mismo grado): cambio u=y/x ⇒ y=ux…"
],
"d": 7,
"say": "Repasemos. Variables separables y'=f(x)g(y): se separa dy/(g(y))=f(x)dx y se integran los dos lados. Homogéneas y'=F(y/x) (todos los términos del mismo grado): cambio u=y/x ⇒ y=ux, y'=u+xu', y queda separable. Con esto ya tienes lo importante de ecuaciones diferenciales ordinarias."
}
]
},
{
"id": "t5-2",
"tema": "T5",
"title": "Qué es resolver una ecuación diferencial",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Qué es resolver una ecuación diferencial",
"sub": "En una ecuación normal la incógnita es un número : x^{2}-5x+6=0 tiene por solución 2 y 3.",
"d": 6,
"cap": "En una ecuación normal la incógnita es un número : x^{2}-5x+6=0 tiene por solución 2 y 3.",
"say": "Vamos con qué es resolver una ecuación diferencial. En una ecuación normal la incógnita es un número : x^{2}-5x+6=0 tiene por solución 2 y 3. En una ecuación diferencial la incógnita es una función, y la ecuación relaciona esa función con sus derivadas."
},
{
"t": "mapa",
"head": "Qué es resolver una ecuación…",
"items": [
"En una ecuación normal la incógnita es un número : x^{2}-5x+6=0 tiene por…",
"En una ecuación diferencial la incógnita es una función , y la ecuación…",
"Resolverla es encontrar todas las funciones que la cumplen."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: en una ecuación normal la incógnita es un número : x^{2}-5x+6=0 tiene por solución 2 y 3. La segunda: en una ecuación diferencial la incógnita es una función, y la ecuación relaciona esa función con sus derivadas. Y la tercera: resolverla es encontrar todas las funciones que la cumplen.",
"_head": "En pocas ideas",
"_items": [
"En una ecuación normal la incógnita es un número : x^{2}-5x+6=0 tiene por solución 2 y 3.",
"En una ecuación diferencial la incógnita es una función , y la ecuación relaciona esa función…",
"Resolverla es encontrar todas las funciones que la cumplen."
]
},
{
"t": "end",
"items": [
"En una ecuación normal la incógnita es un número : x^{2}-5x+6=0 tiene por solución 2 y…",
"En una ecuación diferencial la incógnita es una función , y la ecuación relaciona esa…",
"Resolverla es encontrar todas las funciones que la cumplen."
],
"d": 7,
"say": "Repasemos. En una ecuación normal la incógnita es un número : x^{2}-5x+6=0 tiene por solución 2 y 3. En una ecuación diferencial la incógnita es una función, y la ecuación relaciona esa función con sus derivadas. Con esto ya tienes lo importante de qué es resolver una ecuación diferencial."
}
]
},
{
"id": "t5-3",
"tema": "T5",
"title": "Primer orden: reconocer el tipo antes de…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Primer orden: reconocer el tipo antes de calcular",
"sub": "Las cinco familias que se piden, en el orden en el que conviene comprobarlas.",
"d": 6,
"cap": "Las cinco familias que se piden, en el orden en el que conviene comprobarlas.",
"say": "Vamos con primer orden: reconocer el tipo antes de calcular. Las cinco familias que se piden, en el orden en el que conviene comprobarlas. Pierde treinta segundos clasificando y ganarás veinte minutos."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Separables y'=f(x)g(y): ¿puedo dejar todo lo de y a un lado y todo lo de x al otro? Entonces…",
"Homogéneas : todos los términos tienen el mismo grado total , de modo que y' depende sólo del…",
"Exactas Mdx+Ndy=0 con (∂ M)/(∂ y)=(∂ N)/(∂ x): existe un «potencial» U con U_{x}=M, U_{y}=N, y…",
"Lineales y'+P(x)y=Q(x): la y y la y' aparecen en grado 1 y sin multiplicarse entre sí. Factor…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, separables y'=f(x)g(y): ¿puedo dejar todo lo de y a un lado y todo lo de x al otro? Entonces ∫dy/(g(y))=∫ f(x)dx. Es el caso más fácil: pruébalo siempre primero. Después, homogéneas : todos los términos tienen el mismo grado total, de modo que y' depende sólo del cociente y/x. El cambio u=y/x (es decir y=ux, y'=u+xu') la convierte en separable. Truco para detectarlas: sustituye x→ tx, y→ ty; si la expresión de y' no cambia, es homogénea. Luego, exactas Mdx+Ndy=0 con (∂ M)/(∂ y)=(∂ N)/(∂ x): existe un «potencial» U con U_{x}=M, U_{y}=N, y la solución es U(x,y)=C. Comprobar la igualdad de las parciales cruzadas cuesta diez segundos. Y por último, lineales y'+P(x)y=Q(x): la y y la y' aparecen en grado 1 y sin multiplicarse entre sí. Factor integrante μ=e^{∫ Pdx}; al multiplicar, el lado izquierdo se convierte exactamente en (μ y)' y sólo hay que integrar."
},
{
"t": "end",
"items": [
"Las cinco familias que se piden, en el orden en el que conviene comprobarlas.",
"Separables y'=f(x)g(y): ¿puedo dejar todo lo de y a un lado y todo lo de x al otro?…",
"Homogéneas : todos los términos tienen el mismo grado total , de modo que y' depende…"
],
"d": 7,
"say": "Repasemos. Las cinco familias que se piden, en el orden en el que conviene comprobarlas. Separables y'=f(x)g(y): ¿puedo dejar todo lo de y a un lado y todo lo de x al otro? Entonces ∫dy/(g(y))=∫ f(x)dx. Es el caso más fácil: pruébalo siempre primero. Con esto ya tienes lo importante de primer orden: reconocer el tipo antes de calcular."
}
]
},
{
"id": "t5-4",
"tema": "T5",
"title": "Segundo orden lineal: la estructura y = y_h +…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Segundo orden lineal: la estructura y = y_h + y_p",
"sub": "Para a y''+b y'+c y=g(x) la solución tiene dos piezas : la general de la homogénea (g=0) más una cualquiera de la…",
"d": 6,
"cap": "Para a y''+b y'+c y=g(x) la solución tiene dos piezas : la general de la homogénea (g=0) más una cualquiera de la completa.",
"say": "Vamos con segundo orden lineal: la estructura y = y_h + y_p. Para a y''+b y'+c y=g(x) la solución tiene dos piezas : la general de la homogénea (g=0) más una cualquiera de la completa. La razón es puro álgebra lineal: la diferencia de dos soluciones de la completa resuelve la homogénea."
},
{
"t": "img",
"src": "reels-img/t5-4.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Baja el amortiguamiento a cero con la excitacion a la frecuencia propia y veras crecer la resonancia.",
"say": "Mira esta figura del tema. Baja el amortiguamiento a cero con la excitacion a la frecuencia propia y veras crecer la resonancia."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Dos raíces reales distintas: y_{h}=C_{1}e^{λ_{1}x}+C_{2}e^{λ_{2}x}.",
"Raíz doble: y_{h}=(C_{1}+C_{2}x)e^{λ x} (hace falta la x para tener dos soluciones…",
"Complejas λ=α±β i: y_{h}=e^{α x}(C_{1}cosβ x+C_{2}senβ x). La parte real α controla si la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, dos raíces reales distintas: y_{h}=C_{1}e^{λ_{1}x}+C_{2}e^{λ_{2}x}. Después, raíz doble: y_{h}=(C_{1}+C_{2}x)e^{λ x} (hace falta la x para tener dos soluciones independientes). Y por último, complejas λ=α±β i: y_{h}=e^{α x}(C_{1}cosβ x+C_{2}senβ x). La parte real α controla si la amplitud crece o decae; la imaginaria β, la frecuencia de oscilación."
},
{
"t": "end",
"items": [
"Para a y''+b y'+c y=g(x) la solución tiene dos piezas : la general de la homogénea…",
"Dos raíces reales distintas: y_{h}=C_{1}e^{λ_{1}x}+C_{2}e^{λ_{2}x}.",
"Raíz doble: y_{h}=(C_{1}+C_{2}x)e^{λ x} (hace falta la x para tener dos soluciones…"
],
"d": 7,
"say": "Repasemos. Para a y''+b y'+c y=g(x) la solución tiene dos piezas : la general de la homogénea (g=0) más una cualquiera de la completa. Dos raíces reales distintas: y_{h}=C_{1}e^{λ_{1}x}+C_{2}e^{λ_{2}x}. Con esto ya tienes lo importante de segundo orden lineal: la estructura y = y_h + y_p."
}
]
},
{
"id": "t5-5",
"tema": "T5",
"title": "Lo que la ecuación dice del sistema físico",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Lo que la ecuación dice del sistema físico",
"sub": "En my''+cy'+ky=F(t) el discriminante del polinomio característico no es un detalle algebraico : es el régimen de…",
"d": 6,
"cap": "En my''+cy'+ky=F(t) el discriminante del polinomio característico no es un detalle algebraico : es el régimen de funcionamiento del sistema.",
"say": "Vamos con lo que la ecuación dice del sistema físico. En my''+cy'+ky=F(t) el discriminante del polinomio característico no es un detalle algebraico : es el régimen de funcionamiento del sistema. Resonancia, vista desde la matemática.: Si fuerzas el sistema sin amortiguamiento a su propia frecuencia (y''+ω_{0}^{2}y=senω_{0} x), el ensayo Acos+Bsen coincide con la homogénea y hay que multiplicar por x."
},
{
"t": "img",
"src": "reels-img/t5-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Según el signo de c² − 4mk el polinomio característico da raíces complejas, dobles o reales: oscilación decreciente, retorno crítico o retorno lento…",
"say": "Mira esta figura del tema. Según el signo de c² − 4mk el polinomio característico da raíces complejas, dobles o reales: oscilación decreciente, retorno crítico o retorno lento sin oscilar."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"c^{2}>4mk ⇒ dos raíces reales negativas ⇒ sobreamortiguado : vuelve al reposo sin oscilar…",
"c^{2}=4mk ⇒ raíz doble ⇒ amortiguamiento crítico : el retorno más rápido posible sin…",
"c^{2}<4mk ⇒ raíces complejas α±β i con α=-c/2m<0 ⇒ subamortiguado : oscila con envolvente…",
"c=0 y F=0 ⇒ λ=± i√(k/m) ⇒ oscilador armónico puro de frecuencia ω_{0}=√(k/m)."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, c^{2}>4mk ⇒ dos raíces reales negativas ⇒ sobreamortiguado : vuelve al reposo sin oscilar, lentamente (una puerta con cierrapuertas duro). Después, c^{2}=4mk ⇒ raíz doble ⇒ amortiguamiento crítico : el retorno más rápido posible sin oscilación. Es el que se busca al diseñar amortiguadores e instrumentos de medida. Luego, c^{2}<4mk ⇒ raíces complejas α±β i con α=-c/2m<0 ⇒ subamortiguado : oscila con envolvente e^{-ct/(2m)} que decae. Y por último, c=0 y F=0 ⇒ λ=± i√(k/m) ⇒ oscilador armónico puro de frecuencia ω_{0}=√(k/m)."
},
{
"t": "end",
"items": [
"En my''+cy'+ky=F(t) el discriminante del polinomio característico no es un detalle…",
"c^{2}>4mk ⇒ dos raíces reales negativas ⇒ sobreamortiguado : vuelve al reposo sin…",
"c^{2}=4mk ⇒ raíz doble ⇒ amortiguamiento crítico : el retorno más rápido posible sin…"
],
"d": 7,
"say": "Repasemos. En my''+cy'+ky=F(t) el discriminante del polinomio característico no es un detalle algebraico : es el régimen de funcionamiento del sistema. c^{2}>4mk ⇒ dos raíces reales negativas ⇒ sobreamortiguado : vuelve al reposo sin oscilar, lentamente (una puerta con cierrapuertas duro). Con esto ya tienes lo importante de lo que la ecuación dice del sistema físico."
}
]
},
{
"id": "t5-8",
"tema": "T5",
"title": "Primer orden: cómo reconocer el tipo",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Primer orden: cómo reconocer el tipo",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con primer orden: cómo reconocer el tipo."
},
{
"t": "img",
"src": "reels-img/t5-8.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Sube el paso: se escribe la ecuación característica, se obtienen las raíces, se fijan C₁ y C₂ con las condiciones iniciales y la curva final se…",
"say": "Mira esta figura del tema. Sube el paso: se escribe la ecuación característica, se obtienen las raíces, se fijan C₁ y C₂ con las condiciones iniciales y la curva final se comprueba en t = 0."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"y=\\frac1{\\mu}\\left(\\int\\mu q\\,\\mathrm dx+C\\right)"
],
"alt": "y=1/μ(∫μ qdx+C)",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que y=1/μ(∫μ qdx+C). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Variables separables: y'=f(x)g(y). Se separa y se integra: ∫dy/(g(y))=∫ f(x)dx.",
"Lineal: y'+p(x)y=q(x). Se multiplica por el factor integrante μ=e^{∫ pdx}, que deja (μ y)'=μ q.",
"Exacta: Mdx+Ndy=0 con ∂ M/∂ y=∂ N/∂ x. Existe una función F con F= cte.",
"Homogénea: el cambio y=ux la convierte en separable."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, variables separables: y'=f(x)g(y). Se separa y se integra: ∫dy/(g(y))=∫ f(x)dx. Después, lineal: y'+p(x)y=q(x). Se multiplica por el factor integrante μ=e^{∫ pdx}, que deja (μ y)'=μ q. Luego, exacta: Mdx+Ndy=0 con ∂ M/∂ y=∂ N/∂ x. Existe una función F con F= cte. Y por último, homogénea: el cambio y=ux la convierte en separable."
},
{
"t": "text",
"head": "Lineal de primer orden, paso a paso",
"body": "Escribe la ecuación como y'+p(x)y=q(x).",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Escribe la ecuación como y'+p(x)y=q(x). Calcula μ(x)=e^{∫ p(x)dx}. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"y=1/μ(∫μ qdx+C)",
"Variables separables: y'=f(x)g(y). Se separa y se integra: ∫dy/(g(y))=∫ f(x)dx.",
"Lineal: y'+p(x)y=q(x). Se multiplica por el factor integrante μ=e^{∫ pdx}, que deja (μ…"
],
"d": 7,
"say": "Repasemos. Variables separables: y'=f(x)g(y). Se separa y se integra: ∫dy/(g(y))=∫ f(x)dx. Lineal: y'+p(x)y=q(x). Se multiplica por el factor integrante μ=e^{∫ pdx}, que deja (μ y)'=μ q. Con esto ya tienes lo importante de primer orden: cómo reconocer el tipo."
}
]
},
{
"id": "t5-9",
"tema": "T5",
"title": "Segundo orden lineal con coeficientes constantes",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Segundo orden lineal con coeficientes constantes",
"sub": "Solución general = solución de la homogénea + una solución particular .",
"d": 6,
"cap": "Solución general = solución de la homogénea + una solución particular .",
"say": "Vamos con segundo orden lineal con coeficientes constantes. Solución general = solución de la homogénea + una solución particular."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"ay''+by'+cy=f(x)"
],
"alt": "ay''+by'+cy=f(x)",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que ay''+by'+cy=f(x). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Dos raíces reales distintas: y=C_{1}e^{r_{1}x}+C_{2}e^{r_{2}x}.",
"Raíz doble: y=(C_{1}+C_{2}x)e^{rx}.",
"Complejas α±β i: y=e^{α x}(C_{1}cosβ x+C_{2}sinβ x)."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, dos raíces reales distintas: y=C_{1}e^{r_{1}x}+C_{2}e^{r_{2}x}. Después, raíz doble: y=(C_{1}+C_{2}x)e^{rx}. Y por último, complejas α±β i: y=e^{α x}(C_{1}cosβ x+C_{2}sinβ x)."
},
{
"t": "text",
"head": "Solución particular: coeficientes indeterminados",
"body": "Si f es un polinomio, prueba un polinomio del mismo grado.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Si f es un polinomio, prueba un polinomio del mismo grado. Si f=e^{kx}, prueba Ae^{kx}. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"ay''+by'+cy=f(x)",
"Solución general = solución de la homogénea + una solución particular .",
"Dos raíces reales distintas: y=C_{1}e^{r_{1}x}+C_{2}e^{r_{2}x}."
],
"d": 7,
"say": "Repasemos. Solución general = solución de la homogénea + una solución particular. Dos raíces reales distintas: y=C_{1}e^{r_{1}x}+C_{2}e^{r_{2}x}. Con esto ya tienes lo importante de segundo orden lineal con coeficientes constantes."
}
]
},
{
"id": "t5-11",
"tema": "T5",
"title": "Cómo se resuelve",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Clasifica : ¿se separan las variables? ¿es homogénea (mismo grado)? ¿cumple M_{y}=N_{x}?…",
"Aplica el método correspondiente y no olvides la constante.",
"Si hay condición inicial, sustitúyela AL FINAL para hallar C.",
"En las de segundo orden: resuelve el polinomio característico, escribe y_{h}, ensaya y_{p}…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, clasifica : ¿se separan las variables? ¿es homogénea (mismo grado)? ¿cumple M_{y}=N_{x}? ¿tiene la forma y'+Py=Q? ¿hay y^{n} a la derecha (Bernoulli)? Después, aplica el método correspondiente y no olvides la constante. Luego, si hay condición inicial, sustitúyela AL FINAL para hallar C. Y por último, en las de segundo orden: resuelve el polinomio característico, escribe y_{h}, ensaya y_{p} (multiplicando por x si hace falta) y suma."
},
{
"t": "text",
"head": "Cuidado",
"body": "Perder la constante de integración o ponerla sólo en un lado. Olvidar multiplicar por x el ensayo de y_{p} cuando coincide con una solución de la homogénea. Confundir homogénea (grado) con lineal homogénea…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Perder la constante de integración o ponerla sólo en un lado. Olvidar multiplicar por x el ensayo de y_{p} cuando coincide con una solución de la homogénea."
},
{
"t": "end",
"items": [
"Clasifica : ¿se separan las variables? ¿es homogénea (mismo grado)? ¿cumple…",
"Aplica el método correspondiente y no olvides la constante.",
"Si hay condición inicial, sustitúyela AL FINAL para hallar C."
],
"d": 7,
"say": "Repasemos. Clasifica : ¿se separan las variables? ¿es homogénea (mismo grado)? ¿cumple M_{y}=N_{x}? ¿tiene la forma y'+Py=Q? ¿hay y^{n} a la derecha (Bernoulli)? Aplica el método correspondiente y no olvides la constante. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t5-12",
"tema": "T5",
"title": "Resolver un problema de valor inicial paso a…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Resolver un problema de valor inicial paso a paso",
"sub": "Para una EDO lineal de segundo orden con coeficientes constantes, el método es fijo: la ecuación característica da la…",
"d": 6,
"cap": "Para una EDO lineal de segundo orden con coeficientes constantes, el método es fijo: la ecuación característica da la solución general, y las…",
"say": "Vamos con resolver un problema de valor inicial paso a paso. Para una EDO lineal de segundo orden con coeficientes constantes, el método es fijo: la ecuación característica da la solución general, y las condiciones iniciales dan las constantes."
},
{
"t": "img",
"src": "reels-img/t5-12.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Las rayitas son el campo de direcciones; las curvas, las soluciones que lo «peinan». La solución general es toda la familia; el problema de valor…",
"say": "Mira esta figura del tema. Las rayitas son el campo de direcciones; las curvas, las soluciones que lo «peinan». La solución general es toda la familia; el problema de valor inicial elige una."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar derivar la solución al imponer y′(0): la segunda condición usa la derivada. Confundir raíces reales distintas con raíz doble, que da t·e^(rt) en lugar de dos exponenciales. No comprobar las dos…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar derivar la solución al imponer y′(0): la segunda condición usa la derivada. Confundir raíces reales distintas con raíz doble, que da t·e^(rt) en lugar de dos exponenciales."
},
{
"t": "end",
"items": [
"Para una EDO lineal de segundo orden con coeficientes constantes, el método es fijo: la…"
],
"d": 7,
"say": "Repasemos. Para una EDO lineal de segundo orden con coeficientes constantes, el método es fijo: la ecuación característica da la solución general, y las condiciones iniciales dan las constantes. Con esto ya tienes lo importante de resolver un problema de valor inicial paso a paso."
}
]
},
{
"id": "t5-13",
"tema": "T5",
"title": "Problema tipo",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Problema tipo",
"sub": "Enunciado (Tipo examen) a) Resolver y'-2y/x=x^{2} con y(1)=0. b) Resolver y''-3y'+2y=4e^{2x}. ✓ Ver solución paso a…",
"d": 6,
"cap": "Enunciado (Tipo examen) a) Resolver y'-2y/x=x^{2} con y(1)=0. b) Resolver y''-3y'+2y=4e^{2x}. ✓ Ver solución paso a paso a) Es lineal con P=-2/x y…",
"say": "Vamos con problema tipo. Enunciado (Tipo examen) a) Resolver y'-2y/x=x^{2} con y(1)=0. b) Resolver y''-3y'+2y=4e^{2x}. ✓ Ver solución paso a paso a) Es lineal con P=-2/x y Q=x^{2}. Factor integrante: μ=e^{∫-2/xdx}=e^{-2ln x}=x^{-2}."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Tipo examen) a) Resolver y'-2y/x=x^{2} con y(1)=0. b) Resolver…",
"Factor integrante: μ=e^{∫-2/xdx}=e^{-2ln x}=x^{-2}.",
"(x^{-2}y)'=x^{-2}x^{2}=1 ⇒ x^{-2}y=x+C ⇒ y=x^{3}+Cx^{2}."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Tipo examen) a) Resolver y'-2y/x=x^{2} con y(1)=0. b) Resolver y''-3y'+2y=4e^{2x}. ✓ Ver solución paso a paso a) Es lineal con P=-2/x y Q=x^{2}. La segunda: factor integrante: μ=e^{∫-2/xdx}=e^{-2ln x}=x^{-2}. Y la tercera: (x^{-2}y)'=x^{-2}x^{2}=1 ⇒ x^{-2}y=x+C ⇒ y=x^{3}+Cx^{2}.",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Tipo examen) a) Resolver y'-2y/x=x^{2} con y(1)=0. b) Resolver y''-3y'+2y=4e^{2x}.…",
"Factor integrante: μ=e^{∫-2/xdx}=e^{-2ln x}=x^{-2}.",
"(x^{-2}y)'=x^{-2}x^{2}=1 ⇒ x^{-2}y=x+C ⇒ y=x^{3}+Cx^{2}."
]
},
{
"t": "end",
"items": [
"Enunciado (Tipo examen) a) Resolver y'-2y/x=x^{2} con y(1)=0. b) Resolver…",
"Factor integrante: μ=e^{∫-2/xdx}=e^{-2ln x}=x^{-2}.",
"(x^{-2}y)'=x^{-2}x^{2}=1 ⇒ x^{-2}y=x+C ⇒ y=x^{3}+Cx^{2}."
],
"d": 7,
"say": "Repasemos. Enunciado (Tipo examen) a) Resolver y'-2y/x=x^{2} con y(1)=0. b) Resolver y''-3y'+2y=4e^{2x}. ✓ Ver solución paso a paso a) Es lineal con P=-2/x y Q=x^{2}. Factor integrante: μ=e^{∫-2/xdx}=e^{-2ln x}=x^{-2}. Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t5-14",
"tema": "T5",
"title": "EDO lineal de primer orden con condición inicial",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "EDO lineal de primer orden con condición inicial",
"sub": "Se suman la solución homogénea y una particular y se ajusta la constante con la condición inicial.",
"d": 6,
"cap": "Se suman la solución homogénea y una particular y se ajusta la constante con la condición inicial.",
"say": "Vamos con EDO lineal de primer orden con condición inicial. Se suman la solución homogénea y una particular y se ajusta la constante con la condición inicial. Vídeos para aprender y practicar."
},
{
"t": "img",
"src": "reels-img/t5-14.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Sube el paso: homogénea, particular, general y condición inicial.",
"say": "Mira esta figura del tema. Sube el paso: homogénea, particular, general y condición inicial."
},
{
"t": "mapa",
"head": "EDO lineal de primer orden con…",
"items": [
"Se suman la solución homogénea y una particular y se ajusta la constante con la…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: se suman la solución homogénea y una particular y se ajusta la constante con la condición inicial. La segunda: vídeos para aprender y practicar. Y la tercera: vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios parecidos paso a paso.",
"_head": "En pocas ideas",
"_items": [
"Se suman la solución homogénea y una particular y se ajusta la constante con la condición…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios…"
]
},
{
"t": "end",
"items": [
"Se suman la solución homogénea y una particular y se ajusta la constante con la…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 7,
"say": "Repasemos. Se suman la solución homogénea y una particular y se ajusta la constante con la condición inicial. Vídeos para aprender y practicar. Con esto ya tienes lo importante de EDO lineal de primer orden con condición inicial."
}
]
}
];
