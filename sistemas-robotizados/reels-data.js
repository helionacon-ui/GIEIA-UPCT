/* Reels generados a partir del desarrollo teórico de cada tema. */
window.REELS = [
{
"id": "t1-1",
"tema": "T1",
"title": "El robot industrial en 30 s",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "El robot industrial en 30 s",
"sub": "Objetivo: saber qué es un robot industrial, contar sus grados de libertad, reconocer las configuraciones clásicas y…",
"d": 6,
"cap": "Objetivo: saber qué es un robot industrial, contar sus grados de libertad, reconocer las configuraciones clásicas y distinguir precisión…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un robot industrial es, según la definición de la ISO, un manipulador multifuncional y…",
"Un robot es una cadena cinemática abierta : una sucesión de eslabones rígidos unidos por…",
"Las articulaciones industriales son casi siempre de un solo grado de libertad: rotación (R…",
"Los grados de libertad (gdl) de un robot son el número de variables independientes que hay que…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: saber qué es un robot industrial, contar sus grados de libertad, reconocer…",
"Un robot industrial es, según la definición de la ISO, un manipulador multifuncional y…",
"Un robot es una cadena cinemática abierta : una sucesión de eslabones rígidos unidos…"
],
"d": 7
}
]
},
{
"id": "t1-2",
"tema": "T1",
"title": "Grados de libertad y tipos de robot",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Grados de libertad y tipos de robot",
"sub": "Un robot industrial es una cadena de eslabones rígidos unidos por articulaciones; cada articulación (de giro R o…",
"d": 6,
"cap": "Un robot industrial es una cadena de eslabones rígidos unidos por articulaciones; cada articulación (de giro R o deslizante P ) aporta 1 grado de…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un robot industrial es una cadena de eslabones rígidos unidos por articulaciones; cada…",
"Para colocar una herramienta en cualquier posición y orientación del espacio hacen falta 6 (3…",
"Las configuraciones se nombran con las articulaciones desde la base: RRR (antropomórfico), RRP…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un robot industrial es una cadena de eslabones rígidos unidos por articulaciones; cada…",
"Para colocar una herramienta en cualquier posición y orientación del espacio hacen…",
"Las configuraciones se nombran con las articulaciones desde la base: RRR…"
],
"d": 7
}
]
},
{
"id": "t1-3",
"tema": "T1",
"title": "Mecanismos, alcance y especificaciones",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Mecanismos, alcance y especificaciones",
"sub": "Para mecanismos con lazos cerrados (como un cuadrilátero articulado) se usa la fórmula de Grübler: M=6(N-1-J)+Σ f_{i}…",
"d": 6,
"cap": "Para mecanismos con lazos cerrados (como un cuadrilátero articulado) se usa la fórmula de Grübler: M=6(N-1-J)+Σ f_{i} en el espacio, y con 3 en lugar…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Para mecanismos con lazos cerrados (como un cuadrilátero articulado) se usa la fórmula de…",
"El alcance de un brazo plano de dos eslabones es una corona circular: |l_{1}-l_{2}|≤ r≤…",
"Entre las especificaciones de un robot, la resolución es el menor movimiento que puede…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Para mecanismos con lazos cerrados (como un cuadrilátero articulado) se usa la fórmula…",
"El alcance de un brazo plano de dos eslabones es una corona circular: |l_{1}-l_{2}|≤ r≤…",
"Entre las especificaciones de un robot, la resolución es el menor movimiento que puede…"
],
"d": 7
}
]
},
{
"id": "t1-5",
"tema": "T1",
"title": "Método paso a paso · El robot industrial",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Método paso a paso · El robot industrial",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Contar grados de libertad: identifica cada articulación en el dibujo, mira si gira o desliza y…",
"Nombrar la configuración: fíjate sólo en las tres primeras articulaciones y escribe la…",
"Identificar la muñeca: busca tres ejes consecutivos que se corten en un punto. Ese punto es el…",
"Decidir si un punto es alcanzable: calcula la distancia del punto a la base y compárala con…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Decir que un robot con 6 articulaciones tiene 6 eslabones. Tiene 6 articulaciones, 6 eslabones móviles y 7 cuerpos contando la base. Confundir precisión con repetibilidad. El catálogo de un robot industrial da…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Contar grados de libertad: identifica cada articulación en el dibujo, mira si gira o…",
"Nombrar la configuración: fíjate sólo en las tres primeras articulaciones y escribe la…",
"Identificar la muñeca: busca tres ejes consecutivos que se corten en un punto. Ese…"
],
"d": 7
}
]
},
{
"id": "t2-1",
"tema": "T2",
"title": "Sistemas de referencia y matrices de rotación…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Sistemas de referencia y matrices de rotación en 30 s",
"sub": "Objetivo: representar la orientación de un sólido con una matriz de rotación, componer giros y pasar de una…",
"d": 6,
"cap": "Objetivo: representar la orientación de un sólido con una matriz de rotación, componer giros y pasar de una representación a otra."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un sistema de referencia es una terna de ejes ortonormales dextrógiros (x,y,z) con un origen.…",
"La matriz de rotación ^{A}R_{B} tiene por columnas los vectores unitarios de los ejes de B…",
"Esa misma matriz sirve para dos cosas distintas: cambiar de base un vector…",
"Las matrices de rotación son ortonormales : sus columnas (y sus filas) son unitarias y…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: representar la orientación de un sólido con una matriz de rotación, componer…",
"Un sistema de referencia es una terna de ejes ortonormales dextrógiros (x,y,z) con un…",
"La matriz de rotación ^{A}R_{B} tiene por columnas los vectores unitarios de los ejes…"
],
"d": 7
}
]
},
{
"id": "t2-2",
"tema": "T2",
"title": "Qué es una matriz de rotación",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Qué es una matriz de rotación",
"sub": "Una matriz de rotación 3×3 dice cómo está girado un sistema de ejes respecto a otro; también sirve para girar un vector.",
"d": 6,
"cap": "Una matriz de rotación 3×3 dice cómo está girado un sistema de ejes respecto a otro; también sirve para girar un vector."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una matriz de rotación 3×3 dice cómo está girado un sistema de ejes respecto a otro; también…",
"Sus columnas son los ejes del sistema nuevo escritos en el viejo, y por eso son…",
"Tiene propiedades muy cómodas: R^{-1}=R^{T} (invertir es trasponer), det R=+1 y…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una matriz de rotación 3×3 dice cómo está girado un sistema de ejes respecto a otro…",
"Sus columnas son los ejes del sistema nuevo escritos en el viejo, y por eso son…",
"Tiene propiedades muy cómodas: R^{-1}=R^{T} (invertir es trasponer), det R=+1 y…"
],
"d": 7
}
]
},
{
"id": "t2-3",
"tema": "T2",
"title": "Orden de las rotaciones y eje-ángulo",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Orden de las rotaciones y eje-ángulo",
"sub": "Las rotaciones no conmutan : girar 90° alrededor de x y luego 90° alrededor de z no da lo mismo que al revés.",
"d": 6,
"cap": "Las rotaciones no conmutan : girar 90° alrededor de x y luego 90° alrededor de z no da lo mismo que al revés."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Las rotaciones no conmutan : girar 90° alrededor de x y luego 90° alrededor de z no da lo…",
"Por eso hay que fijarse en si cada giro es respecto a ejes fijos (se premultiplica…",
"Toda composición de giros equivale a un único giro θ alrededor de un eje k ( eje-ángulo ): el…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Las rotaciones no conmutan : girar 90° alrededor de x y luego 90° alrededor de z no da…",
"Por eso hay que fijarse en si cada giro es respecto a ejes fijos (se premultiplica…",
"Toda composición de giros equivale a un único giro θ alrededor de un eje k ( eje-ángulo…"
],
"d": 7
}
]
},
{
"id": "t2-4",
"tema": "T2",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Fórmulas y conceptos que hay que saber · Sistemas de…",
"sub": "Rotaciones básicas (ángulo θ, sentido antihorario mirando el eje de frente): Propiedades: R^{-1}=R^{T} · det R=+1 ·…",
"d": 6,
"cap": "Cambio de base de un vector: ^{A}v=^{A}R_{B}^{B}v."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"R(x,\\theta)=\\begin{pmatrix}1&0&0\\\\ 0&\\cos\\theta&-\\sin\\theta\\\\ 0&\\sin\\theta&\\cos\\theta\\end{pmatrix}\\quad\nR(y,\\theta)=\\begin{pmatrix}\\cos\\theta&0&\\sin\\theta\\\\ 0&1&0\\\\ -\\sin\\theta&0&\\cos\\theta\\end{pmatrix}",
"R(z,\\theta)=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta&0\\\\ \\sin\\theta&\\cos\\theta&0\\\\ 0&0&1\\end{pmatrix}"
],
"alt": "R(x,θ)=1 0 0 0 cosθ -sinθ 0 sinθ cosθ R(y,θ)=cosθ 0 sinθ 0…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"\\cos\\theta=\\frac{\\operatorname{tr}(R)-1}{2},\\qquad\n\\vec k=\\frac{1}{2\\sin\\theta}\\begin{pmatrix}r_{32}-r_{23}\\\\ r_{13}-r_{31}\\\\ r_{21}-r_{12}\\end{pmatrix}"
],
"alt": "cosθ=(tr(R)-1)/2, k=1/2sinθr_{32}-r_{23} r_{13}-r_{31}…",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "end",
"items": [
"R(x,θ)=1 0 0 0 cosθ -sinθ 0 sinθ cosθ R(y,θ)=cosθ 0 sinθ 0 1 0 -sinθ 0 cosθ",
"Rotaciones básicas (ángulo θ, sentido antihorario mirando el eje de frente)…"
],
"d": 7
}
]
},
{
"id": "t2-5",
"tema": "T2",
"title": "Método paso a paso · Sistemas de referencia y…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Método paso a paso · Sistemas de referencia y matrices…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para escribir ^{A}R_{B} a partir de un dibujo: coge el eje x_{B}, mira hacia dónde apunta en…",
"Para comprobar que una matriz es de rotación: columnas unitarias, perpendiculares dos a dos y…",
"Para componer: pregúntate siempre «¿este giro es respecto a los ejes de partida o respecto a…",
"Para invertir un cambio de sistema: traspón. Nunca calcules la inversa a mano."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Confundir ^{A}R_{B} con ^{B}R_{A}. Memoriza la frase: «las columnas de ^{A}R_{B} son los ejes de B vistos desde A ». Multiplicar giros en el orden equivocado. Es el error que más puntos cuesta y se evita…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Para escribir ^{A}R_{B} a partir de un dibujo: coge el eje x_{B}, mira hacia dónde…",
"Para comprobar que una matriz es de rotación: columnas unitarias, perpendiculares dos a…",
"Para componer: pregúntate siempre «¿este giro es respecto a los ejes de partida o…"
],
"d": 7
}
]
},
{
"id": "t3-1",
"tema": "T3",
"title": "Matrices de transformación homogénea en 30 s",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Matrices de transformación homogénea en 30 s",
"sub": "Objetivo: manejar la MTH como la herramienta que une posición y orientación, componer cadenas de transformaciones e…",
"d": 6,
"cap": "Objetivo: manejar la MTH como la herramienta que une posición y orientación, componer cadenas de transformaciones e invertirlas sin calcular inversas."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Una rotación sola no basta: los sistemas de un robot están además desplazados unos de otros.…",
"Su estructura es siempre la misma: arriba a la izquierda la rotación 3×3, arriba a la derecha…",
"Los vectores se escriben en coordenadas homogéneas : un punto es (x,y,z,1) y una dirección es…",
"La propiedad que lo justifica todo es la composición en cadena …"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: manejar la MTH como la herramienta que une posición y orientación, componer…",
"Una rotación sola no basta: los sistemas de un robot están además desplazados unos de…",
"Su estructura es siempre la misma: arriba a la izquierda la rotación 3×3, arriba a la…"
],
"d": 7
}
]
},
{
"id": "t3-2",
"tema": "T3",
"title": "La matriz homogénea: giro y posición en una sola",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "La matriz homogénea: giro y posición en una sola",
"sub": "Una matriz de rotación solo describe la orientación; para describir también la posición se amplía a una matriz 4×4…",
"d": 6,
"cap": "Una matriz de rotación solo describe la orientación; para describir también la posición se amplía a una matriz 4×4: arriba a la izquierda la rotación…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una matriz de rotación solo describe la orientación; para describir también la posición se…",
"Sus columnas son los ejes n,o,a de la herramienta (a, «aproximación», es hacia donde apunta la…",
"Aplicarla a un punto (x,y,z,1)^{T} lo gira y lo traslada."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una matriz de rotación solo describe la orientación; para describir también la posición…",
"Sus columnas son los ejes n,o,a de la herramienta (a, «aproximación», es hacia donde…",
"Aplicarla a un punto (x,y,z,1)^{T} lo gira y lo traslada."
],
"d": 7
}
]
},
{
"id": "t3-3",
"tema": "T3",
"title": "Componer transformaciones y la inversa",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Componer transformaciones y la inversa",
"sub": "Como las rotaciones, las transformaciones no conmutan : «trasladar y luego girar» no es lo mismo que «girar y luego…",
"d": 6,
"cap": "Como las rotaciones, las transformaciones no conmutan : «trasladar y luego girar» no es lo mismo que «girar y luego trasladar», porque al girar se…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Como las rotaciones, las transformaciones no conmutan : «trasladar y luego girar» no es lo…",
"Regla: si cada transformación se expresa respecto al sistema móvil (el resultado de las…",
"La inversa no es la traspuesta, sino T^{-1}=R^{T} -R^{T}p 0 1: se trasponen las rotaciones y…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Como las rotaciones, las transformaciones no conmutan : «trasladar y luego girar» no es…",
"Regla: si cada transformación se expresa respecto al sistema móvil (el resultado de las…",
"La inversa no es la traspuesta, sino T^{-1}=R^{T} -R^{T}p 0 1: se trasponen las…"
],
"d": 7
}
]
},
{
"id": "t3-4",
"tema": "T3",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Fórmulas y conceptos que hay que saber · Matrices de…",
"sub": "Estructura: Los vectores n,o,a se llaman normal, orientación y aproximación y son los ejes x,y,z de la herramienta; a…",
"d": 6,
"cap": "Transformaciones elementales: Composición: ^{A}T_{C}=^{A}T_{B}^{B}T_{C} · cambio de coordenadas de un punto: ^{A}p=^{A}T_{B}^{B}p."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"{}^{A}T_{B}=\\begin{pmatrix} {}^{A}R_{B} & {}^{A}p_{B}\\\\ 0\\ 0\\ 0 & 1\\end{pmatrix}=\n\\begin{pmatrix} n_x&o_x&a_x&p_x\\\\ n_y&o_y&a_y&p_y\\\\ n_z&o_z&a_z&p_z\\\\ 0&0&0&1\\end{pmatrix}",
"\\operatorname{Tras}(\\vec p)=\\begin{pmatrix}1&0&0&p_x\\\\ 0&1&0&p_y\\\\ 0&0&1&p_z\\\\ 0&0&0&1\\end{pmatrix},\\qquad\n\\operatorname{Rot}(z,\\theta)=\\begin{pmatrix}c\\theta&-s\\theta&0&0\\\\ s\\theta&c\\theta&0&0\\\\ 0&0&1&0\\\\ 0&0&0&1\\end{pmatrix}"
],
"alt": "^{A}T_{B}= ^{A}R_{B} ^{A}p_{B} 0 0 0 1= n_{x} o_{x} a_{x}…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"{}^{B}T_{A}=\\left({}^{A}T_{B}\\right)^{-1}=\\begin{pmatrix}{}^{A}R_{B}^{T} & -{}^{A}R_{B}^{T}\\,{}^{A}p_{B}\\\\ 0\\ 0\\ 0&1\\end{pmatrix}"
],
"alt": "^{B}T_{A}=(^{A}T_{B})^{-1}=^{A}R_{B}^{T}…",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "end",
"items": [
"^{A}T_{B}= ^{A}R_{B} ^{A}p_{B} 0 0 0 1= n_{x} o_{x} a_{x} p_{x} n_{y} o_{y} a_{y} p_{y}…",
"Estructura: Los vectores n,o,a se llaman normal, orientación y aproximación y son los…"
],
"d": 7
}
]
},
{
"id": "t3-5",
"tema": "T3",
"title": "Método paso a paso · Matrices de transformación…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Método paso a paso · Matrices de transformación…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Escribir la cadena: recorre el dibujo del origen al destino y escribe una transformación…",
"Comprobar que los índices encajan: ^{0}A_{1}^{1}A_{2}^{2}A_{3}. Si un superíndice no coincide…",
"Invertir: usa la fórmula cerrada. Traspón el bloque de rotación y calcula -R^{T}p.",
"Despejar incógnitas: premultiplica o postmultiplica por inversas hasta dejar sola la matriz…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Multiplicar ^{A}T_{B} por ^{C}T_{D} sin comprobar que B=C. El producto existe matemáticamente pero no significa nada. Invertir una MTH como R^{T} -p, olvidando girar la posición. El término correcto es…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Escribir la cadena: recorre el dibujo del origen al destino y escribe una…",
"Comprobar que los índices encajan: ^{0}A_{1}^{1}A_{2}^{2}A_{3}. Si un superíndice no…",
"Invertir: usa la fórmula cerrada. Traspón el bloque de rotación y calcula -R^{T}p."
],
"d": 7
}
]
},
{
"id": "t4-1",
"tema": "T4",
"title": "Cuaternios en 30 s",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Cuaternios en 30 s",
"sub": "Objetivo: representar una rotación con un cuaternio, multiplicar cuaternios, rotar vectores con ellos y encadenar…",
"d": 6,
"cap": "Objetivo: representar una rotación con un cuaternio, multiplicar cuaternios, rotar vectores con ellos y encadenar transformaciones sin matrices."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un cuaternio es un número de cuatro componentes Q=(q_{0},q_{1},q_{2},q_{3})=q_{0}+q_{1}…",
"Los cuaternios unitarios (|Q|=1) representan rotaciones. La relación con el par eje-ángulo es…",
"La gran ventaja frente a las matrices: cuatro números en vez de nueve, composición más barata…",
"Los robots industriales los usan de verdad: en el lenguaje RAPID de ABB, un robtarget guarda…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: representar una rotación con un cuaternio, multiplicar cuaternios, rotar…",
"Un cuaternio es un número de cuatro componentes Q=(q_{0},q_{1},q_{2},q_{3})=q_{0}+q_{1}…",
"Los cuaternios unitarios (|Q|=1) representan rotaciones. La relación con el par…"
],
"d": 7
}
]
},
{
"id": "t4-2",
"tema": "T4",
"title": "Cuaternios: giro con cuatro números",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Cuaternios: giro con cuatro números",
"sub": "Un cuaternio unitario representa un giro de ángulo θ alrededor de un eje k con cuatro números: Q=(cosθ/2, ksinθ/2).",
"d": 6,
"cap": "Un cuaternio unitario representa un giro de ángulo θ alrededor de un eje k con cuatro números: Q=(cosθ/2, ksinθ/2)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un cuaternio unitario representa un giro de ángulo θ alrededor de un eje k con cuatro números…",
"Ventajas respecto a las matrices: usa 4 números en vez de 9, es más fácil de componer y de…",
"Para girar un vector v se escribe como cuaternio puro V=(0,v) y se calcula V'=Q* V* Q^{*}, con…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un cuaternio unitario representa un giro de ángulo θ alrededor de un eje k con cuatro…",
"Ventajas respecto a las matrices: usa 4 números en vez de 9, es más fácil de componer y…",
"Para girar un vector v se escribe como cuaternio puro V=(0,v) y se calcula V'=Q* V*…"
],
"d": 7
}
]
},
{
"id": "t4-3",
"tema": "T4",
"title": "Producto y composición de cuaternios",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Producto y composición de cuaternios",
"sub": "El producto es Q* P=(q_{0}p_{0}-q·p, q_{0}p+p_{0}q+q×p).",
"d": 6,
"cap": "El producto es Q* P=(q_{0}p_{0}-q·p, q_{0}p+p_{0}q+q×p)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El producto es Q* P=(q_{0}p_{0}-q·p, q_{0}p+p_{0}q+q×p).",
"Como las matrices, no conmuta, por el término vectorial q×p.",
"Para componer giros se multiplica Q_{total}=Q_{1}* Q_{2}, en el mismo orden que las matrices…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El producto es Q* P=(q_{0}p_{0}-q·p, q_{0}p+p_{0}q+q×p).",
"Como las matrices, no conmuta, por el término vectorial q×p.",
"Para componer giros se multiplica Q_{total}=Q_{1}* Q_{2}, en el mismo orden que las…"
],
"d": 7
}
]
},
{
"id": "t4-4",
"tema": "T4",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Fórmulas y conceptos que hay que saber · Cuaternios",
"sub": "De eje-ángulo a cuaternio: Producto (la fórmula que hay que saberse de memoria): Conjugado e inverso: Q^{*}=(q_{0},-q)…",
"d": 6,
"cap": "Rotación de un vector (se escribe el vector como cuaternio puro V=(0,v)): Composición de rotaciones: Q_{total}=Q_{1}* Q_{2} (primero Q_{1} respecto a…"
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"Q=\\left(\\cos\\frac{\\theta}{2},\\ \\vec k\\,\\sin\\frac{\\theta}{2}\\right),\\qquad |\\vec k|=1",
"Q\\ast P=\\left(q_0p_0-\\vec q\\cdot\\vec p,\\ \\ q_0\\vec p+p_0\\vec q+\\vec q\\times\\vec p\\right)"
],
"alt": "Q=(cosθ/2, ksinθ/2), |k|=1",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"V'=Q\\ast V\\ast Q^{*}",
"Q_{0n}=Q_{01}\\ast Q_{12}\\ast\\cdots,\\qquad\n{}^{0}p_{n}={}^{0}p_{n-1}+Q_{0,n-1}\\ast {}^{n-1}r_{n}\\ast Q_{0,n-1}^{*}"
],
"alt": "V'=Q* V* Q^{*}",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "end",
"items": [
"Q=(cosθ/2, ksinθ/2), |k|=1",
"De eje-ángulo a cuaternio: Producto (la fórmula que hay que saberse de memoria)…"
],
"d": 7
}
]
},
{
"id": "t4-5",
"tema": "T4",
"title": "Método paso a paso · Cuaternios",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Método paso a paso · Cuaternios",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Escribir cada rotación como cuaternio: coge el ángulo, pártelo por dos, y monta (cosθ/2…",
"Componer: multiplica en el mismo orden en que multiplicarías las matrices. El criterio de…",
"Encadenar posiciones: la posición del nuevo origen es la anterior más el vector de traslación…",
"Rotar un vector: Q*(0,v)* Q^{*}. El resultado tiene siempre parte escalar cero; si no te sale…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar la mitad del ángulo . Es el error más frecuente con diferencia: un giro de 90° lleva cos 45^{°}, no cos 90^{°}. Sumar las traslaciones sin rotarlas. Cada ^{i}r_{i+1} está expresado en el sistema i y…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Escribir cada rotación como cuaternio: coge el ángulo, pártelo por dos, y monta (cosθ/2…",
"Componer: multiplica en el mismo orden en que multiplicarías las matrices. El criterio…",
"Encadenar posiciones: la posición del nuevo origen es la anterior más el vector de…"
],
"d": 7
}
]
},
{
"id": "t5-1",
"tema": "T5",
"title": "Cinemática directa: Denavit-Hartenberg en 30 s",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Cinemática directa: Denavit-Hartenberg en 30 s",
"sub": "Objetivo: colocar los sistemas de ejes de un robot siguiendo el algoritmo D-H, rellenar la tabla de parámetros y…",
"d": 6,
"cap": "Objetivo: colocar los sistemas de ejes de un robot siguiendo el algoritmo D-H, rellenar la tabla de parámetros y obtener la matriz del extremo."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La cinemática directa responde a: dadas las variables articulares q_{1}… q_{n}, ¿dónde está y…",
"Podríamos colocar los sistemas de ejes como quisiéramos, pero entonces cada eslabón…",
"Las dos reglas son: el eje z_{i} va a lo largo del eje de la articulación i+1 , y el eje x_{i}…",
"Los cuatro parámetros tienen significado geométrico claro: θ_{i}: ángulo de x_{i-1} a x_{i}…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: colocar los sistemas de ejes de un robot siguiendo el algoritmo D-H, rellenar…",
"La cinemática directa responde a: dadas las variables articulares q_{1}… q_{n}, ¿dónde…",
"Podríamos colocar los sistemas de ejes como quisiéramos, pero entonces cada eslabón…"
],
"d": 7
}
]
},
{
"id": "t5-2",
"tema": "T5",
"title": "Denavit-Hartenberg: cuatro parámetros por…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Denavit-Hartenberg: cuatro parámetros por eslabón",
"sub": "Escribir la matriz de cada eslabón a mano es un lío; Denavit-Hartenberg (D-H) lo estandariza: colocando un sistema de…",
"d": 6,
"cap": "Escribir la matriz de cada eslabón a mano es un lío; Denavit-Hartenberg (D-H) lo estandariza: colocando un sistema de ejes en cada articulación con…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Escribir la matriz de cada eslabón a mano es un lío; Denavit-Hartenberg (D-H) lo estandariza…",
"En una articulación de giro la variable es θ_{i}; en una prismática, d_{i}."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Escribir la matriz de cada eslabón a mano es un lío; Denavit-Hartenberg (D-H) lo…",
"En una articulación de giro la variable es θ_{i}; en una prismática, d_{i}."
],
"d": 7
}
]
},
{
"id": "t5-3",
"tema": "T5",
"title": "La matriz de cada eslabón y la cinemática…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "La matriz de cada eslabón y la cinemática directa",
"sub": "Con los cuatro parámetros, cada eslabón tiene la misma matriz…",
"d": 6,
"cap": "Con los cuatro parámetros, cada eslabón tiene la misma matriz ^{i-1}A_{i}=Rot(z,θ_{i})Tras(z,d_{i})Tras(x,a_{i})Rot(x,α_{i})."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Con los cuatro parámetros, cada eslabón tiene la misma matriz…",
"La cinemática directa consiste en multiplicarlas todas…",
"Para un brazo plano de dos giros (α=0, d=0) sale lo conocido: x=l_{1}c_{1}+l_{2}c_{12}…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Con los cuatro parámetros, cada eslabón tiene la misma matriz…",
"La cinemática directa consiste en multiplicarlas todas…",
"Para un brazo plano de dos giros (α=0, d=0) sale lo conocido: x=l_{1}c_{1}+l_{2}c_{12}…"
],
"d": 7
}
]
},
{
"id": "t5-4",
"tema": "T5",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Fórmulas y conceptos que hay que saber · Cinemática directa…",
"sub": "Matriz de un eslabón (la fórmula que hay que saber de memoria): Cinemática directa completa…",
"d": 6,
"cap": "Brazo planar 2R (a_{1}=l_{1}, a_{2}=l_{2}, resto nulo): x=l_{1}c_{1}+l_{2}c_{12}, y=l_{1}s_{1}+l_{2}s_{12}, con c_{12}=cos(q_{1}+q_{2})."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"{}^{i-1}A_{i}=\\operatorname{Rot}(z,\\theta_i)\\operatorname{Tras}(z,d_i)\\operatorname{Tras}(x,a_i)\\operatorname{Rot}(x,\\alpha_i)",
"r=l_2c_2+l_3c_{23},\\qquad x=r\\,c_1,\\quad y=r\\,s_1,\\quad z=l_1+l_2s_2+l_3s_{23}"
],
"alt": "^{i-1}A_{i}=Rot(z,θ_{i})Tras(z,d_{i})Tras(x,a_{i})Rot(x,α_{i…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "end",
"items": [
"^{i-1}A_{i}=Rot(z,θ_{i})Tras(z,d_{i})Tras(x,a_{i})Rot(x,α_{i})",
"Matriz de un eslabón (la fórmula que hay que saber de memoria): Cinemática directa…"
],
"d": 7
}
]
},
{
"id": "t5-5",
"tema": "T5",
"title": "Método paso a paso · Cinemática directa…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Método paso a paso · Cinemática directa…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Numera eslabones del 0 (base) al n y articulaciones del 1 al n.",
"Coloca los z: z_{i-1} sobre el eje de la articulación i. El sentido es libre, pero elígelo…",
"Sitúa el sistema 0 en la base, con z_{0} en el eje de la primera articulación y x_{0} donde…",
"Coloca los x: x_{i} a lo largo de la normal común de z_{i-1} a z_{i}. Si se cortan, x_{i}=±…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Poner z_{i} en el eje de la articulación i en vez de en el de la i+1. Es un desfase de uno que arrastra toda la tabla. Medir θ_{i} alrededor de z_{i} en vez de z_{i-1}, o α_{i} alrededor de x_{i-1} en vez de…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Numera eslabones del 0 (base) al n y articulaciones del 1 al n.",
"Coloca los z: z_{i-1} sobre el eje de la articulación i. El sentido es libre, pero…",
"Sitúa el sistema 0 en la base, con z_{0} en el eje de la primera articulación y x_{0}…"
],
"d": 7
}
]
},
{
"id": "t5-6",
"tema": "T5",
"title": "Cinemática directa de un 2R, paso a paso",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Cinemática directa de un 2R, paso a paso",
"sub": "Con la tabla de Denavit-Hartenberg, cada eslabón aporta una matriz de transformación.",
"d": 6,
"cap": "Con la tabla de Denavit-Hartenberg, cada eslabón aporta una matriz de transformación."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Con la tabla de Denavit-Hartenberg, cada eslabón aporta una matriz de transformación.",
"Multiplicándolas se obtiene la posición del extremo en función de los ángulos."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar grados en unas funciones y radianes en otras. Multiplicar las matrices en el orden contrario: T = A₁·A₂, no A₂·A₁. Olvidar que el ángulo de la segunda articulación se mide respecto al primer eslabón.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Con la tabla de Denavit-Hartenberg, cada eslabón aporta una matriz de transformación.",
"Multiplicándolas se obtiene la posición del extremo en función de los ángulos."
],
"d": 7
}
]
},
{
"id": "t6-1",
"tema": "T6",
"title": "Cinemática inversa en 30 s",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Cinemática inversa en 30 s",
"sub": "Objetivo: resolver las articulaciones a partir de la posición y la orientación del extremo, por el método geométrico y…",
"d": 6,
"cap": "Objetivo: resolver las articulaciones a partir de la posición y la orientación del extremo, por el método geométrico y por desacoplo cinemático, y…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La cinemática inversa es el problema contrario al anterior: dada la posición y la orientación…",
"A diferencia de la directa, la inversa no tiene solución única . Puede tener: ninguna…",
"Un robot de 6 gdl con muñeca esférica tiene típicamente 8 soluciones : 2 (hombro) ×2 (codo) ×2…",
"Hay dos familias de métodos. El geométrico consiste en mirar el dibujo, encontrar triángulos y…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: resolver las articulaciones a partir de la posición y la orientación del…",
"La cinemática inversa es el problema contrario al anterior: dada la posición y la…",
"A diferencia de la directa, la inversa no tiene solución única . Puede tener: ninguna…"
],
"d": 7
}
]
},
{
"id": "t6-2",
"tema": "T6",
"title": "Cinemática inversa: de la posición a los ángulos",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Cinemática inversa: de la posición a los ángulos",
"sub": "La cinemática directa responde «dados los ángulos, ¿dónde está el extremo?»; la inversa , «dado el punto, ¿qué ángulos…",
"d": 6,
"cap": "La cinemática directa responde «dados los ángulos, ¿dónde está el extremo?»; la inversa , «dado el punto, ¿qué ángulos pongo?», y es lo que hace…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La cinemática directa responde «dados los ángulos, ¿dónde está el extremo?»; la inversa …",
"Es más difícil: puede haber varias soluciones (dos para un brazo 2R: «codo arriba» y «codo…",
"Para el 2R plano, con el teorema del coseno: cos…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La cinemática directa responde «dados los ángulos, ¿dónde está el extremo?»; la inversa…",
"Es más difícil: puede haber varias soluciones (dos para un brazo 2R: «codo arriba» y…",
"Para el 2R plano, con el teorema del coseno: cos…"
],
"d": 7
}
]
},
{
"id": "t6-3",
"tema": "T6",
"title": "Alcanzabilidad y brazos de 6 gdl",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Alcanzabilidad y brazos de 6 gdl",
"sub": "Un punto es alcanzable solo si |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a |cos q_{2}|≤1: si sale un…",
"d": 6,
"cap": "Un punto es alcanzable solo si |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a |cos q_{2}|≤1: si sale un coseno fuera de [-1,1], no hay…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un punto es alcanzable solo si |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a |cos…",
"Usa atan2(y,x) y no atan(y/x) : la primera distingue el cuadrante.",
"Para robots de 6 gdl con la muñeca esférica (los tres últimos ejes se cortan en un punto) se…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un punto es alcanzable solo si |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a…",
"Usa atan2(y,x) y no atan(y/x) : la primera distingue el cuadrante.",
"Para robots de 6 gdl con la muñeca esférica (los tres últimos ejes se cortan en un…"
],
"d": 7
}
]
},
{
"id": "t6-4",
"tema": "T6",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Fórmulas y conceptos que hay que saber · Cinemática inversa",
"sub": "Brazo planar 2R (l_{1}, l_{2}, extremo en (x,y)): El signo + da codo abajo y el -, codo arriba (con el criterio…",
"d": 6,
"cap": "Condición de alcanzabilidad: |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a |cos q_{2}|≤1."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\cos q_2=\\frac{x^2+y^2-l_1^2-l_2^2}{2\\,l_1 l_2},\\qquad\nq_2=\\operatorname{atan2}\\!\\left(\\pm\\sqrt{1-\\cos^2 q_2},\\ \\cos q_2\\right)",
"q_1=\\operatorname{atan2}(y,x)-\\operatorname{atan2}\\!\\left(l_2\\sin q_2,\\ l_1+l_2\\cos q_2\\right)"
],
"alt": "cos q_{2}=(x^{2}+y^{2}-l_{1}^{2}-l_{2}^{2})/(2l_{1} l_{2})…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"\\vec p_{m}=\\vec p_{\\text{TCP}}-d_6\\,\\vec a",
"q_5=\\operatorname{atan2}\\!\\left(\\pm\\sqrt{1-r_{33}^2},\\ r_{33}\\right),\\quad\nq_4=\\operatorname{atan2}(r_{23},r_{13}),\\quad q_6=\\operatorname{atan2}(r_{32},-r_{31})"
],
"alt": "p_{m}=p_{TCP}-d_{6}a",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "end",
"items": [
"cos q_{2}=(x^{2}+y^{2}-l_{1}^{2}-l_{2}^{2})/(2l_{1} l_{2}), q_{2}=atan2(±√(1-cos^{2}…",
"Brazo planar 2R (l_{1}, l_{2}, extremo en (x,y)): El signo + da codo abajo y el -, codo…"
],
"d": 7
}
]
},
{
"id": "t6-5",
"tema": "T6",
"title": "Método paso a paso · Cinemática inversa",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Método paso a paso · Cinemática inversa",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Comprueba que el punto es alcanzable antes de calcular nada: distancia a la base dentro de los…",
"Si hay muñeca esférica, desacopla: calcula el centro de muñeca restando d_{6}a al punto del…",
"Resuelve la posición por geometría: q_{1} con un atan2 en planta, y el resto como un 2R en el…",
"Resuelve la orientación: calcula ^{3}R_{6} y extrae los tres ángulos. Recuerda que hay dos…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar arctan en lugar de atan2 y perder la mitad de las soluciones o situar el brazo en el cuadrante equivocado. Dar una sola solución cuando el enunciado pide «todas las posibles». En un 2R son dos; en un…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Comprueba que el punto es alcanzable antes de calcular nada: distancia a la base dentro…",
"Si hay muñeca esférica, desacopla: calcula el centro de muñeca restando d_{6}a al punto…",
"Resuelve la posición por geometría: q_{1} con un atan2 en planta, y el resto como un 2R…"
],
"d": 7
}
]
},
{
"id": "t7-1",
"tema": "T7",
"title": "Matriz jacobiana y singularidades en 30 s",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Matriz jacobiana y singularidades en 30 s",
"sub": "Objetivo: relacionar velocidades articulares y cartesianas, construir la jacobiana, detectar singularidades e…",
"d": 6,
"cap": "Objetivo: relacionar velocidades articulares y cartesianas, construir la jacobiana, detectar singularidades e interpretar el elipsoide de…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La jacobiana es la matriz que relaciona las velocidades de las articulaciones con la velocidad…",
"Tiene dos bloques: J_{v} (3 filas) da la velocidad lineal del extremo y J_{ω} (3 filas) da la…",
"Se puede calcular de dos maneras. Derivando : J_{ij}=∂ x_{i}/∂ q_{j}, que es lo que se hace…",
"La jacobiana inversa resuelve el problema contrario: qué velocidades articulares hacen falta…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: relacionar velocidades articulares y cartesianas, construir la jacobiana…",
"La jacobiana es la matriz que relaciona las velocidades de las articulaciones con la…",
"Tiene dos bloques: J_{v} (3 filas) da la velocidad lineal del extremo y J_{ω} (3 filas)…"
],
"d": 7
}
]
},
{
"id": "t7-2",
"tema": "T7",
"title": "La jacobiana: relaciona velocidades",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "La jacobiana: relaciona velocidades",
"sub": "La jacobiana J(q) es la matriz que convierte las velocidades de las articulaciones ′q en la velocidad del extremo: v…",
"d": 6,
"cap": "La jacobiana J(q) es la matriz que convierte las velocidades de las articulaciones ′q en la velocidad del extremo: v ω=J(q)q′."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La jacobiana J(q) es la matriz que convierte las velocidades de las articulaciones ′q en la…",
"Cada columna i dice cuánto se mueve el extremo si solo gira la articulación i a 1 rad/s: para…",
"Para el 2R plano, J_{v}=-l_{1}s_{1}-l_{2}s_{12} -l_{2}s_{12} l_{1}c_{1}+l_{2}c_{12}…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La jacobiana J(q) es la matriz que convierte las velocidades de las articulaciones ′q…",
"Cada columna i dice cuánto se mueve el extremo si solo gira la articulación i a 1…",
"Para el 2R plano, J_{v}=-l_{1}s_{1}-l_{2}s_{12} -l_{2}s_{12} l_{1}c_{1}+l_{2}c_{12}…"
],
"d": 7
}
]
},
{
"id": "t7-3",
"tema": "T7",
"title": "Singularidades y la dualidad fuerza-par",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Singularidades y la dualidad fuerza-par",
"sub": "Una singularidad es una postura en la que la jacobiana pierde rango (det J=0): el robot pierde la capacidad de moverse…",
"d": 6,
"cap": "Una singularidad es una postura en la que la jacobiana pierde rango (det J=0): el robot pierde la capacidad de moverse en alguna dirección (y las…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una singularidad es una postura en la que la jacobiana pierde rango (det J=0): el robot pierde…",
"Para el 2R, ocurre cuando sin q_{2}=0, es decir, brazo extendido (q_{2}=0) o plegado…",
"La misma matriz sirve para la estática: dualidad fuerza-par , τ=J^{T}F: los pares que hacen…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una singularidad es una postura en la que la jacobiana pierde rango (det J=0): el robot…",
"Para el 2R, ocurre cuando sin q_{2}=0, es decir, brazo extendido (q_{2}=0) o plegado…",
"La misma matriz sirve para la estática: dualidad fuerza-par , τ=J^{T}F: los pares que…"
],
"d": 7
}
]
},
{
"id": "t7-4",
"tema": "T7",
"title": "Fórmulas y conceptos que hay que saber · Matriz…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Fórmulas y conceptos que hay que saber · Matriz jacobiana y…",
"sub": "Relación de velocidades: Construcción geométrica, columna i: Jacobiana del 2R planar: Singularidades del 2R: sin…",
"d": 6,
"cap": "Problema inverso: q′=J^{-1}x′; si J no es cuadrada, pseudoinversa J^{+}=J^{T}(JJ^{T})^{-1}."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\begin{pmatrix}\\vec v\\\\ \\vec\\omega\\end{pmatrix}=J(q)\\,\\dot{\\vec q},\n\\qquad J=\\begin{pmatrix}J_v\\\\ J_\\omega\\end{pmatrix}\\in\\mathbb{R}^{6\\times n}",
"\\text{rotación: }\\begin{pmatrix}\\vec z_{i-1}\\times(\\vec p_n-\\vec p_{i-1})\\\\ \\vec z_{i-1}\\end{pmatrix}\n\\qquad\\text{prismática: }\\begin{pmatrix}\\vec z_{i-1}\\\\ \\vec 0\\end{pmatrix}"
],
"alt": "v ω=J(q)q′, J=J_{v} J_{ω}∈ℝ^{6× n}",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"J_v=\\begin{pmatrix}-l_1s_1-l_2s_{12} & -l_2s_{12}\\\\ l_1c_1+l_2c_{12} & l_2c_{12}\\end{pmatrix},\n\\qquad \\det J_v=l_1l_2\\sin q_2"
],
"alt": "J_{v}=-l_{1}s_{1}-l_{2}s_{12} -l_{2}s_{12}…",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "end",
"items": [
"v ω=J(q)q′, J=J_{v} J_{ω}∈ℝ^{6× n}",
"Relación de velocidades: Construcción geométrica, columna i: Jacobiana del 2R planar…"
],
"d": 7
}
]
},
{
"id": "t7-5",
"tema": "T7",
"title": "Método paso a paso · Matriz jacobiana y…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Método paso a paso · Matriz jacobiana y singularidades",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para construir J derivando: escribe x,y,z del extremo en función de q y deriva cada coordenada…",
"Para construir J geométricamente: saca de las MTH los z_{i-1} (tercera columna de ^{0}T_{i-1})…",
"Para pasar una velocidad a otro sistema: multiplica por la traspuesta de la rotación. Nunca…",
"Para hallar singularidades: calcula det J simbólicamente e iguala a cero. Interpreta…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar la jacobiana de una configuración para calcular la velocidad en otra. J depende de q y hay que reevaluarla. Trasladar una velocidad con una MTH completa. Sólo se gira: ^{e}v=R^{T}^{0}v. Confundir…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Para construir J derivando: escribe x,y,z del extremo en función de q y deriva cada…",
"Para construir J geométricamente: saca de las MTH los z_{i-1} (tercera columna de…",
"Para pasar una velocidad a otro sistema: multiplica por la traspuesta de la rotación.…"
],
"d": 7
}
]
},
{
"id": "t8-1",
"tema": "T8",
"title": "Estática y dinámica del robot en 30 s",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Estática y dinámica del robot en 30 s",
"sub": "Objetivo: calcular los pares que deben dar los motores para sostener una carga, aplicar la dualidad fuerza-par y…",
"d": 6,
"cap": "Objetivo: calcular los pares que deben dar los motores para sostener una carga, aplicar la dualidad fuerza-par y entender de qué depende el modelo…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La estática contesta a una pregunta muy concreta: con el robot parado en una postura, ¿qué par…",
"Se puede resolver de dos formas equivalentes. Por momentos , como un problema de Física I: el…",
"La clave del cálculo por momentos es el brazo horizontal : con la gravedad vertical, el…",
"La dinámica añade los efectos del movimiento. El modelo general de un robot es"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: calcular los pares que deben dar los motores para sostener una carga, aplicar…",
"La estática contesta a una pregunta muy concreta: con el robot parado en una postura…",
"Se puede resolver de dos formas equivalentes. Por momentos , como un problema de Física…"
],
"d": 7
}
]
},
{
"id": "t8-2",
"tema": "T8",
"title": "Par estático: equilibrar el peso",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Par estático: equilibrar el peso",
"sub": "Aunque el robot esté parado, los motores tienen que hacer par: cada eslabón pesa y la carga también, y ese peso tiende…",
"d": 6,
"cap": "Aunque el robot esté parado, los motores tienen que hacer par: cada eslabón pesa y la carga también, y ese peso tiende a girar el brazo."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Aunque el robot esté parado, los motores tienen que hacer par: cada eslabón pesa y la carga…",
"El par que necesita cada articulación se calcula por momentos : se suma, para todo lo que…",
"Para un brazo vertical con gravedad hacia abajo, un eslabón j con centro de gravedad en x_{cg}…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Aunque el robot esté parado, los motores tienen que hacer par: cada eslabón pesa y la…",
"El par que necesita cada articulación se calcula por momentos : se suma, para todo lo…",
"Para un brazo vertical con gravedad hacia abajo, un eslabón j con centro de gravedad en…"
],
"d": 7
}
]
},
{
"id": "t8-3",
"tema": "T8",
"title": "Dualidad fuerza-par y tamaño del motor",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Dualidad fuerza-par y tamaño del motor",
"sub": "Si el extremo ejerce una fuerza F, los pares que hacen falta son τ=J^{T}F (se suman a los de los pesos propios).",
"d": 6,
"cap": "Si el extremo ejerce una fuerza F, los pares que hacen falta son τ=J^{T}F (se suman a los de los pesos propios)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Si el extremo ejerce una fuerza F, los pares que hacen falta son τ=J^{T}F (se suman a los de…",
"Esta fórmula permite elegir el motor: el par de la articulación dimensiona el motor, y con la…",
"La potencia mecánica en cada instante es P=τω."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Si el extremo ejerce una fuerza F, los pares que hacen falta son τ=J^{T}F (se suman a…",
"Esta fórmula permite elegir el motor: el par de la articulación dimensiona el motor, y…",
"La potencia mecánica en cada instante es P=τω."
],
"d": 7
}
]
},
{
"id": "t8-4",
"tema": "T8",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Fórmulas y conceptos que hay que saber · Estática y…",
"sub": "Par estático por momentos (gravedad según -y, eje de giro horizontal): donde x_{cg,j} es la coordenada horizontal del…",
"d": 6,
"cap": "Brazo 2R vertical con pesos P_{1},P_{2} en los puntos medios y carga F en el extremo: Dualidad fuerza-par: τ=J^{T}F (sólo para la fuerza aplicada en…"
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\tau_i=\\sum_{j\\ \\ge\\ i} m_j g\\,\\big(x_{cg,j}-x_i\\big)",
"\\tau_1=P_1\\frac{l_1c_1}{2}+P_2\\Big(l_1c_1+\\frac{l_2c_{12}}{2}\\Big)+F\\big(l_1c_1+l_2c_{12}\\big)"
],
"alt": "τ_{i}=Σ_{j ≥ i} m_{j} g(x_{cg,j}-x_{i})",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"\\tau_2=P_2\\frac{l_2c_{12}}{2}+F\\,l_2c_{12}"
],
"alt": "τ_{2}=P_{2}(l_{2}c_{12})/2+Fl_{2}c_{12}",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "end",
"items": [
"τ_{i}=Σ_{j ≥ i} m_{j} g(x_{cg,j}-x_{i})",
"Par estático por momentos (gravedad según -y, eje de giro horizontal): donde x_{cg,j}…"
],
"d": 7
}
]
},
{
"id": "t8-5",
"tema": "T8",
"title": "Método paso a paso · Estática y dinámica del…",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Método paso a paso · Estática y dinámica del robot",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Dibuja la postura a escala y marca los centros de gravedad y la carga.",
"Empieza por la última articulación y ve hacia la base: cada articulación soporta todo lo que…",
"Calcula brazos horizontales , no distancias totales: proyecta cada posición sobre la…",
"Suma momentos con su signo. Un par positivo es el que tiende a levantar el brazo."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar la distancia total en vez del brazo horizontal . Con la gravedad vertical sólo cuenta la proyección horizontal. Olvidar que la articulación 1 soporta también el peso del eslabón 2 y de la carga, no sólo…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Dibuja la postura a escala y marca los centros de gravedad y la carga.",
"Empieza por la última articulación y ve hacia la base: cada articulación soporta todo…",
"Calcula brazos horizontales , no distancias totales: proyecta cada posición sobre la…"
],
"d": 7
}
]
},
{
"id": "t9-1",
"tema": "T9",
"title": "Generación de trayectorias en 30 s",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Generación de trayectorias en 30 s",
"sub": "Objetivo: planificar el movimiento entre puntos con interpoladores lineales, trapezoidales, cúbicos y splines, y saber…",
"d": 6,
"cap": "Objetivo: planificar el movimiento entre puntos con interpoladores lineales, trapezoidales, cúbicos y splines, y saber cuándo conviene cada uno."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Programar un punto no basta: hay que decidir cómo se llega a él. Eso es la generación de…",
"Primera decisión: espacio articular o espacio cartesiano . En el articular se interpolan las…",
"Interpolador lineal : q(t) es una recta. Velocidad constante, pero con saltos de velocidad al…",
"Trapezoidal (lineal con ajustes parabólicos): acelera con rampa, va a velocidad constante y…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: planificar el movimiento entre puntos con interpoladores lineales…",
"Programar un punto no basta: hay que decidir cómo se llega a él. Eso es la generación…",
"Primera decisión: espacio articular o espacio cartesiano . En el articular se…"
],
"d": 7
}
]
},
{
"id": "t9-2",
"tema": "T9",
"title": "Planificar un movimiento entre dos puntos",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Planificar un movimiento entre dos puntos",
"sub": "Mover una articulación de q_{0} a q_{f} en un tiempo T se puede hacer de muchas formas, y la elegida determina cómo de…",
"d": 6,
"cap": "Mover una articulación de q_{0} a q_{f} en un tiempo T se puede hacer de muchas formas, y la elegida determina cómo de suave es el movimiento."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Mover una articulación de q_{0} a q_{f} en un tiempo T se puede hacer de muchas formas, y la…",
"Lineal : velocidad constante Δ q/T; sencillo, pero la velocidad pasa de 0 a su valor al…",
"Trapezoidal : acelera durante t_{b}, va a v_{max} y frena; con t_{b}≤ T/2 vale v_{max}=(Δ…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Mover una articulación de q_{0} a q_{f} en un tiempo T se puede hacer de muchas formas…",
"Lineal : velocidad constante Δ q/T; sencillo, pero la velocidad pasa de 0 a su valor al…",
"Trapezoidal : acelera durante t_{b}, va a v_{max} y frena; con t_{b}≤ T/2 vale…"
],
"d": 7
}
]
},
{
"id": "t9-3",
"tema": "T9",
"title": "Elegir interpolador y puntos de paso",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Elegir interpolador y puntos de paso",
"sub": "Reglas de uso: si el movimiento tiene que ser rápido y simple, el trapezoidal (es el que usa casi cualquier…",
"d": 6,
"cap": "Reglas de uso: si el movimiento tiene que ser rápido y simple, el trapezoidal (es el que usa casi cualquier controlador); si hay que pasar por un…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Reglas de uso: si el movimiento tiene que ser rápido y simple, el trapezoidal (es el que usa…",
"En movimientos articulares ( MoveJ ) cada articulación se interpola por separado y el extremo…",
"Cuidado: la recta cartesiana puede pasar por una singularidad o fuera del alcance, aunque los…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Reglas de uso: si el movimiento tiene que ser rápido y simple, el trapezoidal (es el…",
"En movimientos articulares ( MoveJ ) cada articulación se interpola por separado y el…",
"Cuidado: la recta cartesiana puede pasar por una singularidad o fuera del alcance…"
],
"d": 7
}
]
},
{
"id": "t9-4",
"tema": "T9",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Fórmulas y conceptos que hay que saber · Generación de…",
"sub": "Lineal: q(t)=q_{0}+(q_{f}-q_{0})/Tt, ′q=(q_{f}-q_{0})/T constante.",
"d": 6,
"cap": "Trapezoidal con tramo de aceleración t_{b}: El caso límite t_{b}=T/2 es el perfil triangular , sin tramo de velocidad constante, con…"
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"v_{\\max}=\\frac{q_f-q_0}{T-t_b},\\qquad a=\\frac{v_{\\max}}{t_b},\\qquad t_b\\le\\frac{T}{2}",
"a_0=q_0,\\quad a_1=v_0,\\quad\na_2=\\frac{3(q_f-q_0)-(2v_0+v_f)T}{T^2},\\quad\na_3=\\frac{-2(q_f-q_0)+(v_0+v_f)T}{T^3}"
],
"alt": "v_{máx}=(q_{f}-q_{0})/(T-t_{b}), a=(v_{máx})/(t_{b})…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "end",
"items": [
"v_{máx}=(q_{f}-q_{0})/(T-t_{b}), a=(v_{máx})/(t_{b}), t_{b}≤T/2",
"Lineal: q(t)=q_{0}+(q_{f}-q_{0})/Tt, ′q=(q_{f}-q_{0})/T constante."
],
"d": 7
}
]
},
{
"id": "t9-5",
"tema": "T9",
"title": "Método paso a paso · Generación de trayectorias",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Método paso a paso · Generación de trayectorias",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Traduce los datos a condiciones articulares: cada punto de paso, por cinemática inversa, da…",
"Cuenta condiciones para elegir el grado del polinomio: cuatro condiciones, cúbico; seis…",
"Resuelve cada tramo por separado , tomando t=0 al principio del tramo. Así los coeficientes…",
"Comprueba continuidad en los puntos de unión: la posición y la velocidad del final de un tramo…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar un solo polinomio cúbico para toda la trayectoria cuando hay un punto de paso con velocidad impuesta. Hacen falta dos tramos , uno por intervalo. No reiniciar el tiempo en cada tramo y mezclar t global…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Traduce los datos a condiciones articulares: cada punto de paso, por cinemática…",
"Cuenta condiciones para elegir el grado del polinomio: cuatro condiciones, cúbico; seis…",
"Resuelve cada tramo por separado , tomando t=0 al principio del tramo. Así los…"
],
"d": 7
}
]
},
{
"id": "t9-6",
"tema": "T9",
"title": "Trayectoria cúbica paso a paso",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Trayectoria cúbica paso a paso",
"sub": "Planificar una trayectoria articular es escoger una función q(t) que cumpla las condiciones inicial y final; el…",
"d": 6,
"cap": "Planificar una trayectoria articular es escoger una función q(t) que cumpla las condiciones inicial y final; el polinomio cúbico es la más simple."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Planificar una trayectoria articular es escoger una función q(t) que cumpla las condiciones…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Planificar una trayectoria articular es escoger una función q(t) que cumpla las…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 7
}
]
},
{
"id": "t10-1",
"tema": "T10",
"title": "Programación de robots y visión artificial en…",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Programación de robots y visión artificial en 30 s",
"sub": "Objetivo: conocer los sistemas de coordenadas de un robot industrial, definir la herramienta y el objeto de trabajo…",
"d": 6,
"cap": "Objetivo: conocer los sistemas de coordenadas de un robot industrial, definir la herramienta y el objeto de trabajo, programar en RAPID y relacionar…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un robot industrial se programa con varios sistemas de coordenadas encadenados: el de mundo…",
"Esa estructura es puro producto de MTH…",
"La definición del TCP se hace en la práctica por el método de los cuatro puntos : se lleva el…",
"Hay dos formas de programar: guiado (se lleva el robot a cada punto con la consola y se graba)…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: conocer los sistemas de coordenadas de un robot industrial, definir la…",
"Un robot industrial se programa con varios sistemas de coordenadas encadenados: el de…",
"Esa estructura es puro producto de MTH…"
],
"d": 7
}
]
},
{
"id": "t10-2",
"tema": "T10",
"title": "La cadena de la célula y los sistemas de…",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "La cadena de la célula y los sistemas de referencia",
"sub": "Una célula robotizada tiene muchos sistemas de referencia: mundo W, base del robot B, herramienta (TCP) y objeto o…",
"d": 6,
"cap": "Una célula robotizada tiene muchos sistemas de referencia: mundo W, base del robot B, herramienta (TCP) y objeto o pieza."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una célula robotizada tiene muchos sistemas de referencia: mundo W, base del robot B…",
"La posición de la herramienta en el mundo es una cadena: ^{W}T_{TCP}=^{W}T_{B} ^{B}T_{6}(q)…",
"Los puntos se programan respecto al objeto (wobj) para que, si la pieza se mueve, basta…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una célula robotizada tiene muchos sistemas de referencia: mundo W, base del robot B…",
"La posición de la herramienta en el mundo es una cadena: ^{W}T_{TCP}=^{W}T_{B}…",
"Los puntos se programan respecto al objeto (wobj) para que, si la pieza se mueve, basta…"
],
"d": 7
}
]
},
{
"id": "t10-3",
"tema": "T10",
"title": "Visión artificial: de píxeles a milímetros",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Visión artificial: de píxeles a milímetros",
"sub": "Una cámara convierte un punto 3D en un píxel con el modelo estenopeico : ()/uf=()/XZ, ()/vf=()/YZ (f = distancia focal…",
"d": 6,
"cap": "Una cámara convierte un punto 3D en un píxel con el modelo estenopeico : ()/uf=()/XZ, ()/vf=()/YZ (f = distancia focal, Z = distancia al objeto)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una cámara convierte un punto 3D en un píxel con el modelo estenopeico : ()/uf=()/XZ…",
"La escala , en mm por píxel, es s=Zp/f (con p el tamaño del píxel): a más distancia, cada…",
"Para que el robot agarre lo que ve la cámara, hay que conocer la matriz de calibración…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una cámara convierte un punto 3D en un píxel con el modelo estenopeico : ()/uf=()/XZ…",
"La escala , en mm por píxel, es s=Zp/f (con p el tamaño del píxel): a más distancia…",
"Para que el robot agarre lo que ve la cámara, hay que conocer la matriz de calibración…"
],
"d": 7
}
]
},
{
"id": "t10-5",
"tema": "T10",
"title": "Método paso a paso · Programación de robots y…",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Método paso a paso · Programación de robots y visión…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para orientar una herramienta , escribe primero la matriz de rotación: columna x_{h}, columna…",
"Para relacionar cámara y robot , escribe la cadena de transformaciones elementales desde el…",
"Para elegir la instrucción de movimiento: textttMoveJ para aproximaciones rápidas sin…",
"Para elegir la zona: fine cuando hay que parar exactamente (coger, soltar); una zona zNN…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Confundir el sistema de herramienta con el de la brida . Si no se define bien el TCP, los movimientos lineales y las reorientaciones salen mal, aunque los puntos enseñados por guiado parezcan correctos. Usar…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Para orientar una herramienta , escribe primero la matriz de rotación: columna x_{h}…",
"Para relacionar cámara y robot , escribe la cadena de transformaciones elementales…",
"Para elegir la instrucción de movimiento: textttMoveJ para aproximaciones rápidas sin…"
],
"d": 7
}
]
}
];
