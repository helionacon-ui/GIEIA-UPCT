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
"cap": "Objetivo: Calcular primitivas con los cuatro métodos, aplicar la regla de Barrow, estudiar integrales impropias y resolver áreas, volúmenes de…"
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: Calcular primitivas con los cuatro métodos, aplicar la regla de Barrow…",
"Inmediatas : reconocer ∫ f'(x)g(f(x))dx; la mitad de los exámenes se resuelve ajustando…",
"Cambio de variable : para raíces √(a^{2}-x^{2}) (x = a sen u), √(a^{2}+x^{2}) (x = a tg…"
],
"d": 7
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
"cap": "Un rectángulo de base b y altura h tiene área bh: eso lo sabemos desde el colegio."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un rectángulo de base b y altura h tiene área bh: eso lo sabemos desde el colegio.",
"El problema aparece cuando la «altura» cambia a lo largo de la base, como bajo la curva…",
"La idea de Riemann es rendirse de forma inteligente: si no sé medir la región entera, la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un rectángulo de base b y altura h tiene área bh: eso lo sabemos desde el colegio.",
"El problema aparece cuando la «altura» cambia a lo largo de la base, como bajo la curva…",
"La idea de Riemann es rendirse de forma inteligente: si no sé medir la región entera…"
],
"d": 7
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
"cap": "Define F(x)=∫_{a}^{x} f(t)dt: el área acumulada desde a hasta x."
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
"cap": "Al pasar al límite, F'(x)=f(x)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Al pasar al límite, F'(x)=f(x).",
"Esto es el teorema fundamental del cálculo : la función «área acumulada» tiene como derivada…",
"Dicho de otro modo, acumular y variar son operaciones inversas ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"F(x+h)-F(x)≈ f(x)· h Longrightarrow (F(x+h)-F(x))/h≈ f(x).",
"Define F(x)=∫_{a}^{x} f(t)dt: el área acumulada desde a hasta x.",
"Al pasar al límite, F'(x)=f(x)."
],
"d": 7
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
"cap": "El error más caro del examen no es calcular mal: es empezar por el método equivocado y gastar veinte minutos."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El error más caro del examen no es calcular mal: es empezar por el método equivocado y…",
"¿Es inmediata disfrazada? Busca la derivada de algo dentro de la integral. Si ves ∫…",
"¿Hay una raíz con a^{2}± x^{2}? Cambio trigonométrico: √(a^{2}-x^{2})→ x=asenu…"
],
"d": 7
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
"cap": "Una integral impropia no es «una integral un poco más difícil»: es un límite de integrales."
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
"cap": "Escribirlo mal cuesta puntos aunque el número final salga bien."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Escribirlo mal cuesta puntos aunque el número final salga bien.",
"Primera especie: (el intervalo no está acotado): ∫_{a}^{∞}f=lím_{t→∞}∫_{a}^{t}f.",
"Segunda especie (la función explota dentro o en un extremo): si el problema está en b…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"∫_{1}^{∞}dx/(x^{p}) converge⇔ p>1, ∫_{0}^{1}dx/(x^{p}) converge⇔ p<1.",
"Una integral impropia no es «una integral un poco más difícil»: es un límite de…",
"Escribirlo mal cuesta puntos aunque el número final salga bien."
],
"d": 7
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
"cap": "∫_{a}^{b}fdx es el área con signo bajo la curva: el límite de sumas de rectángulos cuando su ancho tiende a cero."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Teorema fundamental del cálculo",
"body": "Define F(x)=∫_{a}^{x}f(t)dt.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"∫_{a}^{b}f(x)dx=G(b)-G(a)",
"∫_{a}^{b}fdx es el área con signo bajo la curva: el límite de sumas de rectángulos…",
"Toda función continua en [a,b] es integrable."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Sustitución: si aparece una función y su derivada, u=g(x). No olvides cambiar los…",
"Por partes: ∫ udv=uv-∫ vdu. Elige u en el orden LIATE : logarítmica, inversa…",
"Fracciones simples: para cocientes de polinomios, factoriza el denominador y descompón."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Integrales impropias (límites infinitos o integrando no acotado): se definen como un límite. ∫_{1}^{∞} x^{-p}dx converge solo si p>1.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Área entre curvas: ∫_{a}^{b}[f(x)-g(x)]dx con f≥ g.",
"Volumen de revolución (discos): V=π∫_{a}^{b} f(x)^{2}dx; con huecos (arandelas)…",
"Longitud de curva: ∫_{a}^{b}√(1+f'(x)^{2})dx."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar cambiar los límites de integración tras un cambio de variable. Tratar una impropia como una integral normal: hay que escribir el límite (es lo que puntúa). En volúmenes, olvidar el cuadrado de f o el…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Mira si la integral es inmediata (¿aparece la derivada de algo dentro?).",
"Si hay raíces de la forma √(a^{2}± x^{2}), cambio trigonométrico; si hay producto de…",
"En una definida con cambio de variable, cambia los límites y no deshagas el cambio."
],
"d": 7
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
"cap": "Enunciado (Examen Matemáticas II, parcial 1, abril 2021) a) Estudiar la convergencia y calcular ∫_{1}^{∞}(sen1/x)/(x^{2})dx y…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021) a) Estudiar la convergencia y…",
"Con f(x)=1/x, f'(x)=-1/(x^{2}) ⇒ primitiva cos1/x…",
"Cambio x=3senu, dx=3cos udu, √(9-x^{2})=3cos u; límites: x=0→ u=0, x=3→ u=π/2…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021) a) Estudiar la convergencia y…",
"Con f(x)=1/x, f'(x)=-1/(x^{2}) ⇒ primitiva cos1/x…",
"Cambio x=3senu, dx=3cos udu, √(9-x^{2})=3cos u; límites: x=0→ u=0, x=3→ u=π/2…"
],
"d": 7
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
"cap": "Objetivo: Manejar bolas, interior, frontera, abiertos y cerrados en Rⁿ, y decidir la existencia de límites con iterados, direccionales, curvas y…"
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: Manejar bolas, interior, frontera, abiertos y cerrados en Rⁿ, y decidir la…",
"Límites iterados lím_{x→ a}lím_{y→ b}f y lím_{y→ b}lím_{x→ a}f: si existen y son…",
"Límites direccionales por rectas y=λ x: si el resultado depende de λ , el límite no…"
],
"d": 7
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
"cap": "En una variable, «acercarse a a» sólo se puede hacer de dos maneras: por la izquierda o por la derecha."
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
"cap": "Por eso los límites laterales lo deciden todo."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Por eso los límites laterales lo deciden todo.",
"En el plano hay infinitas formas de acercarse a un punto: por rectas con cualquier pendiente…",
"Esa es la única diferencia conceptual de verdad, y de ella salen casi todos los ejercicios del…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"|f(r,θ)-L|≤ g(r) con g(r)xrightarrow[r→0]0,",
"En una variable, «acercarse a a» sólo se puede hacer de dos maneras: por la izquierda o…",
"Por eso los límites laterales lo deciden todo."
],
"d": 7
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
"cap": "Importa por un teorema: una función continua en un compacto alcanza su máximo y su mínimo (Weierstrass)."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Importa por un teorema: una función continua en un compacto alcanza su máximo y su…",
"Bola abierta B(a,r): puntos a distancia menor que r de a.",
"Abierto: cada punto tiene una bola dentro del conjunto. Cerrado: contiene su frontera."
],
"d": 7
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
"cap": "En varias hay infinitas , y el límite solo existe si todas dan el mismo valor."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para ver que NO existe: prueba trayectorias distintas (rectas y=mx, parábolas y=x^{2}, los…",
"Para ver que existe: si lo sospechas, demuéstralo con la definición, el criterio de acotación…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Ejemplo clásico: xy/(x^{2}+y^{2}) en el origen",
"body": "Por la recta y=mx: (mx^{2})/(x^{2}(1+m^{2}))=m/(1+m^{2}).",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"En una variable hay dos formas de llegar a un punto (izquierda y derecha).",
"Para ver que NO existe: prueba trayectorias distintas (rectas y=mx, parábolas y=x^{2}…",
"Para ver que existe: si lo sospechas, demuéstralo con la definición, el criterio de…"
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"f es continua en a si lím_{x→ a}f(x)=f(a).",
"Suma, producto y composición de continuas son continuas.",
"Cuidado: que existan los límites iterados (primero x, luego y) no basta para que exista…"
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Concluir que el límite existe porque los iterados coinciden: sólo es una condición NECESARIA. Lo mismo con las rectas: que todas den lo mismo no garantiza la existencia. En polares, dejar un resultado que…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Prueba primero los iterados : si salen distintos, has terminado (no existe).",
"Si coinciden, prueba rectas y=λ x.",
"Si todas las rectas dan lo mismo, busca una curva adaptada a los grados del numerador y…"
],
"d": 7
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
"cap": "Enunciado (Examen Matemáticas II, parcial 1, abril 2021) Sea f(x,y)=(xy^{3})/(x^{2}+y^{6}) si (x,y)≠(0,0) y f(0,0)=0. a) Límites iterados en (0,0).…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021) Sea f(x,y)=(xy^{3})/(x^{2}+y^{6}) si…",
"Ambos valen 0 . b) Con y=λ x: (x(λ…",
"Todos los apartados anteriores son condiciones necesarias, no suficientes."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021) Sea…",
"Ambos valen 0 . b) Con y=λ x: (x(λ…",
"Todos los apartados anteriores son condiciones necesarias, no suficientes."
],
"d": 7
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
"cap": "Objetivo: Calcular derivadas parciales y direccionales, estudiar la diferenciabilidad, aplicar la regla de la cadena y el teorema de la función…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Δ>0 y f_{xx}>0 ⇒ mínimo relativo · Δ>0 y f_{xx}<0 ⇒ máximo .",
"Δ<0 ⇒ punto de silla · Δ=0 ⇒ caso dudoso (hay que estudiarlo aparte)."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: Calcular derivadas parciales y direccionales, estudiar la diferenciabilidad…",
"Δ>0 y f_{xx}>0 ⇒ mínimo relativo · Δ>0 y f_{xx}<0 ⇒ máximo .",
"Δ<0 ⇒ punto de silla · Δ=0 ⇒ caso dudoso (hay que estudiarlo aparte)."
],
"d": 7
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
"cap": "Calcular (∂ f)/(∂ x) es derivar como siempre, congelando las demás variables como si fueran números."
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
"cap": "Si f(x,y)=x^{2}y^{3}+sen(xy), entonces f_{x}=2xy^{3}+ycos(xy) (la y es una constante que sale multiplicando) y f_{y}=3x^{2}y^{2}+xcos(xy)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Si f(x,y)=x^{2}y^{3}+sen(xy), entonces f_{x}=2xy^{3}+ycos(xy) (la y es una constante que sale…",
"Geométricamente: f_{x}(a,b) es la pendiente de la curva que se obtiene al cortar la superficie…",
"Son dos pendientes, una por dirección de los ejes."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"(∂ f)/(∂ x)(0,0)=lím_{t→0}(f(t,0)-f(0,0))/t, (∂ f)/(∂…",
"Calcular (∂ f)/(∂ x) es derivar como siempre, congelando las demás variables como si…",
"Si f(x,y)=x^{2}y^{3}+sen(xy), entonces f_{x}=2xy^{3}+ycos(xy) (la y es una constante…"
],
"d": 7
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
"cap": "En una variable, derivable ⇒ continua, y la derivada lo resume todo."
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
"cap": "El motivo es que las parciales sólo miran dos direcciones , y hay infinitas."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"En varias variables eso se rompe : puede haber funciones con las dos parciales perfectamente…",
"El motivo es que las parciales sólo miran dos direcciones , y hay infinitas.",
"El denominador ‖h‖ es la clave: exige que el error sea más pequeño que la propia distancia …"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"lím_{h→0}(f(x_{0}+h)-f(x_{0})-∇ f(x_{0})·h)/(‖h‖)=0.",
"En una variable, derivable ⇒ continua, y la derivada lo resume todo.",
"En varias variables eso se rompe : puede haber funciones con las dos parciales…"
],
"d": 7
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
"cap": "Si f es diferenciable, la derivada en la dirección del vector unitario v es un simple producto escalar: D_{v}f=∇ f·v."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Si f es diferenciable, la derivada en la dirección del vector unitario v es un simple…",
"La dirección de máximo crecimiento es la del gradiente, y la tasa es ‖∇ f‖ (cuando φ=0).",
"La de máximo decrecimiento es -∇ f, con tasa -‖∇ f‖."
],
"d": 7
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
"cap": "Extremos libres.: Donde hay un máximo o un mínimo interior, el plano tangente es horizontal ⇒ ∇ f=0."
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
"cap": "Eso da los puntos críticos (condición necesaria)."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Δ=f_{xx}f_{yy}-f_{xy}^{2}.",
"Extremos libres.: Donde hay un máximo o un mínimo interior, el plano tangente es…",
"Δ>0: las dos curvaturas tienen el mismo signo ⇒ es un extremo, y lo dice f_{xx}…"
],
"d": 7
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
"cap": "Sí basta que las parciales sean continuas ."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Parcial ∂ f/∂ x: deriva respecto a x tratando las demás variables como constantes. Mide la…",
"Gradiente: ∇ f=((∂ f)/(∂ x),(∂ f)/(∂ y))."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Qué te dice el gradiente",
"body": "Apunta en la dirección de máximo crecimiento , y su módulo es esa tasa.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"Que existan las parciales no basta para que f sea diferenciable (ni siquiera continua).",
"Parcial ∂ f/∂ x: deriva respecto a x tratando las demás variables como constantes. Mide…",
"Gradiente: ∇ f=((∂ f)/(∂ x),(∂ f)/(∂ y))."
],
"d": 7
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
"cap": "Dibuja el «árbol» de dependencias y suma un término por cada camino de la variable final hasta f."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "end",
"items": [
"d/dtf(x(t),y(t))=(∂ f)/(∂ x)dx/dt+(∂ f)/(∂ y)dy/dt",
"Dibuja el «árbol» de dependencias y suma un término por cada camino de la variable…"
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Extremos condicionados: multiplicadores de Lagrange",
"body": "Para optimizar f con la restricción g=0, forma L=f-λ g.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"Puntos críticos: ∇ f=0.",
"Hessiana H=f_{xx} f_{xy} f_{xy} f_{yy} y su determinante D=f_{xx}f_{yy}-f_{xy}^{2}.",
"D>0 y f_{xx}>0: mínimo . D>0 y f_{xx}<0: máximo . D<0: punto de silla . D=0: no se…"
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Suponer que si existen las parciales la función es diferenciable (¡o continua!): es falso. Usar D_{v}f=∇ f·v sin normalizar v o sin comprobar la diferenciabilidad. Olvidar el signo menos en y'=-F_{x}/F_{y}.…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Parciales: deriva tratando lo demás como constante; en puntos conflictivos, usa la…",
"Diferenciabilidad: si las parciales son continuas en un entorno, ya es diferenciable…",
"Cadena: dibuja el árbol de dependencias y suma un producto por cada camino."
],
"d": 7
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
"cap": "Enunciado (Examen Matemáticas II, parcial 1, abril 2021 + ejercicios de extremos) a) Para g(x,y)=(x,y,y^{2}) y f(x,y,z)=…, calcular la jacobiana de…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021 + ejercicios de extremos) a) Para…",
"Es decir, (∂(f° g))/(∂ y)=f_{y}+2yf_{z}: hay dos caminos de y a f y se suman. b)…",
"Puntos críticos: f_{x}=3x^{2}-3y=0 y f_{y}=3y^{2}-3x=0 ⇒ y=x^{2} y x=y^{2}=x^{4} ⇒…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Enunciado (Examen Matemáticas II, parcial 1, abril 2021 + ejercicios de extremos) a)…",
"Es decir, (∂(f° g))/(∂ y)=f_{y}+2yf_{z}: hay dos caminos de y a f y se suman. b)…",
"Puntos críticos: f_{x}=3x^{2}-3y=0 y f_{y}=3y^{2}-3x=0 ⇒ y=x^{2} y x=y^{2}=x^{4} ⇒…"
],
"d": 7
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
"cap": "Objetivo: Calcular integrales dobles y triples en recintos, cambiar el orden de integración, usar coordenadas polares, cilíndricas y esféricas con su…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Polares x=rcosθ, y=rsenθ ⇒ |J|=r: el dxdy se convierte en rdrdθ. Imprescindible con círculos…",
"Cilíndricas (r,θ,z) ⇒ |J|=r · esféricas x=ρsenφcosθ, y=ρsenφsenθ, z=ρcosφ ⇒ |J|=ρ^{2}senφ."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: Calcular integrales dobles y triples en recintos, cambiar el orden de…",
"Polares x=rcosθ, y=rsenθ ⇒ |J|=r: el dxdy se convierte en rdrdθ. Imprescindible con…",
"Cilíndricas (r,θ,z) ⇒ |J|=r · esféricas x=ρsenφcosθ, y=ρsenφsenθ, z=ρcosφ ⇒…"
],
"d": 7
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
"cap": "iint_{Ω} fdA mide el volumen bajo la superficie z=f(x,y) sobre el recinto Ω (cuando f≥0)."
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
"cap": "Eso es el teorema de Fubini ."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La forma de calcularlo es la misma que usarías para medir el volumen de una barra de pan…",
"Eso es el teorema de Fubini .",
"En la integral interior, x es una constante : se está moviendo sólo la y."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"iint_{Ω} fdA=∫_{a}^{b}(∫_{g_{1}(x)}^{g_{2}(x)}f(x,y)dy)dx.",
"iint_{Ω} fdA mide el volumen bajo la superficie z=f(x,y) sobre el recinto Ω (cuando…",
"La forma de calcularlo es la misma que usarías para medir el volumen de una barra de…"
],
"d": 7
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
"cap": "A veces la integral interior no se puede calcular con primitivas elementales: e^{y^{2}}, seny/y, e^{x^{2}}..."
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
"cap": "Cuando eso pasa en un ejercicio, no es mala suerte: es la pista de que hay que cambiar el orden ."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"∫_{0}^{1}∫_{0}^{y} e^{y^{2}}dxdy=∫_{0}^{1} ye^{y^{2}}dy=[1/2e^{y^{2}}]_{0}^{1}=(e-1)/2.",
"A veces la integral interior no se puede calcular con primitivas elementales…",
"Dibuja el recinto a partir de los límites que te dan. Sin dibujo, el cambio de orden…"
],
"d": 7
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
"cap": "Cuando cambias de variables, el pequeño rectángulo dudv se transforma en un pequeño paralelogramo en el plano xy, y ese paralelogramo no tiene la…"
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
"cap": "Las celdas de fuera son más grandes que las de dentro: por eso aparece la r."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Cuando cambias de variables, el pequeño rectángulo dudv se transforma en un pequeño…",
"Y se entiende sin cuentas: una celda polar entre los radios r y r+dr y los ángulos θ y θ+dθ es…",
"Las celdas de fuera son más grandes que las de dentro: por eso aparece la r."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"dxdy=|(∂(x,y))/(∂(u,v))|dudv, (∂(x,y))/(∂(u,v))=x_{u} x_{v} y_{u} y_{v}.",
"Cuando cambias de variables, el pequeño rectángulo dudv se transforma en un pequeño…",
"Y se entiende sin cuentas: una celda polar entre los radios r y r+dr y los ángulos θ y…"
],
"d": 7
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
"cap": "Dos ahorros enormes por simetría.: (1) Si el recinto y la densidad son simétricos respecto de un eje, el centro de masas está en ese eje: no hace…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Dos ahorros enormes por simetría.: (1) Si el recinto y la densidad son simétricos respecto de…",
"(2) Si el integrando es impar respecto de una variable y el recinto es simétrico en ella, la…",
"Reconocerlo ahorra media hora de examen."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Dos ahorros enormes por simetría.: (1) Si el recinto y la densidad son simétricos…",
"(2) Si el integrando es impar respecto de una variable y el recinto es simétrico en…",
"Reconocerlo ahorra media hora de examen."
],
"d": 7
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
"cap": ""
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
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Si f=1, la integral da el área de R.",
"Con densidad ρ, da la masa ; ponderada con x o y, el centro de masas."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cómo calcularla: Fubini",
"body": "Dibuja la región R y decide el orden de integración.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"iint_{R}fdA=∫_{a}^{b}(∫_{g_{1}(x)}^{g_{2}(x)}f(x,y)dy)dx",
"Si f=1, la integral da el área de R.",
"Con densidad ρ, da la masa ; ponderada con x o y, el centro de masas."
],
"d": 7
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
"cap": "Al cambiar de coordenadas hay que corregir el elemento de área por cuánto «estira» el cambio: el determinante jacobiano…"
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
"cap": "Apúntatela: es la que más se usa en los ejercicios."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "El factor r (o ρ^{2}sinφ) es lo que más se olvida.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"iint fdxdy=iint f|(∂(x,y))/(∂(u,v))|dudv",
"Al cambiar de coordenadas hay que corregir el elemento de área por cuánto «estira» el…",
"Polares: x=rcosθ, y=rsinθ, dA=rdrdθ. Úsalas con círculos o expresiones en x^{2}+y^{2}."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar el jacobiano r (polares) o ρ^{2}senφ (esféricas). Poner límites que dependen de la variable exterior en la integral exterior (los límites exteriores son SIEMPRE constantes). Cambiar el orden sin…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Dibuja el recinto : sin el dibujo, los límites salen mal.",
"Decide el orden: si al integrar primero en y los límites son funciones sencillas, tipo…",
"Si aparecen círculos o x^{2}+y^{2}, pasa a polares y no olvides el jacobiano r …"
],
"d": 7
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
"cap": "Enunciado (Tipo examen, hoja de integral múltiple) a) Calcular ∫_{0}^{1}∫_{x}^{1}e^{y^{2}}dydx cambiando el orden de integración. b) Calcular…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Enunciado (Tipo examen, hoja de integral múltiple) a) Calcular ∫_{0}^{1}∫_{x}^{1}e^{y^{2}}dydx…",
"El recinto es 0≤ x≤1, x≤ y≤1: el triángulo de vértices (0,0), (0,1) y (1,1), el que queda por…",
"Descrito del otro modo: 0≤ y≤1, 0≤ x≤ y ⇒…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Enunciado (Tipo examen, hoja de integral múltiple) a) Calcular…",
"El recinto es 0≤ x≤1, x≤ y≤1: el triángulo de vértices (0,0), (0,1) y (1,1), el que…",
"Descrito del otro modo: 0≤ y≤1, 0≤ x≤ y ⇒…"
],
"d": 7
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
"cap": "Objetivo: Clasificar una EDO, resolver las de primer orden (separables, homogéneas, exactas, lineales y de Bernoulli) y las lineales de segundo orden…"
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: Clasificar una EDO, resolver las de primer orden (separables, homogéneas…",
"Variables separables y'=f(x)g(y): se separa dy/(g(y))=f(x)dx y se integran los dos…",
"Homogéneas y'=F(y/x) (todos los términos del mismo grado): cambio u=y/x ⇒ y=ux…"
],
"d": 7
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
"cap": "En una ecuación normal la incógnita es un número : x^{2}-5x+6=0 tiene por solución 2 y 3."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"En una ecuación normal la incógnita es un número : x^{2}-5x+6=0 tiene por solución 2 y 3.",
"En una ecuación diferencial la incógnita es una función , y la ecuación relaciona esa función…",
"Resolverla es encontrar todas las funciones que la cumplen."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"En una ecuación normal la incógnita es un número : x^{2}-5x+6=0 tiene por solución 2 y…",
"En una ecuación diferencial la incógnita es una función , y la ecuación relaciona esa…",
"Resolverla es encontrar todas las funciones que la cumplen."
],
"d": 7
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
"cap": "Las cinco familias que se piden, en el orden en el que conviene comprobarlas."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Las cinco familias que se piden, en el orden en el que conviene comprobarlas.",
"Separables y'=f(x)g(y): ¿puedo dejar todo lo de y a un lado y todo lo de x al otro?…",
"Homogéneas : todos los términos tienen el mismo grado total , de modo que y' depende…"
],
"d": 7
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
"cap": "Para a y''+b y'+c y=g(x) la solución tiene dos piezas : la general de la homogénea (g=0) más una cualquiera de la completa."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Para a y''+b y'+c y=g(x) la solución tiene dos piezas : la general de la homogénea…",
"Dos raíces reales distintas: y_{h}=C_{1}e^{λ_{1}x}+C_{2}e^{λ_{2}x}.",
"Raíz doble: y_{h}=(C_{1}+C_{2}x)e^{λ x} (hace falta la x para tener dos soluciones…"
],
"d": 7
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
"cap": "En my''+cy'+ky=F(t) el discriminante del polinomio característico no es un detalle algebraico : es el régimen de funcionamiento del sistema."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"En my''+cy'+ky=F(t) el discriminante del polinomio característico no es un detalle…",
"c^{2}>4mk ⇒ dos raíces reales negativas ⇒ sobreamortiguado : vuelve al reposo sin…",
"c^{2}=4mk ⇒ raíz doble ⇒ amortiguamiento crítico : el retorno más rápido posible sin…"
],
"d": 7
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
"cap": ""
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
"cap": "Apúntatela: es la que más se usa en los ejercicios."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Lineal de primer orden, paso a paso",
"body": "Escribe la ecuación como y'+p(x)y=q(x).",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"y=1/μ(∫μ qdx+C)",
"Variables separables: y'=f(x)g(y). Se separa y se integra: ∫dy/(g(y))=∫ f(x)dx.",
"Lineal: y'+p(x)y=q(x). Se multiplica por el factor integrante μ=e^{∫ pdx}, que deja (μ…"
],
"d": 7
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
"cap": "Solución general = solución de la homogénea + una solución particular ."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Solución particular: coeficientes indeterminados",
"body": "Si f es un polinomio, prueba un polinomio del mismo grado.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"ay''+by'+cy=f(x)",
"Solución general = solución de la homogénea + una solución particular .",
"Dos raíces reales distintas: y=C_{1}e^{r_{1}x}+C_{2}e^{r_{2}x}."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Perder la constante de integración o ponerla sólo en un lado. Olvidar multiplicar por x el ensayo de y_{p} cuando coincide con una solución de la homogénea. Confundir homogénea (grado) con lineal homogénea…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Clasifica : ¿se separan las variables? ¿es homogénea (mismo grado)? ¿cumple…",
"Aplica el método correspondiente y no olvides la constante.",
"Si hay condición inicial, sustitúyela AL FINAL para hallar C."
],
"d": 7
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
"cap": "Para una EDO lineal de segundo orden con coeficientes constantes, el método es fijo: la ecuación característica da la solución general, y las…"
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar derivar la solución al imponer y′(0): la segunda condición usa la derivada. Confundir raíces reales distintas con raíz doble, que da t·e^(rt) en lugar de dos exponenciales. No comprobar las dos…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Para una EDO lineal de segundo orden con coeficientes constantes, el método es fijo: la…"
],
"d": 7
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
"cap": "Enunciado (Tipo examen) a) Resolver y'-2y/x=x^{2} con y(1)=0. b) Resolver y''-3y'+2y=4e^{2x}. ✓ Ver solución paso a paso a) Es lineal con P=-2/x y…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Enunciado (Tipo examen) a) Resolver y'-2y/x=x^{2} con y(1)=0. b) Resolver y''-3y'+2y=4e^{2x}.…",
"Factor integrante: μ=e^{∫-2/xdx}=e^{-2ln x}=x^{-2}.",
"(x^{-2}y)'=x^{-2}x^{2}=1 ⇒ x^{-2}y=x+C ⇒ y=x^{3}+Cx^{2}."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Enunciado (Tipo examen) a) Resolver y'-2y/x=x^{2} con y(1)=0. b) Resolver…",
"Factor integrante: μ=e^{∫-2/xdx}=e^{-2ln x}=x^{-2}.",
"(x^{-2}y)'=x^{-2}x^{2}=1 ⇒ x^{-2}y=x+C ⇒ y=x^{3}+Cx^{2}."
],
"d": 7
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
"cap": "Se suman la solución homogénea y una particular y se ajusta la constante con la condición inicial."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Se suman la solución homogénea y una particular y se ajusta la constante con la condición…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Se suman la solución homogénea y una particular y se ajusta la constante con la…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 7
}
]
}
];
