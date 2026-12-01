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
"cap": "Objetivo: saber qué es un robot industrial, contar sus grados de libertad, reconocer las configuraciones clásicas y distinguir precisión…",
"say": "En un minuto, lo esencial de el robot industrial. Objetivo: saber qué es un robot industrial, contar sus grados de libertad, reconocer las configuraciones clásicas y distinguir precisión, repetibilidad y resolución."
},
{
"t": "img",
"src": "reels-img/t1-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un robot industrial es, según la definición de la ISO, un manipulador multifuncional y reprogramable de varios grados de libertad, capaz de mover materiales, piezas o herramientas con movimientos programados. Las dos palabras clave son reprogramable (lo que lo separa de una máquina de ciclo fijo) y multifuncional (sirve para tareas distintas sin rehacerlo). Después, un robot es una cadena cinemática abierta : una sucesión de eslabones rígidos unidos por articulaciones. La base es el eslabón 0 y el último eslabón lleva la herramienta o efector final. Luego, las articulaciones industriales son casi siempre de un solo grado de libertad: rotación (R, gira alrededor de un eje) o prismática o de traslación (P, desliza a lo largo de un eje). Un robot con seis articulaciones de rotación se escribe RRRRRR. Y por último, los grados de libertad (gdl) de un robot son el número de variables independientes que hay que fijar para determinar la posición de todos sus puntos. En una cadena abierta con articulaciones de 1 gdl, gdl = número de articulaciones. Para posicionar y orientar libremente un cuerpo en el espacio hacen falta 6 gdl : tres de posición y tres de orientación."
},
{
"t": "end",
"items": [
"Objetivo: saber qué es un robot industrial, contar sus grados de libertad, reconocer…",
"Un robot industrial es, según la definición de la ISO, un manipulador multifuncional y…",
"Un robot es una cadena cinemática abierta : una sucesión de eslabones rígidos unidos…"
],
"d": 7,
"say": "Repasemos. Objetivo: saber qué es un robot industrial, contar sus grados de libertad, reconocer las configuraciones clásicas y distinguir precisión, repetibilidad y resolución. Un robot es una cadena cinemática abierta : una sucesión de eslabones rígidos unidos por articulaciones. La base es el eslabón 0 y el último eslabón lleva la herramienta o efector final. Con esto ya tienes lo importante de el robot industrial."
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
"cap": "Un robot industrial es una cadena de eslabones rígidos unidos por articulaciones; cada articulación (de giro R o deslizante P ) aporta 1 grado de…",
"say": "Vamos con grados de libertad y tipos de robot. Un robot industrial es una cadena de eslabones rígidos unidos por articulaciones; cada articulación (de giro R o deslizante P ) aporta 1 grado de libertad (gdl) y el robot tiene tantos gdl como articulaciones. Para colocar una herramienta en cualquier posición y orientación del espacio hacen falta 6 (3 de posición + 3 de orientación)."
},
{
"t": "mapa",
"head": "Grados de libertad y tipos de…",
"items": [
"Un robot industrial es una cadena de eslabones rígidos unidos por…",
"Para colocar una herramienta en cualquier posición y orientación del espacio…",
"Las configuraciones se nombran con las articulaciones desde la base: RRR…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un robot industrial es una cadena de eslabones rígidos unidos por articulaciones; cada articulación (de giro R o deslizante P ) aporta 1 grado de libertad (gdl) y el robot tiene tantos gdl como articulaciones. La segunda: para colocar una herramienta en cualquier posición y orientación del espacio hacen falta 6 (3 de posición + 3 de orientación). Y la tercera: las configuraciones se nombran con las articulaciones desde la base: RRR (antropomórfico), RRP (SCARA con eje vertical), PPP (cartesiano)… y la forma de la zona que el robot puede alcanzar, el volumen de trabajo, depende de ellas: esfera hueca para el antropomórfico, cilindro para el de coordenadas cilíndricas, caja para el cartesiano.",
"_head": "En pocas ideas",
"_items": [
"Un robot industrial es una cadena de eslabones rígidos unidos por articulaciones; cada…",
"Para colocar una herramienta en cualquier posición y orientación del espacio hacen falta 6 (3…",
"Las configuraciones se nombran con las articulaciones desde la base: RRR (antropomórfico), RRP…"
]
},
{
"t": "end",
"items": [
"Un robot industrial es una cadena de eslabones rígidos unidos por articulaciones; cada…",
"Para colocar una herramienta en cualquier posición y orientación del espacio hacen…",
"Las configuraciones se nombran con las articulaciones desde la base: RRR…"
],
"d": 7,
"say": "Repasemos. Para colocar una herramienta en cualquier posición y orientación del espacio hacen falta 6 (3 de posición + 3 de orientación). Con esto ya tienes lo importante de grados de libertad y tipos de robot."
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
"cap": "Para mecanismos con lazos cerrados (como un cuadrilátero articulado) se usa la fórmula de Grübler: M=6(N-1-J)+Σ f_{i} en el espacio, y con 3 en lugar…",
"say": "Vamos con mecanismos, alcance y especificaciones. Para mecanismos con lazos cerrados (como un cuadrilátero articulado) se usa la fórmula de Grübler: M=6(N-1-J)+Σ f_{i} en el espacio, y con 3 en lugar de 6 en el plano; N cuenta los eslabones incluida la base y J las articulaciones. El alcance de un brazo plano de dos eslabones es una corona circular: |l_{1}-l_{2}|≤ r≤ l_{1}+l_{2} (no llega al centro si los eslabones son distintos)."
},
{
"t": "mapa",
"head": "Mecanismos, alcance y…",
"items": [
"Para mecanismos con lazos cerrados (como un cuadrilátero articulado) se usa la…",
"El alcance de un brazo plano de dos eslabones es una corona circular…",
"Entre las especificaciones de un robot, la resolución es el menor movimiento…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: para mecanismos con lazos cerrados (como un cuadrilátero articulado) se usa la fórmula de Grübler: M=6(N-1-J)+Σ f_{i} en el espacio, y con 3 en lugar de 6 en el plano; N cuenta los eslabones incluida la base y J las articulaciones. La segunda: el alcance de un brazo plano de dos eslabones es una corona circular: |l_{1}-l_{2}|≤ r≤ l_{1}+l_{2} (no llega al centro si los eslabones son distintos). Y la tercera: entre las especificaciones de un robot, la resolución es el menor movimiento que puede mandarse: con un encoder de n bits y una reductora k:1 vale 360^{°}/(2^{n}· k); la precisión es cuánto se aproxima a un punto pedido, y la repetibilidad, cuánto se repite al volver al mismo punto (casi siempre mejor que la precisión).",
"_head": "En pocas ideas",
"_items": [
"Para mecanismos con lazos cerrados (como un cuadrilátero articulado) se usa la fórmula de…",
"El alcance de un brazo plano de dos eslabones es una corona circular: |l_{1}-l_{2}|≤ r≤…",
"Entre las especificaciones de un robot, la resolución es el menor movimiento que puede…"
]
},
{
"t": "end",
"items": [
"Para mecanismos con lazos cerrados (como un cuadrilátero articulado) se usa la fórmula…",
"El alcance de un brazo plano de dos eslabones es una corona circular: |l_{1}-l_{2}|≤ r≤…",
"Entre las especificaciones de un robot, la resolución es el menor movimiento que puede…"
],
"d": 7,
"say": "Repasemos. El alcance de un brazo plano de dos eslabones es una corona circular: |l_{1}-l_{2}|≤ r≤ l_{1}+l_{2} (no llega al centro si los eslabones son distintos). Con esto ya tienes lo importante de mecanismos, alcance y especificaciones."
}
]
},
{
"id": "t1-4",
"tema": "T1",
"title": "Qué es un robot industrial",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Qué es un robot industrial",
"sub": "Un robot manipulador es una cadena cinemática de eslabones unidos por articulaciones.",
"d": 6,
"cap": "Cada articulación se mueve con un actuador y el extremo (efector final) realiza la tarea.",
"say": "Vamos con qué es un robot industrial. Un robot manipulador es una cadena cinemática de eslabones unidos por articulaciones. Cada articulación se mueve con un actuador y el extremo (efector final) realiza la tarea."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Grados de libertad : número de movimientos independientes. Un brazo de 6 articulaciones tiene…",
"Espacio de trabajo : volumen que el extremo puede alcanzar.",
"Configuraciones : cartesiano, cilíndrico, esférico, SCARA y antropomórfico."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, grados de libertad : número de movimientos independientes. Un brazo de 6 articulaciones tiene 6 GDL. Después, espacio de trabajo : volumen que el extremo puede alcanzar. Y por último, configuraciones : cartesiano, cilíndrico, esférico, SCARA y antropomórfico."
},
{
"t": "text",
"head": "Precisión y repetibilidad",
"body": "La precisión es la diferencia entre la posición pedida y la real.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? La precisión es la diferencia entre la posición pedida y la real. La repetibilidad es la dispersión al volver a la misma posición. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Un robot manipulador es una cadena cinemática de eslabones unidos por articulaciones.",
"Grados de libertad : número de movimientos independientes. Un brazo de 6 articulaciones…",
"Espacio de trabajo : volumen que el extremo puede alcanzar."
],
"d": 7,
"say": "Repasemos. Un robot manipulador es una cadena cinemática de eslabones unidos por articulaciones. Grados de libertad : número de movimientos independientes. Un brazo de 6 articulaciones tiene 6 GDL. Con esto ya tienes lo importante de qué es un robot industrial."
}
]
},
{
"id": "t1-6",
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
"cap": "",
"say": "Vamos con método paso a paso · El robot industrial."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, contar grados de libertad: identifica cada articulación en el dibujo, mira si gira o desliza y cuenta. No confundas eslabones con articulaciones: un robot de 6 gdl tiene 7 eslabones contando la base. Después, nombrar la configuración: fíjate sólo en las tres primeras articulaciones y escribe la secuencia R/P. Después comprueba el volumen de trabajo que dibuja. Luego, identificar la muñeca: busca tres ejes consecutivos que se corten en un punto. Ese punto es el centro de muñeca y será el que uses en la cinemática inversa. Y por último, decidir si un punto es alcanzable: calcula la distancia del punto a la base y compárala con los límites de alcance. Si está fuera, no hay solución de cinemática inversa."
},
{
"t": "text",
"head": "Cuidado",
"body": "Decir que un robot con 6 articulaciones tiene 6 eslabones. Tiene 6 articulaciones, 6 eslabones móviles y 7 cuerpos contando la base. Confundir precisión con repetibilidad. El catálogo de un robot industrial da…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Decir que un robot con 6 articulaciones tiene 6 eslabones. Tiene 6 articulaciones, 6 eslabones móviles y 7 cuerpos contando la base."
},
{
"t": "end",
"items": [
"Contar grados de libertad: identifica cada articulación en el dibujo, mira si gira o…",
"Nombrar la configuración: fíjate sólo en las tres primeras articulaciones y escribe la…",
"Identificar la muñeca: busca tres ejes consecutivos que se corten en un punto. Ese…"
],
"d": 7,
"say": "Repasemos. Contar grados de libertad: identifica cada articulación en el dibujo, mira si gira o desliza y cuenta. No confundas eslabones con articulaciones: un robot de 6 gdl tiene 7 eslabones contando la base. Nombrar la configuración: fíjate sólo en las tres primeras articulaciones y escribe la secuencia R/P. Después comprueba el volumen de trabajo que dibuja. Con esto ya tienes lo importante de método paso a paso · El robot industrial."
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
"cap": "Objetivo: representar la orientación de un sólido con una matriz de rotación, componer giros y pasar de una representación a otra.",
"say": "En un minuto, lo esencial de sistemas de referencia y matrices de rotación. Objetivo: representar la orientación de un sólido con una matriz de rotación, componer giros y pasar de una representación a otra."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un sistema de referencia es una terna de ejes ortonormales dextrógiros (x,y,z) con un origen. Toda la robótica consiste en relacionar sistemas: el de la base, el de cada eslabón, el de la herramienta, el de la pieza, el de la cámara. Después, la matriz de rotación ^{A}R_{B} tiene por columnas los vectores unitarios de los ejes de B expresados en A. Es la respuesta a la pregunta «¿hacia dónde apuntan los ejes de B vistos desde A?». Luego, esa misma matriz sirve para dos cosas distintas: cambiar de base un vector, ^{A}v=^{A}R_{B}^{B}v, y rotar un vector dentro del mismo sistema. Son interpretaciones distintas de la misma operación y conviene tenerlas separadas en la cabeza. Y por último, las matrices de rotación son ortonormales : sus columnas (y sus filas) son unitarias y perpendiculares entre sí, su determinante vale +1 y, lo más útil de todo, su inversa es su traspuesta : R^{-1}=R^{T}. Eso convierte un cambio de sistema en el sentido contrario en un simple trasponer."
},
{
"t": "end",
"items": [
"Objetivo: representar la orientación de un sólido con una matriz de rotación, componer…",
"Un sistema de referencia es una terna de ejes ortonormales dextrógiros (x,y,z) con un…",
"La matriz de rotación ^{A}R_{B} tiene por columnas los vectores unitarios de los ejes…"
],
"d": 7,
"say": "Repasemos. Objetivo: representar la orientación de un sólido con una matriz de rotación, componer giros y pasar de una representación a otra. La matriz de rotación ^{A}R_{B} tiene por columnas los vectores unitarios de los ejes de B expresados en A. Es la respuesta a la pregunta «¿hacia dónde apuntan los ejes de B vistos desde A?». Con esto ya tienes lo importante de sistemas de referencia y matrices de rotación."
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
"cap": "Una matriz de rotación 3×3 dice cómo está girado un sistema de ejes respecto a otro; también sirve para girar un vector.",
"say": "Vamos con qué es una matriz de rotación. Una matriz de rotación 3×3 dice cómo está girado un sistema de ejes respecto a otro; también sirve para girar un vector. Sus columnas son los ejes del sistema nuevo escritos en el viejo, y por eso son perpendiculares y de módulo 1."
},
{
"t": "mapa",
"head": "Qué es una matriz de rotación",
"items": [
"Una matriz de rotación 3×3 dice cómo está girado un sistema de ejes respecto a…",
"Sus columnas son los ejes del sistema nuevo escritos en el viejo, y por eso son…",
"Tiene propiedades muy cómodas: R^{-1}=R^{T} (invertir es trasponer), det R=+1 y…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una matriz de rotación 3×3 dice cómo está girado un sistema de ejes respecto a otro; también sirve para girar un vector. La segunda: sus columnas son los ejes del sistema nuevo escritos en el viejo, y por eso son perpendiculares y de módulo 1. Y la tercera: tiene propiedades muy cómodas: R^{-1}=R^{T} (invertir es trasponer), det R=+1 y ^{A}R_{C}=^{A}R_{B}^{B}R_{C} (las rotaciones consecutivas se multiplican en ese orden cuando cada giro se hace respecto a los ejes móviles ).",
"_head": "En pocas ideas",
"_items": [
"Una matriz de rotación 3×3 dice cómo está girado un sistema de ejes respecto a otro; también…",
"Sus columnas son los ejes del sistema nuevo escritos en el viejo, y por eso son…",
"Tiene propiedades muy cómodas: R^{-1}=R^{T} (invertir es trasponer), det R=+1 y…"
]
},
{
"t": "end",
"items": [
"Una matriz de rotación 3×3 dice cómo está girado un sistema de ejes respecto a otro…",
"Sus columnas son los ejes del sistema nuevo escritos en el viejo, y por eso son…",
"Tiene propiedades muy cómodas: R^{-1}=R^{T} (invertir es trasponer), det R=+1 y…"
],
"d": 7,
"say": "Repasemos. Una matriz de rotación 3×3 dice cómo está girado un sistema de ejes respecto a otro; también sirve para girar un vector. Sus columnas son los ejes del sistema nuevo escritos en el viejo, y por eso son perpendiculares y de módulo 1. Con esto ya tienes lo importante de qué es una matriz de rotación."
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
"cap": "Las rotaciones no conmutan : girar 90° alrededor de x y luego 90° alrededor de z no da lo mismo que al revés.",
"say": "Vamos con orden de las rotaciones y eje-ángulo. Las rotaciones no conmutan : girar 90° alrededor de x y luego 90° alrededor de z no da lo mismo que al revés. Por eso hay que fijarse en si cada giro es respecto a ejes fijos (se premultiplica: R=R_{n}R_{n-1}⋯ R_{1}) o móviles (se postmultiplica: R=R_{1}R_{2}⋯ R_{n})."
},
{
"t": "mapa",
"head": "Orden de las rotaciones y…",
"items": [
"Las rotaciones no conmutan : girar 90° alrededor de x y luego 90° alrededor de…",
"Por eso hay que fijarse en si cada giro es respecto a ejes fijos (se…",
"Toda composición de giros equivale a un único giro θ alrededor de un eje k (…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: las rotaciones no conmutan : girar 90° alrededor de x y luego 90° alrededor de z no da lo mismo que al revés. La segunda: por eso hay que fijarse en si cada giro es respecto a ejes fijos (se premultiplica: R=R_{n}R_{n-1}⋯ R_{1}) o móviles (se postmultiplica: R=R_{1}R_{2}⋯ R_{n}). Y la tercera: toda composición de giros equivale a un único giro θ alrededor de un eje k ( eje-ángulo ): el ángulo sale de la traza, cosθ=(trR-1)/2, y el eje, de la parte antisimétrica: k∝(r_{32}-r_{23},r_{13}-r_{31},r_{21}-r_{12}).",
"_head": "En pocas ideas",
"_items": [
"Las rotaciones no conmutan : girar 90° alrededor de x y luego 90° alrededor de z no da lo…",
"Por eso hay que fijarse en si cada giro es respecto a ejes fijos (se premultiplica…",
"Toda composición de giros equivale a un único giro θ alrededor de un eje k ( eje-ángulo ): el…"
]
},
{
"t": "end",
"items": [
"Las rotaciones no conmutan : girar 90° alrededor de x y luego 90° alrededor de z no da…",
"Por eso hay que fijarse en si cada giro es respecto a ejes fijos (se premultiplica…",
"Toda composición de giros equivale a un único giro θ alrededor de un eje k ( eje-ángulo…"
],
"d": 7,
"say": "Repasemos. Las rotaciones no conmutan : girar 90° alrededor de x y luego 90° alrededor de z no da lo mismo que al revés. Por eso hay que fijarse en si cada giro es respecto a ejes fijos (se premultiplica: R=R_{n}R_{n-1}⋯ R_{1}) o móviles (se postmultiplica: R=R_{1}R_{2}⋯ R_{n}). Con esto ya tienes lo importante de orden de las rotaciones y eje-ángulo."
}
]
},
{
"id": "t2-4",
"tema": "T2",
"title": "Matriz de rotación",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Matriz de rotación",
"sub": "Una matriz de rotación R describe la orientación de un sistema de referencia respecto a otro.",
"d": 6,
"cap": "Sus columnas son los vectores unitarios del nuevo sistema expresados en el antiguo.",
"say": "Vamos con matriz de rotación. Una matriz de rotación R describe la orientación de un sistema de referencia respecto a otro. Sus columnas son los vectores unitarios del nuevo sistema expresados en el antiguo."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"R^{T}R=I\\qquad\\det R=1"
],
"alt": "R^{T}R=I det R=1",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que R^{T}R=I det R=1. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Rotación alrededor del eje z un ángulo θ: R_{z}(θ)=cosθ -sinθ 0 sinθ cosθ 0 0 0 1.",
"Las matrices de rotación no conmutan : el orden de las rotaciones importa."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, rotación alrededor del eje z un ángulo θ: R_{z}(θ)=cosθ -sinθ 0 sinθ cosθ 0 0 0 1. Y por último, las matrices de rotación no conmutan : el orden de las rotaciones importa."
},
{
"t": "text",
"head": "Ángulos de Euler y RPY",
"body": "Describen la orientación con tres ángulos.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Describen la orientación con tres ángulos. Los de Euler giran alrededor de ejes del sistema móvil, y los RPY (balanceo, cabeceo, guiñada) alrededor de los fijos. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"R^{T}R=I det R=1",
"Una matriz de rotación R describe la orientación de un sistema de referencia respecto a…",
"Rotación alrededor del eje z un ángulo θ: R_{z}(θ)=cosθ -sinθ 0 sinθ cosθ 0 0 0 1."
],
"d": 7,
"say": "Repasemos. Una matriz de rotación R describe la orientación de un sistema de referencia respecto a otro. Rotación alrededor del eje z un ángulo θ: R_{z}(θ)=cosθ -sinθ 0 sinθ cosθ 0 0 0 1. Con esto ya tienes lo importante de matriz de rotación."
}
]
},
{
"id": "t2-5",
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
"cap": "Cambio de base de un vector: ^{A}v=^{A}R_{B}^{B}v.",
"say": "Vamos con fórmulas y conceptos que hay que saber · Sistemas de referencia y matrices…. Rotaciones básicas (ángulo θ, sentido antihorario mirando el eje de frente): Propiedades: R^{-1}=R^{T} · det R=+1 · ^{A}R_{B}=(^{B}R_{A})^{T} · ^{A}R_{C}=^{A}R_{B}^{B}R_{C}. Cambio de base de un vector: ^{A}v=^{A}R_{B}^{B}v."
},
{
"t": "img",
"src": "reels-img/t2-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"\\cos\\theta=\\frac{\\operatorname{tr}(R)-1}{2},\\qquad\n\\vec k=\\frac{1}{2\\sin\\theta}\\begin{pmatrix}r_{32}-r_{23}\\\\ r_{13}-r_{31}\\\\ r_{21}-r_{12}\\end{pmatrix}"
],
"alt": "cosθ=(tr(R)-1)/2, k=1/2sinθr_{32}-r_{23} r_{13}-r_{31}…",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio.",
"say": "Junto a ella suelen aparecer estas otras."
},
{
"t": "end",
"items": [
"R(x,θ)=1 0 0 0 cosθ -sinθ 0 sinθ cosθ R(y,θ)=cosθ 0 sinθ 0 1 0 -sinθ 0 cosθ",
"Rotaciones básicas (ángulo θ, sentido antihorario mirando el eje de frente)…"
],
"d": 7,
"say": "Repasemos. Rotaciones básicas (ángulo θ, sentido antihorario mirando el eje de frente): Propiedades: R^{-1}=R^{T} · det R=+1 · ^{A}R_{B}=(^{B}R_{A})^{T} · ^{A}R_{C}=^{A}R_{B}^{B}R_{C}. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Sistemas de referencia y matrices…."
}
]
},
{
"id": "t2-6",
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
"cap": "",
"say": "Vamos con método paso a paso · Sistemas de referencia y matrices…."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, para escribir ^{A}R_{B} a partir de un dibujo: coge el eje x_{B}, mira hacia dónde apunta en el dibujo y escribe sus componentes en el sistema A. Esa es la primera columna. Repite con y_{B} y z_{B}. No hace falta ninguna fórmula: se lee del dibujo. Después, para comprobar que una matriz es de rotación: columnas unitarias, perpendiculares dos a dos y determinante +1. Si el determinante da -1 has escrito un sistema levógiro, casi siempre por un signo mal copiado. Luego, para componer: pregúntate siempre «¿este giro es respecto a los ejes de partida o respecto a los ejes que ya giraron?». Fijos premultiplican, móviles postmultiplican. Y por último, para invertir un cambio de sistema: traspón. Nunca calcules la inversa a mano."
},
{
"t": "text",
"head": "Cuidado",
"body": "Confundir ^{A}R_{B} con ^{B}R_{A}. Memoriza la frase: «las columnas de ^{A}R_{B} son los ejes de B vistos desde A ». Multiplicar giros en el orden equivocado. Es el error que más puntos cuesta y se evita…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Confundir ^{A}R_{B} con ^{B}R_{A}. Memoriza la frase: «las columnas de ^{A}R_{B} son los ejes de B vistos desde A »."
},
{
"t": "end",
"items": [
"Para escribir ^{A}R_{B} a partir de un dibujo: coge el eje x_{B}, mira hacia dónde…",
"Para comprobar que una matriz es de rotación: columnas unitarias, perpendiculares dos a…",
"Para componer: pregúntate siempre «¿este giro es respecto a los ejes de partida o…"
],
"d": 7,
"say": "Repasemos. Para componer: pregúntate siempre «¿este giro es respecto a los ejes de partida o respecto a los ejes que ya giraron?». Fijos premultiplican, móviles postmultiplican. Para invertir un cambio de sistema: traspón. Nunca calcules la inversa a mano. Con esto ya tienes lo importante de método paso a paso · Sistemas de referencia y matrices…."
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
"cap": "Objetivo: manejar la MTH como la herramienta que une posición y orientación, componer cadenas de transformaciones e invertirlas sin calcular inversas.",
"say": "En un minuto, lo esencial de matrices de transformación homogénea. Objetivo: manejar la MTH como la herramienta que une posición y orientación, componer cadenas de transformaciones e invertirlas sin calcular inversas."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, una rotación sola no basta: los sistemas de un robot están además desplazados unos de otros. La matriz de transformación homogénea (MTH) mete las dos cosas en una matriz 4×4. Después, su estructura es siempre la misma: arriba a la izquierda la rotación 3×3, arriba a la derecha la posición del origen de B visto desde A, abajo una fila (0 0 0 1) que no significa nada físico pero permite multiplicar. Luego, los vectores se escriben en coordenadas homogéneas : un punto es (x,y,z,1) y una dirección es (x,y,z,0). El 1 final hace que la traslación se aplique; el 0 hace que no, que es exactamente lo que queremos para un vector libre. Y por último, la propiedad que lo justifica todo es la composición en cadena : ^{0}A_{3}=^{0}A_{1}^{1}A_{2}^{2}A_{3}. Los índices se cancelan como si fueran fracciones, y esa regla mnemotécnica evita casi todos los errores."
},
{
"t": "end",
"items": [
"Objetivo: manejar la MTH como la herramienta que une posición y orientación, componer…",
"Una rotación sola no basta: los sistemas de un robot están además desplazados unos de…",
"Su estructura es siempre la misma: arriba a la izquierda la rotación 3×3, arriba a la…"
],
"d": 7,
"say": "Repasemos. Objetivo: manejar la MTH como la herramienta que une posición y orientación, componer cadenas de transformaciones e invertirlas sin calcular inversas. Una rotación sola no basta: los sistemas de un robot están además desplazados unos de otros. La matriz de transformación homogénea (MTH) mete las dos cosas en una matriz 4×4. Con esto ya tienes lo importante de matrices de transformación homogénea."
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
"cap": "Una matriz de rotación solo describe la orientación; para describir también la posición se amplía a una matriz 4×4: arriba a la izquierda la rotación…",
"say": "Vamos con la matriz homogénea: giro y posición en una sola. Una matriz de rotación solo describe la orientación; para describir también la posición se amplía a una matriz 4×4: arriba a la izquierda la rotación R, arriba a la derecha el vector de posición p, y abajo (0 0 0 1). Sus columnas son los ejes n,o,a de la herramienta (a, «aproximación», es hacia donde apunta la pinza)."
},
{
"t": "mapa",
"head": "La matriz homogénea: giro y…",
"items": [
"Una matriz de rotación solo describe la orientación; para describir también la…",
"Sus columnas son los ejes n,o,a de la herramienta (a, «aproximación», es hacia…",
"Aplicarla a un punto (x,y,z,1)^{T} lo gira y lo traslada."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una matriz de rotación solo describe la orientación; para describir también la posición se amplía a una matriz 4×4: arriba a la izquierda la rotación R, arriba a la derecha el vector de posición p, y abajo (0 0 0 1). La segunda: sus columnas son los ejes n,o,a de la herramienta (a, «aproximación», es hacia donde apunta la pinza). Y la tercera: aplicarla a un punto (x,y,z,1)^{T} lo gira y lo traslada.",
"_head": "En pocas ideas",
"_items": [
"Una matriz de rotación solo describe la orientación; para describir también la posición se…",
"Sus columnas son los ejes n,o,a de la herramienta (a, «aproximación», es hacia donde apunta la…",
"Aplicarla a un punto (x,y,z,1)^{T} lo gira y lo traslada."
]
},
{
"t": "end",
"items": [
"Una matriz de rotación solo describe la orientación; para describir también la posición…",
"Sus columnas son los ejes n,o,a de la herramienta (a, «aproximación», es hacia donde…",
"Aplicarla a un punto (x,y,z,1)^{T} lo gira y lo traslada."
],
"d": 7,
"say": "Repasemos. Sus columnas son los ejes n,o,a de la herramienta (a, «aproximación», es hacia donde apunta la pinza). Aplicarla a un punto (x,y,z,1)^{T} lo gira y lo traslada. Con esto ya tienes lo importante de la matriz homogénea: giro y posición en una sola."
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
"cap": "Como las rotaciones, las transformaciones no conmutan : «trasladar y luego girar» no es lo mismo que «girar y luego trasladar», porque al girar se…",
"say": "Vamos con componer transformaciones y la inversa. Como las rotaciones, las transformaciones no conmutan : «trasladar y luego girar» no es lo mismo que «girar y luego trasladar», porque al girar se gira también el desplazamiento. Regla: si cada transformación se expresa respecto al sistema móvil (el resultado de las anteriores), se multiplican de izquierda a derecha en el orden en que se hacen; respecto al sistema fijo, de derecha a izquierda."
},
{
"t": "img",
"src": "reels-img/t3-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "mapa",
"head": "Componer transformaciones y la…",
"items": [
"Como las rotaciones, las transformaciones no conmutan : «trasladar y luego…",
"Regla: si cada transformación se expresa respecto al sistema móvil (el…",
"La inversa no es la traspuesta, sino T^{-1}=R^{T} -R^{T}p 0 1: se trasponen las…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: como las rotaciones, las transformaciones no conmutan : «trasladar y luego girar» no es lo mismo que «girar y luego trasladar», porque al girar se gira también el desplazamiento. La segunda: regla: si cada transformación se expresa respecto al sistema móvil (el resultado de las anteriores), se multiplican de izquierda a derecha en el orden en que se hacen; respecto al sistema fijo, de derecha a izquierda. Y la tercera: la inversa no es la traspuesta, sino T^{-1}=R^{T} -R^{T}p 0 1: se trasponen las rotaciones y se recalcula la posición.",
"_head": "En pocas ideas",
"_items": [
"Como las rotaciones, las transformaciones no conmutan : «trasladar y luego girar» no es lo…",
"Regla: si cada transformación se expresa respecto al sistema móvil (el resultado de las…",
"La inversa no es la traspuesta, sino T^{-1}=R^{T} -R^{T}p 0 1: se trasponen las rotaciones y…"
]
},
{
"t": "end",
"items": [
"Como las rotaciones, las transformaciones no conmutan : «trasladar y luego girar» no es…",
"Regla: si cada transformación se expresa respecto al sistema móvil (el resultado de las…",
"La inversa no es la traspuesta, sino T^{-1}=R^{T} -R^{T}p 0 1: se trasponen las…"
],
"d": 7,
"say": "Repasemos. Como las rotaciones, las transformaciones no conmutan : «trasladar y luego girar» no es lo mismo que «girar y luego trasladar», porque al girar se gira también el desplazamiento. La inversa no es la traspuesta, sino T^{-1}=R^{T} -R^{T}p 0 1: se trasponen las rotaciones y se recalcula la posición. Con esto ya tienes lo importante de componer transformaciones y la inversa."
}
]
},
{
"id": "t3-4",
"tema": "T3",
"title": "Transformación homogénea",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Transformación homogénea",
"sub": "Una matriz homogénea 4×4 agrupa rotación y traslación en un solo producto.",
"d": 6,
"cap": "Así se encadenan transformaciones entre eslabones.",
"say": "Vamos con transformación homogénea. Una matriz homogénea 4×4 agrupa rotación y traslación en un solo producto. Así se encadenan transformaciones entre eslabones."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"T_{0}^{n}=T_0^1\\,T_1^2\\cdots T_{n-1}^n",
"T=\\begin{pmatrix}R&p\\\\0&1\\end{pmatrix}"
],
"alt": "T_{0}^{n}=T_{0}^{1}T_{1}^{2}⋯ T_{n-1}^{n}",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que T_{0}^{n}=T_{0}^{1}T_{1}^{2}⋯ T_{n-1}^{n}. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La posición de un punto en el sistema base es ^{0}p=^{0}T_{1}^{1}p.",
"La inversa es T^{-1}=R^{T} -R^{T}p 0 1, sin invertir la matriz completa."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la posición de un punto en el sistema base es ^{0}p=^{0}T_{1}^{1}p. Y por último, la inversa es T^{-1}=R^{T} -R^{T}p 0 1, sin invertir la matriz completa."
},
{
"t": "text",
"head": "Encadenar transformaciones",
"body": "La transformación total del extremo respecto a la base es el producto de las transformaciones de cada eslabón, en el orden de la cadena.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? La transformación total del extremo respecto a la base es el producto de las transformaciones de cada eslabón, en el orden de la cadena. Cuidado. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"T_{0}^{n}=T_{0}^{1}T_{1}^{2}⋯ T_{n-1}^{n}",
"Una matriz homogénea 4×4 agrupa rotación y traslación en un solo producto.",
"La posición de un punto en el sistema base es ^{0}p=^{0}T_{1}^{1}p."
],
"d": 7,
"say": "Repasemos. Una matriz homogénea 4×4 agrupa rotación y traslación en un solo producto. La posición de un punto en el sistema base es ^{0}p=^{0}T_{1}^{1}p. Con esto ya tienes lo importante de transformación homogénea."
}
]
},
{
"id": "t3-5",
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
"cap": "Transformaciones elementales: Composición: ^{A}T_{C}=^{A}T_{B}^{B}T_{C} · cambio de coordenadas de un punto: ^{A}p=^{A}T_{B}^{B}p.",
"say": "Vamos con fórmulas y conceptos que hay que saber · Matrices de transformación…. Estructura: Los vectores n,o,a se llaman normal, orientación y aproximación y son los ejes x,y,z de la herramienta; a es la dirección en la que la pinza se acerca a la pieza. Transformaciones elementales: Composición: ^{A}T_{C}=^{A}T_{B}^{B}T_{C} · cambio de coordenadas de un punto: ^{A}p=^{A}T_{B}^{B}p."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"{}^{B}T_{A}=\\left({}^{A}T_{B}\\right)^{-1}=\\begin{pmatrix}{}^{A}R_{B}^{T} & -{}^{A}R_{B}^{T}\\,{}^{A}p_{B}\\\\ 0\\ 0\\ 0&1\\end{pmatrix}"
],
"alt": "^{B}T_{A}=(^{A}T_{B})^{-1}=^{A}R_{B}^{T}…",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio.",
"say": "Junto a ella suelen aparecer estas otras."
},
{
"t": "end",
"items": [
"^{A}T_{B}= ^{A}R_{B} ^{A}p_{B} 0 0 0 1= n_{x} o_{x} a_{x} p_{x} n_{y} o_{y} a_{y} p_{y}…",
"Estructura: Los vectores n,o,a se llaman normal, orientación y aproximación y son los…"
],
"d": 7,
"say": "Repasemos. Estructura: Los vectores n,o,a se llaman normal, orientación y aproximación y son los ejes x,y,z de la herramienta; a es la dirección en la que la pinza se acerca a la pieza. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Matrices de transformación…."
}
]
},
{
"id": "t3-6",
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
"cap": "",
"say": "Vamos con método paso a paso · Matrices de transformación…."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, escribir la cadena: recorre el dibujo del origen al destino y escribe una transformación elemental por cada movimiento, en el orden en que los recorres, postmultiplicando (porque cada paso es respecto al sistema que acabas de colocar). Después, comprobar que los índices encajan: ^{0}A_{1}^{1}A_{2}^{2}A_{3}. Si un superíndice no coincide con el subíndice anterior, falta una inversa. Luego, invertir: usa la fórmula cerrada. Traspón el bloque de rotación y calcula -R^{T}p. Y por último, despejar incógnitas: premultiplica o postmultiplica por inversas hasta dejar sola la matriz buscada, como en una ecuación normal pero respetando el lado."
},
{
"t": "text",
"head": "Cuidado",
"body": "Multiplicar ^{A}T_{B} por ^{C}T_{D} sin comprobar que B=C. El producto existe matemáticamente pero no significa nada. Invertir una MTH como R^{T} -p, olvidando girar la posición. El término correcto es…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Multiplicar ^{A}T_{B} por ^{C}T_{D} sin comprobar que B=C. El producto existe matemáticamente pero no significa nada."
},
{
"t": "end",
"items": [
"Escribir la cadena: recorre el dibujo del origen al destino y escribe una…",
"Comprobar que los índices encajan: ^{0}A_{1}^{1}A_{2}^{2}A_{3}. Si un superíndice no…",
"Invertir: usa la fórmula cerrada. Traspón el bloque de rotación y calcula -R^{T}p."
],
"d": 7,
"say": "Repasemos. Comprobar que los índices encajan: ^{0}A_{1}^{1}A_{2}^{2}A_{3}. Si un superíndice no coincide con el subíndice anterior, falta una inversa. Invertir: usa la fórmula cerrada. Traspón el bloque de rotación y calcula -R^{T}p. Con esto ya tienes lo importante de método paso a paso · Matrices de transformación…."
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
"cap": "Objetivo: representar una rotación con un cuaternio, multiplicar cuaternios, rotar vectores con ellos y encadenar transformaciones sin matrices.",
"say": "En un minuto, lo esencial de cuaternios. Objetivo: representar una rotación con un cuaternio, multiplicar cuaternios, rotar vectores con ellos y encadenar transformaciones sin matrices."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un cuaternio es un número de cuatro componentes Q=(q_{0},q_{1},q_{2},q_{3})=q_{0}+q_{1} i+q_{2} j+q_{3} k. Se suele escribir separando la parte escalar q_{0} de la parte vectorial q=(q_{1},q_{2},q_{3}). Después, los cuaternios unitarios (|Q|=1) representan rotaciones. La relación con el par eje-ángulo es directa y es la fórmula que más se usa: media del ángulo en el escalar y media del ángulo por el eje en la parte vectorial. Luego, la gran ventaja frente a las matrices: cuatro números en vez de nueve, composición más barata, interpolación suave entre orientaciones (slerp) y, sobre todo, ninguna singularidad. Los ángulos de Euler pierden un grado de libertad en ciertas configuraciones (el gimbal lock ); los cuaternios no. Y por último, los robots industriales los usan de verdad: en el lenguaje RAPID de ABB, un robtarget guarda la posición como tres coordenadas y la orientación como un cuaternio de cuatro componentes."
},
{
"t": "end",
"items": [
"Objetivo: representar una rotación con un cuaternio, multiplicar cuaternios, rotar…",
"Un cuaternio es un número de cuatro componentes Q=(q_{0},q_{1},q_{2},q_{3})=q_{0}+q_{1}…",
"Los cuaternios unitarios (|Q|=1) representan rotaciones. La relación con el par…"
],
"d": 7,
"say": "Repasemos. Objetivo: representar una rotación con un cuaternio, multiplicar cuaternios, rotar vectores con ellos y encadenar transformaciones sin matrices. Los robots industriales los usan de verdad: en el lenguaje RAPID de ABB, un robtarget guarda la posición como tres coordenadas y la orientación como un cuaternio de cuatro componentes. Con esto ya tienes lo importante de cuaternios."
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
"cap": "Un cuaternio unitario representa un giro de ángulo θ alrededor de un eje k con cuatro números: Q=(cosθ/2, ksinθ/2).",
"say": "Vamos con cuaternios: giro con cuatro números. Un cuaternio unitario representa un giro de ángulo θ alrededor de un eje k con cuatro números: Q=(cosθ/2, ksinθ/2). Ventajas respecto a las matrices: usa 4 números en vez de 9, es más fácil de componer y de interpolar (sin los problemas del «bloqueo de cardán»)."
},
{
"t": "mapa",
"head": "Cuaternios: giro con cuatro…",
"items": [
"Un cuaternio unitario representa un giro de ángulo θ alrededor de un eje k con…",
"Ventajas respecto a las matrices: usa 4 números en vez de 9, es más fácil de…",
"Para girar un vector v se escribe como cuaternio puro V=(0,v) y se calcula…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un cuaternio unitario representa un giro de ángulo θ alrededor de un eje k con cuatro números: Q=(cosθ/2, ksinθ/2). La segunda: ventajas respecto a las matrices: usa 4 números en vez de 9, es más fácil de componer y de interpolar (sin los problemas del «bloqueo de cardán»). Y la tercera: para girar un vector v se escribe como cuaternio puro V=(0,v) y se calcula V'=Q* V* Q^{*}, con el conjugado Q^{*}=(q_{0},-q) (para uno unitario, el conjugado es el inverso).",
"_head": "En pocas ideas",
"_items": [
"Un cuaternio unitario representa un giro de ángulo θ alrededor de un eje k con cuatro números…",
"Ventajas respecto a las matrices: usa 4 números en vez de 9, es más fácil de componer y de…",
"Para girar un vector v se escribe como cuaternio puro V=(0,v) y se calcula V'=Q* V* Q^{*}, con…"
]
},
{
"t": "end",
"items": [
"Un cuaternio unitario representa un giro de ángulo θ alrededor de un eje k con cuatro…",
"Ventajas respecto a las matrices: usa 4 números en vez de 9, es más fácil de componer y…",
"Para girar un vector v se escribe como cuaternio puro V=(0,v) y se calcula V'=Q* V*…"
],
"d": 7,
"say": "Repasemos. Un cuaternio unitario representa un giro de ángulo θ alrededor de un eje k con cuatro números: Q=(cosθ/2, ksinθ/2). Ventajas respecto a las matrices: usa 4 números en vez de 9, es más fácil de componer y de interpolar (sin los problemas del «bloqueo de cardán»). Con esto ya tienes lo importante de cuaternios: giro con cuatro números."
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
"cap": "El producto es Q* P=(q_{0}p_{0}-q·p, q_{0}p+p_{0}q+q×p).",
"say": "Vamos con producto y composición de cuaternios. El producto es Q* P=(q_{0}p_{0}-q·p, q_{0}p+p_{0}q+q×p). Como las matrices, no conmuta, por el término vectorial q×p."
},
{
"t": "mapa",
"head": "Producto y composición de…",
"items": [
"El producto es Q* P=(q_{0}p_{0}-q·p, q_{0}p+p_{0}q+q×p).",
"Como las matrices, no conmuta, por el término vectorial q×p.",
"Para componer giros se multiplica Q_{total}=Q_{1}* Q_{2}, en el mismo orden que…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el producto es Q* P=(q_{0}p_{0}-q·p, q_{0}p+p_{0}q+q×p). La segunda: como las matrices, no conmuta, por el término vectorial q×p. Y la tercera: para componer giros se multiplica Q_{total}=Q_{1}* Q_{2}, en el mismo orden que las matrices equivalentes.",
"_head": "En pocas ideas",
"_items": [
"El producto es Q* P=(q_{0}p_{0}-q·p, q_{0}p+p_{0}q+q×p).",
"Como las matrices, no conmuta, por el término vectorial q×p.",
"Para componer giros se multiplica Q_{total}=Q_{1}* Q_{2}, en el mismo orden que las matrices…"
]
},
{
"t": "end",
"items": [
"El producto es Q* P=(q_{0}p_{0}-q·p, q_{0}p+p_{0}q+q×p).",
"Como las matrices, no conmuta, por el término vectorial q×p.",
"Para componer giros se multiplica Q_{total}=Q_{1}* Q_{2}, en el mismo orden que las…"
],
"d": 7,
"say": "Repasemos. El producto es Q* P=(q_{0}p_{0}-q·p, q_{0}p+p_{0}q+q×p). Como las matrices, no conmuta, por el término vectorial q×p. Con esto ya tienes lo importante de producto y composición de cuaternios."
}
]
},
{
"id": "t4-4",
"tema": "T4",
"title": "Qué es un cuaternio",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Qué es un cuaternio",
"sub": "Un cuaternio es un número con cuatro componentes que representa una rotación.",
"d": 6,
"cap": "Evita las singularidades de los ángulos de Euler y es compacto para interpolar.",
"say": "Vamos con qué es un cuaternio. Un cuaternio es un número con cuatro componentes que representa una rotación. Evita las singularidades de los ángulos de Euler y es compacto para interpolar."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"q=q_0+q_1\\,i+q_2\\,j+q_3\\,k\\qquad\\|q\\|=1"
],
"alt": "q=q_{0}+q_{1}i+q_{2}j+q_{3}k ‖q‖=1",
"note": "Para una rotación de ángulo θ alrededor de un eje unitario u: q=(cosθ/2, usinθ/2).",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Para una rotación de ángulo θ alrededor de un eje unitario u: q=(cosθ/2, usinθ/2). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "text",
"head": "Rotación con cuaternios",
"body": "Un vector se rota con el producto qvq^{*}, donde q^{*} es el conjugado.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Un vector se rota con el producto qvq^{*}, donde q^{*} es el conjugado. Para encadenar rotaciones se multiplican los cuaternios. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"q=q_{0}+q_{1}i+q_{2}j+q_{3}k ‖q‖=1",
"Un cuaternio es un número con cuatro componentes que representa una rotación.",
"Para una rotación de ángulo θ alrededor de un eje unitario u: q=(cosθ/2, usinθ/2)."
],
"d": 7,
"say": "Repasemos. Un cuaternio es un número con cuatro componentes que representa una rotación. Para una rotación de ángulo θ alrededor de un eje unitario u: q=(cosθ/2, usinθ/2). Con esto ya tienes lo importante de qué es un cuaternio."
}
]
},
{
"id": "t4-6",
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
"cap": "Rotación de un vector (se escribe el vector como cuaternio puro V=(0,v)): Composición de rotaciones: Q_{total}=Q_{1}* Q_{2} (primero Q_{1} respecto a…",
"say": "Vamos con fórmulas y conceptos que hay que saber · Cuaternios. De eje-ángulo a cuaternio: Producto (la fórmula que hay que saberse de memoria): Conjugado e inverso: Q^{*}=(q_{0},-q); para un cuaternio unitario Q^{-1}=Q^{*}. Rotación de un vector (se escribe el vector como cuaternio puro V=(0,v)): Composición de rotaciones: Q_{total}=Q_{1}* Q_{2} (primero Q_{1} respecto a ejes fijos, o Q_{2} después respecto a móviles: el mismo criterio de siempre)."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que Q=(cosθ/2, ksinθ/2), |k|=1. No la memorices sin más: piensa qué pasa si cambias cada término."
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
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio.",
"say": "Junto a ella suelen aparecer estas otras."
},
{
"t": "end",
"items": [
"Q=(cosθ/2, ksinθ/2), |k|=1",
"De eje-ángulo a cuaternio: Producto (la fórmula que hay que saberse de memoria)…"
],
"d": 7,
"say": "Repasemos. De eje-ángulo a cuaternio: Producto (la fórmula que hay que saberse de memoria): Conjugado e inverso: Q^{*}=(q_{0},-q); para un cuaternio unitario Q^{-1}=Q^{*}. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Cuaternios."
}
]
},
{
"id": "t4-7",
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
"cap": "",
"say": "Vamos con método paso a paso · Cuaternios."
},
{
"t": "img",
"src": "reels-img/t4-7.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, escribir cada rotación como cuaternio: coge el ángulo, pártelo por dos, y monta (cosθ/2, ksinθ/2). Si el eje no es unitario, normalízalo antes. Después, componer: multiplica en el mismo orden en que multiplicarías las matrices. El criterio de fijos y móviles no cambia. Luego, encadenar posiciones: la posición del nuevo origen es la anterior más el vector de traslación rotado por el cuaternio acumulado hasta ese eslabón. Es el único paso donde se suele fallar: la traslación se rota, no se suma tal cual. Y por último, rotar un vector: Q*(0,v)* Q^{*}. El resultado tiene siempre parte escalar cero; si no te sale cero, hay un error de cuentas."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar la mitad del ángulo . Es el error más frecuente con diferencia: un giro de 90° lleva cos 45^{°}, no cos 90^{°}. Sumar las traslaciones sin rotarlas. Cada ^{i}r_{i+1} está expresado en el sistema i y…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar la mitad del ángulo. Es el error más frecuente con diferencia: un giro de 90° lleva cos 45^{°}, no cos 90^{°}."
},
{
"t": "end",
"items": [
"Escribir cada rotación como cuaternio: coge el ángulo, pártelo por dos, y monta (cosθ/2…",
"Componer: multiplica en el mismo orden en que multiplicarías las matrices. El criterio…",
"Encadenar posiciones: la posición del nuevo origen es la anterior más el vector de…"
],
"d": 7,
"say": "Repasemos. Escribir cada rotación como cuaternio: coge el ángulo, pártelo por dos, y monta (cosθ/2, ksinθ/2). Si el eje no es unitario, normalízalo antes. Componer: multiplica en el mismo orden en que multiplicarías las matrices. El criterio de fijos y móviles no cambia. Con esto ya tienes lo importante de método paso a paso · Cuaternios."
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
"cap": "Objetivo: colocar los sistemas de ejes de un robot siguiendo el algoritmo D-H, rellenar la tabla de parámetros y obtener la matriz del extremo.",
"say": "En un minuto, lo esencial de cinemática directa: Denavit-Hartenberg. Objetivo: colocar los sistemas de ejes de un robot siguiendo el algoritmo D-H, rellenar la tabla de parámetros y obtener la matriz del extremo."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la cinemática directa responde a: dadas las variables articulares q_{1}… q_{n}, ¿dónde está y cómo está orientado el extremo? La respuesta es siempre única y se obtiene multiplicando matrices. Después, podríamos colocar los sistemas de ejes como quisiéramos, pero entonces cada eslabón necesitaría seis parámetros. Denavit-Hartenberg es un convenio que, imponiendo dos reglas sobre dónde poner los ejes, reduce esos seis parámetros a cuatro. Luego, las dos reglas son: el eje z_{i} va a lo largo del eje de la articulación i+1, y el eje x_{i} va a lo largo de la normal común entre z_{i-1} y z_{i}, en el sentido de z_{i-1} hacia z_{i}. El eje y_{i} se completa con la regla de la mano derecha. Y por último, los cuatro parámetros tienen significado geométrico claro: θ_{i}: ángulo de x_{i-1} a x_{i} girando alrededor de z_{i-1}. d_{i}: distancia de x_{i-1} a x_{i} medida a lo largo de z_{i-1}. a_{i}: distancia de z_{i-1} a z_{i} medida a lo largo de x_{i} (la longitud de la normal común, es decir, la longitud del eslabón ). α_{i}: ángulo de z_{i-1} a z_{i} girando alrededor de x_{i} (la torsión del eslabón )."
},
{
"t": "end",
"items": [
"Objetivo: colocar los sistemas de ejes de un robot siguiendo el algoritmo D-H, rellenar…",
"La cinemática directa responde a: dadas las variables articulares q_{1}… q_{n}, ¿dónde…",
"Podríamos colocar los sistemas de ejes como quisiéramos, pero entonces cada eslabón…"
],
"d": 7,
"say": "Repasemos. Objetivo: colocar los sistemas de ejes de un robot siguiendo el algoritmo D-H, rellenar la tabla de parámetros y obtener la matriz del extremo. La cinemática directa responde a: dadas las variables articulares q_{1}… q_{n}, ¿dónde está y cómo está orientado el extremo? La respuesta es siempre única y se obtiene multiplicando matrices. Con esto ya tienes lo importante de cinemática directa: Denavit-Hartenberg."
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
"cap": "Escribir la matriz de cada eslabón a mano es un lío; Denavit-Hartenberg (D-H) lo estandariza: colocando un sistema de ejes en cada articulación con…",
"say": "Vamos con denavit-Hartenberg: cuatro parámetros por eslabón. Escribir la matriz de cada eslabón a mano es un lío; Denavit-Hartenberg (D-H) lo estandariza: colocando un sistema de ejes en cada articulación con unas reglas fijas (z_{i-1} sobre el eje de la articulación i, x_{i} en la perpendicular común), la relación entre dos eslabones consecutivos se describe con solo cuatro parámetros : θ_{i} (giro alrededor de z_{i-1}), d_{i} (desplazamiento a lo largo de z_{i-1}), a_{i} (longitud del eslabón, a lo largo de x_{i}) y α_{i} (giro de torsión alrededor de x_{i}). En una articulación de giro la variable es θ_{i}; en una prismática, d_{i}."
},
{
"t": "mapa",
"head": "Denavit-Hartenberg: cuatro…",
"items": [
"Escribir la matriz de cada eslabón a mano es un lío; Denavit-Hartenberg (D-H)…",
"En una articulación de giro la variable es θ_{i}; en una prismática, d_{i}."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: escribir la matriz de cada eslabón a mano es un lío; Denavit-Hartenberg (D-H) lo estandariza: colocando un sistema de ejes en cada articulación con unas reglas fijas (z_{i-1} sobre el eje de la articulación i, x_{i} en la perpendicular común), la relación entre dos eslabones consecutivos se describe con solo cuatro parámetros : θ_{i} (giro alrededor de z_{i-1}), d_{i} (desplazamiento a lo largo de z_{i-1}), a_{i} (longitud del eslabón, a lo largo de x_{i}) y α_{i} (giro de torsión alrededor de x_{i}). La segunda: en una articulación de giro la variable es θ_{i}; en una prismática, d_{i}.",
"_head": "En pocas ideas",
"_items": [
"Escribir la matriz de cada eslabón a mano es un lío; Denavit-Hartenberg (D-H) lo estandariza…",
"En una articulación de giro la variable es θ_{i}; en una prismática, d_{i}."
]
},
{
"t": "end",
"items": [
"Escribir la matriz de cada eslabón a mano es un lío; Denavit-Hartenberg (D-H) lo…",
"En una articulación de giro la variable es θ_{i}; en una prismática, d_{i}."
],
"d": 7,
"say": "Repasemos. En una articulación de giro la variable es θ_{i}; en una prismática, d_{i}. Con esto ya tienes lo importante de denavit-Hartenberg: cuatro parámetros por eslabón."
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
"cap": "Con los cuatro parámetros, cada eslabón tiene la misma matriz ^{i-1}A_{i}=Rot(z,θ_{i})Tras(z,d_{i})Tras(x,a_{i})Rot(x,α_{i}).",
"say": "Vamos con la matriz de cada eslabón y la cinemática directa. Con los cuatro parámetros, cada eslabón tiene la misma matriz ^{i-1}A_{i}=Rot(z,θ_{i})Tras(z,d_{i})Tras(x,a_{i})Rot(x,α_{i}). La cinemática directa consiste en multiplicarlas todas: ^{0}T_{n}=^{0}A_{1}^{1}A_{2}⋯^{n-1}A_{n}; la última columna da la posición del extremo y el resto, su orientación."
},
{
"t": "mapa",
"head": "La matriz de cada eslabón y la…",
"items": [
"Con los cuatro parámetros, cada eslabón tiene la misma matriz…",
"La cinemática directa consiste en multiplicarlas todas…",
"Para un brazo plano de dos giros (α=0, d=0) sale lo conocido…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: con los cuatro parámetros, cada eslabón tiene la misma matriz ^{i-1}A_{i}=Rot(z,θ_{i})Tras(z,d_{i})Tras(x,a_{i})Rot(x,α_{i}). La segunda: la cinemática directa consiste en multiplicarlas todas: ^{0}T_{n}=^{0}A_{1}^{1}A_{2}⋯^{n-1}A_{n}; la última columna da la posición del extremo y el resto, su orientación. Y la tercera: para un brazo plano de dos giros (α=0, d=0) sale lo conocido: x=l_{1}c_{1}+l_{2}c_{12}, y=l_{1}s_{1}+l_{2}s_{12}, con c_{12}=cos(q_{1}+q_{2}).",
"_head": "En pocas ideas",
"_items": [
"Con los cuatro parámetros, cada eslabón tiene la misma matriz…",
"La cinemática directa consiste en multiplicarlas todas…",
"Para un brazo plano de dos giros (α=0, d=0) sale lo conocido: x=l_{1}c_{1}+l_{2}c_{12}…"
]
},
{
"t": "end",
"items": [
"Con los cuatro parámetros, cada eslabón tiene la misma matriz…",
"La cinemática directa consiste en multiplicarlas todas…",
"Para un brazo plano de dos giros (α=0, d=0) sale lo conocido: x=l_{1}c_{1}+l_{2}c_{12}…"
],
"d": 7,
"say": "Repasemos. Con los cuatro parámetros, cada eslabón tiene la misma matriz ^{i-1}A_{i}=Rot(z,θ_{i})Tras(z,d_{i})Tras(x,a_{i})Rot(x,α_{i}). La cinemática directa consiste en multiplicarlas todas: ^{0}T_{n}=^{0}A_{1}^{1}A_{2}⋯^{n-1}A_{n}; la última columna da la posición del extremo y el resto, su orientación. Con esto ya tienes lo importante de la matriz de cada eslabón y la cinemática directa."
}
]
},
{
"id": "t5-4",
"tema": "T5",
"title": "Parámetros de Denavit-Hartenberg",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Parámetros de Denavit-Hartenberg",
"sub": "La convención de Denavit-Hartenberg describe cada eslabón con cuatro parámetros: θ_{i}, d_{i}, a_{i} y α_{i}.",
"d": 6,
"cap": "Con ellos se construye la transformación entre eslabones consecutivos.",
"say": "Vamos con parámetros de Denavit-Hartenberg. La convención de Denavit-Hartenberg describe cada eslabón con cuatro parámetros: θ_{i}, d_{i}, a_{i} y α_{i}. Con ellos se construye la transformación entre eslabones consecutivos."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"A_i=R_z(\\theta_i)\\,T_z(d_i)\\,T_x(a_i)\\,R_x(\\alpha_i)"
],
"alt": "A_{i}=R_{z}(θ_{i})T_{z}(d_{i})T_{x}(a_{i})R_{x}(α_{i})",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que A_{i}=R_{z}(θ_{i})T_{z}(d_{i})T_{x}(a_{i})R_{x}(α_{i}). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"θ: ángulo alrededor de z_{i-1}. d: distancia a lo largo de z_{i-1}.",
"a: distancia a lo largo de x_{i}. α: ángulo alrededor de x_{i}."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, θ: ángulo alrededor de z_{i-1}. d: distancia a lo largo de z_{i-1}. Y por último, a: distancia a lo largo de x_{i}. α: ángulo alrededor de x_{i}."
},
{
"t": "text",
"head": "Procedimiento para asignar sistemas",
"body": "Numera los eslabones: el 0 es la base, y las articulaciones de 1 a n.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Numera los eslabones: el 0 es la base, y las articulaciones de 1 a n. Coloca z_{i} sobre el eje de la articulación i+1. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"A_{i}=R_{z}(θ_{i})T_{z}(d_{i})T_{x}(a_{i})R_{x}(α_{i})",
"La convención de Denavit-Hartenberg describe cada eslabón con cuatro parámetros: θ_{i}…",
"θ: ángulo alrededor de z_{i-1}. d: distancia a lo largo de z_{i-1}."
],
"d": 7,
"say": "Repasemos. La convención de Denavit-Hartenberg describe cada eslabón con cuatro parámetros: θ_{i}, d_{i}, a_{i} y α_{i}. θ: ángulo alrededor de z_{i-1}. d: distancia a lo largo de z_{i-1}. Con esto ya tienes lo importante de parámetros de Denavit-Hartenberg."
}
]
},
{
"id": "t5-5",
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
"cap": "Brazo planar 2R (a_{1}=l_{1}, a_{2}=l_{2}, resto nulo): x=l_{1}c_{1}+l_{2}c_{12}, y=l_{1}s_{1}+l_{2}s_{12}, con c_{12}=cos(q_{1}+q_{2}).",
"say": "Vamos con fórmulas y conceptos que hay que saber · Cinemática directa…. Matriz de un eslabón (la fórmula que hay que saber de memoria): Cinemática directa completa: ^{0}T_{n}=^{0}A_{1}^{1}A_{2}⋯^{n-1}A_{n}. Brazo planar 2R (a_{1}=l_{1}, a_{2}=l_{2}, resto nulo): x=l_{1}c_{1}+l_{2}c_{12}, y=l_{1}s_{1}+l_{2}s_{12}, con c_{12}=cos(q_{1}+q_{2})."
},
{
"t": "img",
"src": "reels-img/t5-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "end",
"items": [
"^{i-1}A_{i}=Rot(z,θ_{i})Tras(z,d_{i})Tras(x,a_{i})Rot(x,α_{i})",
"Matriz de un eslabón (la fórmula que hay que saber de memoria): Cinemática directa…"
],
"d": 7,
"say": "Repasemos. Matriz de un eslabón (la fórmula que hay que saber de memoria): Cinemática directa completa: ^{0}T_{n}=^{0}A_{1}^{1}A_{2}⋯^{n-1}A_{n}. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Cinemática directa…."
}
]
},
{
"id": "t5-6",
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
"cap": "",
"say": "Vamos con método paso a paso · Cinemática directa…."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, numera eslabones del 0 (base) al n y articulaciones del 1 al n. Después, coloca los z: z_{i-1} sobre el eje de la articulación i. El sentido es libre, pero elígelo para que salgan ángulos sencillos. Luego, sitúa el sistema 0 en la base, con z_{0} en el eje de la primera articulación y x_{0} donde quieras (normalmente para que la posición de reposo dé ángulos nulos). Y por último, coloca los x: x_{i} a lo largo de la normal común de z_{i-1} a z_{i}. Si se cortan, x_{i}=± z_{i-1}× z_{i} y el origen va en el punto de corte. Si son paralelos, elige la normal que simplifique."
},
{
"t": "text",
"head": "Cuidado",
"body": "Poner z_{i} en el eje de la articulación i en vez de en el de la i+1. Es un desfase de uno que arrastra toda la tabla. Medir θ_{i} alrededor de z_{i} en vez de z_{i-1}, o α_{i} alrededor de x_{i-1} en vez de…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Poner z_{i} en el eje de la articulación i en vez de en el de la i+1. Es un desfase de uno que arrastra toda la tabla."
},
{
"t": "end",
"items": [
"Numera eslabones del 0 (base) al n y articulaciones del 1 al n.",
"Coloca los z: z_{i-1} sobre el eje de la articulación i. El sentido es libre, pero…",
"Sitúa el sistema 0 en la base, con z_{0} en el eje de la primera articulación y x_{0}…"
],
"d": 7,
"say": "Repasemos. Numera eslabones del 0 (base) al n y articulaciones del 1 al n. Coloca los z: z_{i-1} sobre el eje de la articulación i. El sentido es libre, pero elígelo para que salgan ángulos sencillos. Con esto ya tienes lo importante de método paso a paso · Cinemática directa…."
}
]
},
{
"id": "t5-7",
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
"cap": "Con la tabla de Denavit-Hartenberg, cada eslabón aporta una matriz de transformación.",
"say": "Vamos con cinemática directa de un 2R, paso a paso. Con la tabla de Denavit-Hartenberg, cada eslabón aporta una matriz de transformación. Multiplicándolas se obtiene la posición del extremo en función de los ángulos."
},
{
"t": "mapa",
"head": "Cinemática directa de un 2R…",
"items": [
"Con la tabla de Denavit-Hartenberg, cada eslabón aporta una matriz de…",
"Multiplicándolas se obtiene la posición del extremo en función de los ángulos."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: con la tabla de Denavit-Hartenberg, cada eslabón aporta una matriz de transformación. La segunda: multiplicándolas se obtiene la posición del extremo en función de los ángulos.",
"_head": "En pocas ideas",
"_items": [
"Con la tabla de Denavit-Hartenberg, cada eslabón aporta una matriz de transformación.",
"Multiplicándolas se obtiene la posición del extremo en función de los ángulos."
]
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar grados en unas funciones y radianes en otras. Multiplicar las matrices en el orden contrario: T = A₁·A₂, no A₂·A₁. Olvidar que el ángulo de la segunda articulación se mide respecto al primer eslabón.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar grados en unas funciones y radianes en otras. Multiplicar las matrices en el orden contrario: T = A₁·A₂, no A₂·A₁."
},
{
"t": "end",
"items": [
"Con la tabla de Denavit-Hartenberg, cada eslabón aporta una matriz de transformación.",
"Multiplicándolas se obtiene la posición del extremo en función de los ángulos."
],
"d": 7,
"say": "Repasemos. Con la tabla de Denavit-Hartenberg, cada eslabón aporta una matriz de transformación. Multiplicándolas se obtiene la posición del extremo en función de los ángulos. Con esto ya tienes lo importante de cinemática directa de un 2R, paso a paso."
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
"cap": "Objetivo: resolver las articulaciones a partir de la posición y la orientación del extremo, por el método geométrico y por desacoplo cinemático, y…",
"say": "En un minuto, lo esencial de cinemática inversa. Objetivo: resolver las articulaciones a partir de la posición y la orientación del extremo, por el método geométrico y por desacoplo cinemático, y contar las soluciones."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la cinemática inversa es el problema contrario al anterior: dada la posición y la orientación del extremo, ¿qué valores deben tomar las articulaciones? Es el que resuelve de verdad el controlador cada vez que programas un punto. Después, A diferencia de la directa, la inversa no tiene solución única. Puede tener: ninguna solución, si el punto está fuera del volumen de trabajo; varias soluciones, lo normal: codo arriba / codo abajo, hombro delante / detrás, muñeca volteada; infinitas soluciones, si el robot es redundante o si está en una singularidad. Luego, un robot de 6 gdl con muñeca esférica tiene típicamente 8 soluciones : 2 (hombro) ×2 (codo) ×2 (muñeca). Y por último, hay dos familias de métodos. El geométrico consiste en mirar el dibujo, encontrar triángulos y aplicar el teorema del coseno; funciona muy bien en robots planares y antropomórficos y es el que se pide en los exámenes. El algebraico consiste en igualar ^{0}T_{n}(q) a la matriz objetivo y despejar elemento a elemento, premultiplicando por inversas para aislar incógnitas."
},
{
"t": "end",
"items": [
"Objetivo: resolver las articulaciones a partir de la posición y la orientación del…",
"La cinemática inversa es el problema contrario al anterior: dada la posición y la…",
"A diferencia de la directa, la inversa no tiene solución única . Puede tener: ninguna…"
],
"d": 7,
"say": "Repasemos. Objetivo: resolver las articulaciones a partir de la posición y la orientación del extremo, por el método geométrico y por desacoplo cinemático, y contar las soluciones. Un robot de 6 gdl con muñeca esférica tiene típicamente 8 soluciones : 2 (hombro) ×2 (codo) ×2 (muñeca). Con esto ya tienes lo importante de cinemática inversa."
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
"cap": "La cinemática directa responde «dados los ángulos, ¿dónde está el extremo?»; la inversa , «dado el punto, ¿qué ángulos pongo?», y es lo que hace…",
"say": "Vamos con cinemática inversa: de la posición a los ángulos. La cinemática directa responde «dados los ángulos, ¿dónde está el extremo?»; la inversa, «dado el punto, ¿qué ángulos pongo?», y es lo que hace falta para mandar el robot a un punto. Es más difícil: puede haber varias soluciones (dos para un brazo 2R: «codo arriba» y «codo abajo»), una o ninguna (si el punto está fuera del alcance)."
},
{
"t": "mapa",
"head": "Cinemática inversa: de la…",
"items": [
"La cinemática directa responde «dados los ángulos, ¿dónde está el extremo?»; la…",
"Es más difícil: puede haber varias soluciones (dos para un brazo 2R: «codo…",
"Para el 2R plano, con el teorema del coseno: cos…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la cinemática directa responde «dados los ángulos, ¿dónde está el extremo?»; la inversa, «dado el punto, ¿qué ángulos pongo?», y es lo que hace falta para mandar el robot a un punto. La segunda: es más difícil: puede haber varias soluciones (dos para un brazo 2R: «codo arriba» y «codo abajo»), una o ninguna (si el punto está fuera del alcance). Y la tercera: para el 2R plano, con el teorema del coseno: cos q_{2}=(x^{2}+y^{2}-l_{1}^{2}-l_{2}^{2})/(2l_{1}l_{2}), y q_{2}=±arccos(·) da las dos soluciones; después q_{1}=atan2(y,x)-atan2(l_{2}sin q_{2}, l_{1}+l_{2}cos q_{2}).",
"_head": "En pocas ideas",
"_items": [
"La cinemática directa responde «dados los ángulos, ¿dónde está el extremo?»; la inversa …",
"Es más difícil: puede haber varias soluciones (dos para un brazo 2R: «codo arriba» y «codo…",
"Para el 2R plano, con el teorema del coseno: cos…"
]
},
{
"t": "end",
"items": [
"La cinemática directa responde «dados los ángulos, ¿dónde está el extremo?»; la inversa…",
"Es más difícil: puede haber varias soluciones (dos para un brazo 2R: «codo arriba» y…",
"Para el 2R plano, con el teorema del coseno: cos…"
],
"d": 7,
"say": "Repasemos. La cinemática directa responde «dados los ángulos, ¿dónde está el extremo?»; la inversa, «dado el punto, ¿qué ángulos pongo?», y es lo que hace falta para mandar el robot a un punto. Es más difícil: puede haber varias soluciones (dos para un brazo 2R: «codo arriba» y «codo abajo»), una o ninguna (si el punto está fuera del alcance). Con esto ya tienes lo importante de cinemática inversa: de la posición a los ángulos."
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
"cap": "Un punto es alcanzable solo si |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a |cos q_{2}|≤1: si sale un coseno fuera de [-1,1], no hay…",
"say": "Vamos con alcanzabilidad y brazos de 6 gdl. Un punto es alcanzable solo si |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a |cos q_{2}|≤1: si sale un coseno fuera de [-1,1], no hay solución real. Usa atan2(y,x) y no atan(y/x) : la primera distingue el cuadrante."
},
{
"t": "mapa",
"head": "Alcanzabilidad y brazos de 6 gdl",
"items": [
"Un punto es alcanzable solo si |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}…",
"Usa atan2(y,x) y no atan(y/x) : la primera distingue el cuadrante.",
"Para robots de 6 gdl con la muñeca esférica (los tres últimos ejes se cortan en…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un punto es alcanzable solo si |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a |cos q_{2}|≤1: si sale un coseno fuera de [-1,1], no hay solución real. La segunda: usa atan2(y,x) y no atan(y/x) : la primera distingue el cuadrante. Y la tercera: para robots de 6 gdl con la muñeca esférica (los tres últimos ejes se cortan en un punto) se desacopla : los tres primeros ejes colocan el centro de la muñeca (posición, un problema como el del 2R/3R) y los tres últimos dan la orientación.",
"_head": "En pocas ideas",
"_items": [
"Un punto es alcanzable solo si |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a |cos…",
"Usa atan2(y,x) y no atan(y/x) : la primera distingue el cuadrante.",
"Para robots de 6 gdl con la muñeca esférica (los tres últimos ejes se cortan en un punto) se…"
]
},
{
"t": "end",
"items": [
"Un punto es alcanzable solo si |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a…",
"Usa atan2(y,x) y no atan(y/x) : la primera distingue el cuadrante.",
"Para robots de 6 gdl con la muñeca esférica (los tres últimos ejes se cortan en un…"
],
"d": 7,
"say": "Repasemos. Un punto es alcanzable solo si |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a |cos q_{2}|≤1: si sale un coseno fuera de [-1,1], no hay solución real. Usa atan2(y,x) y no atan(y/x) : la primera distingue el cuadrante. Con esto ya tienes lo importante de alcanzabilidad y brazos de 6 gdl."
}
]
},
{
"id": "t6-4",
"tema": "T6",
"title": "El problema inverso",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "El problema inverso",
"sub": "La cinemática inversa pide las articulaciones que llevan el extremo a una posición y orientación dadas.",
"d": 6,
"cap": "Puede tener varias soluciones, ninguna o infinitas.",
"say": "Vamos con el problema inverso. La cinemática inversa pide las articulaciones que llevan el extremo a una posición y orientación dadas. Puede tener varias soluciones, ninguna o infinitas."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\cos\\theta_2=\\frac{x^2+y^2-l_1^2-l_2^2}{2\\,l_1\\,l_2}"
],
"alt": "cosθ_{2}=(x^{2}+y^{2}-l_{1}^{2}-l_{2}^{2})/(2l_{1}l_{2})",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que cosθ_{2}=(x^{2}+y^{2}-l_{1}^{2}-l_{2}^{2})/(2l_{1}l_{2}). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un brazo de tres GDL en el plano tiene, en general, dos soluciones (codo arriba y codo abajo).",
"Puede haber soluciones fuera del alcance del robot, que no son factibles."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un brazo de tres GDL en el plano tiene, en general, dos soluciones (codo arriba y codo abajo). Y por último, puede haber soluciones fuera del alcance del robot, que no son factibles."
},
{
"t": "text",
"head": "Solución geométrica para dos eslabones",
"body": "Con θ_{2} conocido, θ_{1} sale de la geometría del triángulo formado por los eslabones y el punto objetivo.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Con θ_{2} conocido, θ_{1} sale de la geometría del triángulo formado por los eslabones y el punto objetivo. El signo de θ_{2} decide la configuración codo arriba o abajo. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"cosθ_{2}=(x^{2}+y^{2}-l_{1}^{2}-l_{2}^{2})/(2l_{1}l_{2})",
"La cinemática inversa pide las articulaciones que llevan el extremo a una posición y…",
"Un brazo de tres GDL en el plano tiene, en general, dos soluciones (codo arriba y codo…"
],
"d": 7,
"say": "Repasemos. La cinemática inversa pide las articulaciones que llevan el extremo a una posición y orientación dadas. Un brazo de tres GDL en el plano tiene, en general, dos soluciones (codo arriba y codo abajo). Con esto ya tienes lo importante de el problema inverso."
}
]
},
{
"id": "t6-5",
"tema": "T6",
"title": "Métodos numéricos",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Métodos numéricos",
"sub": "Cuando no hay solución cerrada, se usa iteración: el método de Newton con la jacobiana, o la pseudoinversa.",
"d": 6,
"cap": "Cuando no hay solución cerrada, se usa iteración: el método de Newton con la jacobiana, o la pseudoinversa.",
"say": "Vamos con métodos numéricos. Cuando no hay solución cerrada, se usa iteración: el método de Newton con la jacobiana, o la pseudoinversa. Converge desde una estimación inicial, que debe elegirse con cuidado."
},
{
"t": "mapa",
"head": "Métodos numéricos",
"items": [
"Cuando no hay solución cerrada, se usa iteración: el método de Newton con la…",
"Converge desde una estimación inicial, que debe elegirse con cuidado."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: cuando no hay solución cerrada, se usa iteración: el método de Newton con la jacobiana, o la pseudoinversa. La segunda: converge desde una estimación inicial, que debe elegirse con cuidado.",
"_head": "En pocas ideas",
"_items": [
"Cuando no hay solución cerrada, se usa iteración: el método de Newton con la jacobiana, o la…",
"Converge desde una estimación inicial, que debe elegirse con cuidado."
]
},
{
"t": "end",
"items": [
"Cuando no hay solución cerrada, se usa iteración: el método de Newton con la jacobiana…",
"Converge desde una estimación inicial, que debe elegirse con cuidado."
],
"d": 7,
"say": "Repasemos. Cuando no hay solución cerrada, se usa iteración: el método de Newton con la jacobiana, o la pseudoinversa. Converge desde una estimación inicial, que debe elegirse con cuidado. Con esto ya tienes lo importante de métodos numéricos."
}
]
},
{
"id": "t6-6",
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
"cap": "Condición de alcanzabilidad: |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a |cos q_{2}|≤1.",
"say": "Vamos con fórmulas y conceptos que hay que saber · Cinemática inversa. Brazo planar 2R (l_{1}, l_{2}, extremo en (x,y)): El signo + da codo abajo y el -, codo arriba (con el criterio habitual de q_{2} medido desde el eslabón 1). Condición de alcanzabilidad: |l_{1}-l_{2}|≤√(x^{2}+y^{2})≤ l_{1}+l_{2}, equivalente a |cos q_{2}|≤1."
},
{
"t": "img",
"src": "reels-img/t6-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. No la memorices sin más: piensa qué pasa si cambias cada término."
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
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio.",
"say": "Junto a ella suelen aparecer estas otras."
},
{
"t": "end",
"items": [
"cos q_{2}=(x^{2}+y^{2}-l_{1}^{2}-l_{2}^{2})/(2l_{1} l_{2}), q_{2}=atan2(±√(1-cos^{2}…",
"Brazo planar 2R (l_{1}, l_{2}, extremo en (x,y)): El signo + da codo abajo y el -, codo…"
],
"d": 7,
"say": "Repasemos. Brazo planar 2R (l_{1}, l_{2}, extremo en (x,y)): El signo + da codo abajo y el -, codo arriba (con el criterio habitual de q_{2} medido desde el eslabón 1). Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Cinemática inversa."
}
]
},
{
"id": "t6-7",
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
"cap": "",
"say": "Vamos con método paso a paso · Cinemática inversa."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, comprueba que el punto es alcanzable antes de calcular nada: distancia a la base dentro de los límites. Después, si hay muñeca esférica, desacopla: calcula el centro de muñeca restando d_{6}a al punto del TCP. A partir de ahí trabajas con un problema de posición de 3 gdl. Luego, resuelve la posición por geometría: q_{1} con un atan2 en planta, y el resto como un 2R en el plano del brazo con el teorema del coseno. Y por último, resuelve la orientación: calcula ^{3}R_{6} y extrae los tres ángulos. Recuerda que hay dos soluciones (muñeca arriba y volteada)."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar arctan en lugar de atan2 y perder la mitad de las soluciones o situar el brazo en el cuadrante equivocado. Dar una sola solución cuando el enunciado pide «todas las posibles». En un 2R son dos; en un…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar arctan en lugar de atan2 y perder la mitad de las soluciones o situar el brazo en el cuadrante equivocado. Dar una sola solución cuando el enunciado pide «todas las posibles»."
},
{
"t": "end",
"items": [
"Comprueba que el punto es alcanzable antes de calcular nada: distancia a la base dentro…",
"Si hay muñeca esférica, desacopla: calcula el centro de muñeca restando d_{6}a al punto…",
"Resuelve la posición por geometría: q_{1} con un atan2 en planta, y el resto como un 2R…"
],
"d": 7,
"say": "Repasemos. Comprueba que el punto es alcanzable antes de calcular nada: distancia a la base dentro de los límites. Si hay muñeca esférica, desacopla: calcula el centro de muñeca restando d_{6}a al punto del TCP. A partir de ahí trabajas con un problema de posición de 3 gdl. Con esto ya tienes lo importante de método paso a paso · Cinemática inversa."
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
"cap": "Objetivo: relacionar velocidades articulares y cartesianas, construir la jacobiana, detectar singularidades e interpretar el elipsoide de…",
"say": "En un minuto, lo esencial de matriz jacobiana y singularidades. Objetivo: relacionar velocidades articulares y cartesianas, construir la jacobiana, detectar singularidades e interpretar el elipsoide de manipulabilidad."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la jacobiana es la matriz que relaciona las velocidades de las articulaciones con la velocidad del extremo: x′=J(q)q′. Es la derivada de la cinemática directa respecto a las variables articulares y depende de la configuración q, no es constante. Después, tiene dos bloques: J_{v} (3 filas) da la velocidad lineal del extremo y J_{ω} (3 filas) da la velocidad angular. En los problemas suele pedirse sólo J_{v}. Luego, se puede calcular de dos maneras. Derivando : J_{ij}=∂ x_{i}/∂ q_{j}, que es lo que se hace con cálculo simbólico en MATLAB. O geométricamente, columna a columna: cada articulación de rotación aporta z_{i-1}×(p-p_{i-1}) a la velocidad lineal y z_{i-1} a la angular; cada prismática aporta z_{i-1} a la lineal y 0 a la angular. Y por último, la jacobiana inversa resuelve el problema contrario: qué velocidades articulares hacen falta para una velocidad deseada del extremo, q′=J^{-1}x′. Es la base del control de trayectorias cartesianas."
},
{
"t": "end",
"items": [
"Objetivo: relacionar velocidades articulares y cartesianas, construir la jacobiana…",
"La jacobiana es la matriz que relaciona las velocidades de las articulaciones con la…",
"Tiene dos bloques: J_{v} (3 filas) da la velocidad lineal del extremo y J_{ω} (3 filas)…"
],
"d": 7,
"say": "Repasemos. Objetivo: relacionar velocidades articulares y cartesianas, construir la jacobiana, detectar singularidades e interpretar el elipsoide de manipulabilidad. Tiene dos bloques: J_{v} (3 filas) da la velocidad lineal del extremo y J_{ω} (3 filas) da la velocidad angular. En los problemas suele pedirse sólo J_{v}. Con esto ya tienes lo importante de matriz jacobiana y singularidades."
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
"cap": "La jacobiana J(q) es la matriz que convierte las velocidades de las articulaciones ′q en la velocidad del extremo: v ω=J(q)q′.",
"say": "Vamos con la jacobiana: relaciona velocidades. La jacobiana J(q) es la matriz que convierte las velocidades de las articulaciones ′q en la velocidad del extremo: v ω=J(q)q′. Cada columna i dice cuánto se mueve el extremo si solo gira la articulación i a 1 rad/s: para un giro, z_{i-1}×(p_{n}-p_{i-1}) en velocidad lineal y z_{i-1} en velocidad angular; para una prismática, z_{i-1} y 0."
},
{
"t": "mapa",
"head": "La jacobiana: relaciona…",
"items": [
"La jacobiana J(q) es la matriz que convierte las velocidades de las…",
"Cada columna i dice cuánto se mueve el extremo si solo gira la articulación i a…",
"Para el 2R plano, J_{v}=-l_{1}s_{1}-l_{2}s_{12} -l_{2}s_{12}…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la jacobiana J(q) es la matriz que convierte las velocidades de las articulaciones ′q en la velocidad del extremo: v ω=J(q)q′. La segunda: cada columna i dice cuánto se mueve el extremo si solo gira la articulación i a 1 rad/s: para un giro, z_{i-1}×(p_{n}-p_{i-1}) en velocidad lineal y z_{i-1} en velocidad angular; para una prismática, z_{i-1} y 0. Y la tercera: para el 2R plano, J_{v}=-l_{1}s_{1}-l_{2}s_{12} -l_{2}s_{12} l_{1}c_{1}+l_{2}c_{12} l_{2}c_{12} y det J_{v}=l_{1}l_{2}sin q_{2}.",
"_head": "En pocas ideas",
"_items": [
"La jacobiana J(q) es la matriz que convierte las velocidades de las articulaciones ′q en la…",
"Cada columna i dice cuánto se mueve el extremo si solo gira la articulación i a 1 rad/s: para…",
"Para el 2R plano, J_{v}=-l_{1}s_{1}-l_{2}s_{12} -l_{2}s_{12} l_{1}c_{1}+l_{2}c_{12}…"
]
},
{
"t": "end",
"items": [
"La jacobiana J(q) es la matriz que convierte las velocidades de las articulaciones ′q…",
"Cada columna i dice cuánto se mueve el extremo si solo gira la articulación i a 1…",
"Para el 2R plano, J_{v}=-l_{1}s_{1}-l_{2}s_{12} -l_{2}s_{12} l_{1}c_{1}+l_{2}c_{12}…"
],
"d": 7,
"say": "Repasemos. La jacobiana J(q) es la matriz que convierte las velocidades de las articulaciones ′q en la velocidad del extremo: v ω=J(q)q′. Para el 2R plano, J_{v}=-l_{1}s_{1}-l_{2}s_{12} -l_{2}s_{12} l_{1}c_{1}+l_{2}c_{12} l_{2}c_{12} y det J_{v}=l_{1}l_{2}sin q_{2}. Con esto ya tienes lo importante de la jacobiana: relaciona velocidades."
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
"cap": "Una singularidad es una postura en la que la jacobiana pierde rango (det J=0): el robot pierde la capacidad de moverse en alguna dirección (y las…",
"say": "Vamos con singularidades y la dualidad fuerza-par. Una singularidad es una postura en la que la jacobiana pierde rango (det J=0): el robot pierde la capacidad de moverse en alguna dirección (y las velocidades articulares necesarias para moverse hacia ella tienden a infinito). Para el 2R, ocurre cuando sin q_{2}=0, es decir, brazo extendido (q_{2}=0) o plegado (q_{2}=180^{°}), justo en los límites del alcance."
},
{
"t": "mapa",
"head": "Singularidades y la dualidad…",
"items": [
"Una singularidad es una postura en la que la jacobiana pierde rango (det J=0)…",
"Para el 2R, ocurre cuando sin q_{2}=0, es decir, brazo extendido (q_{2}=0) o…",
"La misma matriz sirve para la estática: dualidad fuerza-par , τ=J^{T}F: los…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una singularidad es una postura en la que la jacobiana pierde rango (det J=0): el robot pierde la capacidad de moverse en alguna dirección (y las velocidades articulares necesarias para moverse hacia ella tienden a infinito). La segunda: para el 2R, ocurre cuando sin q_{2}=0, es decir, brazo extendido (q_{2}=0) o plegado (q_{2}=180^{°}), justo en los límites del alcance. Y la tercera: la misma matriz sirve para la estática: dualidad fuerza-par, τ=J^{T}F: los pares que hacen falta en los motores para que el extremo ejerza o aguante una fuerza F.",
"_head": "En pocas ideas",
"_items": [
"Una singularidad es una postura en la que la jacobiana pierde rango (det J=0): el robot pierde…",
"Para el 2R, ocurre cuando sin q_{2}=0, es decir, brazo extendido (q_{2}=0) o plegado…",
"La misma matriz sirve para la estática: dualidad fuerza-par , τ=J^{T}F: los pares que hacen…"
]
},
{
"t": "end",
"items": [
"Una singularidad es una postura en la que la jacobiana pierde rango (det J=0): el robot…",
"Para el 2R, ocurre cuando sin q_{2}=0, es decir, brazo extendido (q_{2}=0) o plegado…",
"La misma matriz sirve para la estática: dualidad fuerza-par , τ=J^{T}F: los pares que…"
],
"d": 7,
"say": "Repasemos. Para el 2R, ocurre cuando sin q_{2}=0, es decir, brazo extendido (q_{2}=0) o plegado (q_{2}=180^{°}), justo en los límites del alcance. La misma matriz sirve para la estática: dualidad fuerza-par, τ=J^{T}F: los pares que hacen falta en los motores para que el extremo ejerza o aguante una fuerza F. Con esto ya tienes lo importante de singularidades y la dualidad fuerza-par."
}
]
},
{
"id": "t7-4",
"tema": "T7",
"title": "Matriz jacobiana",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Matriz jacobiana",
"sub": "La jacobiana relaciona las velocidades de las articulaciones con la velocidad del extremo.",
"d": 6,
"cap": "Con ella se pasa de velocidades articulares a cartesianas.",
"say": "Vamos con matriz jacobiana. La jacobiana relaciona las velocidades de las articulaciones con la velocidad del extremo. Con ella se pasa de velocidades articulares a cartesianas."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\dot x=J(q)\\,\\dot q"
],
"alt": "′x=J(q)′q",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que ′x=J(q)′q. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Es una matriz de tamaño m× n, con m las coordenadas de la tarea y n las articulaciones.",
"Su columna i depende de cómo se mueve el extremo al mover la articulación i."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, es una matriz de tamaño m× n, con m las coordenadas de la tarea y n las articulaciones. Y por último, su columna i depende de cómo se mueve el extremo al mover la articulación i."
},
{
"t": "text",
"head": "Singularidades",
"body": "En una singularidad, la jacobiana pierde rango.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? En una singularidad, la jacobiana pierde rango. El extremo no puede moverse en alguna dirección, aunque las articulaciones se muevan. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"′x=J(q)′q",
"La jacobiana relaciona las velocidades de las articulaciones con la velocidad del…",
"Es una matriz de tamaño m× n, con m las coordenadas de la tarea y n las articulaciones."
],
"d": 7,
"say": "Repasemos. La jacobiana relaciona las velocidades de las articulaciones con la velocidad del extremo. Es una matriz de tamaño m× n, con m las coordenadas de la tarea y n las articulaciones. Con esto ya tienes lo importante de matriz jacobiana."
}
]
},
{
"id": "t7-5",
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
"cap": "Problema inverso: q′=J^{-1}x′; si J no es cuadrada, pseudoinversa J^{+}=J^{T}(JJ^{T})^{-1}.",
"say": "Vamos con fórmulas y conceptos que hay que saber · Matriz jacobiana y singularidades. Relación de velocidades: Construcción geométrica, columna i: Jacobiana del 2R planar: Singularidades del 2R: sin q_{2}=0⇒ q_{2}=0^{°} (estirado) o q_{2}=180^{°} (plegado). Problema inverso: q′=J^{-1}x′; si J no es cuadrada, pseudoinversa J^{+}=J^{T}(JJ^{T})^{-1}."
},
{
"t": "img",
"src": "reels-img/t7-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"J_v=\\begin{pmatrix}-l_1s_1-l_2s_{12} & -l_2s_{12}\\\\ l_1c_1+l_2c_{12} & l_2c_{12}\\end{pmatrix},\n\\qquad \\det J_v=l_1l_2\\sin q_2"
],
"alt": "J_{v}=-l_{1}s_{1}-l_{2}s_{12} -l_{2}s_{12}…",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio.",
"say": "Junto a ella suelen aparecer estas otras."
},
{
"t": "end",
"items": [
"v ω=J(q)q′, J=J_{v} J_{ω}∈ℝ^{6× n}",
"Relación de velocidades: Construcción geométrica, columna i: Jacobiana del 2R planar…"
],
"d": 7,
"say": "Repasemos. Relación de velocidades: Construcción geométrica, columna i: Jacobiana del 2R planar: Singularidades del 2R: sin q_{2}=0⇒ q_{2}=0^{°} (estirado) o q_{2}=180^{°} (plegado). Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Matriz jacobiana y singularidades."
}
]
},
{
"id": "t7-6",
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
"cap": "",
"say": "Vamos con método paso a paso · Matriz jacobiana y singularidades."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, para construir J derivando: escribe x,y,z del extremo en función de q y deriva cada coordenada respecto a cada articulación. Ordena: filas = coordenadas, columnas = articulaciones. Después, para construir J geométricamente: saca de las MTH los z_{i-1} (tercera columna de ^{0}T_{i-1}) y los p_{i-1} (cuarta columna), y aplica la fórmula de la columna. Luego, para pasar una velocidad a otro sistema: multiplica por la traspuesta de la rotación. Nunca uses la MTH completa: una velocidad es un vector libre, no se traslada. Y por último, para hallar singularidades: calcula det J simbólicamente e iguala a cero. Interpreta físicamente cada solución mirando el dibujo."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar la jacobiana de una configuración para calcular la velocidad en otra. J depende de q y hay que reevaluarla. Trasladar una velocidad con una MTH completa. Sólo se gira: ^{e}v=R^{T}^{0}v. Confundir…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar la jacobiana de una configuración para calcular la velocidad en otra. J depende de q y hay que reevaluarla."
},
{
"t": "end",
"items": [
"Para construir J derivando: escribe x,y,z del extremo en función de q y deriva cada…",
"Para construir J geométricamente: saca de las MTH los z_{i-1} (tercera columna de…",
"Para pasar una velocidad a otro sistema: multiplica por la traspuesta de la rotación.…"
],
"d": 7,
"say": "Repasemos. Para construir J derivando: escribe x,y,z del extremo en función de q y deriva cada coordenada respecto a cada articulación. Ordena: filas = coordenadas, columnas = articulaciones. Para construir J geométricamente: saca de las MTH los z_{i-1} (tercera columna de ^{0}T_{i-1}) y los p_{i-1} (cuarta columna), y aplica la fórmula de la columna. Con esto ya tienes lo importante de método paso a paso · Matriz jacobiana y singularidades."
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
"cap": "Objetivo: calcular los pares que deben dar los motores para sostener una carga, aplicar la dualidad fuerza-par y entender de qué depende el modelo…",
"say": "En un minuto, lo esencial de estática y dinámica del robot. Objetivo: calcular los pares que deben dar los motores para sostener una carga, aplicar la dualidad fuerza-par y entender de qué depende el modelo dinámico."
},
{
"t": "img",
"src": "reels-img/t8-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la estática contesta a una pregunta muy concreta: con el robot parado en una postura, ¿qué par tiene que hacer cada motor para que no se caiga? Es lo que dimensiona los motores y los frenos, y es un ejercicio clásico de examen. Después, se puede resolver de dos formas equivalentes. Por momentos, como un problema de Física I: el par de cada articulación es la suma de los momentos de todos los pesos y fuerzas que quedan «aguas abajo», tomados respecto al eje de esa articulación. O con la dualidad fuerza-par, τ=J^{T}F, que es más rápida cuando ya tienes la jacobiana. Luego, la clave del cálculo por momentos es el brazo horizontal : con la gravedad vertical, el momento de un peso respecto a un eje horizontal es mg multiplicado por la distancia horizontal del centro de gravedad al eje. Por eso un robot con el brazo estirado consume mucho más par que replegado. Y por último, la dinámica añade los efectos del movimiento. El modelo general de un robot es."
},
{
"t": "end",
"items": [
"Objetivo: calcular los pares que deben dar los motores para sostener una carga, aplicar…",
"La estática contesta a una pregunta muy concreta: con el robot parado en una postura…",
"Se puede resolver de dos formas equivalentes. Por momentos , como un problema de Física…"
],
"d": 7,
"say": "Repasemos. Objetivo: calcular los pares que deben dar los motores para sostener una carga, aplicar la dualidad fuerza-par y entender de qué depende el modelo dinámico. La dinámica añade los efectos del movimiento. El modelo general de un robot es. Con esto ya tienes lo importante de estática y dinámica del robot."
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
"cap": "Aunque el robot esté parado, los motores tienen que hacer par: cada eslabón pesa y la carga también, y ese peso tiende a girar el brazo.",
"say": "Vamos con par estático: equilibrar el peso. Aunque el robot esté parado, los motores tienen que hacer par: cada eslabón pesa y la carga también, y ese peso tiende a girar el brazo. El par que necesita cada articulación se calcula por momentos : se suma, para todo lo que cuelga después de la articulación, el peso por su distancia horizontal a su eje."
},
{
"t": "mapa",
"head": "Par estático: equilibrar el peso",
"items": [
"Aunque el robot esté parado, los motores tienen que hacer par: cada eslabón…",
"El par que necesita cada articulación se calcula por momentos : se suma, para…",
"Para un brazo vertical con gravedad hacia abajo, un eslabón j con centro de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: aunque el robot esté parado, los motores tienen que hacer par: cada eslabón pesa y la carga también, y ese peso tiende a girar el brazo. La segunda: el par que necesita cada articulación se calcula por momentos : se suma, para todo lo que cuelga después de la articulación, el peso por su distancia horizontal a su eje. Y la tercera: para un brazo vertical con gravedad hacia abajo, un eslabón j con centro de gravedad en x_{cg} aporta m_{j}g(x_{cg,j}-x_{i}).",
"_head": "En pocas ideas",
"_items": [
"Aunque el robot esté parado, los motores tienen que hacer par: cada eslabón pesa y la carga…",
"El par que necesita cada articulación se calcula por momentos : se suma, para todo lo que…",
"Para un brazo vertical con gravedad hacia abajo, un eslabón j con centro de gravedad en x_{cg}…"
]
},
{
"t": "end",
"items": [
"Aunque el robot esté parado, los motores tienen que hacer par: cada eslabón pesa y la…",
"El par que necesita cada articulación se calcula por momentos : se suma, para todo lo…",
"Para un brazo vertical con gravedad hacia abajo, un eslabón j con centro de gravedad en…"
],
"d": 7,
"say": "Repasemos. Aunque el robot esté parado, los motores tienen que hacer par: cada eslabón pesa y la carga también, y ese peso tiende a girar el brazo. El par que necesita cada articulación se calcula por momentos : se suma, para todo lo que cuelga después de la articulación, el peso por su distancia horizontal a su eje. Con esto ya tienes lo importante de par estático: equilibrar el peso."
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
"cap": "Si el extremo ejerce una fuerza F, los pares que hacen falta son τ=J^{T}F (se suman a los de los pesos propios).",
"say": "Vamos con dualidad fuerza-par y tamaño del motor. Si el extremo ejerce una fuerza F, los pares que hacen falta son τ=J^{T}F (se suman a los de los pesos propios). Esta fórmula permite elegir el motor: el par de la articulación dimensiona el motor, y con la reductora se pasa del par del eje al del motor, τ_{motor}=τ/(kη)."
},
{
"t": "mapa",
"head": "Dualidad fuerza-par y tamaño…",
"items": [
"Si el extremo ejerce una fuerza F, los pares que hacen falta son τ=J^{T}F (se…",
"Esta fórmula permite elegir el motor: el par de la articulación dimensiona el…",
"La potencia mecánica en cada instante es P=τω."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: si el extremo ejerce una fuerza F, los pares que hacen falta son τ=J^{T}F (se suman a los de los pesos propios). La segunda: esta fórmula permite elegir el motor: el par de la articulación dimensiona el motor, y con la reductora se pasa del par del eje al del motor, τ_{motor}=τ/(kη). Y la tercera: la potencia mecánica en cada instante es P=τω.",
"_head": "En pocas ideas",
"_items": [
"Si el extremo ejerce una fuerza F, los pares que hacen falta son τ=J^{T}F (se suman a los de…",
"Esta fórmula permite elegir el motor: el par de la articulación dimensiona el motor, y con la…",
"La potencia mecánica en cada instante es P=τω."
]
},
{
"t": "end",
"items": [
"Si el extremo ejerce una fuerza F, los pares que hacen falta son τ=J^{T}F (se suman a…",
"Esta fórmula permite elegir el motor: el par de la articulación dimensiona el motor, y…",
"La potencia mecánica en cada instante es P=τω."
],
"d": 7,
"say": "Repasemos. Si el extremo ejerce una fuerza F, los pares que hacen falta son τ=J^{T}F (se suman a los de los pesos propios). Esta fórmula permite elegir el motor: el par de la articulación dimensiona el motor, y con la reductora se pasa del par del eje al del motor, τ_{motor}=τ/(kη). Con esto ya tienes lo importante de dualidad fuerza-par y tamaño del motor."
}
]
},
{
"id": "t8-4",
"tema": "T8",
"title": "Dinámica del robot",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Dinámica del robot",
"sub": "La dinámica relaciona las fuerzas y pares de los motores con el movimiento del robot.",
"d": 6,
"cap": "Así se calculan los pares necesarios para un movimiento dado.",
"say": "Vamos con dinámica del robot. La dinámica relaciona las fuerzas y pares de los motores con el movimiento del robot. Así se calculan los pares necesarios para un movimiento dado."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\tau=J^{T}(q)\\,F",
"\\tau=M(q)\\ddot q+C(q,\\dot q)\\dot q+G(q)"
],
"alt": "τ=J^{T}(q)F",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que τ=J^{T}(q)F. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "text",
"head": "Estática",
"body": "Con el robot parado, los pares de los motores equilibran el peso y las cargas externas.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Con el robot parado, los pares de los motores equilibran el peso y las cargas externas. La relación con las fuerzas en el extremo es con la jacobiana transpuesta. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"τ=J^{T}(q)F",
"La dinámica relaciona las fuerzas y pares de los motores con el movimiento del robot."
],
"d": 7,
"say": "Repasemos. La dinámica relaciona las fuerzas y pares de los motores con el movimiento del robot. Con esto ya tienes lo importante de dinámica del robot."
}
]
},
{
"id": "t8-5",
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
"cap": "Brazo 2R vertical con pesos P_{1},P_{2} en los puntos medios y carga F en el extremo: Dualidad fuerza-par: τ=J^{T}F (sólo para la fuerza aplicada en…",
"say": "Vamos con fórmulas y conceptos que hay que saber · Estática y dinámica del robot. Par estático por momentos (gravedad según -y, eje de giro horizontal): donde x_{cg,j} es la coordenada horizontal del centro de gravedad del eslabón j y x_{i} la del eje i. Brazo 2R vertical con pesos P_{1},P_{2} en los puntos medios y carga F en el extremo: Dualidad fuerza-par: τ=J^{T}F (sólo para la fuerza aplicada en el extremo; los pesos propios hay que añadirlos aparte o incluirlos en G(q))."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que τ_{i}=Σ_{j ≥ i} m_{j} g(x_{cg,j}-x_{i}). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"\\tau_2=P_2\\frac{l_2c_{12}}{2}+F\\,l_2c_{12}"
],
"alt": "τ_{2}=P_{2}(l_{2}c_{12})/2+Fl_{2}c_{12}",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio.",
"say": "Junto a ella suelen aparecer estas otras."
},
{
"t": "end",
"items": [
"τ_{i}=Σ_{j ≥ i} m_{j} g(x_{cg,j}-x_{i})",
"Par estático por momentos (gravedad según -y, eje de giro horizontal): donde x_{cg,j}…"
],
"d": 7,
"say": "Repasemos. Par estático por momentos (gravedad según -y, eje de giro horizontal): donde x_{cg,j} es la coordenada horizontal del centro de gravedad del eslabón j y x_{i} la del eje i. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Estática y dinámica del robot."
}
]
},
{
"id": "t8-6",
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
"cap": "",
"say": "Vamos con método paso a paso · Estática y dinámica del robot."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, dibuja la postura a escala y marca los centros de gravedad y la carga. Después, empieza por la última articulación y ve hacia la base: cada articulación soporta todo lo que hay por delante de ella. Luego, calcula brazos horizontales, no distancias totales: proyecta cada posición sobre la horizontal. Y por último, suma momentos con su signo. Un par positivo es el que tiende a levantar el brazo."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar la distancia total en vez del brazo horizontal . Con la gravedad vertical sólo cuenta la proyección horizontal. Olvidar que la articulación 1 soporta también el peso del eslabón 2 y de la carga, no sólo…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar la distancia total en vez del brazo horizontal. Con la gravedad vertical sólo cuenta la proyección horizontal."
},
{
"t": "end",
"items": [
"Dibuja la postura a escala y marca los centros de gravedad y la carga.",
"Empieza por la última articulación y ve hacia la base: cada articulación soporta todo…",
"Calcula brazos horizontales , no distancias totales: proyecta cada posición sobre la…"
],
"d": 7,
"say": "Repasemos. Dibuja la postura a escala y marca los centros de gravedad y la carga. Empieza por la última articulación y ve hacia la base: cada articulación soporta todo lo que hay por delante de ella. Con esto ya tienes lo importante de método paso a paso · Estática y dinámica del robot."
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
"cap": "Objetivo: planificar el movimiento entre puntos con interpoladores lineales, trapezoidales, cúbicos y splines, y saber cuándo conviene cada uno.",
"say": "En un minuto, lo esencial de generación de trayectorias. Objetivo: planificar el movimiento entre puntos con interpoladores lineales, trapezoidales, cúbicos y splines, y saber cuándo conviene cada uno."
},
{
"t": "img",
"src": "reels-img/t9-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, programar un punto no basta: hay que decidir cómo se llega a él. Eso es la generación de trayectorias : construir las funciones q_{i}(t) que llevan cada articulación de su valor inicial al final en el tiempo pedido. Después, primera decisión: espacio articular o espacio cartesiano. En el articular se interpolan las q_{i}: es barato, no tiene problemas de singularidades y garantiza que se respetan los límites, pero el extremo describe una curva imprevisible. En el cartesiano se interpola la posición del TCP y se resuelve la cinemática inversa en cada paso: el camino es exactamente el que quieres (recto, circular), pero es caro y puede tropezar con singularidades o con puntos inalcanzables. Luego, interpolador lineal : q(t) es una recta. Velocidad constante, pero con saltos de velocidad al principio y al final, es decir, aceleraciones infinitas. No se usa solo, aunque sí es el modelo que asumen muchos ejercicios de examen. Y por último, trapezoidal (lineal con ajustes parabólicos): acelera con rampa, va a velocidad constante y frena con rampa. Es el que usan de verdad los robots industriales porque respeta límites de velocidad y aceleración y es fácil de calcular."
},
{
"t": "end",
"items": [
"Objetivo: planificar el movimiento entre puntos con interpoladores lineales…",
"Programar un punto no basta: hay que decidir cómo se llega a él. Eso es la generación…",
"Primera decisión: espacio articular o espacio cartesiano . En el articular se…"
],
"d": 7,
"say": "Repasemos. Objetivo: planificar el movimiento entre puntos con interpoladores lineales, trapezoidales, cúbicos y splines, y saber cuándo conviene cada uno. Con esto ya tienes lo importante de generación de trayectorias."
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
"cap": "Mover una articulación de q_{0} a q_{f} en un tiempo T se puede hacer de muchas formas, y la elegida determina cómo de suave es el movimiento.",
"say": "Vamos con planificar un movimiento entre dos puntos. Mover una articulación de q_{0} a q_{f} en un tiempo T se puede hacer de muchas formas, y la elegida determina cómo de suave es el movimiento. Lineal : velocidad constante Δ q/T; sencillo, pero la velocidad pasa de 0 a su valor al instante (aceleración infinita: golpes)."
},
{
"t": "mapa",
"head": "Planificar un movimiento entre…",
"items": [
"Mover una articulación de q_{0} a q_{f} en un tiempo T se puede hacer de muchas…",
"Lineal : velocidad constante Δ q/T; sencillo, pero la velocidad pasa de 0 a su…",
"Trapezoidal : acelera durante t_{b}, va a v_{max} y frena; con t_{b}≤ T/2 vale…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: mover una articulación de q_{0} a q_{f} en un tiempo T se puede hacer de muchas formas, y la elegida determina cómo de suave es el movimiento. La segunda: lineal : velocidad constante Δ q/T; sencillo, pero la velocidad pasa de 0 a su valor al instante (aceleración infinita: golpes). Y la tercera: trapezoidal : acelera durante t_{b}, va a v_{max} y frena; con t_{b}≤ T/2 vale v_{max}=(Δ q)/(T-t_{b}), a=v_{max}/t_{b}; si t_{b}=T/2 el perfil es triangular.",
"_head": "En pocas ideas",
"_items": [
"Mover una articulación de q_{0} a q_{f} en un tiempo T se puede hacer de muchas formas, y la…",
"Lineal : velocidad constante Δ q/T; sencillo, pero la velocidad pasa de 0 a su valor al…",
"Trapezoidal : acelera durante t_{b}, va a v_{max} y frena; con t_{b}≤ T/2 vale v_{max}=(Δ…"
]
},
{
"t": "end",
"items": [
"Mover una articulación de q_{0} a q_{f} en un tiempo T se puede hacer de muchas formas…",
"Lineal : velocidad constante Δ q/T; sencillo, pero la velocidad pasa de 0 a su valor al…",
"Trapezoidal : acelera durante t_{b}, va a v_{max} y frena; con t_{b}≤ T/2 vale…"
],
"d": 7,
"say": "Repasemos. Mover una articulación de q_{0} a q_{f} en un tiempo T se puede hacer de muchas formas, y la elegida determina cómo de suave es el movimiento. Lineal : velocidad constante Δ q/T; sencillo, pero la velocidad pasa de 0 a su valor al instante (aceleración infinita: golpes). Con esto ya tienes lo importante de planificar un movimiento entre dos puntos."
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
"cap": "Reglas de uso: si el movimiento tiene que ser rápido y simple, el trapezoidal (es el que usa casi cualquier controlador); si hay que pasar por un…",
"say": "Vamos con elegir interpolador y puntos de paso. Reglas de uso: si el movimiento tiene que ser rápido y simple, el trapezoidal (es el que usa casi cualquier controlador); si hay que pasar por un punto intermedio sin parar, se usan splines o cúbicos encadenados que igualan velocidades en los puntos de paso. En movimientos articulares ( MoveJ ) cada articulación se interpola por separado y el extremo describe una curva; en movimientos cartesianos ( MoveL ) se interpola la trayectoria del extremo (recta) y se calcula la cinemática inversa en cada instante."
},
{
"t": "mapa",
"head": "Elegir interpolador y puntos de…",
"items": [
"Reglas de uso: si el movimiento tiene que ser rápido y simple, el trapezoidal…",
"En movimientos articulares ( MoveJ ) cada articulación se interpola por…",
"Cuidado: la recta cartesiana puede pasar por una singularidad o fuera del…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: reglas de uso: si el movimiento tiene que ser rápido y simple, el trapezoidal (es el que usa casi cualquier controlador); si hay que pasar por un punto intermedio sin parar, se usan splines o cúbicos encadenados que igualan velocidades en los puntos de paso. La segunda: en movimientos articulares ( MoveJ ) cada articulación se interpola por separado y el extremo describe una curva; en movimientos cartesianos ( MoveL ) se interpola la trayectoria del extremo (recta) y se calcula la cinemática inversa en cada instante. Y la tercera: cuidado: la recta cartesiana puede pasar por una singularidad o fuera del alcance, aunque los extremos sean válidos.",
"_head": "En pocas ideas",
"_items": [
"Reglas de uso: si el movimiento tiene que ser rápido y simple, el trapezoidal (es el que usa…",
"En movimientos articulares ( MoveJ ) cada articulación se interpola por separado y el extremo…",
"Cuidado: la recta cartesiana puede pasar por una singularidad o fuera del alcance, aunque los…"
]
},
{
"t": "end",
"items": [
"Reglas de uso: si el movimiento tiene que ser rápido y simple, el trapezoidal (es el…",
"En movimientos articulares ( MoveJ ) cada articulación se interpola por separado y el…",
"Cuidado: la recta cartesiana puede pasar por una singularidad o fuera del alcance…"
],
"d": 7,
"say": "Repasemos. Cuidado: la recta cartesiana puede pasar por una singularidad o fuera del alcance, aunque los extremos sean válidos. Con esto ya tienes lo importante de elegir interpolador y puntos de paso."
}
]
},
{
"id": "t9-4",
"tema": "T9",
"title": "Trayectorias",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Trayectorias",
"sub": "Una trayectoria es la secuencia de posiciones, velocidades y aceleraciones que sigue el extremo en el tiempo.",
"d": 6,
"cap": "Se genera a partir de puntos inicial y final y de restricciones.",
"say": "Vamos con trayectorias. Una trayectoria es la secuencia de posiciones, velocidades y aceleraciones que sigue el extremo en el tiempo. Se genera a partir de puntos inicial y final y de restricciones."
},
{
"t": "img",
"src": "reels-img/t9-4.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Sube el paso: se calculan los coeficientes y se dibuja la posición; la velocidad máxima sale en t = 1 s.",
"say": "Mira esta figura del tema. Sube el paso: se calculan los coeficientes y se dibuja la posición; la velocidad máxima sale en t = 1 s."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"q(t)=a_0+a_1 t+a_2 t^2+a_3 t^3"
],
"alt": "q(t)=a_{0}+a_{1} t+a_{2} t^{2}+a_{3} t^{3}",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que q(t)=a_{0}+a_{1} t+a_{2} t^{2}+a_{3} t^{3}. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"En espacio articular : se interpolan las articulaciones. El extremo sigue un camino no lineal.",
"En espacio cartesiano : el extremo sigue una línea recta u otro camino. Requiere la cinemática…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, en espacio articular : se interpolan las articulaciones. El extremo sigue un camino no lineal. Y por último, en espacio cartesiano : el extremo sigue una línea recta u otro camino. Requiere la cinemática inversa en cada punto."
},
{
"t": "text",
"head": "Polinomio de tercer grado",
"body": "Con posición y velocidad en los extremos se obtienen los cuatro coeficientes.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Con posición y velocidad en los extremos se obtienen los cuatro coeficientes. La aceleración es lineal y puede saltar al principio y al final. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"q(t)=a_{0}+a_{1} t+a_{2} t^{2}+a_{3} t^{3}",
"Una trayectoria es la secuencia de posiciones, velocidades y aceleraciones que sigue el…",
"En espacio articular : se interpolan las articulaciones. El extremo sigue un camino no…"
],
"d": 7,
"say": "Repasemos. Una trayectoria es la secuencia de posiciones, velocidades y aceleraciones que sigue el extremo en el tiempo. En espacio articular : se interpolan las articulaciones. El extremo sigue un camino no lineal. Con esto ya tienes lo importante de trayectorias."
}
]
},
{
"id": "t9-5",
"tema": "T9",
"title": "Perfil trapezoidal",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Perfil trapezoidal",
"sub": "La velocidad sube con aceleración constante, se mantiene a velocidad constante y baja con desaceleración constante.",
"d": 6,
"cap": "La velocidad sube con aceleración constante, se mantiene a velocidad constante y baja con desaceleración constante.",
"say": "Vamos con perfil trapezoidal. La velocidad sube con aceleración constante, se mantiene a velocidad constante y baja con desaceleración constante. Es muy usado por su sencillez y por los límites de velocidad y aceleración que respeta."
},
{
"t": "mapa",
"head": "Perfil trapezoidal",
"items": [
"La velocidad sube con aceleración constante, se mantiene a velocidad constante…",
"Es muy usado por su sencillez y por los límites de velocidad y aceleración que…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la velocidad sube con aceleración constante, se mantiene a velocidad constante y baja con desaceleración constante. La segunda: es muy usado por su sencillez y por los límites de velocidad y aceleración que respeta.",
"_head": "En pocas ideas",
"_items": [
"La velocidad sube con aceleración constante, se mantiene a velocidad constante y baja con…",
"Es muy usado por su sencillez y por los límites de velocidad y aceleración que respeta."
]
},
{
"t": "end",
"items": [
"La velocidad sube con aceleración constante, se mantiene a velocidad constante y baja…",
"Es muy usado por su sencillez y por los límites de velocidad y aceleración que respeta."
],
"d": 7,
"say": "Repasemos. La velocidad sube con aceleración constante, se mantiene a velocidad constante y baja con desaceleración constante. Es muy usado por su sencillez y por los límites de velocidad y aceleración que respeta. Con esto ya tienes lo importante de perfil trapezoidal."
}
]
},
{
"id": "t9-6",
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
"cap": "Trapezoidal con tramo de aceleración t_{b}: El caso límite t_{b}=T/2 es el perfil triangular , sin tramo de velocidad constante, con…",
"say": "Vamos con fórmulas y conceptos que hay que saber · Generación de trayectorias. Lineal: q(t)=q_{0}+(q_{f}-q_{0})/Tt, ′q=(q_{f}-q_{0})/T constante. Trapezoidal con tramo de aceleración t_{b}: El caso límite t_{b}=T/2 es el perfil triangular, sin tramo de velocidad constante, con v_{máx}=2(q_{f}-q_{0})/T."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que v_{máx}=(q_{f}-q_{0})/(T-t_{b}), a=(v_{máx})/(t_{b}), t_{b}≤T/2. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "end",
"items": [
"v_{máx}=(q_{f}-q_{0})/(T-t_{b}), a=(v_{máx})/(t_{b}), t_{b}≤T/2",
"Lineal: q(t)=q_{0}+(q_{f}-q_{0})/Tt, ′q=(q_{f}-q_{0})/T constante."
],
"d": 7,
"say": "Repasemos. Lineal: q(t)=q_{0}+(q_{f}-q_{0})/Tt, ′q=(q_{f}-q_{0})/T constante. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Generación de trayectorias."
}
]
},
{
"id": "t9-7",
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
"cap": "",
"say": "Vamos con método paso a paso · Generación de trayectorias."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, traduce los datos a condiciones articulares: cada punto de paso, por cinemática inversa, da unos q_{i}; cada velocidad cartesiana, por J^{-1}, da unas ′q_{i}. Después, cuenta condiciones para elegir el grado del polinomio: cuatro condiciones, cúbico; seis, quíntico. Luego, resuelve cada tramo por separado, tomando t=0 al principio del tramo. Así los coeficientes salen directos y no hay que arrastrar potencias grandes. Y por último, comprueba continuidad en los puntos de unión: la posición y la velocidad del final de un tramo deben coincidir con las del principio del siguiente."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar un solo polinomio cúbico para toda la trayectoria cuando hay un punto de paso con velocidad impuesta. Hacen falta dos tramos , uno por intervalo. No reiniciar el tiempo en cada tramo y mezclar t global…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar un solo polinomio cúbico para toda la trayectoria cuando hay un punto de paso con velocidad impuesta. Hacen falta dos tramos, uno por intervalo."
},
{
"t": "end",
"items": [
"Traduce los datos a condiciones articulares: cada punto de paso, por cinemática…",
"Cuenta condiciones para elegir el grado del polinomio: cuatro condiciones, cúbico; seis…",
"Resuelve cada tramo por separado , tomando t=0 al principio del tramo. Así los…"
],
"d": 7,
"say": "Repasemos. Traduce los datos a condiciones articulares: cada punto de paso, por cinemática inversa, da unos q_{i}; cada velocidad cartesiana, por J^{-1}, da unas ′q_{i}. Cuenta condiciones para elegir el grado del polinomio: cuatro condiciones, cúbico; seis, quíntico. Con esto ya tienes lo importante de método paso a paso · Generación de trayectorias."
}
]
},
{
"id": "t9-8",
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
"cap": "Planificar una trayectoria articular es escoger una función q(t) que cumpla las condiciones inicial y final; el polinomio cúbico es la más simple.",
"say": "Vamos con trayectoria cúbica paso a paso. Planificar una trayectoria articular es escoger una función q(t) que cumpla las condiciones inicial y final; el polinomio cúbico es la más simple. Vídeos para aprender y practicar."
},
{
"t": "mapa",
"head": "Trayectoria cúbica paso a paso",
"items": [
"Planificar una trayectoria articular es escoger una función q(t) que cumpla las…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: planificar una trayectoria articular es escoger una función q(t) que cumpla las condiciones inicial y final; el polinomio cúbico es la más simple. La segunda: vídeos para aprender y practicar. Y la tercera: vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios parecidos paso a paso.",
"_head": "En pocas ideas",
"_items": [
"Planificar una trayectoria articular es escoger una función q(t) que cumpla las condiciones…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios…"
]
},
{
"t": "end",
"items": [
"Planificar una trayectoria articular es escoger una función q(t) que cumpla las…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 7,
"say": "Repasemos. Planificar una trayectoria articular es escoger una función q(t) que cumpla las condiciones inicial y final; el polinomio cúbico es la más simple. Vídeos para aprender y practicar. Con esto ya tienes lo importante de trayectoria cúbica paso a paso."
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
"cap": "Objetivo: conocer los sistemas de coordenadas de un robot industrial, definir la herramienta y el objeto de trabajo, programar en RAPID y relacionar…",
"say": "En un minuto, lo esencial de programación de robots y visión artificial. Objetivo: conocer los sistemas de coordenadas de un robot industrial, definir la herramienta y el objeto de trabajo, programar en RAPID y relacionar el sistema de la cámara con el del robot."
},
{
"t": "img",
"src": "reels-img/t10-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un robot industrial se programa con varios sistemas de coordenadas encadenados: el de mundo (fijo en la célula), el de base (en el pie del robot), el de herramienta o tool (en el TCP) y el de objeto de trabajo o wobj (en la pieza). Un punto programado es siempre «esta posición del TCP respecto a este objeto de trabajo». Después, esa estructura es puro producto de MTH: ^{mundo}T_{TCP}=^{mundo}T_{base}^{base}T_{brida}^{brida}T_{TCP}. Definir bien la herramienta y el objeto de trabajo es lo que permite mover la pieza de sitio y reutilizar el programa cambiando sólo una matriz. Luego, la definición del TCP se hace en la práctica por el método de los cuatro puntos : se lleva el extremo de la herramienta a un mismo punto fijo con cuatro orientaciones distintas y el controlador resuelve el sistema de ecuaciones que da la posición del TCP respecto a la brida. Las orientaciones tienen que ser bien diferentes para que el sistema esté bien condicionado. Y por último, hay dos formas de programar: guiado (se lleva el robot a cada punto con la consola y se graba) y textual (se escribe el programa en un lenguaje, por ejemplo RAPID de ABB). Lo normal es mezclar: las posiciones se enseñan por guiado y la lógica se escribe."
},
{
"t": "end",
"items": [
"Objetivo: conocer los sistemas de coordenadas de un robot industrial, definir la…",
"Un robot industrial se programa con varios sistemas de coordenadas encadenados: el de…",
"Esa estructura es puro producto de MTH…"
],
"d": 7,
"say": "Repasemos. Objetivo: conocer los sistemas de coordenadas de un robot industrial, definir la herramienta y el objeto de trabajo, programar en RAPID y relacionar el sistema de la cámara con el del robot. Con esto ya tienes lo importante de programación de robots y visión artificial."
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
"cap": "Una célula robotizada tiene muchos sistemas de referencia: mundo W, base del robot B, herramienta (TCP) y objeto o pieza.",
"say": "Vamos con la cadena de la célula y los sistemas de referencia. Una célula robotizada tiene muchos sistemas de referencia: mundo W, base del robot B, herramienta (TCP) y objeto o pieza. La posición de la herramienta en el mundo es una cadena: ^{W}T_{TCP}=^{W}T_{B} ^{B}T_{6}(q) ^{6}T_{TCP}."
},
{
"t": "mapa",
"head": "La cadena de la célula y los…",
"items": [
"Una célula robotizada tiene muchos sistemas de referencia: mundo W, base del…",
"La posición de la herramienta en el mundo es una cadena: ^{W}T_{TCP}=^{W}T_{B}…",
"Los puntos se programan respecto al objeto (wobj) para que, si la pieza se…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una célula robotizada tiene muchos sistemas de referencia: mundo W, base del robot B, herramienta (TCP) y objeto o pieza. La segunda: la posición de la herramienta en el mundo es una cadena: ^{W}T_{TCP}=^{W}T_{B} ^{B}T_{6}(q) ^{6}T_{TCP}. Y la tercera: los puntos se programan respecto al objeto (wobj) para que, si la pieza se mueve, basta re-medir el objeto y no reprogramar: ^{obj}T_{TCP}=(^{W}T_{obj})^{-1}^{W}T_{TCP}.",
"_head": "En pocas ideas",
"_items": [
"Una célula robotizada tiene muchos sistemas de referencia: mundo W, base del robot B…",
"La posición de la herramienta en el mundo es una cadena: ^{W}T_{TCP}=^{W}T_{B} ^{B}T_{6}(q)…",
"Los puntos se programan respecto al objeto (wobj) para que, si la pieza se mueve, basta…"
]
},
{
"t": "end",
"items": [
"Una célula robotizada tiene muchos sistemas de referencia: mundo W, base del robot B…",
"La posición de la herramienta en el mundo es una cadena: ^{W}T_{TCP}=^{W}T_{B}…",
"Los puntos se programan respecto al objeto (wobj) para que, si la pieza se mueve, basta…"
],
"d": 7,
"say": "Repasemos. Una célula robotizada tiene muchos sistemas de referencia: mundo W, base del robot B, herramienta (TCP) y objeto o pieza. La posición de la herramienta en el mundo es una cadena: ^{W}T_{TCP}=^{W}T_{B} ^{B}T_{6}(q) ^{6}T_{TCP}. Con esto ya tienes lo importante de la cadena de la célula y los sistemas de referencia."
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
"cap": "Una cámara convierte un punto 3D en un píxel con el modelo estenopeico : ()/uf=()/XZ, ()/vf=()/YZ (f = distancia focal, Z = distancia al objeto).",
"say": "Vamos con visión artificial: de píxeles a milímetros. Una cámara convierte un punto 3D en un píxel con el modelo estenopeico : ()/uf=()/XZ, ()/vf=()/YZ (f = distancia focal, Z = distancia al objeto). La escala, en mm por píxel, es s=Zp/f (con p el tamaño del píxel): a más distancia, cada píxel abarca más milímetros y menos precisión."
},
{
"t": "mapa",
"head": "Visión artificial: de píxeles a…",
"items": [
"Una cámara convierte un punto 3D en un píxel con el modelo estenopeico …",
"La escala , en mm por píxel, es s=Zp/f (con p el tamaño del píxel): a más…",
"Para que el robot agarre lo que ve la cámara, hay que conocer la matriz de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una cámara convierte un punto 3D en un píxel con el modelo estenopeico : ()/uf=()/XZ, ()/vf=()/YZ (f = distancia focal, Z = distancia al objeto). La segunda: la escala, en mm por píxel, es s=Zp/f (con p el tamaño del píxel): a más distancia, cada píxel abarca más milímetros y menos precisión. Y la tercera: para que el robot agarre lo que ve la cámara, hay que conocer la matriz de calibración cámara-robot: ^{B}p_{pieza}=^{B}T_{C}^{C}p_{pieza}.",
"_head": "En pocas ideas",
"_items": [
"Una cámara convierte un punto 3D en un píxel con el modelo estenopeico : ()/uf=()/XZ…",
"La escala , en mm por píxel, es s=Zp/f (con p el tamaño del píxel): a más distancia, cada…",
"Para que el robot agarre lo que ve la cámara, hay que conocer la matriz de calibración…"
]
},
{
"t": "end",
"items": [
"Una cámara convierte un punto 3D en un píxel con el modelo estenopeico : ()/uf=()/XZ…",
"La escala , en mm por píxel, es s=Zp/f (con p el tamaño del píxel): a más distancia…",
"Para que el robot agarre lo que ve la cámara, hay que conocer la matriz de calibración…"
],
"d": 7,
"say": "Repasemos. Una cámara convierte un punto 3D en un píxel con el modelo estenopeico : ()/uf=()/XZ, ()/vf=()/YZ (f = distancia focal, Z = distancia al objeto). La escala, en mm por píxel, es s=Zp/f (con p el tamaño del píxel): a más distancia, cada píxel abarca más milímetros y menos precisión. Con esto ya tienes lo importante de visión artificial: de píxeles a milímetros."
}
]
},
{
"id": "t10-4",
"tema": "T10",
"title": "Programación de robots",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Programación de robots",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con programación de robots."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Enseñanza por guiado (teach pendant): el operario mueve el robot y se guardan los puntos.",
"Programación fuera de línea : se simula la celda en ordenador y se genera el programa.",
"Programación por lenguaje : texto con instrucciones de movimiento, lógica y E/S."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, enseñanza por guiado (teach pendant): el operario mueve el robot y se guardan los puntos. Después, programación fuera de línea : se simula la celda en ordenador y se genera el programa. Y por último, programación por lenguaje : texto con instrucciones de movimiento, lógica y E/S."
},
{
"t": "text",
"head": "Cuidado",
"body": "Un programa probado solo en simulación puede chocar en la celda real si el modelo no tiene las medidas exactas. Verifica con calibración.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Un programa probado solo en simulación puede chocar en la celda real si el modelo no tiene las medidas exactas. Verifica con calibración."
},
{
"t": "end",
"items": [
"Enseñanza por guiado (teach pendant): el operario mueve el robot y se guardan los…",
"Programación fuera de línea : se simula la celda en ordenador y se genera el programa.",
"Programación por lenguaje : texto con instrucciones de movimiento, lógica y E/S."
],
"d": 7,
"say": "Repasemos. Enseñanza por guiado (teach pendant): el operario mueve el robot y se guardan los puntos. Programación fuera de línea : se simula la celda en ordenador y se genera el programa. Con esto ya tienes lo importante de programación de robots."
}
]
},
{
"id": "t10-5",
"tema": "T10",
"title": "Visión artificial",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Visión artificial",
"sub": "La visión artificial permite al robot detectar la posición de las piezas con una cámara.",
"d": 6,
"cap": "Así el robot no depende de posiciones fijas.",
"say": "Vamos con visión artificial. La visión artificial permite al robot detectar la posición de las piezas con una cámara. Así el robot no depende de posiciones fijas."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Calibración de la cámara: relaciona píxeles con coordenadas reales.",
"Calibración mano-ojo : relaciona la cámara con el sistema del robot."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, calibración de la cámara: relaciona píxeles con coordenadas reales. Y por último, calibración mano-ojo : relaciona la cámara con el sistema del robot."
},
{
"t": "end",
"items": [
"La visión artificial permite al robot detectar la posición de las piezas con una cámara.",
"Calibración de la cámara: relaciona píxeles con coordenadas reales.",
"Calibración mano-ojo : relaciona la cámara con el sistema del robot."
],
"d": 7,
"say": "Repasemos. La visión artificial permite al robot detectar la posición de las piezas con una cámara. Calibración de la cámara: relaciona píxeles con coordenadas reales. Con esto ya tienes lo importante de visión artificial."
}
]
},
{
"id": "t10-7",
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
"cap": "",
"say": "Vamos con método paso a paso · Programación de robots y visión…."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, para orientar una herramienta, escribe primero la matriz de rotación: columna x_{h}, columna y_{h}, columna z_{h}, leyendo del dibujo hacia dónde debe apuntar cada eje. Después pásala a cuaternio con las fórmulas del tema 4. Después, para relacionar cámara y robot, escribe la cadena de transformaciones elementales desde el sistema de la cámara hasta la base, igual que en el tema 3, y multiplica. Luego, para elegir la instrucción de movimiento: textttMoveJ para aproximaciones rápidas sin obstáculos; textttMoveL cuando el camino importa (soldadura, pegado, inserción); textttMoveC para arcos. Y por último, para elegir la zona: fine cuando hay que parar exactamente (coger, soltar); una zona zNN cuando sólo se pasa cerca, porque redondear la esquina ahorra mucho tiempo de ciclo."
},
{
"t": "text",
"head": "Cuidado",
"body": "Confundir el sistema de herramienta con el de la brida . Si no se define bien el TCP, los movimientos lineales y las reorientaciones salen mal, aunque los puntos enseñados por guiado parezcan correctos. Usar…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Confundir el sistema de herramienta con el de la brida. Si no se define bien el TCP, los movimientos lineales y las reorientaciones salen mal, aunque los puntos enseñados por guiado parezcan correctos."
},
{
"t": "end",
"items": [
"Para orientar una herramienta , escribe primero la matriz de rotación: columna x_{h}…",
"Para relacionar cámara y robot , escribe la cadena de transformaciones elementales…",
"Para elegir la instrucción de movimiento: textttMoveJ para aproximaciones rápidas sin…"
],
"d": 7,
"say": "Repasemos. Para relacionar cámara y robot, escribe la cadena de transformaciones elementales desde el sistema de la cámara hasta la base, igual que en el tema 3, y multiplica. Para elegir la instrucción de movimiento: textttMoveJ para aproximaciones rápidas sin obstáculos; textttMoveL cuando el camino importa (soldadura, pegado, inserción); textttMoveC para arcos. Con esto ya tienes lo importante de método paso a paso · Programación de robots y visión…."
}
]
}
];
