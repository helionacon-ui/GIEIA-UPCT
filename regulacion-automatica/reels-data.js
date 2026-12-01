/* Reels generados a partir del desarrollo teórico de cada tema. */
window.REELS = [
{
"id": "t1-1",
"tema": "T1",
"title": "Qué es controlar un sistema en 30 s",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Qué es controlar un sistema en 30 s",
"sub": "Objetivo: distinguir lazo abierto y lazo cerrado, identificar los elementos de un sistema de control y entender qué…",
"d": 6,
"cap": "Objetivo: distinguir lazo abierto y lazo cerrado, identificar los elementos de un sistema de control y entender qué aporta realimentar."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un sistema es cualquier conjunto que transforma unas entradas en unas salidas. Controlar es…",
"En lazo abierto la acción se calcula sin mirar el resultado: funciona si el modelo es exacto y…",
"En lazo cerrado se mide la salida, se compara con la referencia y se actúa sobre el error . Es…",
"Realimentar aporta tres cosas: reduce el error , rechaza perturbaciones y disminuye la…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: distinguir lazo abierto y lazo cerrado, identificar los elementos de un…",
"Un sistema es cualquier conjunto que transforma unas entradas en unas salidas.…",
"En lazo abierto la acción se calcula sin mirar el resultado: funciona si el modelo es…"
],
"d": 7
}
]
},
{
"id": "t1-2",
"tema": "T1",
"title": "Lazo abierto y lazo cerrado",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Lazo abierto y lazo cerrado",
"sub": "Controlar: un sistema es conseguir que su salida haga lo que queremos aunque haya perturbaciones y aunque no conozcamos…",
"d": 6,
"cap": "Controlar: un sistema es conseguir que su salida haga lo que queremos aunque haya perturbaciones y aunque no conozcamos bien la planta."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Controlar: un sistema es conseguir que su salida haga lo que queremos aunque haya…",
"En lazo abierto se manda una orden y se confía: Y=GU; cualquier error en G o cualquier…",
"En lazo cerrado se mide la salida, se compara con la referencia y se corrige: ()/YU=G/(1+GH)."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Controlar: un sistema es conseguir que su salida haga lo que queremos aunque haya…",
"En lazo abierto se manda una orden y se confía: Y=GU; cualquier error en G o cualquier…",
"En lazo cerrado se mide la salida, se compara con la referencia y se corrige…"
],
"d": 7
}
]
},
{
"id": "t1-3",
"tema": "T1",
"title": "Sensibilidad y polos en lazo cerrado",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Sensibilidad y polos en lazo cerrado",
"sub": "La sensibilidad S=1/(1+GH) dice qué fracción de un cambio de la planta se transmite a la salida.",
"d": 6,
"cap": "La sensibilidad S=1/(1+GH) dice qué fracción de un cambio de la planta se transmite a la salida."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La sensibilidad S=1/(1+GH) dice qué fracción de un cambio de la planta se transmite a la…",
"Con GH=99, un cambio del 10 % en G se convierte en solo un 0,1 % en la salida.",
"Por eso se pone un amplificador de ganancia alta y un sensor muy preciso: la precisión del…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La sensibilidad S=1/(1+GH) dice qué fracción de un cambio de la planta se transmite a…",
"Con GH=99, un cambio del 10 % en G se convierte en solo un 0,1 % en la salida.",
"Por eso se pone un amplificador de ganancia alta y un sensor muy preciso: la precisión…"
],
"d": 7
}
]
},
{
"id": "t1-5",
"tema": "T1",
"title": "Qué es controlar",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Qué es controlar",
"sub": "Controlar un sistema es hacer que una variable de salida siga una referencia pese a las perturbaciones.",
"d": 6,
"cap": "Para ello se mide la salida y se actúa sobre la entrada."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Lazo abierto : la acción no depende de la salida. Simple, pero sin corregir errores.",
"Lazo cerrado : se compara la salida con la consigna y se corrige el error. Es más robusto."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "El lazo cerrado corrige errores, pero también puede volverse inestable. Ese equilibrio entre precisión y estabilidad es el centro de la asignatura.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Controlar un sistema es hacer que una variable de salida siga una referencia pese a las…",
"Lazo abierto : la acción no depende de la salida. Simple, pero sin corregir errores.",
"Lazo cerrado : se compara la salida con la consigna y se corrige el error. Es más…"
],
"d": 7
}
]
},
{
"id": "t1-6",
"tema": "T1",
"title": "Elementos de un lazo",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Elementos de un lazo",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Planta : el proceso que se controla.",
"Sensor : mide la salida. Actuador : modifica la entrada de la planta.",
"Controlador : calcula la acción a partir del error."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Planta : el proceso que se controla.",
"Sensor : mide la salida. Actuador : modifica la entrada de la planta.",
"Controlador : calcula la acción a partir del error."
],
"d": 7
}
]
},
{
"id": "t1-8",
"tema": "T1",
"title": "Método paso a paso · Qué es controlar un sistema",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Método paso a paso · Qué es controlar un sistema",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Identifica qué se quiere controlar (la variable controlada) y con qué (la variable manipulada).",
"Dibuja el diagrama de bloques con sus elementos: referencia, comparador, regulador, actuador…",
"Marca dónde entran las perturbaciones .",
"Escribe la función de transferencia de cada bloque y cierra el lazo con la fórmula de…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Confundir realimentación con retroalimentación positiva : en control, el comparador resta salvo que se indique lo contrario. Pensar que más ganancia es siempre mejor: reduce el error, pero acerca los polos a…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Identifica qué se quiere controlar (la variable controlada) y con qué (la variable…",
"Dibuja el diagrama de bloques con sus elementos: referencia, comparador, regulador…",
"Marca dónde entran las perturbaciones ."
],
"d": 7
}
]
},
{
"id": "t2-1",
"tema": "T2",
"title": "Señales y transformada de Laplace en 30 s",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Señales y transformada de Laplace en 30 s",
"sub": "Objetivo: pasar del dominio del tiempo al de s y volver, manejar las propiedades que realmente se usan y aplicar los…",
"d": 6,
"cap": "Objetivo: pasar del dominio del tiempo al de s y volver, manejar las propiedades que realmente se usan y aplicar los teoremas del valor inicial y…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La transformada de Laplace convierte ecuaciones diferenciales en ecuaciones algebraicas : ésa…",
"La variable s=σ+jω es compleja. La parte real controla el crecimiento o decaimiento y la…",
"Con condiciones iniciales nulas (lo habitual en control), derivar es multiplicar por s e…",
"La antitransformada se hace casi siempre por fracciones simples : se descompone, se identifica…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: pasar del dominio del tiempo al de s y volver, manejar las propiedades que…",
"La transformada de Laplace convierte ecuaciones diferenciales en ecuaciones algebraicas…",
"La variable s=σ+jω es compleja. La parte real controla el crecimiento o decaimiento y…"
],
"d": 7
}
]
},
{
"id": "t2-2",
"tema": "T2",
"title": "Laplace convierte cálculo en álgebra",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Laplace convierte cálculo en álgebra",
"sub": "La transformada de Laplace F(s)=∫_{0}^{∞} f(t)e^{-st}dt tiene una propiedad que lo cambia todo: derivar en el tiempo es…",
"d": 6,
"cap": "La transformada de Laplace F(s)=∫_{0}^{∞} f(t)e^{-st}dt tiene una propiedad que lo cambia todo: derivar en el tiempo es multiplicar por s (con…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La transformada de Laplace F(s)=∫_{0}^{∞} f(t)e^{-st}dt tiene una propiedad que lo cambia…",
"Así, una ecuación diferencial se convierte en una ecuación algebraica en s: se resuelve…",
"La receta es siempre: (1) transformar la ecuación con las condiciones iniciales, (2) despejar…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La transformada de Laplace F(s)=∫_{0}^{∞} f(t)e^{-st}dt tiene una propiedad que lo…",
"Así, una ecuación diferencial se convierte en una ecuación algebraica en s: se resuelve…",
"La receta es siempre: (1) transformar la ecuación con las condiciones iniciales, (2)…"
],
"d": 7
}
]
},
{
"id": "t2-3",
"tema": "T2",
"title": "Fracciones simples y teoremas del valor final e…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Fracciones simples y teoremas del valor final e inicial",
"sub": "Cada polo de Y(s) aporta un término a la respuesta: un polo en s=p da e^{pt}.",
"d": 6,
"cap": "Cada polo de Y(s) aporta un término a la respuesta: un polo en s=p da e^{pt}."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Cada polo de Y(s) aporta un término a la respuesta: un polo en s=p da e^{pt}.",
"Si p<0 el término muere ; si p>0, crece.",
"Los residuos se calculan con A_{i}=[(s-p_{i})Y(s)]_{s=p_{i}}."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Cada polo de Y(s) aporta un término a la respuesta: un polo en s=p da e^{pt}.",
"Si p<0 el término muere ; si p>0, crece.",
"Los residuos se calculan con A_{i}=[(s-p_{i})Y(s)]_{s=p_{i}}."
],
"d": 7
}
]
},
{
"id": "t2-5",
"tema": "T2",
"title": "Señales típicas",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Señales típicas",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Escalón de amplitud A: u(t)· A. Es la entrada de prueba más usada.",
"Rampa : tu(t). Impulso : derivada del escalón, de área unidad."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Escalón de amplitud A: u(t)· A. Es la entrada de prueba más usada.",
"Rampa : tu(t). Impulso : derivada del escalón, de área unidad."
],
"d": 7
}
]
},
{
"id": "t2-6",
"tema": "T2",
"title": "Transformada de Laplace en control",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Transformada de Laplace en control",
"sub": "Con condiciones iniciales nulas, la derivada se convierte en s.",
"d": 6,
"cap": "Con condiciones iniciales nulas, la derivada se convierte en s."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\mathcal L\\{f^{\\prime}(t)\\}=sF(s)-f(0)"
],
"alt": "L{f^{′}(t)}=sF(s)-f(0)",
"note": "Con condiciones iniciales nulas, la derivada se convierte en s.",
"d": 9,
"cap": "Así una ecuación diferencial lineal se transforma en una relación algebraica entre Y(s) y U(s)."
},
{
"t": "text",
"head": "Cuidado",
"body": "Las condiciones iniciales en control suelen ser nulas. Si no lo son, la transformada incluye términos adicionales.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"L{f^{′}(t)}=sF(s)-f(0)",
"Con condiciones iniciales nulas, la derivada se convierte en s.",
"Así una ecuación diferencial lineal se transforma en una relación algebraica entre Y(s)…"
],
"d": 7
}
]
},
{
"id": "t2-8",
"tema": "T2",
"title": "Método paso a paso · Señales y transformada de…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Método paso a paso · Señales y transformada de Laplace",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Escribe la ecuación diferencial y transforma término a término, con condiciones iniciales…",
"Despeja la variable de interés: queda un cociente de polinomios.",
"Factoriza el denominador para localizar los polos .",
"Descompón en fracciones simples , con un término por polo (y varios si hay polos repetidos)."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Aplicar el teorema del valor final a un sistema inestable o con polos en el eje imaginario: da un número que no significa nada. Olvidar las condiciones iniciales cuando el enunciado no las anula. En polos…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Escribe la ecuación diferencial y transforma término a término, con condiciones…",
"Despeja la variable de interés: queda un cociente de polinomios.",
"Factoriza el denominador para localizar los polos ."
],
"d": 7
}
]
},
{
"id": "t3-1",
"tema": "T3",
"title": "Modelado de sistemas físicos y linealización en…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Modelado de sistemas físicos y linealización en 30 s",
"sub": "Objetivo: escribir las ecuaciones diferenciales de sistemas eléctricos, mecánicos, hidráulicos y térmicos, y…",
"d": 6,
"cap": "Objetivo: escribir las ecuaciones diferenciales de sistemas eléctricos, mecánicos, hidráulicos y térmicos, y linealizarlas en torno a un punto de…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Modelar es escribir las ecuaciones de equilibrio del sistema: Kirchhoff en circuitos, Newton…",
"Hay una analogía entre dominios: tensión ↔ fuerza ↔ presión, corriente ↔ velocidad ↔ caudal…",
"Si alguna ecuación es no lineal (una raíz cuadrada, un producto de variables, una…",
"Linealizar es quedarse con el primer término del desarrollo de Taylor alrededor de un punto de…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: escribir las ecuaciones diferenciales de sistemas eléctricos, mecánicos…",
"Modelar es escribir las ecuaciones de equilibrio del sistema: Kirchhoff en circuitos…",
"Hay una analogía entre dominios: tensión ↔ fuerza ↔ presión, corriente ↔ velocidad ↔…"
],
"d": 7
}
]
},
{
"id": "t3-2",
"tema": "T3",
"title": "Cada sistema físico se parece a otro",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Cada sistema físico se parece a otro",
"sub": "El modelado consiste en escribir las leyes físicas y reducirlas a una ecuación diferencial.",
"d": 6,
"cap": "El modelado consiste en escribir las leyes físicas y reducirlas a una ecuación diferencial."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El modelado consiste en escribir las leyes físicas y reducirlas a una ecuación diferencial.",
"Hay una analogía muy útil: masa ↔ inductancia ↔ inercia (almacenan «energía cinética»), muelle…",
"Por eso un circuito RLC, un sistema masa-muelle-amortiguador y un motor con carga acaban…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El modelado consiste en escribir las leyes físicas y reducirlas a una ecuación…",
"Hay una analogía muy útil: masa ↔ inductancia ↔ inercia (almacenan «energía cinética»)…",
"Por eso un circuito RLC, un sistema masa-muelle-amortiguador y un motor con carga…"
],
"d": 7
}
]
},
{
"id": "t3-3",
"tema": "T3",
"title": "Linealizar: la tangente alrededor del punto de…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Linealizar: la tangente alrededor del punto de trabajo",
"sub": "Casi todos los sistemas reales son no lineales (un depósito que se vacía por gravedad: q_{s}=K√h).",
"d": 6,
"cap": "Casi todos los sistemas reales son no lineales (un depósito que se vacía por gravedad: q_{s}=K√h)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Casi todos los sistemas reales son no lineales (un depósito que se vacía por gravedad…",
"Para aplicar Laplace hay que linealizarlos alrededor de un punto de funcionamiento: se…",
"Resultado: un modelo lineal válido solo para pequeñas desviaciones."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Casi todos los sistemas reales son no lineales (un depósito que se vacía por gravedad…",
"Para aplicar Laplace hay que linealizarlos alrededor de un punto de funcionamiento: se…",
"Resultado: un modelo lineal válido solo para pequeñas desviaciones."
],
"d": 7
}
]
},
{
"id": "t3-5",
"tema": "T3",
"title": "Modelado de sistemas físicos",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Modelado de sistemas físicos",
"sub": "Para modelar un sistema se aplican leyes físicas (Newton, Kirchhoff, balances de energía) y se obtiene una ecuación…",
"d": 6,
"cap": "Para modelar un sistema se aplican leyes físicas (Newton, Kirchhoff, balances de energía) y se obtiene una ecuación diferencial."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"m\\ddot y+c\\dot y+k\\,y=u\\quad\\Rightarrow\\quad G(s)=\\frac{1}{ms^2+cs+k}"
],
"alt": "m″y+c′y+ky=u ⇒ G(s)=1/(ms^{2}+cs+k)",
"note": "Para modelar un sistema se aplican leyes físicas (Newton, Kirchhoff, balances de energía) y se obtiene una ecuación diferencial.",
"d": 9,
"cap": "Después se transforma con Laplace."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Identifica la entrada y la salida.",
"Aplica la ley física a cada elemento.",
"Escribe la ecuación diferencial.",
"Transforma con Laplace y despeja la función de transferencia G(s)=Y(s)/U(s)."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"m″y+c′y+ky=u ⇒ G(s)=1/(ms^{2}+cs+k)",
"Para modelar un sistema se aplican leyes físicas (Newton, Kirchhoff, balances de…",
"Identifica la entrada y la salida."
],
"d": 7
}
]
},
{
"id": "t3-6",
"tema": "T3",
"title": "Linealización",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Linealización",
"sub": "La mayoría de sistemas son no lineales.",
"d": 6,
"cap": "La mayoría de sistemas son no lineales."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\delta\\dot x=A\\,\\delta x+B\\,\\delta u"
],
"alt": "δ′x=Aδ x+Bδ u",
"note": "La mayoría de sistemas son no lineales.",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "text",
"head": "Cuidado",
"body": "La linealización solo vale cerca del punto de trabajo. Si el sistema se aleja mucho, el modelo deja de ser válido.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"δ′x=Aδ x+Bδ u",
"La mayoría de sistemas son no lineales.",
"Alrededor de un punto de trabajo, se puede aproximar por su desarrollo de Taylor de…"
],
"d": 7
}
]
},
{
"id": "t3-8",
"tema": "T3",
"title": "Método paso a paso · Modelado de sistemas…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Método paso a paso · Modelado de sistemas físicos y…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Identifica las variables del sistema y cuáles son entradas, cuáles salidas y cuáles…",
"Escribe una ecuación por elemento : cada depósito, cada masa, cada malla, cada sensor.",
"Localiza las ecuaciones no lineales y márcalas.",
"Calcula el punto de funcionamiento : anula todas las derivadas y resuelve el sistema…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Linealizar sin calcular antes el punto de funcionamiento : las derivadas hay que evaluarlas en él. Olvidar que, tras linealizar, las variables son incrementos : el resultado final hay que sumarlo al valor del…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Identifica las variables del sistema y cuáles son entradas, cuáles salidas y cuáles…",
"Escribe una ecuación por elemento : cada depósito, cada masa, cada malla, cada sensor.",
"Localiza las ecuaciones no lineales y márcalas."
],
"d": 7
}
]
},
{
"id": "t4-1",
"tema": "T4",
"title": "Diagramas de bloques y función de transferencia…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Diagramas de bloques y función de transferencia en 30 s",
"sub": "Objetivo: construir el diagrama de bloques a partir de las ecuaciones, simplificarlo con las reglas del álgebra de…",
"d": 6,
"cap": "Objetivo: construir el diagrama de bloques a partir de las ecuaciones, simplificarlo con las reglas del álgebra de bloques y aplicar superposición…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un diagrama de bloques es la representación gráfica de las ecuaciones transformadas: cada…",
"Para construirlo : despeja cada variable en su ecuación, dibuja el bloque que la produce y…",
"Para simplificarlo hay tres reglas básicas: serie (producto), paralelo (suma) y…",
"Con varias entradas (referencia y perturbación) se aplica superposición : se anulan todas…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: construir el diagrama de bloques a partir de las ecuaciones, simplificarlo…",
"Un diagrama de bloques es la representación gráfica de las ecuaciones transformadas…",
"Para construirlo : despeja cada variable en su ecuación, dibuja el bloque que la…"
],
"d": 7
}
]
},
{
"id": "t4-2",
"tema": "T4",
"title": "Cuatro reglas del álgebra de bloques",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Cuatro reglas del álgebra de bloques",
"sub": "Un diagrama de bloques es una forma gráfica de escribir ecuaciones.",
"d": 6,
"cap": "Un diagrama de bloques es una forma gráfica de escribir ecuaciones."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un diagrama de bloques es una forma gráfica de escribir ecuaciones.",
"Todo se reduce a cuatro reglas: serie (los bloques se multiplican: G_{1}G_{2}); paralelo (se…",
"Para mover un sumador «hacia delante» de un bloque G, la señal que se suma debe multiplicarse…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un diagrama de bloques es una forma gráfica de escribir ecuaciones.",
"Todo se reduce a cuatro reglas: serie (los bloques se multiplican: G_{1}G_{2})…",
"Para mover un sumador «hacia delante» de un bloque G, la señal que se suma debe…"
],
"d": 7
}
]
},
{
"id": "t4-3",
"tema": "T4",
"title": "Varias entradas: superposición; grafos: Mason",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Varias entradas: superposición; grafos: Mason",
"sub": "Con varias entradas (referencia U y perturbación D), el sistema es lineal y se usa superposición : Y=T_{u}U+T_{d}D…",
"d": 6,
"cap": "Con varias entradas (referencia U y perturbación D), el sistema es lineal y se usa superposición : Y=T_{u}U+T_{d}D, calculando cada T anulando la…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Con varias entradas (referencia U y perturbación D), el sistema es lineal y se usa…",
"Por ejemplo, con regulador C, planta G y perturbación a la salida: ()/YU=CG/(1+CG) y…",
"Si el diagrama está muy enredado, la fórmula de Mason da la función de transferencia…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Con varias entradas (referencia U y perturbación D), el sistema es lineal y se usa…",
"Por ejemplo, con regulador C, planta G y perturbación a la salida: ()/YU=CG/(1+CG) y…",
"Si el diagrama está muy enredado, la fórmula de Mason da la función de transferencia…"
],
"d": 7
}
]
},
{
"id": "t4-5",
"tema": "T4",
"title": "Función de transferencia",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Función de transferencia",
"sub": "La función de transferencia G(s) es el cociente entre la salida y la entrada de un sistema lineal con condiciones…",
"d": 6,
"cap": "Describe completamente su comportamiento entrada-salida."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"G(s)=\\frac{Y(s)}{U(s)}=\\frac{b_m s^m+\\dots+b_0}{a_n s^n+\\dots+a_0}"
],
"alt": "G(s)=(Y(s))/(U(s))=(b_{m} s^{m}+…+b_{0})/(a_{n}…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Las raíces del denominador son los polos; las del numerador, los ceros.",
"Los polos determinan la forma de la respuesta libre."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Diagramas de bloques",
"body": "Serie : el producto de funciones de transferencia.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"G(s)=(Y(s))/(U(s))=(b_{m} s^{m}+…+b_{0})/(a_{n} s^{n}+…+a_{0})",
"La función de transferencia G(s) es el cociente entre la salida y la entrada de un…",
"Las raíces del denominador son los polos; las del numerador, los ceros."
],
"d": 7
}
]
},
{
"id": "t4-6",
"tema": "T4",
"title": "Reducción de diagramas",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Reducción de diagramas",
"sub": "Se reduce el diagrama paso a paso: primero los bloques en serie y en paralelo, después las realimentaciones internas.",
"d": 6,
"cap": "Se reduce el diagrama paso a paso: primero los bloques en serie y en paralelo, después las realimentaciones internas."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Se reduce el diagrama paso a paso: primero los bloques en serie y en paralelo, después las…",
"Al final queda un solo bloque G_{total}(s)."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Se reduce el diagrama paso a paso: primero los bloques en serie y en paralelo, después…",
"Al final queda un solo bloque G_{total}(s)."
],
"d": 7
}
]
},
{
"id": "t4-8",
"tema": "T4",
"title": "Método paso a paso · Diagramas de bloques y…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Método paso a paso · Diagramas de bloques y función de…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Escribe todas las ecuaciones en el dominio de s y numéralas.",
"Despeja en cada una la variable que produce, y dibuja su bloque.",
"Une las señales; los puntos de resta son los comparadores.",
"Simplifica de dentro hacia fuera : cierra primero los lazos internos."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Equivocar el signo del denominador en la fórmula de realimentación. Mover un sumador o una bifurcación sin ajustar la rama con el bloque correspondiente. Intentar simplificar lazos entrelazados sin…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Escribe todas las ecuaciones en el dominio de s y numéralas.",
"Despeja en cada una la variable que produce, y dibuja su bloque.",
"Une las señales; los puntos de resta son los comparadores."
],
"d": 7
}
]
},
{
"id": "t5-1",
"tema": "T5",
"title": "Análisis temporal: primer y segundo orden en 30…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Análisis temporal: primer y segundo orden en 30 s",
"sub": "Objetivo: relacionar la posición de los polos con la forma de la respuesta y calcular sobreimpulso, tiempo de pico y…",
"d": 6,
"cap": "Objetivo: relacionar la posición de los polos con la forma de la respuesta y calcular sobreimpulso, tiempo de pico y tiempo de establecimiento."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La respuesta de un sistema está escrita en la posición de sus polos . Analizar en el tiempo es…",
"Un primer orden K/(1+Ts) responde al escalón con una exponencial: llega al 63 % en T y se…",
"Un segundo orden queda definido por dos números: ξ (amortiguamiento) y ω_{n} (frecuencia…",
"El sobreimpulso depende sólo de ξ ; la rapidez depende de σ=ξω_{n}, la distancia del polo al…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: relacionar la posición de los polos con la forma de la respuesta y calcular…",
"La respuesta de un sistema está escrita en la posición de sus polos . Analizar en el…",
"Un primer orden K/(1+Ts) responde al escalón con una exponencial: llega al 63 % en T y…"
],
"d": 7
}
]
},
{
"id": "t5-2",
"tema": "T5",
"title": "Primer orden: una sola constante de tiempo",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Primer orden: una sola constante de tiempo",
"sub": "El primer orden G=K/(1+Ts) es el modelo de «algo que se carga o se enfría»: ante un escalón de valor u_{0}, la salida…",
"d": 6,
"cap": "El primer orden G=K/(1+Ts) es el modelo de «algo que se carga o se enfría»: ante un escalón de valor u_{0}, la salida sube exponencialmente hasta…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El primer orden G=K/(1+Ts) es el modelo de «algo que se carga o se enfría»: ante un escalón de…",
"Tres números para recordar: en t=T alcanza el 63,2 % ; el tiempo de establecimiento es 3T (95…",
"El polo está en s=-1/T: cuanto más lejos del origen, más rápido."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El primer orden G=K/(1+Ts) es el modelo de «algo que se carga o se enfría»: ante un…",
"Tres números para recordar: en t=T alcanza el 63,2 % ; el tiempo de establecimiento es…",
"El polo está en s=-1/T: cuanto más lejos del origen, más rápido."
],
"d": 7
}
]
},
{
"id": "t5-3",
"tema": "T5",
"title": "Segundo orden: lo que significa cada parámetro",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Segundo orden: lo que significa cada parámetro",
"sub": "El segundo orden G=(Kω_{n}^{2})/(s^{2}+2ζω_{n}s+ω_{n}^{2}) tiene dos parámetros con significado claro: ω_{n}…",
"d": 6,
"cap": "El segundo orden G=(Kω_{n}^{2})/(s^{2}+2ζω_{n}s+ω_{n}^{2}) tiene dos parámetros con significado claro: ω_{n} (frecuencia natural: rapidez) y ζ…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El segundo orden G=(Kω_{n}^{2})/(s^{2}+2ζω_{n}s+ω_{n}^{2}) tiene dos parámetros con…",
"Los polos están en -σ± jω_{d} con σ=ζω_{n} y ω_{d}=ω_{n}√(1-ζ^{2}), y ζ=cosθ con θ el ángulo…",
"Las especificaciones se leen directamente en el plano s: sobreimpulso M_{p}=e^{-πζ/√(1-ζ^{2})}…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El segundo orden G=(Kω_{n}^{2})/(s^{2}+2ζω_{n}s+ω_{n}^{2}) tiene dos parámetros con…",
"Los polos están en -σ± jω_{d} con σ=ζω_{n} y ω_{d}=ω_{n}√(1-ζ^{2}), y ζ=cosθ con θ el…",
"Las especificaciones se leen directamente en el plano s: sobreimpulso…"
],
"d": 7
}
]
},
{
"id": "t5-5",
"tema": "T5",
"title": "Sistema de primer orden",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Sistema de primer orden",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"G(s)=\\frac{K}{\\tau s+1}"
],
"alt": "G(s)=K/(τ s+1)",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Constante de tiempo τ: tiempo para alcanzar el 63,2 % del valor final.",
"Ganancia estática K: valor final ante escalón unitario.",
"Tiempo de establecimiento al 2 %: t_{s}≈4τ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"G(s)=K/(τ s+1)",
"Constante de tiempo τ: tiempo para alcanzar el 63,2 % del valor final.",
"Ganancia estática K: valor final ante escalón unitario."
],
"d": 7
}
]
},
{
"id": "t5-6",
"tema": "T5",
"title": "Sistema de segundo orden",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Sistema de segundo orden",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"e_{ss}=\\frac{1}{1+K_p}\\quad\\text{(escalón)}",
"G(s)=\\frac{\\omega_n^2}{s^2+2\\zeta\\omega_n s+\\omega_n^2}"
],
"alt": "e_{ss}=1/(1+K_{p}) (escalón)",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Subamortiguado (ζ<1): oscila con sobreoscilación.",
"Críticamente amortiguado (ζ=1): sin oscilar y lo más rápido posible.",
"Sobreamortiguado (ζ>1): sin oscilar, pero lento."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"M_p=e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}}\\qquad t_p=\\frac{\\pi}{\\omega_n\\sqrt{1-\\zeta^2}}"
],
"alt": "M_{p}=e^{-πζ/√(1-ζ^{2})} t_{p}=π/(ω_{n}√(1-ζ^{2}))",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "text",
"head": "Error en régimen permanente",
"body": "El error permanente ante escalón depende del tipo de sistema: un sistema con integrador (tipo 1) tiene error nulo ante escalón.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "El sobreimpulso M_{p} depende solo de ζ. Un buen diseño suele pedir ζ≈0,5–0,7.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"e_{ss}=1/(1+K_{p}) (escalón)",
"Subamortiguado (ζ<1): oscila con sobreoscilación.",
"Críticamente amortiguado (ζ=1): sin oscilar y lo más rápido posible."
],
"d": 7
}
]
},
{
"id": "t5-8",
"tema": "T5",
"title": "Método paso a paso · Análisis temporal: primer…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Método paso a paso · Análisis temporal: primer y…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Lleva la función de transferencia a la forma canónica y lee K, ξ y ω_{n}.",
"Localiza los polos : -σ± jω_{d}, y comprueba si hay otros polos o ceros que influyan.",
"Calcula las especificaciones con sus fórmulas: M_{p} a partir de ξ, t_{p} de ω_{d} y t_{s} de…",
"Si el problema va al revés (dan M_{p} y t_{s} y piden el sistema), despeja primero ξ del…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Mezclar los criterios de t_{s}: 3/σ es el del 5 % y 4/σ el del 2 %. Hay que decir cuál se usa. Calcular M_{p} sobre el valor final equivocado: es respecto de y_{rp}, no de la referencia, si la ganancia no es…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Lleva la función de transferencia a la forma canónica y lee K, ξ y ω_{n}.",
"Localiza los polos : -σ± jω_{d}, y comprueba si hay otros polos o ceros que influyan.",
"Calcula las especificaciones con sus fórmulas: M_{p} a partir de ξ, t_{p} de ω_{d} y…"
],
"d": 7
}
]
},
{
"id": "t6-1",
"tema": "T6",
"title": "Sistemas realimentados: errores y sensibilidad…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Sistemas realimentados: errores y sensibilidad en 30 s",
"sub": "Objetivo: calcular el error en régimen permanente según el tipo del sistema y la entrada, y entender qué significa la…",
"d": 6,
"cap": "Objetivo: calcular el error en régimen permanente según el tipo del sistema y la entrada, y entender qué significa la sensibilidad del lazo."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El error en régimen permanente es lo que queda sin corregir cuando ha pasado el transitorio.…",
"El tipo es el número de integradores (polos en s=0) que hay en la cadena abierta G(s)H(s).",
"Regla práctica: cada integrador anula un orden de error . Tipo 0 tiene error finito al…",
"Los coeficientes estáticos K_{p}, K_{v} y K_{a} resumen esto en un número por cada tipo de…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: calcular el error en régimen permanente según el tipo del sistema y la…",
"El error en régimen permanente es lo que queda sin corregir cuando ha pasado el…",
"El tipo es el número de integradores (polos en s=0) que hay en la cadena abierta…"
],
"d": 7
}
]
},
{
"id": "t6-2",
"tema": "T6",
"title": "El error en régimen permanente depende del…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "El error en régimen permanente depende del «tipo»",
"sub": "El error en régimen permanente es lo que queda después del transitorio: e_{rp}=lím_{s→0}sE(s).",
"d": 6,
"cap": "El error en régimen permanente es lo que queda después del transitorio: e_{rp}=lím_{s→0}sE(s)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El error en régimen permanente es lo que queda después del transitorio: e_{rp}=lím_{s→0}sE(s).",
"Depende de dos cosas: qué señal entra (escalón, rampa, parábola) y cuántos integradores hay en…",
"Regla: cada integrador sube un nivel : un tipo 0 sigue un escalón con error finito; un tipo 1…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El error en régimen permanente es lo que queda después del transitorio…",
"Depende de dos cosas: qué señal entra (escalón, rampa, parábola) y cuántos integradores…",
"Regla: cada integrador sube un nivel : un tipo 0 sigue un escalón con error finito; un…"
],
"d": 7
}
]
},
{
"id": "t6-3",
"tema": "T6",
"title": "Coeficientes de error y perturbaciones",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Coeficientes de error y perturbaciones",
"sub": "Los coeficientes estáticos K_{p}=lím_{s→0}GH, K_{v}=lím_{s→0}sGH, K_{a}=lím_{s→0}s^{2}GH dan los errores: escalón…",
"d": 6,
"cap": "Los coeficientes estáticos K_{p}=lím_{s→0}GH, K_{v}=lím_{s→0}sGH, K_{a}=lím_{s→0}s^{2}GH dan los errores: escalón 1/(1+K_{p}), rampa 1/K_{v}…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Los coeficientes estáticos K_{p}=lím_{s→0}GH, K_{v}=lím_{s→0}sGH, K_{a}=lím_{s→0}s^{2}GH dan…",
"Si el error es demasiado grande, se sube la ganancia (con límite de estabilidad) o se añade un…",
"Para una perturbación el error depende de dónde entra: un integrador antes del punto de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Los coeficientes estáticos K_{p}=lím_{s→0}GH, K_{v}=lím_{s→0}sGH…",
"Si el error es demasiado grande, se sube la ganancia (con límite de estabilidad) o se…",
"Para una perturbación el error depende de dónde entra: un integrador antes del punto de…"
],
"d": 7
}
]
},
{
"id": "t6-5",
"tema": "T6",
"title": "Errores en lazo cerrado",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Errores en lazo cerrado",
"sub": "En un lazo con realimentación unitaria, el error es la diferencia entre consigna y salida.",
"d": 6,
"cap": "Su valor final depende de la ganancia del lazo y del tipo del sistema."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"E(s)=\\frac{R(s)}{1+G(s)}"
],
"alt": "E(s)=(R(s))/(1+G(s))",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "text",
"head": "Tipos de sistema y errores",
"body": "Tipo 0 : error finito ante escalón, e_{ss}=1/(1+K_{p}).",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"E(s)=(R(s))/(1+G(s))",
"En un lazo con realimentación unitaria, el error es la diferencia entre consigna y…"
],
"d": 7
}
]
},
{
"id": "t6-6",
"tema": "T6",
"title": "Sensibilidad",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Sensibilidad",
"sub": "La sensibilidad mide cuánto cambia la función de transferencia del lazo cuando cambia un parámetro.",
"d": 6,
"cap": "La sensibilidad mide cuánto cambia la función de transferencia del lazo cuando cambia un parámetro."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"S_G^T=\\frac{\\mathrm d T/T}{\\mathrm dG/G}=\\frac{1}{1+GH}"
],
"alt": "S_{G}^{T}=(d T/T)/(dG/G)=1/(1+GH)",
"note": "La sensibilidad mide cuánto cambia la función de transferencia del lazo cuando cambia un parámetro.",
"d": 9,
"cap": "Un lazo cerrado tiene menos sensibilidad que uno abierto: esa es una de las razones para usar realimentación."
},
{
"t": "end",
"items": [
"S_{G}^{T}=(d T/T)/(dG/G)=1/(1+GH)",
"La sensibilidad mide cuánto cambia la función de transferencia del lazo cuando cambia…",
"Un lazo cerrado tiene menos sensibilidad que uno abierto: esa es una de las razones…"
],
"d": 7
}
]
},
{
"id": "t6-8",
"tema": "T6",
"title": "Método paso a paso · Sistemas realimentados…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Método paso a paso · Sistemas realimentados: errores y…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Comprueba primero que el lazo cerrado es estable : si no, el error no tiene sentido.",
"Escribe la cadena abierta G(s)H(s) y cuenta los polos en el origen: ése es el tipo .",
"Identifica la entrada : escalón, rampa o parábola (y su amplitud).",
"Calcula el coeficiente estático que corresponda y aplica su fórmula."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Calcular el error sin comprobar la estabilidad : el teorema del valor final da entonces un número sin significado. Contar el tipo mirando el lazo cerrado en vez de la cadena abierta GH. Olvidar la amplitud de…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Comprueba primero que el lazo cerrado es estable : si no, el error no tiene sentido.",
"Escribe la cadena abierta G(s)H(s) y cuenta los polos en el origen: ése es el tipo .",
"Identifica la entrada : escalón, rampa o parábola (y su amplitud)."
],
"d": 7
}
]
},
{
"id": "t7-1",
"tema": "T7",
"title": "Estabilidad y criterio de Routh-Hurwitz en 30 s",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Estabilidad y criterio de Routh-Hurwitz en 30 s",
"sub": "Objetivo: determinar si un sistema es estable sin resolver la ecuación característica y hallar el rango de ganancia que…",
"d": 6,
"cap": "Objetivo: determinar si un sistema es estable sin resolver la ecuación característica y hallar el rango de ganancia que mantiene la estabilidad."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un sistema LTI es estable si todos los polos del lazo cerrado tienen parte real negativa , es…",
"Con polos sobre el eje imaginario el sistema es marginalmente estable : oscila sin…",
"Los polos son las raíces de la ecuación característica 1+G(s)H(s)=0, que para orden mayor que…",
"El criterio de Routh-Hurwitz dice cuántas raíces hay en el semiplano derecho sin calcularlas …"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: determinar si un sistema es estable sin resolver la ecuación característica y…",
"Un sistema LTI es estable si todos los polos del lazo cerrado tienen parte real…",
"Con polos sobre el eje imaginario el sistema es marginalmente estable : oscila sin…"
],
"d": 7
}
]
},
{
"id": "t7-2",
"tema": "T7",
"title": "Estable significa: ningún polo en el semiplano…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Estable significa: ningún polo en el semiplano derecho",
"sub": "Un sistema lineal es estable si todos los polos de lazo cerrado tienen parte real negativa (la respuesta transitoria…",
"d": 6,
"cap": "Un sistema lineal es estable si todos los polos de lazo cerrado tienen parte real negativa (la respuesta transitoria muere)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un sistema lineal es estable si todos los polos de lazo cerrado tienen parte real negativa (la…",
"Un solo polo con parte real positiva hace crecer la respuesta sin límite.",
"Resolver el polinomio característico de orden alto es incómodo, así que el criterio de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un sistema lineal es estable si todos los polos de lazo cerrado tienen parte real…",
"Un solo polo con parte real positiva hace crecer la respuesta sin límite.",
"Resolver el polinomio característico de orden alto es incómodo, así que el criterio de…"
],
"d": 7
}
]
},
{
"id": "t7-3",
"tema": "T7",
"title": "Cómo se construye la tabla y los casos…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Cómo se construye la tabla y los casos especiales",
"sub": "Se colocan los coeficientes en dos filas alternas (el 1.º, 3.º,… arriba; el 2.º, 4.º,… debajo) y cada fila siguiente se…",
"d": 6,
"cap": "Se colocan los coeficientes en dos filas alternas (el 1.º, 3.º,… arriba; el 2.º, 4.º,… debajo) y cada fila siguiente se calcula con un determinante…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Se colocan los coeficientes en dos filas alternas (el 1.º, 3.º,… arriba; el 2.º, 4.º,… debajo)…",
"El número de cambios de signo en la primera columna es el número de raíces en el semiplano…",
"Casos especiales: (1) un cero aislado en la primera columna: se sustituye por un ε>0 pequeño y…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Se colocan los coeficientes en dos filas alternas (el 1.º, 3.º,… arriba; el 2.º, 4.º,……",
"El número de cambios de signo en la primera columna es el número de raíces en el…",
"Casos especiales: (1) un cero aislado en la primera columna: se sustituye por un ε>0…"
],
"d": 7
}
]
},
{
"id": "t7-5",
"tema": "T7",
"title": "Estabilidad",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Estabilidad",
"sub": "Un sistema lineal es estable si su respuesta libre tiende a cero.",
"d": 6,
"cap": "Esto ocurre si todos los polos de lazo cerrado están en el semiplano izquierdo del plano s."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Polos en el semiplano izquierdo: estable.",
"Polo en el eje imaginario: estabilidad marginal.",
"Polo en el semiplano derecho: inestable."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Criterio de Routh-Hurwitz",
"body": "Permite saber si hay raíces en el semiplano derecho sin calcularlas.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"Un sistema lineal es estable si su respuesta libre tiende a cero.",
"Polos en el semiplano izquierdo: estable.",
"Polo en el eje imaginario: estabilidad marginal."
],
"d": 7
}
]
},
{
"id": "t7-6",
"tema": "T7",
"title": "Margen de estabilidad",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Margen de estabilidad",
"sub": "El margen de fase y el de ganancia dicen cuánto falta para la inestabilidad.",
"d": 6,
"cap": "El margen de fase y el de ganancia dicen cuánto falta para la inestabilidad."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El margen de fase y el de ganancia dicen cuánto falta para la inestabilidad.",
"Se leen en el diagrama de Bode del lazo abierto."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El margen de fase y el de ganancia dicen cuánto falta para la inestabilidad.",
"Se leen en el diagrama de Bode del lazo abierto."
],
"d": 7
}
]
},
{
"id": "t7-8",
"tema": "T7",
"title": "Método paso a paso · Estabilidad y criterio de…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Método paso a paso · Estabilidad y criterio de…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Escribe la ecuación característica 1+GH=0 y ordénala en potencias decrecientes de s.",
"Aplica la condición necesaria : si falla, ya está, el sistema es inestable.",
"Construye la tabla de Routh fila a fila.",
"Cuenta los cambios de signo de la primera columna: ése es el número de polos inestables."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Aplicar Routh a la función de transferencia en vez de a la ecuación característica 1+GH=0. Olvidar que la condición de coeficientes positivos es necesaria pero no suficiente a partir de orden 3. Equivocarse al…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Escribe la ecuación característica 1+GH=0 y ordénala en potencias decrecientes de s.",
"Aplica la condición necesaria : si falla, ya está, el sistema es inestable.",
"Construye la tabla de Routh fila a fila."
],
"d": 7
}
]
},
{
"id": "t7-9",
"tema": "T7",
"title": "La tabla de Routh, paso a paso",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "La tabla de Routh, paso a paso",
"sub": "La tabla de Routh permite decir cuántas raíces tiene un polinomio en el semiplano derecho sin calcularlas.",
"d": 6,
"cap": "La tabla de Routh permite decir cuántas raíces tiene un polinomio en el semiplano derecho sin calcularlas."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La tabla de Routh permite decir cuántas raíces tiene un polinomio en el semiplano derecho sin…",
"Cada fila se construye con los dos anteriores, y el número de cambios de signo en la primera…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Concluir que el sistema es estable solo porque todos los coeficientes son positivos: es necesario, pero no suficiente. Contar los ceros de la primera columna como cambios de signo sin tratarlos antes.…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"La tabla de Routh permite decir cuántas raíces tiene un polinomio en el semiplano…",
"Cada fila se construye con los dos anteriores, y el número de cambios de signo en la…"
],
"d": 7
}
]
},
{
"id": "t8-1",
"tema": "T8",
"title": "El lugar de las raíces en 30 s",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "El lugar de las raíces en 30 s",
"sub": "Objetivo: trazar el lugar de las raíces de un sistema y usarlo para analizar cómo se mueven los polos del lazo cerrado…",
"d": 6,
"cap": "Objetivo: trazar el lugar de las raíces de un sistema y usarlo para analizar cómo se mueven los polos del lazo cerrado al variar la ganancia."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El lugar de las raíces (LDR) es el dibujo de dónde están los polos del lazo cerrado cuando la…",
"Resuelve de un vistazo lo que Routh responde punto por punto: qué ganancia da qué…",
"Se construye con la condición de ángulo : un punto pertenece al lugar si la suma de los…",
"La condición de módulo da después la K de cada punto: es el producto de las distancias a los…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: trazar el lugar de las raíces de un sistema y usarlo para analizar cómo se…",
"El lugar de las raíces (LDR) es el dibujo de dónde están los polos del lazo cerrado…",
"Resuelve de un vistazo lo que Routh responde punto por punto: qué ganancia da qué…"
],
"d": 7
}
]
},
{
"id": "t8-2",
"tema": "T8",
"title": "Qué es el lugar de las raíces",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Qué es el lugar de las raíces",
"sub": "El lugar de las raíces (LDR) es el dibujo de cómo se mueven los polos de lazo cerrado cuando la ganancia K va de 0 a ∞.",
"d": 6,
"cap": "El lugar de las raíces (LDR) es el dibujo de cómo se mueven los polos de lazo cerrado cuando la ganancia K va de 0 a ∞."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El lugar de las raíces (LDR) es el dibujo de cómo se mueven los polos de lazo cerrado cuando…",
"Parten de los polos de lazo abierto (K=0) y terminan en los ceros (o en el infinito).",
"Es una herramienta de diseño : si sabes dónde quieres los polos (por M_{p} y t_{s}), el LDR te…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El lugar de las raíces (LDR) es el dibujo de cómo se mueven los polos de lazo cerrado…",
"Parten de los polos de lazo abierto (K=0) y terminan en los ceros (o en el infinito).",
"Es una herramienta de diseño : si sabes dónde quieres los polos (por M_{p} y t_{s}), el…"
],
"d": 7
}
]
},
{
"id": "t8-3",
"tema": "T8",
"title": "Reglas para dibujarlo a mano",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Reglas para dibujarlo a mano",
"sub": "Receta: (1) marca polos (×) y ceros (○) de lazo abierto; (2) el eje real pertenece al LDR donde a la derecha hay un…",
"d": 6,
"cap": "Receta: (1) marca polos (×) y ceros (○) de lazo abierto; (2) el eje real pertenece al LDR donde a la derecha hay un número impar de polos y ceros…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Receta: (1) marca polos (×) y ceros (○) de lazo abierto; (2) el eje real pertenece al LDR…",
"Cuando n-m≥2, la suma de los polos de lazo cerrado es constante: si dos se alejan hacia la…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Receta: (1) marca polos (×) y ceros (○) de lazo abierto; (2) el eje real pertenece al…",
"Cuando n-m≥2, la suma de los polos de lazo cerrado es constante: si dos se alejan hacia…"
],
"d": 7
}
]
},
{
"id": "t8-5",
"tema": "T8",
"title": "Qué es el lugar de las raíces",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Qué es el lugar de las raíces",
"sub": "El lugar de las raíces muestra cómo se mueven los polos de lazo cerrado cuando varía la ganancia K.",
"d": 6,
"cap": "Permite ver la estabilidad y la respuesta en función de K."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"1+K\\,G(s)H(s)=0"
],
"alt": "1+KG(s)H(s)=0",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "text",
"head": "Reglas de construcción",
"body": "Hay tantas ramas como polos.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"1+KG(s)H(s)=0",
"El lugar de las raíces muestra cómo se mueven los polos de lazo cerrado cuando varía la…"
],
"d": 7
}
]
},
{
"id": "t8-6",
"tema": "T8",
"title": "Uso práctico",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Uso práctico",
"sub": "Para fijar K con una especificación de sobreimpulso, se traza la línea de ζ constante sobre el lugar y se busca el…",
"d": 6,
"cap": "Para fijar K con una especificación de sobreimpulso, se traza la línea de ζ constante sobre el lugar y se busca el punto de corte."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Para fijar K con una especificación de sobreimpulso, se traza la línea de ζ constante sobre el…",
"Ese punto da K con la condición de módulo."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Si el lugar entra en el semiplano derecho, existe un valor de K para el que el sistema es inestable.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Para fijar K con una especificación de sobreimpulso, se traza la línea de ζ constante…",
"Ese punto da K con la condición de módulo."
],
"d": 7
}
]
},
{
"id": "t8-8",
"tema": "T8",
"title": "Método paso a paso · El lugar de las raíces",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Método paso a paso · El lugar de las raíces",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Escribe la cadena abierta en forma de polos y ceros y márcalos en el plano (× y ○).",
"Determina los tramos del eje real que pertenecen al lugar.",
"Calcula el número de asíntotas , sus ángulos y el centroide.",
"Busca los puntos de ruptura resolviendo dK/ds=0, y quédate con las soluciones que caen dentro…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar que el lugar es simétrico respecto del eje real: si sale asimétrico, hay un error. Contar mal los tramos del eje real: la regla es número impar a la derecha , contando polos y ceros con su…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Escribe la cadena abierta en forma de polos y ceros y márcalos en el plano (× y ○).",
"Determina los tramos del eje real que pertenecen al lugar.",
"Calcula el número de asíntotas , sus ángulos y el centroide."
],
"d": 7
}
]
},
{
"id": "t9-1",
"tema": "T9",
"title": "Diseño de compensadores de adelanto y atraso en…",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Diseño de compensadores de adelanto y atraso en 30 s",
"sub": "Objetivo: diseñar redes de adelanto, atraso y adelanto-atraso mediante la reforma del lugar de las raíces para cumplir…",
"d": 6,
"cap": "Objetivo: diseñar redes de adelanto, atraso y adelanto-atraso mediante la reforma del lugar de las raíces para cumplir especificaciones de…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Si las especificaciones caen fuera del lugar de las raíces, ninguna ganancia las cumple: hay…",
"La red de adelanto aporta fase positiva y atrae el lugar a la izquierda : mejora el…",
"La red de atraso se coloca cerca del origen, con el cero y el polo muy juntos: casi no mueve…",
"La red de adelanto-atraso combina ambas cuando hay que mejorar las dos cosas: primero se…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: diseñar redes de adelanto, atraso y adelanto-atraso mediante la reforma del…",
"Si las especificaciones caen fuera del lugar de las raíces, ninguna ganancia las…",
"La red de adelanto aporta fase positiva y atrae el lugar a la izquierda : mejora el…"
],
"d": 7
}
]
},
{
"id": "t9-2",
"tema": "T9",
"title": "Cuándo hace falta un compensador",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Cuándo hace falta un compensador",
"sub": "Si con solo ajustar la ganancia el LDR no pasa por los polos deseados (los que cumplen M_{p} y t_{s}), hay que…",
"d": 6,
"cap": "Si con solo ajustar la ganancia el LDR no pasa por los polos deseados (los que cumplen M_{p} y t_{s}), hay que modificar el LDR añadiendo un…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Si con solo ajustar la ganancia el LDR no pasa por los polos deseados (los que cumplen M_{p} y…",
"La red de adelanto (z red de atraso ((z>p, ambos cerca del origen) apenas cambia el LDR pero…",
"Un PID es la combinación de ambas ideas (la parte integral actúa como atraso; la derivada…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Si con solo ajustar la ganancia el LDR no pasa por los polos deseados (los que cumplen…",
"La red de adelanto (z red de atraso ((z>p, ambos cerca del origen) apenas cambia el LDR…",
"Un PID es la combinación de ambas ideas (la parte integral actúa como atraso; la…"
],
"d": 7
}
]
},
{
"id": "t9-3",
"tema": "T9",
"title": "Método de cancelación para un adelanto",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Método de cancelación para un adelanto",
"sub": "Receta del adelanto en cuatro pasos: (1) de M_{p} y t_{s} sale el polo deseado s_{d}=-σ+jω_{d}; (2) mide la fase que…",
"d": 6,
"cap": "Receta del adelanto en cuatro pasos: (1) de M_{p} y t_{s} sale el polo deseado s_{d}=-σ+jω_{d}; (2) mide la fase que falta …"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Receta del adelanto en cuatro pasos: (1) de M_{p} y t_{s} sale el polo deseado…",
"Comprueba al final los demás polos y el error estático (si no basta, añade un atraso).",
"La alternativa, el método de la bisectriz , da el mayor cociente β."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Receta del adelanto en cuatro pasos: (1) de M_{p} y t_{s} sale el polo deseado…",
"Comprueba al final los demás polos y el error estático (si no basta, añade un atraso).",
"La alternativa, el método de la bisectriz , da el mayor cociente β."
],
"d": 7
}
]
},
{
"id": "t9-5",
"tema": "T9",
"title": "Por qué compensar",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Por qué compensar",
"sub": "Un compensador es un bloque que se añade al controlador para que el sistema cumpla especificaciones de error…",
"d": 6,
"cap": "Un compensador es un bloque que se añade al controlador para que el sistema cumpla especificaciones de error…"
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"C(s)=K_c\\,\\frac{1+\\tau s}{1+\\alpha\\tau s}\\qquad\\alpha<1",
"C(s)=K_c\\,\\frac{1+\\tau s}{1+\\beta\\tau s}\\qquad\\beta>1"
],
"alt": "C(s)=K_{c}(1+τ s)/(1+ατ s) α<1",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "text",
"head": "Compensador de atraso",
"body": "Reduce la ganancia a alta frecuencia sin mover mucho la frecuencia de cruce.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"C(s)=K_{c}(1+τ s)/(1+ατ s) α<1",
"Un compensador es un bloque que se añade al controlador para que el sistema cumpla…"
],
"d": 7
}
]
},
{
"id": "t9-6",
"tema": "T9",
"title": "Procedimiento de diseño con Bode",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Procedimiento de diseño con Bode",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Ajusta K para cumplir el error en régimen permanente.",
"Dibuja el Bode y mide el margen de fase.",
"Calcula cuánta fase hay que añadir y elige α.",
"Coloca el compensador para que su máxima fase caiga en la nueva frecuencia de cruce."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Ajusta K para cumplir el error en régimen permanente.",
"Dibuja el Bode y mide el margen de fase.",
"Calcula cuánta fase hay que añadir y elige α."
],
"d": 7
}
]
},
{
"id": "t9-8",
"tema": "T9",
"title": "Método paso a paso · Diseño de compensadores de…",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Método paso a paso · Diseño de compensadores de…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Traduce las especificaciones a un polo deseado s_{d} en el plano s.",
"Comprueba si s_{d} está en el lugar actual: evalúa la condición de ángulo con la planta.",
"Si falta fase, diseña un adelanto : elige el método (cancelación o bisectriz) y coloca z y p.",
"Calcula K_{c} con la condición de módulo en s_{d}."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Diseñar el compensador sin traducir antes las especificaciones a un punto del plano s. Colocar el par del atraso lejos del origen: entonces sí mueve el lugar y estropea el transitorio. Usar una red de adelanto…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Traduce las especificaciones a un polo deseado s_{d} en el plano s.",
"Comprueba si s_{d} está en el lugar actual: evalúa la condición de ángulo con la planta.",
"Si falta fase, diseña un adelanto : elige el método (cancelación o bisectriz) y coloca…"
],
"d": 7
}
]
}
];
