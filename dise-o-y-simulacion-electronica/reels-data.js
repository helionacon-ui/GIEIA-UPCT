/* Reels generados a partir del desarrollo teórico de cada tema. */
window.REELS = [
{
"id": "t1-1",
"tema": "T1",
"title": "El flujo de diseño electrónico en 30 s",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "El flujo de diseño electrónico en 30 s",
"sub": "Objetivo: entender las etapas por las que pasa un diseño — especificaciones, esquemático, simulación, huellas…",
"d": 6,
"cap": "Objetivo: entender las etapas por las que pasa un diseño — especificaciones, esquemático, simulación, huellas, colocación, ruteo, salida y montaje —…",
"say": "En un minuto, lo esencial de el flujo de diseño electrónico. Objetivo: entender las etapas por las que pasa un diseño — especificaciones, esquemático, simulación, huellas, colocación, ruteo, salida y montaje — y por qué el orden importa."
},
{
"t": "img",
"src": "reels-img/t1-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "El flujo de diseño electrónico encadena especificación, esquema, simulación, layout y fabricación, con iteraciones entre fases.",
"say": "Mira esta figura del tema. El flujo de diseño electrónico encadena especificación, esquema, simulación, layout y fabricación, con iteraciones entre fases."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La asignatura es un proyecto completo : se parte de unas especificaciones y se termina con una…",
"Las herramientas son DipTrace (captura de esquemáticos y PCB) y LTspice (simulación). Cada una…",
"Un componente necesita tres cosas : símbolo (para el esquema), huella o patrón (para la placa)…",
"El orden no es decorativo: la colocación decide el 80 % del resultado del ruteo, y el ruteo…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la asignatura es un proyecto completo : se parte de unas especificaciones y se termina con una placa fabricada y verificada. Los exámenes son prácticos, en ordenador, con el mismo flujo. Después, las herramientas son DipTrace (captura de esquemáticos y PCB) y LTspice (simulación). Cada una tiene su papel y sus ficheros. Luego, un componente necesita tres cosas : símbolo (para el esquema), huella o patrón (para la placa) y modelo (para simular). Si falta alguna, el flujo se rompe en esa etapa. Y por último, el orden no es decorativo: la colocación decide el 80 % del resultado del ruteo, y el ruteo decide si la placa es fabricable."
},
{
"t": "end",
"items": [
"Objetivo: entender las etapas por las que pasa un diseño — especificaciones…",
"La asignatura es un proyecto completo : se parte de unas especificaciones y se termina…",
"Las herramientas son DipTrace (captura de esquemáticos y PCB) y LTspice (simulación).…"
],
"d": 7,
"say": "Repasemos. Objetivo: entender las etapas por las que pasa un diseño — especificaciones, esquemático, simulación, huellas, colocación, ruteo, salida y montaje — y por qué el orden importa. La asignatura es un proyecto completo : se parte de unas especificaciones y se termina con una placa fabricada y verificada. Los exámenes son prácticos, en ordenador, con el mismo flujo. Con esto ya tienes lo importante de el flujo de diseño electrónico."
}
]
},
{
"id": "t1-2",
"tema": "T1",
"title": "Diseñar una placa es un proceso, no un dibujo",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Diseñar una placa es un proceso, no un dibujo",
"sub": "El diseño electrónico sigue siempre la misma cadena: especificaciones → esquemático → simulación → huellas → colocación…",
"d": 6,
"cap": "El diseño electrónico sigue siempre la misma cadena: especificaciones → esquemático → simulación → huellas → colocación → ruteo → salida a fábrica →…",
"say": "Vamos con diseñar una placa es un proceso, no un dibujo. El diseño electrónico sigue siempre la misma cadena: especificaciones → esquemático → simulación → huellas → colocación → ruteo → salida a fábrica → montaje → verificación. Cada etapa produce un fichero que alimenta a la siguiente y, si algo falla al final, casi siempre el error se coló en una etapa anterior (una huella equivocada, un pin mal conectado)."
},
{
"t": "img",
"src": "reels-img/t1-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "mapa",
"head": "Diseñar una placa es un…",
"items": [
"El diseño electrónico sigue siempre la misma cadena: especificaciones →…",
"Cada etapa produce un fichero que alimenta a la siguiente y, si algo falla al…",
"Por eso la asignatura insiste en comprobar pronto: simular antes de dibujar la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el diseño electrónico sigue siempre la misma cadena: especificaciones → esquemático → simulación → huellas → colocación → ruteo → salida a fábrica → montaje → verificación. La segunda: cada etapa produce un fichero que alimenta a la siguiente y, si algo falla al final, casi siempre el error se coló en una etapa anterior (una huella equivocada, un pin mal conectado). Y la tercera: por eso la asignatura insiste en comprobar pronto: simular antes de dibujar la placa y pasar el ERC antes de convertir a PCB.",
"_head": "En pocas ideas",
"_items": [
"El diseño electrónico sigue siempre la misma cadena: especificaciones → esquemático →…",
"Cada etapa produce un fichero que alimenta a la siguiente y, si algo falla al final, casi…",
"Por eso la asignatura insiste en comprobar pronto: simular antes de dibujar la placa y pasar…"
]
},
{
"t": "end",
"items": [
"El diseño electrónico sigue siempre la misma cadena: especificaciones → esquemático →…",
"Cada etapa produce un fichero que alimenta a la siguiente y, si algo falla al final…",
"Por eso la asignatura insiste en comprobar pronto: simular antes de dibujar la placa y…"
],
"d": 7,
"say": "Repasemos. El diseño electrónico sigue siempre la misma cadena: especificaciones → esquemático → simulación → huellas → colocación → ruteo → salida a fábrica → montaje → verificación. Cada etapa produce un fichero que alimenta a la siguiente y, si algo falla al final, casi siempre el error se coló en una etapa anterior (una huella equivocada, un pin mal conectado). Con esto ya tienes lo importante de diseñar una placa es un proceso, no un dibujo."
}
]
},
{
"id": "t1-3",
"tema": "T1",
"title": "Dos programas, dos juegos de ficheros",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Dos programas, dos juegos de ficheros",
"sub": "Se usan dos herramientas con propósitos distintos.",
"d": 6,
"cap": "Se usan dos herramientas con propósitos distintos.",
"say": "Vamos con dos programas, dos juegos de ficheros. Se usan dos herramientas con propósitos distintos. LTspice simula el circuito: el esquema es un.asc, los símbolos.asy, los modelos.lib/.mod y los resultados.raw."
},
{
"t": "mapa",
"head": "Dos programas, dos juegos de…",
"items": [
"Se usan dos herramientas con propósitos distintos.",
"LTspice simula el circuito: el esquema es un .asc , los símbolos .asy , los…",
"DipTrace diseña la placa: esquemático .dch , librería de componentes .eli …"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: se usan dos herramientas con propósitos distintos. La segunda: LTspice simula el circuito: el esquema es un.asc, los símbolos.asy, los modelos.lib/.mod y los resultados.raw. Y la tercera: dipTrace diseña la placa: esquemático.dch, librería de componentes.eli, librería de patrones (huellas).lib y la placa.dip.",
"_head": "En pocas ideas",
"_items": [
"Se usan dos herramientas con propósitos distintos.",
"LTspice simula el circuito: el esquema es un .asc , los símbolos .asy , los modelos .lib/.mod…",
"DipTrace diseña la placa: esquemático .dch , librería de componentes .eli , librería de…"
]
},
{
"t": "end",
"items": [
"Se usan dos herramientas con propósitos distintos.",
"LTspice simula el circuito: el esquema es un .asc , los símbolos .asy , los modelos…",
"DipTrace diseña la placa: esquemático .dch , librería de componentes .eli , librería de…"
],
"d": 7,
"say": "Repasemos. Se usan dos herramientas con propósitos distintos. LTspice simula el circuito: el esquema es un.asc, los símbolos.asy, los modelos.lib/.mod y los resultados.raw. Con esto ya tienes lo importante de dos programas, dos juegos de ficheros."
}
]
},
{
"id": "t1-5",
"tema": "T1",
"title": "Las fases del diseño electrónico",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Las fases del diseño electrónico",
"sub": "Los errores son mucho más baratos de corregir en la simulación que en la placa fabricada.",
"d": 6,
"cap": "Los errores son mucho más baratos de corregir en la simulación que en la placa fabricada.",
"say": "Vamos con las fases del diseño electrónico. Los errores son mucho más baratos de corregir en la simulación que en la placa fabricada."
},
{
"t": "img",
"src": "reels-img/t1-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "El coste de un error crece de forma exponencial a medida que avanza el proyecto, de ahí el valor de la simulación temprana.",
"say": "Mira esta figura del tema. El coste de un error crece de forma exponencial a medida que avanza el proyecto, de ahí el valor de la simulación temprana."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Especificación: qué debe hacer el circuito (tensión, corriente, precisión, coste, tamaño).",
"Diseño y cálculo: elegir la topología y calcular los valores.",
"Simulación: comprobar el comportamiento antes de fabricar.",
"Prototipo y medida: comparar con la simulación."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, especificación: qué debe hacer el circuito (tensión, corriente, precisión, coste, tamaño). Después, diseño y cálculo: elegir la topología y calcular los valores. Luego, simulación: comprobar el comportamiento antes de fabricar. Y por último, prototipo y medida: comparar con la simulación."
},
{
"t": "text",
"head": "Iterar es normal",
"body": "El diseño es un bucle: se calcula, se simula, se mide y se vuelve a calcular.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? El diseño es un bucle: se calcula, se simula, se mide y se vuelve a calcular. Cada vuelta debe cerrar una especificación concreta. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Los errores son mucho más baratos de corregir en la simulación que en la placa…",
"Especificación: qué debe hacer el circuito (tensión, corriente, precisión, coste…",
"Diseño y cálculo: elegir la topología y calcular los valores."
],
"d": 7,
"say": "Repasemos. Los errores son mucho más baratos de corregir en la simulación que en la placa fabricada. Especificación: qué debe hacer el circuito (tensión, corriente, precisión, coste, tamaño). Con esto ya tienes lo importante de las fases del diseño electrónico."
}
]
},
{
"id": "t1-7",
"tema": "T1",
"title": "Método paso a paso · El flujo de diseño…",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Método paso a paso · El flujo de diseño electrónico",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · El flujo de diseño electrónico."
},
{
"t": "img",
"src": "reels-img/t1-7.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Recorre las etapas y comprueba qué fichero produce cada una.",
"say": "Mira esta figura del tema. Recorre las etapas y comprueba qué fichero produce cada una."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Escribe las especificaciones en una tabla antes de dibujar nada: tensiones, corrientes…",
"Monta primero el esquema de simulación en LTspice y valida el funcionamiento con componentes…",
"Pasa a DipTrace: captura el esquemático con los componentes de tu librería , comprobando que…",
"Coloca, rutea, comprueba DRC y conectividad y mira la placa en 3D antes de generar nada."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, escribe las especificaciones en una tabla antes de dibujar nada: tensiones, corrientes, rizado, ancho de banda, tamaño y coste. Después, monta primero el esquema de simulación en LTspice y valida el funcionamiento con componentes reales (modelos del fabricante). Luego, pasa a DipTrace: captura el esquemático con los componentes de tu librería, comprobando que cada uno tiene huella asociada. Y por último, coloca, rutea, comprueba DRC y conectividad y mira la placa en 3D antes de generar nada."
},
{
"t": "text",
"head": "Cuidado",
"body": "Dibujar antes de especificar : lleva a rehacer el diseño entero cuando aparece un requisito olvidado. Crear el componente sin asignarle huella: el esquema se captura, pero la placa no se puede generar. Simular…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Dibujar antes de especificar : lleva a rehacer el diseño entero cuando aparece un requisito olvidado. Crear el componente sin asignarle huella: el esquema se captura, pero la placa no se puede generar."
},
{
"t": "end",
"items": [
"Escribe las especificaciones en una tabla antes de dibujar nada: tensiones, corrientes…",
"Monta primero el esquema de simulación en LTspice y valida el funcionamiento con…",
"Pasa a DipTrace: captura el esquemático con los componentes de tu librería …"
],
"d": 7,
"say": "Repasemos. Escribe las especificaciones en una tabla antes de dibujar nada: tensiones, corrientes, rizado, ancho de banda, tamaño y coste. Monta primero el esquema de simulación en LTspice y valida el funcionamiento con componentes reales (modelos del fabricante). Con esto ya tienes lo importante de método paso a paso · El flujo de diseño electrónico."
}
]
},
{
"id": "t2-1",
"tema": "T2",
"title": "Fuentes de alimentación lineales en 30 s",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Fuentes de alimentación lineales en 30 s",
"sub": "Objetivo: dimensionar una fuente lineal completa: transformador, rectificador, condensador de filtro y rizado, que es…",
"d": 6,
"cap": "Objetivo: dimensionar una fuente lineal completa: transformador, rectificador, condensador de filtro y rizado, que es el problema teórico que aparece…",
"say": "En un minuto, lo esencial de fuentes de alimentación lineales. Objetivo: dimensionar una fuente lineal completa: transformador, rectificador, condensador de filtro y rizado, que es el problema teórico que aparece en todos los exámenes."
},
{
"t": "img",
"src": "reels-img/t2-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Entre dos picos de la tensión rectificada el condensador entrega la corriente de carga y su tensión baja; esa bajada es el rizado.",
"say": "Mira esta figura del tema. Entre dos picos de la tensión rectificada el condensador entrega la corriente de carga y su tensión baja; esa bajada es el rizado."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Una fuente lineal tiene cuatro etapas: transformación, rectificación, filtrado y…",
"El transformador se especifica por la tensión eficaz del secundario y la corriente. Puede ser…",
"El puente de diodos rectifica las dos semiondas y quita dos caídas de 0,7 V; el de media onda…",
"El rizado se calcula con la aproximación de descarga lineal : V_{r}=It/C, con t=T/2 en puente…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, una fuente lineal tiene cuatro etapas: transformación, rectificación, filtrado y estabilización. Cada una con sus pérdidas y sus formas de onda. Después, el transformador se especifica por la tensión eficaz del secundario y la corriente. Puede ser de secundario único, con toma media o doble. Luego, el puente de diodos rectifica las dos semiondas y quita dos caídas de 0,7 V; el de media onda sólo una, pero descarga el condensador durante todo el periodo. Y por último, el rizado se calcula con la aproximación de descarga lineal : V_{r}=It/C, con t=T/2 en puente y t=T en media onda."
},
{
"t": "end",
"items": [
"Objetivo: dimensionar una fuente lineal completa: transformador, rectificador…",
"Una fuente lineal tiene cuatro etapas: transformación, rectificación, filtrado y…",
"El transformador se especifica por la tensión eficaz del secundario y la corriente.…"
],
"d": 7,
"say": "Repasemos. Objetivo: dimensionar una fuente lineal completa: transformador, rectificador, condensador de filtro y rizado, que es el problema teórico que aparece en todos los exámenes. Una fuente lineal tiene cuatro etapas: transformación, rectificación, filtrado y estabilización. Cada una con sus pérdidas y sus formas de onda. Con esto ya tienes lo importante de fuentes de alimentación lineales."
}
]
},
{
"id": "t2-2",
"tema": "T2",
"title": "La cadena de una fuente lineal: trafo, puente…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "La cadena de una fuente lineal: trafo, puente, condensador…",
"sub": "Una fuente lineal tiene cuatro bloques: el transformador baja la tensión de red; el puente rectificador da una onda…",
"d": 6,
"cap": "Una fuente lineal tiene cuatro bloques: el transformador baja la tensión de red; el puente rectificador da una onda siempre positiva; el condensador…",
"say": "Vamos con la cadena de una fuente lineal: trafo, puente, condensador, regulador. Una fuente lineal tiene cuatro bloques: el transformador baja la tensión de red; el puente rectificador da una onda siempre positiva; el condensador la «alisa» (queda un rizado en diente de sierra); y el regulador da una salida fija. El condensador se carga en el pico y se descarga en el resto del ciclo: la tensión mínima es V_{min}=V_{pico}-V_{r} y debe seguir por encima de lo que el regulador necesita, V_{out}+V_{dropout}."
},
{
"t": "img",
"src": "reels-img/t2-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "El transformador adapta la tensión, el puente la rectifica, el condensador la alisa y el regulador la estabiliza.",
"say": "Mira esta figura del tema. El transformador adapta la tensión, el puente la rectifica, el condensador la alisa y el regulador la estabiliza."
},
{
"t": "mapa",
"head": "La cadena de una fuente lineal…",
"items": [
"Una fuente lineal tiene cuatro bloques: el transformador baja la tensión de…",
"El condensador se carga en el pico y se descarga en el resto del ciclo: la…",
"El pico no es √2V_{sec} exacto: cada diodo en conducción resta ~0,7 V, y en un…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una fuente lineal tiene cuatro bloques: el transformador baja la tensión de red; el puente rectificador da una onda siempre positiva; el condensador la «alisa» (queda un rizado en diente de sierra); y el regulador da una salida fija. La segunda: el condensador se carga en el pico y se descarga en el resto del ciclo: la tensión mínima es V_{min}=V_{pico}-V_{r} y debe seguir por encima de lo que el regulador necesita, V_{out}+V_{dropout}. Y la tercera: el pico no es √2V_{sec} exacto: cada diodo en conducción resta ~0,7 V, y en un puente conducen dos a la vez: V_{pico}=√2V_{sec}-1,4 V.",
"_head": "En pocas ideas",
"_items": [
"Una fuente lineal tiene cuatro bloques: el transformador baja la tensión de red; el puente…",
"El condensador se carga en el pico y se descarga en el resto del ciclo: la tensión mínima es…",
"El pico no es √2V_{sec} exacto: cada diodo en conducción resta ~0,7 V, y en un puente conducen…"
]
},
{
"t": "end",
"items": [
"Una fuente lineal tiene cuatro bloques: el transformador baja la tensión de red; el…",
"El condensador se carga en el pico y se descarga en el resto del ciclo: la tensión…",
"El pico no es √2V_{sec} exacto: cada diodo en conducción resta ~0,7 V, y en un puente…"
],
"d": 7,
"say": "Repasemos. El condensador se carga en el pico y se descarga en el resto del ciclo: la tensión mínima es V_{min}=V_{pico}-V_{r} y debe seguir por encima de lo que el regulador necesita, V_{out}+V_{dropout}. El pico no es √2V_{sec} exacto: cada diodo en conducción resta ~0,7 V, y en un puente conducen dos a la vez: V_{pico}=√2V_{sec}-1,4 V. Con esto ya tienes lo importante de la cadena de una fuente lineal: trafo, puente, condensador, regulador."
}
]
},
{
"id": "t2-3",
"tema": "T2",
"title": "El rizado y cómo calcular el condensador",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "El rizado y cómo calcular el condensador",
"sub": "Mientras el condensador alimenta la carga (sin ayuda del rectificador) pierde carga Q=It, y la caída es V_{r}=It/C.",
"d": 6,
"cap": "Mientras el condensador alimenta la carga (sin ayuda del rectificador) pierde carga Q=It, y la caída es V_{r}=It/C.",
"say": "Vamos con el rizado y cómo calcular el condensador. Mientras el condensador alimenta la carga (sin ayuda del rectificador) pierde carga Q=It, y la caída es V_{r}=It/C. El tiempo t es lo que dura el hueco entre picos: 10 ms en onda completa (puente, a 50 Hz) y 20 ms en media onda."
},
{
"t": "mapa",
"head": "El rizado y cómo calcular el…",
"items": [
"Mientras el condensador alimenta la carga (sin ayuda del rectificador) pierde…",
"El tiempo t es lo que dura el hueco entre picos: 10 ms en onda completa…",
"De ahí C=It/(V_{r})."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: mientras el condensador alimenta la carga (sin ayuda del rectificador) pierde carga Q=It, y la caída es V_{r}=It/C. La segunda: el tiempo t es lo que dura el hueco entre picos: 10 ms en onda completa (puente, a 50 Hz) y 20 ms en media onda. Y la tercera: de ahí C=It/(V_{r}).",
"_head": "En pocas ideas",
"_items": [
"Mientras el condensador alimenta la carga (sin ayuda del rectificador) pierde carga Q=It, y la…",
"El tiempo t es lo que dura el hueco entre picos: 10 ms en onda completa (puente, a 50 Hz) y 20…",
"De ahí C=It/(V_{r})."
]
},
{
"t": "end",
"items": [
"Mientras el condensador alimenta la carga (sin ayuda del rectificador) pierde carga…",
"El tiempo t es lo que dura el hueco entre picos: 10 ms en onda completa (puente, a 50…",
"De ahí C=It/(V_{r})."
],
"d": 7,
"say": "Repasemos. Mientras el condensador alimenta la carga (sin ayuda del rectificador) pierde carga Q=It, y la caída es V_{r}=It/C. El tiempo t es lo que dura el hueco entre picos: 10 ms en onda completa (puente, a 50 Hz) y 20 ms en media onda. Con esto ya tienes lo importante de el rizado y cómo calcular el condensador."
}
]
},
{
"id": "t2-5",
"tema": "T2",
"title": "Función de una fuente lineal",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Función de una fuente lineal",
"sub": "Una fuente lineal convierte la red en una tensión continua estable.",
"d": 6,
"cap": "Su componente de regulación disipa como calor la diferencia entre la entrada y la salida.",
"say": "Vamos con función de una fuente lineal. Una fuente lineal convierte la red en una tensión continua estable. Su componente de regulación disipa como calor la diferencia entre la entrada y la salida."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Transformador, rectificador, filtro (condensador) y regulador.",
"Rendimiento bajo cuando la diferencia de tensión es grande: η≈ V_{out}/V_{in}."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, transformador, rectificador, filtro (condensador) y regulador. Y por último, rendimiento bajo cuando la diferencia de tensión es grande: η≈ V_{out}/V_{in}."
},
{
"t": "end",
"items": [
"Una fuente lineal convierte la red en una tensión continua estable.",
"Transformador, rectificador, filtro (condensador) y regulador.",
"Rendimiento bajo cuando la diferencia de tensión es grande: η≈ V_{out}/V_{in}."
],
"d": 7,
"say": "Repasemos. Una fuente lineal convierte la red en una tensión continua estable. Transformador, rectificador, filtro (condensador) y regulador. Con esto ya tienes lo importante de función de una fuente lineal."
}
]
},
{
"id": "t2-6",
"tema": "T2",
"title": "Cálculo del rectificador y del filtro",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Cálculo del rectificador y del filtro",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cálculo del rectificador y del filtro."
},
{
"t": "img",
"src": "reels-img/t2-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"V_{p,sec}=\\sqrt2\\,V_{ef,sec}\\qquad\\Delta V_{rizado}\\approx\\frac{I_{L}}{2\\,f\\,C}"
],
"alt": "V_{p,sec}=√2V_{ef,sec} Δ V_{rizado}≈(I_{L})/2fC",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que V_{p,sec}=√2V_{ef,sec} Δ V_{rizado}≈(I_{L})/2fC. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Calcula la tensión de pico del secundario.",
"Resta 2 caídas de diodo (puente) para la tensión en el condensador.",
"Elige C para que el rizado sea menor del 10 % de la tensión.",
"Comprueba la tensión de trabajo del condensador: al menos un 20 % por encima del pico."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, calcula la tensión de pico del secundario. Después, resta 2 caídas de diodo (puente) para la tensión en el condensador. Luego, elige C para que el rizado sea menor del 10 % de la tensión. Y por último, comprueba la tensión de trabajo del condensador: al menos un 20 % por encima del pico."
},
{
"t": "text",
"head": "Cuidado",
"body": "La tensión de pico en vacío es mayor que con carga. Diseña con la tensión en vacío para no superar la tensión máxima del regulador.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. La tensión de pico en vacío es mayor que con carga. Diseña con la tensión en vacío para no superar la tensión máxima del regulador."
},
{
"t": "end",
"items": [
"V_{p,sec}=√2V_{ef,sec} Δ V_{rizado}≈(I_{L})/2fC",
"Calcula la tensión de pico del secundario.",
"Resta 2 caídas de diodo (puente) para la tensión en el condensador."
],
"d": 7,
"say": "Repasemos. Calcula la tensión de pico del secundario. Resta 2 caídas de diodo (puente) para la tensión en el condensador. Con esto ya tienes lo importante de cálculo del rectificador y del filtro."
}
]
},
{
"id": "t2-8",
"tema": "T2",
"title": "Método paso a paso · Fuentes de alimentación…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Método paso a paso · Fuentes de alimentación lineales",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Fuentes de alimentación lineales."
},
{
"t": "img",
"src": "reels-img/t2-8.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Cambia C y la carga: el rizado y la tensión mínima se calculan al instante.",
"say": "Mira esta figura del tema. Cambia C y la carga: el rizado y la tensión mínima se calculan al instante."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Parte de la salida : tensión, corriente y rizado exigidos.",
"Decide el regulador y su V_dropout : eso fija la tensión mínima que debe llegar.",
"Elige un rizado en el condensador razonable (1-2 V es lo habitual) y calcula…",
"Calcula el secundario : V_{sec}=(V_{pico}+2·0,7)/√2 y redondea al valor comercial (6, 9, 12…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, parte de la salida : tensión, corriente y rizado exigidos. Después, decide el regulador y su V_dropout : eso fija la tensión mínima que debe llegar. Luego, elige un rizado en el condensador razonable (1-2 V es lo habitual) y calcula V_{pico}=V_{min}+V_{r}. Y por último, calcula el secundario : V_{sec}=(V_{pico}+2·0,7)/√2 y redondea al valor comercial (6, 9, 12, 15, 18, 24 V)."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar las dos caídas de diodo del puente (1,4 V), que a 12 V es más del 10 %. Usar t=T en un puente: el condensador sólo se descarga media red. Comprobar el margen del regulador con el valor medio en vez del…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar las dos caídas de diodo del puente (1,4 V), que a 12 V es más del 10 %. Usar t=T en un puente: el condensador sólo se descarga media red."
},
{
"t": "end",
"items": [
"Parte de la salida : tensión, corriente y rizado exigidos.",
"Decide el regulador y su V_dropout : eso fija la tensión mínima que debe llegar.",
"Elige un rizado en el condensador razonable (1-2 V es lo habitual) y calcula…"
],
"d": 7,
"say": "Repasemos. Parte de la salida : tensión, corriente y rizado exigidos. Decide el regulador y su V_dropout : eso fija la tensión mínima que debe llegar. Con esto ya tienes lo importante de método paso a paso · Fuentes de alimentación lineales."
}
]
},
{
"id": "t3-1",
"tema": "T3",
"title": "Reguladores: zener, lineales y LDO en 30 s",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Reguladores: zener, lineales y LDO en 30 s",
"sub": "Objetivo: elegir y dimensionar el elemento estabilizador: zener con resistencia serie, regulador de tres terminales de…",
"d": 6,
"cap": "Objetivo: elegir y dimensionar el elemento estabilizador: zener con resistencia serie, regulador de tres terminales de la familia 78XX y reguladores…",
"say": "En un minuto, lo esencial de reguladores: zener, lineales y LDO. Objetivo: elegir y dimensionar el elemento estabilizador: zener con resistencia serie, regulador de tres terminales de la familia 78XX y reguladores de baja caída (LDO) como el LM1117 o el AMS1117."
},
{
"t": "img",
"src": "reels-img/t3-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Cuando el lineal disipa demasiado se pasa a un conmutado. Éste es el elevador: mueve D y mira cómo una bobina y un interruptor sacan más tensión de…",
"say": "Mira esta figura del tema. Cuando el lineal disipa demasiado se pasa a un conmutado. Éste es el elevador: mueve D y mira cómo una bobina y un interruptor sacan más tensión de la que entra."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El zener con resistencia serie es el estabilizador más simple: la resistencia absorbe la…",
"El 78XX es un regulador serie con realimentación: rechaza el rizado unos 65 dB , tiene…",
"El LDO hace lo mismo con una caída de 0,1 a 0,5 V : es lo que permite sacar 3,3 V de una…",
"En todos ellos el rendimiento es η=V_{out}/V_{in}: lo que no sale por la salida se disipa en…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, el zener con resistencia serie es el estabilizador más simple: la resistencia absorbe la diferencia de tensión y el zener fija la salida. Sólo sirve para corrientes pequeñas y rizados poco exigentes. Después, el 78XX es un regulador serie con realimentación: rechaza el rizado unos 65 dB, tiene protección térmica y de cortocircuito, pero exige 2 V de caída. Luego, el LDO hace lo mismo con una caída de 0,1 a 0,5 V : es lo que permite sacar 3,3 V de una entrada de 3,6 V. A cambio es más exigente con el condensador de salida y su ESR. Y por último, en todos ellos el rendimiento es η=V_{out}/V_{in}: lo que no sale por la salida se disipa en calor. Pasar de 12 V a 3,3 V con un lineal significa tirar el 72 % de la energía."
},
{
"t": "end",
"items": [
"Objetivo: elegir y dimensionar el elemento estabilizador: zener con resistencia serie…",
"El zener con resistencia serie es el estabilizador más simple: la resistencia absorbe…",
"El 78XX es un regulador serie con realimentación: rechaza el rizado unos 65 dB , tiene…"
],
"d": 7,
"say": "Repasemos. Objetivo: elegir y dimensionar el elemento estabilizador: zener con resistencia serie, regulador de tres terminales de la familia 78XX y reguladores de baja caída (LDO) como el LM1117 o el AMS1117. El zener con resistencia serie es el estabilizador más simple: la resistencia absorbe la diferencia de tensión y el zener fija la salida. Sólo sirve para corrientes pequeñas y rizados poco exigentes. Con esto ya tienes lo importante de reguladores: zener, lineales y LDO."
}
]
},
{
"id": "t3-2",
"tema": "T3",
"title": "Regular es dar una tensión fija aunque cambien…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Regular es dar una tensión fija aunque cambien la entrada y…",
"sub": "El regulador más sencillo es el zener : una resistencia en serie y un zener en paralelo con la carga.",
"d": 6,
"cap": "El regulador más sencillo es el zener : una resistencia en serie y un zener en paralelo con la carga.",
"say": "Vamos con regular es dar una tensión fija aunque cambien la entrada y la carga. El regulador más sencillo es el zener : una resistencia en serie y un zener en paralelo con la carga. El zener fija la tensión y la resistencia se queda con la diferencia."
},
{
"t": "img",
"src": "reels-img/t3-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "La resistencia serie limita la corriente y el zener, polarizado en inversa, mantiene su tensión casi constante.",
"say": "Mira esta figura del tema. La resistencia serie limita la corriente y el zener, polarizado en inversa, mantiene su tensión casi constante."
},
{
"t": "mapa",
"head": "Regular es dar una tensión fija…",
"items": [
"El regulador más sencillo es el zener : una resistencia en serie y un zener en…",
"El zener fija la tensión y la resistencia se queda con la diferencia.",
"La clave del diseño es el peor caso doble : con la entrada mínima y la carga…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el regulador más sencillo es el zener : una resistencia en serie y un zener en paralelo con la carga. La segunda: el zener fija la tensión y la resistencia se queda con la diferencia. Y la tercera: la clave del diseño es el peor caso doble : con la entrada mínima y la carga máxima el zener aún debe conducir (I_{Z,min}); con la entrada máxima y la carga desconectada, toda la corriente va al zener y no debe superar I_{ZRM} ni su potencia.",
"_head": "En pocas ideas",
"_items": [
"El regulador más sencillo es el zener : una resistencia en serie y un zener en paralelo con la…",
"El zener fija la tensión y la resistencia se queda con la diferencia.",
"La clave del diseño es el peor caso doble : con la entrada mínima y la carga máxima el zener…"
]
},
{
"t": "end",
"items": [
"El regulador más sencillo es el zener : una resistencia en serie y un zener en paralelo…",
"El zener fija la tensión y la resistencia se queda con la diferencia.",
"La clave del diseño es el peor caso doble : con la entrada mínima y la carga máxima el…"
],
"d": 7,
"say": "Repasemos. El regulador más sencillo es el zener : una resistencia en serie y un zener en paralelo con la carga. El zener fija la tensión y la resistencia se queda con la diferencia. Con esto ya tienes lo importante de regular es dar una tensión fija aunque cambien la entrada y la carga."
}
]
},
{
"id": "t3-3",
"tema": "T3",
"title": "Reguladores lineales: potencia perdida y caída…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Reguladores lineales: potencia perdida y caída mínima",
"sub": "Un regulador lineal (78xx, LM317, LDO) se comporta como una resistencia variable en serie con la carga: «quema» la…",
"d": 6,
"cap": "Un regulador lineal (78xx, LM317, LDO) se comporta como una resistencia variable en serie con la carga: «quema» la diferencia de tensión.",
"say": "Vamos con reguladores lineales: potencia perdida y caída mínima. Un regulador lineal (78xx, LM317, LDO) se comporta como una resistencia variable en serie con la carga: «quema» la diferencia de tensión. Potencia disipada: P_{d}=(V_{in}-V_{out})(I_{L}+I_{Q}) y rendimiento η≈ V_{out}/V_{in}."
},
{
"t": "img",
"src": "reels-img/t3-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Por debajo de V_out más la caída mínima el regulador deja de regular; los LDO necesitan muy poco margen y desperdician menos.",
"say": "Mira esta figura del tema. Por debajo de V_out más la caída mínima el regulador deja de regular; los LDO necesitan muy poco margen y desperdician menos."
},
{
"t": "mapa",
"head": "Reguladores lineales: potencia…",
"items": [
"Un regulador lineal (78xx, LM317, LDO) se comporta como una resistencia…",
"Potencia disipada: P_{d}=(V_{in}-V_{out})(I_{L}+I_{Q}) y rendimiento η≈…",
"Necesita una caída mínima (dropout): 2 V típico en un 7805, 0,2–0,5 V en un…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un regulador lineal (78xx, LM317, LDO) se comporta como una resistencia variable en serie con la carga: «quema» la diferencia de tensión. La segunda: potencia disipada: P_{d}=(V_{in}-V_{out})(I_{L}+I_{Q}) y rendimiento η≈ V_{out}/V_{in}. Y la tercera: necesita una caída mínima (dropout): 2 V típico en un 7805, 0,2–0,5 V en un LDO; si la entrada baja de V_{out}+V_{dropout}, la salida deja de estar regulada.",
"_head": "En pocas ideas",
"_items": [
"Un regulador lineal (78xx, LM317, LDO) se comporta como una resistencia variable en serie con…",
"Potencia disipada: P_{d}=(V_{in}-V_{out})(I_{L}+I_{Q}) y rendimiento η≈ V_{out}/V_{in}.",
"Necesita una caída mínima (dropout): 2 V típico en un 7805, 0,2–0,5 V en un LDO; si la entrada…"
]
},
{
"t": "end",
"items": [
"Un regulador lineal (78xx, LM317, LDO) se comporta como una resistencia variable en…",
"Potencia disipada: P_{d}=(V_{in}-V_{out})(I_{L}+I_{Q}) y rendimiento η≈ V_{out}/V_{in}.",
"Necesita una caída mínima (dropout): 2 V típico en un 7805, 0,2–0,5 V en un LDO; si la…"
],
"d": 7,
"say": "Repasemos. Un regulador lineal (78xx, LM317, LDO) se comporta como una resistencia variable en serie con la carga: «quema» la diferencia de tensión. Potencia disipada: P_{d}=(V_{in}-V_{out})(I_{L}+I_{Q}) y rendimiento η≈ V_{out}/V_{in}. Con esto ya tienes lo importante de reguladores lineales: potencia perdida y caída mínima."
}
]
},
{
"id": "t3-5",
"tema": "T3",
"title": "Regulador zener con transistor",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Regulador zener con transistor",
"sub": "Un zener fija la tensión de referencia, y un transistor en serie suministra la corriente de carga.",
"d": 6,
"cap": "Así el zener solo soporta una corriente pequeña.",
"say": "Vamos con regulador zener con transistor. Un zener fija la tensión de referencia, y un transistor en serie suministra la corriente de carga. Así el zener solo soporta una corriente pequeña."
},
{
"t": "img",
"src": "reels-img/t3-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Sube el paso: valor máximo de R, valor normalizado y comprobación de corrientes y potencias.",
"say": "Mira esta figura del tema. Sube el paso: valor máximo de R, valor normalizado y comprobación de corrientes y potencias."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"V_{out}\\approx V_Z-V_{BE}"
],
"alt": "V_{out}≈ V_{Z}-V_{BE}",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que V_{out}≈ V_{Z}-V_{BE}. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "text",
"head": "Regulador integrado lineal (serie 78xx)",
"body": "Tres terminales: entrada, masa y salida.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Tres terminales: entrada, masa y salida. El 7805 da 5 V; el 7812, 12 V. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"V_{out}≈ V_{Z}-V_{BE}",
"Un zener fija la tensión de referencia, y un transistor en serie suministra la…"
],
"d": 7,
"say": "Repasemos. Un zener fija la tensión de referencia, y un transistor en serie suministra la corriente de carga. Con esto ya tienes lo importante de regulador zener con transistor."
}
]
},
{
"id": "t3-6",
"tema": "T3",
"title": "Regulador LDO",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Regulador LDO",
"sub": "Un LDO (low dropout) funciona con una diferencia de tensión de pocas décimas de voltio.",
"d": 6,
"cap": "Un LDO (low dropout) funciona con una diferencia de tensión de pocas décimas de voltio.",
"say": "Vamos con regulador LDO. Un LDO (low dropout) funciona con una diferencia de tensión de pocas décimas de voltio. Es la opción cuando la batería o la fuente tienen poco margen."
},
{
"t": "mapa",
"head": "Regulador LDO",
"items": [
"Un LDO (low dropout) funciona con una diferencia de tensión de pocas décimas de…",
"Es la opción cuando la batería o la fuente tienen poco margen.",
"Atención a la corriente de reposo y a la estabilidad (condensador de salida con…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un LDO (low dropout) funciona con una diferencia de tensión de pocas décimas de voltio. La segunda: es la opción cuando la batería o la fuente tienen poco margen. Y la tercera: atención a la corriente de reposo y a la estabilidad (condensador de salida con ESR adecuado).",
"_head": "En pocas ideas",
"_items": [
"Un LDO (low dropout) funciona con una diferencia de tensión de pocas décimas de voltio.",
"Es la opción cuando la batería o la fuente tienen poco margen.",
"Atención a la corriente de reposo y a la estabilidad (condensador de salida con ESR adecuado)."
]
},
{
"t": "text",
"head": "Cuidado",
"body": "Un LDO sin condensador de salida, o con un condensador que no cumple el ESR indicado, puede oscilar.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Un LDO sin condensador de salida, o con un condensador que no cumple el ESR indicado, puede oscilar."
},
{
"t": "end",
"items": [
"Un LDO (low dropout) funciona con una diferencia de tensión de pocas décimas de voltio.",
"Es la opción cuando la batería o la fuente tienen poco margen.",
"Atención a la corriente de reposo y a la estabilidad (condensador de salida con ESR…"
],
"d": 7,
"say": "Repasemos. Un LDO (low dropout) funciona con una diferencia de tensión de pocas décimas de voltio. Es la opción cuando la batería o la fuente tienen poco margen. Con esto ya tienes lo importante de regulador LDO."
}
]
},
{
"id": "t3-8",
"tema": "T3",
"title": "Método paso a paso · Reguladores: zener…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Método paso a paso · Reguladores: zener, lineales y LDO",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Reguladores: zener, lineales y LDO."
},
{
"t": "img",
"src": "reels-img/t3-8.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Varía la tensión de entrada y la carga: observa la corriente del zener y la potencia disipada.",
"say": "Mira esta figura del tema. Varía la tensión de entrada y la carga: observa la corriente del zener y la potencia disipada."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Calcula la tensión mínima de entrada (valle del rizado) y réstale la salida: eso es el margen…",
"Si el margen supera 2 V, el 78XX vale; si está entre 0,3 y 2 V, hace falta un LDO ; si es…",
"Comprueba el rizado de salida con el rechazo del regulador y compáralo con la especificación.",
"Calcula la potencia disipada con la tensión de entrada máxima , que es el caso peor, y pasa al…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, calcula la tensión mínima de entrada (valle del rizado) y réstale la salida: eso es el margen disponible. Después, si el margen supera 2 V, el 78XX vale; si está entre 0,3 y 2 V, hace falta un LDO; si es menor, hay que subir la entrada. Luego, comprueba el rizado de salida con el rechazo del regulador y compáralo con la especificación. Y por último, calcula la potencia disipada con la tensión de entrada máxima, que es el caso peor, y pasa al tema del disipador."
},
{
"t": "text",
"head": "Cuidado",
"body": "Dimensionar el zener con la carga conectada y olvidar el caso de carga desconectada , que es el que lo destruye. Comprobar el dropout con la tensión media de entrada en vez de la mínima. Calcular la disipación…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Dimensionar el zener con la carga conectada y olvidar el caso de carga desconectada, que es el que lo destruye. Comprobar el dropout con la tensión media de entrada en vez de la mínima."
},
{
"t": "end",
"items": [
"Calcula la tensión mínima de entrada (valle del rizado) y réstale la salida: eso es el…",
"Si el margen supera 2 V, el 78XX vale; si está entre 0,3 y 2 V, hace falta un LDO ; si…",
"Comprueba el rizado de salida con el rechazo del regulador y compáralo con la…"
],
"d": 7,
"say": "Repasemos. Calcula la tensión mínima de entrada (valle del rizado) y réstale la salida: eso es el margen disponible. Si el margen supera 2 V, el 78XX vale; si está entre 0,3 y 2 V, hace falta un LDO; si es menor, hay que subir la entrada. Con esto ya tienes lo importante de método paso a paso · Reguladores: zener, lineales y LDO."
}
]
},
{
"id": "t3-9",
"tema": "T3",
"title": "Regulador zener: cálculo de la resistencia serie",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Regulador zener: cálculo de la resistencia serie",
"sub": "La resistencia serie de un zener se calcula para la peor situación (entrada mínima) y se comprueba en la máxima.",
"d": 6,
"cap": "La resistencia serie de un zener se calcula para la peor situación (entrada mínima) y se comprueba en la máxima.",
"say": "Vamos con regulador zener: cálculo de la resistencia serie. La resistencia serie de un zener se calcula para la peor situación (entrada mínima) y se comprueba en la máxima. Vídeos para aprender y practicar."
},
{
"t": "img",
"src": "reels-img/t3-9.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "mapa",
"head": "Regulador zener: cálculo de la…",
"items": [
"La resistencia serie de un zener se calcula para la peor situación (entrada…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la resistencia serie de un zener se calcula para la peor situación (entrada mínima) y se comprueba en la máxima. La segunda: vídeos para aprender y practicar. Y la tercera: vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios parecidos paso a paso.",
"_head": "En pocas ideas",
"_items": [
"La resistencia serie de un zener se calcula para la peor situación (entrada mínima) y se…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios…"
]
},
{
"t": "end",
"items": [
"La resistencia serie de un zener se calcula para la peor situación (entrada mínima) y…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 7,
"say": "Repasemos. La resistencia serie de un zener se calcula para la peor situación (entrada mínima) y se comprueba en la máxima. Vídeos para aprender y practicar. Con esto ya tienes lo importante de regulador zener: cálculo de la resistencia serie."
}
]
},
{
"id": "t4-1",
"tema": "T4",
"title": "Cálculo térmico y disipadores en 30 s",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Cálculo térmico y disipadores en 30 s",
"sub": "Objetivo: calcular si un componente necesita disipador y cuál, con el modelo de resistencias térmicas en serie entre la…",
"d": 6,
"cap": "Objetivo: calcular si un componente necesita disipador y cuál, con el modelo de resistencias térmicas en serie entre la unión y el ambiente.",
"say": "En un minuto, lo esencial de cálculo térmico y disipadores. Objetivo: calcular si un componente necesita disipador y cuál, con el modelo de resistencias térmicas en serie entre la unión y el ambiente."
},
{
"t": "img",
"src": "reels-img/t4-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "La temperatura de la unión es la ambiente más la potencia por la suma de resistencias térmicas desde la unión al aire.",
"say": "Mira esta figura del tema. La temperatura de la unión es la ambiente más la potencia por la suma de resistencias térmicas desde la unión al aire."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El calor se trata como un circuito eléctrico : la potencia disipada hace de corriente, la…",
"La cadena es T_{j}→ T_{c}→ T_{s}→ T_{a}: unión, cápsula, disipador y ambiente, con R_{jc}…",
"R_{jc} la fija el fabricante del chip; R_{cs} depende del montaje (pasta térmica, mica…",
"Sin disipador, el encapsulado tiene una R_{ja} propia: unos 65 °C/W en TO-220 y 2 °C/W con un…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, el calor se trata como un circuito eléctrico : la potencia disipada hace de corriente, la temperatura de tensión y las resistencias térmicas se suman en serie. Después, la cadena es T_{j}→ T_{c}→ T_{s}→ T_{a}: unión, cápsula, disipador y ambiente, con R_{jc}, R_{cs} y R_{sa}. Luego, r_{jc} la fija el fabricante del chip; R_{cs} depende del montaje (pasta térmica, mica, kapton); R_{sa} es lo único que se elige: el disipador. Y por último, sin disipador, el encapsulado tiene una R_{ja} propia: unos 65 °C/W en TO-220 y 2 °C/W con un buen disipador. Esa diferencia decide si el componente sobrevive."
},
{
"t": "end",
"items": [
"Objetivo: calcular si un componente necesita disipador y cuál, con el modelo de…",
"El calor se trata como un circuito eléctrico : la potencia disipada hace de corriente…",
"La cadena es T_{j}→ T_{c}→ T_{s}→ T_{a}: unión, cápsula, disipador y ambiente, con…"
],
"d": 7,
"say": "Repasemos. Objetivo: calcular si un componente necesita disipador y cuál, con el modelo de resistencias térmicas en serie entre la unión y el ambiente. El calor se trata como un circuito eléctrico : la potencia disipada hace de corriente, la temperatura de tensión y las resistencias térmicas se suman en serie. Con esto ya tienes lo importante de cálculo térmico y disipadores."
}
]
},
{
"id": "t4-2",
"tema": "T4",
"title": "El calor es una corriente y las resistencias…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "El calor es una corriente y las resistencias térmicas se…",
"sub": "La analogía térmica es idéntica a la eléctrica: potencia disipada P_{d} = corriente , temperatura = tensión , y…",
"d": 6,
"cap": "La analogía térmica es idéntica a la eléctrica: potencia disipada P_{d} = corriente , temperatura = tensión , y resistencia térmica R_{th} (°C/W) =…",
"say": "Vamos con el calor es una corriente y las resistencias térmicas se suman. La analogía térmica es idéntica a la eléctrica: potencia disipada P_{d} = corriente, temperatura = tensión, y resistencia térmica R_{th} (°C/W) = resistencia. Del chip (unión) al aire hay tres tramos en serie: unión–cápsula R_{jc}, cápsula–disipador R_{cs} (pasta térmica o mica) y disipador–ambiente R_{sa}."
},
{
"t": "img",
"src": "reels-img/t4-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Prueba con y sin disipador: sin él, un TO-220 con 4 W supera con mucho los 125 °C.",
"say": "Mira esta figura del tema. Prueba con y sin disipador: sin él, un TO-220 con 4 W supera con mucho los 125 °C."
},
{
"t": "mapa",
"head": "El calor es una corriente y las…",
"items": [
"La analogía térmica es idéntica a la eléctrica: potencia disipada P_{d} =…",
"Del chip (unión) al aire hay tres tramos en serie: unión–cápsula R_{jc}…",
"Por tanto: T_{j}=T_{a}+P_{d}(R_{jc}+R_{cs}+R_{sa})."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la analogía térmica es idéntica a la eléctrica: potencia disipada P_{d} = corriente, temperatura = tensión, y resistencia térmica R_{th} (°C/W) = resistencia. La segunda: del chip (unión) al aire hay tres tramos en serie: unión–cápsula R_{jc}, cápsula–disipador R_{cs} (pasta térmica o mica) y disipador–ambiente R_{sa}. Y la tercera: por tanto: T_{j}=T_{a}+P_{d}(R_{jc}+R_{cs}+R_{sa}).",
"_head": "En pocas ideas",
"_items": [
"La analogía térmica es idéntica a la eléctrica: potencia disipada P_{d} = corriente …",
"Del chip (unión) al aire hay tres tramos en serie: unión–cápsula R_{jc}, cápsula–disipador…",
"Por tanto: T_{j}=T_{a}+P_{d}(R_{jc}+R_{cs}+R_{sa})."
]
},
{
"t": "end",
"items": [
"La analogía térmica es idéntica a la eléctrica: potencia disipada P_{d} = corriente …",
"Del chip (unión) al aire hay tres tramos en serie: unión–cápsula R_{jc}…",
"Por tanto: T_{j}=T_{a}+P_{d}(R_{jc}+R_{cs}+R_{sa})."
],
"d": 7,
"say": "Repasemos. La analogía térmica es idéntica a la eléctrica: potencia disipada P_{d} = corriente, temperatura = tensión, y resistencia térmica R_{th} (°C/W) = resistencia. Del chip (unión) al aire hay tres tramos en serie: unión–cápsula R_{jc}, cápsula–disipador R_{cs} (pasta térmica o mica) y disipador–ambiente R_{sa}. Con esto ya tienes lo importante de el calor es una corriente y las resistencias térmicas se suman."
}
]
},
{
"id": "t4-3",
"tema": "T4",
"title": "Método de elección del disipador",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Método de elección del disipador",
"sub": "Pasos: (1) calcula P_{d} en el peor caso (por ejemplo (V_{in,max}-V_{out})I_{max}); (2) fija T_{j,max} (125 °C en…",
"d": 6,
"cap": "Pasos: (1) calcula P_{d} en el peor caso (por ejemplo (V_{in,max}-V_{out})I_{max}); (2) fija T_{j,max} (125 °C en silicio comercial, mejor diseñar a…",
"say": "Vamos con método de elección del disipador. Pasos: (1) calcula P_{d} en el peor caso (por ejemplo (V_{in,max}-V_{out})I_{max}); (2) fija T_{j,max} (125 °C en silicio comercial, mejor diseñar a 100 °C) y la T_{a} más alta del equipo (con el aire caliente dentro de la caja); (3) calcula R_{th,max}=(T_{j,max}-T_{a})/(P_{d}); (4) resta R_{jc} y R_{cs}: lo que queda es la R_{sa} máxima que debe tener el disipador; (5) elige uno comercial con R_{sa} menor. Siempre se redondea hacia abajo (más disipador, no menos)."
},
{
"t": "mapa",
"head": "Método de elección del disipador",
"items": [
"Pasos: (1) calcula P_{d} en el peor caso (por ejemplo…",
"Siempre se redondea hacia abajo (más disipador, no menos)."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: pasos: (1) calcula P_{d} en el peor caso (por ejemplo (V_{in,max}-V_{out})I_{max}); (2) fija T_{j,max} (125 °C en silicio comercial, mejor diseñar a 100 °C) y la T_{a} más alta del equipo (con el aire caliente dentro de la caja); (3) calcula R_{th,max}=(T_{j,max}-T_{a})/(P_{d}); (4) resta R_{jc} y R_{cs}: lo que queda es la R_{sa} máxima que debe tener el disipador; (5) elige uno comercial con R_{sa} menor. La segunda: siempre se redondea hacia abajo (más disipador, no menos).",
"_head": "En pocas ideas",
"_items": [
"Pasos: (1) calcula P_{d} en el peor caso (por ejemplo (V_{in,max}-V_{out})I_{max}); (2) fija…",
"Siempre se redondea hacia abajo (más disipador, no menos)."
]
},
{
"t": "end",
"items": [
"Pasos: (1) calcula P_{d} en el peor caso (por ejemplo (V_{in,max}-V_{out})I_{max}); (2)…",
"Siempre se redondea hacia abajo (más disipador, no menos)."
],
"d": 7,
"say": "Repasemos. Siempre se redondea hacia abajo (más disipador, no menos). Con esto ya tienes lo importante de método de elección del disipador."
}
]
},
{
"id": "t4-5",
"tema": "T4",
"title": "Potencia disipada y temperatura",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Potencia disipada y temperatura",
"sub": "Todo componente que disipa potencia se calienta.",
"d": 6,
"cap": "La temperatura de la unión no debe superar el límite T_{j} del fabricante, y para evitarlo se usa un disipador.",
"say": "Vamos con potencia disipada y temperatura. Todo componente que disipa potencia se calienta. La temperatura de la unión no debe superar el límite T_{j} del fabricante, y para evitarlo se usa un disipador."
},
{
"t": "img",
"src": "reels-img/t4-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Por encima de cierta temperatura ambiente el componente debe trabajar con menos potencia para no superar su temperatura de unión máxima.",
"say": "Mira esta figura del tema. Por encima de cierta temperatura ambiente el componente debe trabajar con menos potencia para no superar su temperatura de unión máxima."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"T_j=T_a+P\\,R_{\\theta JA}"
],
"alt": "T_{j}=T_{a}+PR_{θ JA}",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que T_{j}=T_{a}+PR_{θ JA}. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"R_{θ JA} es la resistencia térmica unión-ambiente (°C/W). Cuanto menor, mejor disipa.",
"Con disipador: la cadena es T_{j}=T_{a}+P(R_{θ JC}+R_{θ CS}+R_{θ SA})."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, r_{θ JA} es la resistencia térmica unión-ambiente (°C/W). Cuanto menor, mejor disipa. Y por último, con disipador: la cadena es T_{j}=T_{a}+P(R_{θ JC}+R_{θ CS}+R_{θ SA})."
},
{
"t": "text",
"head": "Ejemplo de cálculo",
"body": "Un regulador disipa 4 W, con T_{a}=40 °C y T_{j,max}=125 °C.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Un regulador disipa 4 W, con T_{a}=40 °C y T_{j,max}=125 °C. El R_{θ JA} máximo admisible es (125-40)/4≈21 °C/W. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"T_{j}=T_{a}+PR_{θ JA}",
"Todo componente que disipa potencia se calienta.",
"R_{θ JA} es la resistencia térmica unión-ambiente (°C/W). Cuanto menor, mejor disipa."
],
"d": 7,
"say": "Repasemos. Todo componente que disipa potencia se calienta. R_{θ JA} es la resistencia térmica unión-ambiente (°C/W). Cuanto menor, mejor disipa. Con esto ya tienes lo importante de potencia disipada y temperatura."
}
]
},
{
"id": "t4-7",
"tema": "T4",
"title": "Método paso a paso · Cálculo térmico y…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Método paso a paso · Cálculo térmico y disipadores",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Cálculo térmico y disipadores."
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
"Calcula la potencia disipada en el caso peor (tensión de entrada máxima, corriente máxima).",
"Fija T_{j,max} (hoja de características) y T_{a} (ambiente real dentro de la caja, no el de la…",
"Calcula R_{th,max}=(T_{j}-T_{a})/P_{d}.",
"Resta R_{jc} y R_{cs}: lo que queda es la R_{sa} que debe tener el disipador."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, calcula la potencia disipada en el caso peor (tensión de entrada máxima, corriente máxima). Después, fija T_{j,max} (hoja de características) y T_{a} (ambiente real dentro de la caja, no el de la habitación: suele ser 10-20 °C más). Luego, calcula R_{th,max}=(T_{j}-T_{a})/P_{d}. Y por último, resta R_{jc} y R_{cs}: lo que queda es la R_{sa} que debe tener el disipador."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar la temperatura ambiente de la habitación en lugar de la del interior de la caja . Olvidar R_{cs}: con aislante de mica puede ser 2 °C/W, nada despreciable. Calcular con la potencia nominal y no con la del…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar la temperatura ambiente de la habitación en lugar de la del interior de la caja. Olvidar R_{cs}: con aislante de mica puede ser 2 °C/W, nada despreciable."
},
{
"t": "end",
"items": [
"Calcula la potencia disipada en el caso peor (tensión de entrada máxima, corriente…",
"Fija T_{j,max} (hoja de características) y T_{a} (ambiente real dentro de la caja, no…",
"Calcula R_{th,max}=(T_{j}-T_{a})/P_{d}."
],
"d": 7,
"say": "Repasemos. Calcula la potencia disipada en el caso peor (tensión de entrada máxima, corriente máxima). Fija T_{j,max} (hoja de características) y T_{a} (ambiente real dentro de la caja, no el de la habitación: suele ser 10-20 °C más). Con esto ya tienes lo importante de método paso a paso · Cálculo térmico y disipadores."
}
]
},
{
"id": "t4-8",
"tema": "T4",
"title": "Elegir un disipador, paso a paso",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Elegir un disipador, paso a paso",
"sub": "El calor de un componente sigue un camino de resistencias térmicas en serie, igual que la corriente en un circuito.",
"d": 6,
"cap": "El calor de un componente sigue un camino de resistencias térmicas en serie, igual que la corriente en un circuito.",
"say": "Vamos con elegir un disipador, paso a paso. El calor de un componente sigue un camino de resistencias térmicas en serie, igual que la corriente en un circuito. Con la potencia disipada y la temperatura máxima de la unión se obtiene la resistencia que debe tener el disipador."
},
{
"t": "mapa",
"head": "Elegir un disipador, paso a paso",
"items": [
"El calor de un componente sigue un camino de resistencias térmicas en serie…",
"Con la potencia disipada y la temperatura máxima de la unión se obtiene la…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el calor de un componente sigue un camino de resistencias térmicas en serie, igual que la corriente en un circuito. La segunda: con la potencia disipada y la temperatura máxima de la unión se obtiene la resistencia que debe tener el disipador.",
"_head": "En pocas ideas",
"_items": [
"El calor de un componente sigue un camino de resistencias térmicas en serie, igual que la…",
"Con la potencia disipada y la temperatura máxima de la unión se obtiene la resistencia que…"
]
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar Tj − Ta con la temperatura de la carcasa en lugar de la de la unión. Olvidar la resistencia de la unión a la carcasa o la de la mica y la pasta térmica. Dejar el resultado justo en el límite: sin margen…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar Tj − Ta con la temperatura de la carcasa en lugar de la de la unión. Olvidar la resistencia de la unión a la carcasa o la de la mica y la pasta térmica."
},
{
"t": "end",
"items": [
"El calor de un componente sigue un camino de resistencias térmicas en serie, igual que…",
"Con la potencia disipada y la temperatura máxima de la unión se obtiene la resistencia…"
],
"d": 7,
"say": "Repasemos. El calor de un componente sigue un camino de resistencias térmicas en serie, igual que la corriente en un circuito. Con la potencia disipada y la temperatura máxima de la unión se obtiene la resistencia que debe tener el disipador. Con esto ya tienes lo importante de elegir un disipador, paso a paso."
}
]
},
{
"id": "t5-1",
"tema": "T5",
"title": "Simulación con LTspice en 30 s",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Simulación con LTspice en 30 s",
"sub": "Objetivo: manejar LTspice: dibujar el esquema, elegir el análisis adecuado (.op, .tran, .ac, .dc, .noise), leer los…",
"d": 6,
"cap": "Objetivo: manejar LTspice: dibujar el esquema, elegir el análisis adecuado (.op, .tran, .ac, .dc, .noise), leer los resultados y hacer análisis…",
"say": "En un minuto, lo esencial de simulación con LTspice. Objetivo: manejar LTspice: dibujar el esquema, elegir el análisis adecuado (.op,.tran,.ac,.dc,.noise), leer los resultados y hacer análisis estadístico con Monte Carlo."
},
{
"t": "img",
"src": "reels-img/t5-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "En el análisis AC el resultado es un diagrama de Bode: la frecuencia de corte está donde la ganancia cae 3 dB.",
"say": "Mira esta figura del tema. En el análisis AC el resultado es un diagrama de Bode: la frecuencia de corte está donde la ganancia cae 3 dB."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"LTspice es gratuito, rápido y el estándar de facto: lo que se simula aquí es lo que después se…",
"Cada tipo de análisis responde a una pregunta distinta: .op (punto de trabajo), .tran (forma…",
"Para un análisis .ac la fuente debe tener amplitud AC definida ( AC 1 ); sin eso el resultado…",
"Todo circuito necesita un nodo de referencia (GND). Sin él, LTspice da error de matriz…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, LTspice es gratuito, rápido y el estándar de facto: lo que se simula aquí es lo que después se mide en el laboratorio, siempre que se usen modelos reales. Después, cada tipo de análisis responde a una pregunta distinta:.op (punto de trabajo),.tran (forma de onda),.ac (respuesta en frecuencia),.dc (barrido) y.noise (ruido). Luego, para un análisis.ac la fuente debe tener amplitud AC definida ( AC 1 ); sin eso el resultado es cero y parece que el circuito no funciona. Y por último, todo circuito necesita un nodo de referencia (GND). Sin él, LTspice da error de matriz singular."
},
{
"t": "end",
"items": [
"Objetivo: manejar LTspice: dibujar el esquema, elegir el análisis adecuado (.op, .tran…",
"LTspice es gratuito, rápido y el estándar de facto: lo que se simula aquí es lo que…",
"Cada tipo de análisis responde a una pregunta distinta: .op (punto de trabajo), .tran…"
],
"d": 7,
"say": "Repasemos. Objetivo: manejar LTspice: dibujar el esquema, elegir el análisis adecuado (.op,.tran,.ac,.dc,.noise), leer los resultados y hacer análisis estadístico con Monte Carlo. LTspice es gratuito, rápido y el estándar de facto: lo que se simula aquí es lo que después se mide en el laboratorio, siempre que se usen modelos reales. Con esto ya tienes lo importante de simulación con LTspice."
}
]
},
{
"id": "t5-2",
"tema": "T5",
"title": "Elegir el análisis: qué quieres ver",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Elegir el análisis: qué quieres ver",
"sub": "LTspice resuelve el mismo circuito de maneras distintas según la directiva que escribas.",
"d": 6,
"cap": "LTspice resuelve el mismo circuito de maneras distintas según la directiva que escribas.",
"say": "Vamos con elegir el análisis: qué quieres ver. LTspice resuelve el mismo circuito de maneras distintas según la directiva que escribas. Un solo esquema vale para todos; lo que cambia es la directiva y las fuentes (para.ac la fuente debe llevar AC 1 )."
},
{
"t": "img",
"src": "reels-img/t5-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Cada directiva de simulación responde a una pregunta distinta: qué valores hay en reposo, cómo varía con una fuente, cómo evoluciona en el tiempo o…",
"say": "Mira esta figura del tema. Cada directiva de simulación responde a una pregunta distinta: qué valores hay en reposo, cómo varía con una fuente, cómo evoluciona en el tiempo o cómo responde en frecuencia."
},
{
"t": "mapa",
"head": "Elegir el análisis: qué quieres…",
"items": [
"LTspice resuelve el mismo circuito de maneras distintas según la directiva que…",
"Pregúntate qué quieres saber : ¿la tensión de reposo? → .op ; ¿cómo evoluciona…",
"Un solo esquema vale para todos; lo que cambia es la directiva y las fuentes…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: LTspice resuelve el mismo circuito de maneras distintas según la directiva que escribas. La segunda: pregúntate qué quieres saber : ¿la tensión de reposo? →.op; ¿cómo evoluciona en el tiempo? →.tran; ¿cómo responde a cada frecuencia? →.ac; ¿la curva característica de un dispositivo? →.dc; ¿el ruido? →.noise; ¿cómo cambia al variar un valor? →.step. Y la tercera: un solo esquema vale para todos; lo que cambia es la directiva y las fuentes (para.ac la fuente debe llevar AC 1 ).",
"_head": "En pocas ideas",
"_items": [
"LTspice resuelve el mismo circuito de maneras distintas según la directiva que escribas.",
"Pregúntate qué quieres saber : ¿la tensión de reposo? → .op ; ¿cómo evoluciona en el tiempo? →…",
"Un solo esquema vale para todos; lo que cambia es la directiva y las fuentes (para .ac la…"
]
},
{
"t": "end",
"items": [
"LTspice resuelve el mismo circuito de maneras distintas según la directiva que escribas.",
"Pregúntate qué quieres saber : ¿la tensión de reposo? → .op ; ¿cómo evoluciona en el…",
"Un solo esquema vale para todos; lo que cambia es la directiva y las fuentes (para .ac…"
],
"d": 7,
"say": "Repasemos. LTspice resuelve el mismo circuito de maneras distintas según la directiva que escribas. Un solo esquema vale para todos; lo que cambia es la directiva y las fuentes (para.ac la fuente debe llevar AC 1 ). Con esto ya tienes lo importante de elegir el análisis: qué quieres ver."
}
]
},
{
"id": "t5-3",
"tema": "T5",
"title": "Transitorio, barridos y tolerancias",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Transitorio, barridos y tolerancias",
"sub": "En .tran 0 20m 0 10u los números son: tiempo inicial de guardado (0), tiempo final (20 ms), tiempo en que se empieza a…",
"d": 6,
"cap": "En .tran 0 20m 0 10u los números son: tiempo inicial de guardado (0), tiempo final (20 ms), tiempo en que se empieza a guardar (0) y paso máximo (10…",
"say": "Vamos con transitorio, barridos y tolerancias. En.tran 0 20m 0 10u los números son: tiempo inicial de guardado (0), tiempo final (20 ms), tiempo en que se empieza a guardar (0) y paso máximo (10 µs). Regla: usar al menos 100–200 puntos por periodo de la señal más rápida, y simular varios periodos hasta que el régimen sea estacionario."
},
{
"t": "mapa",
"head": "Transitorio, barridos y…",
"items": [
"En .tran 0 20m 0 10u los números son: tiempo inicial de guardado (0), tiempo…",
"Regla: usar al menos 100–200 puntos por periodo de la señal más rápida, y…",
"Con .ac dec 100 1 1Meg : 100 puntos por década entre 1 Hz y 1 MHz, es decir…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: en.tran 0 20m 0 10u los números son: tiempo inicial de guardado (0), tiempo final (20 ms), tiempo en que se empieza a guardar (0) y paso máximo (10 µs). La segunda: regla: usar al menos 100–200 puntos por periodo de la señal más rápida, y simular varios periodos hasta que el régimen sea estacionario. Y la tercera: con.ac dec 100 1 1Meg : 100 puntos por década entre 1 Hz y 1 MHz, es decir, 600 puntos.",
"_head": "En pocas ideas",
"_items": [
"En .tran 0 20m 0 10u los números son: tiempo inicial de guardado (0), tiempo final (20 ms)…",
"Regla: usar al menos 100–200 puntos por periodo de la señal más rápida, y simular varios…",
"Con .ac dec 100 1 1Meg : 100 puntos por década entre 1 Hz y 1 MHz, es decir, 600 puntos."
]
},
{
"t": "end",
"items": [
"En .tran 0 20m 0 10u los números son: tiempo inicial de guardado (0), tiempo final (20…",
"Regla: usar al menos 100–200 puntos por periodo de la señal más rápida, y simular…",
"Con .ac dec 100 1 1Meg : 100 puntos por década entre 1 Hz y 1 MHz, es decir, 600 puntos."
],
"d": 7,
"say": "Repasemos. En.tran 0 20m 0 10u los números son: tiempo inicial de guardado (0), tiempo final (20 ms), tiempo en que se empieza a guardar (0) y paso máximo (10 µs). Regla: usar al menos 100–200 puntos por periodo de la señal más rápida, y simular varios periodos hasta que el régimen sea estacionario. Con esto ya tienes lo importante de transitorio, barridos y tolerancias."
}
]
},
{
"id": "t5-5",
"tema": "T5",
"title": "Qué es una simulación SPICE",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Qué es una simulación SPICE",
"sub": "SPICE resuelve las ecuaciones del circuito (nudos, mallas y modelos de componentes) para obtener tensiones y corrientes.",
"d": 6,
"cap": "LTspice es una versión gratuita muy usada.",
"say": "Vamos con qué es una simulación SPICE. SPICE resuelve las ecuaciones del circuito (nudos, mallas y modelos de componentes) para obtener tensiones y corrientes. LTspice es una versión gratuita muy usada."
},
{
"t": "img",
"src": "reels-img/t5-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Modifica R y C: la frecuencia de corte y los −3 dB se mueven.",
"say": "Mira esta figura del tema. Modifica R y C: la frecuencia de corte y los −3 dB se mueven."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Operating point (.op): tensiones y corrientes en continua.",
"DC sweep (.dc): barrido de una fuente de continua.",
"AC analysis (.ac): respuesta en frecuencia (Bode).",
"Transient (.tran): respuesta en el tiempo."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, operating point (.op): tensiones y corrientes en continua. Después, DC sweep (.dc): barrido de una fuente de continua. Luego, AC analysis (.ac): respuesta en frecuencia (Bode). Y por último, transient (.tran): respuesta en el tiempo."
},
{
"t": "text",
"head": "Buenas prácticas",
"body": "Empieza con un circuito simple y valida cada etapa.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Empieza con un circuito simple y valida cada etapa. Usa modelos reales de componentes (con tolerancias y, si puedes, temperatura). Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"SPICE resuelve las ecuaciones del circuito (nudos, mallas y modelos de componentes)…",
"Operating point (.op): tensiones y corrientes en continua.",
"DC sweep (.dc): barrido de una fuente de continua."
],
"d": 7,
"say": "Repasemos. SPICE resuelve las ecuaciones del circuito (nudos, mallas y modelos de componentes) para obtener tensiones y corrientes. Operating point (.op): tensiones y corrientes en continua. Con esto ya tienes lo importante de qué es una simulación SPICE."
}
]
},
{
"id": "t5-7",
"tema": "T5",
"title": "Método paso a paso · Simulación con LTspice",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Método paso a paso · Simulación con LTspice",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Simulación con LTspice."
},
{
"t": "img",
"src": "reels-img/t5-7.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Dibuja el circuito y coloca la masa : es obligatoria.",
"Pon el valor AC 1 en la fuente si vas a hacer respuesta en frecuencia, y SINE(0 1 1k) si vas a…",
"Elige el análisis con el icono de la directiva ( .op ) o escribiéndolo como texto SPICE.",
"Simula y haz clic en el nodo para ver la tensión, o sobre el componente para ver la corriente…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, dibuja el circuito y coloca la masa : es obligatoria. Después, pon el valor AC 1 en la fuente si vas a hacer respuesta en frecuencia, y SINE(0 1 1k) si vas a hacer transitorio. Luego, elige el análisis con el icono de la directiva (.op ) o escribiéndolo como texto SPICE. Y por último, simula y haz clic en el nodo para ver la tensión, o sobre el componente para ver la corriente (el cursor cambia a una pinza)."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar la masa : error de matriz singular. Hacer .ac con una fuente sin valor AC: la salida sale plana a cero. Simular con componentes ideales y creer que así se comportará el circuito real. Nodos que parecen…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar la masa : error de matriz singular. Hacer.ac con una fuente sin valor AC: la salida sale plana a cero."
},
{
"t": "end",
"items": [
"Dibuja el circuito y coloca la masa : es obligatoria.",
"Pon el valor AC 1 en la fuente si vas a hacer respuesta en frecuencia, y SINE(0 1 1k)…",
"Elige el análisis con el icono de la directiva ( .op ) o escribiéndolo como texto SPICE."
],
"d": 7,
"say": "Repasemos. Dibuja el circuito y coloca la masa : es obligatoria. Pon el valor AC 1 en la fuente si vas a hacer respuesta en frecuencia, y SINE(0 1 1k) si vas a hacer transitorio. Con esto ya tienes lo importante de método paso a paso · Simulación con LTspice."
}
]
},
{
"id": "t6-1",
"tema": "T6",
"title": "Captura de esquemáticos y creación de…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Captura de esquemáticos y creación de componentes en 30 s",
"sub": "Objetivo: crear símbolos y librerías propias en DipTrace, capturar un esquema correcto y entender la relación entre…",
"d": 6,
"cap": "Objetivo: crear símbolos y librerías propias en DipTrace, capturar un esquema correcto y entender la relación entre símbolo, huella y netlist.",
"say": "En un minuto, lo esencial de captura de esquemáticos y creación de componentes. Objetivo: crear símbolos y librerías propias en DipTrace, capturar un esquema correcto y entender la relación entre símbolo, huella y netlist."
},
{
"t": "img",
"src": "reels-img/t6-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "El símbolo sirve para dibujar el esquema; la huella enlaza cada pin con su pad físico en la placa.",
"say": "Mira esta figura del tema. El símbolo sirve para dibujar el esquema; la huella enlaza cada pin con su pad físico en la placa."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El esquemático no es un dibujo: es una base de datos de conectividad . Lo que importa es la…",
"Cada componente tiene un símbolo (en la librería .eli ) y debe tener asociado un patrón o…",
"Al crear un símbolo hay que definir: forma, pines numerados según la hoja de características…",
"La rejilla importa: los pines deben caer en rejilla (típicamente 2,54 mm o 1,27 mm) para que…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, el esquemático no es un dibujo: es una base de datos de conectividad. Lo que importa es la netlist que genera, no cómo queda de bonito. Después, cada componente tiene un símbolo (en la librería.eli ) y debe tener asociado un patrón o huella (en la.lib ). Sin esa asociación no se puede pasar a la placa. Luego, al crear un símbolo hay que definir: forma, pines numerados según la hoja de características, tipo de cada pin (entrada, salida, alimentación, paso) y el nombre. Y por último, la rejilla importa: los pines deben caer en rejilla (típicamente 2,54 mm o 1,27 mm) para que los hilos se conecten."
},
{
"t": "end",
"items": [
"Objetivo: crear símbolos y librerías propias en DipTrace, capturar un esquema correcto…",
"El esquemático no es un dibujo: es una base de datos de conectividad . Lo que importa…",
"Cada componente tiene un símbolo (en la librería .eli ) y debe tener asociado un patrón…"
],
"d": 7,
"say": "Repasemos. Objetivo: crear símbolos y librerías propias en DipTrace, capturar un esquema correcto y entender la relación entre símbolo, huella y netlist. El esquemático no es un dibujo: es una base de datos de conectividad. Lo que importa es la netlist que genera, no cómo queda de bonito. Con esto ya tienes lo importante de captura de esquemáticos y creación de componentes."
}
]
},
{
"id": "t6-2",
"tema": "T6",
"title": "Símbolo y patrón: dos mitades de un componente",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Símbolo y patrón: dos mitades de un componente",
"sub": "Un componente en DipTrace tiene dos partes que se crean por separado y luego se enlazan.",
"d": 6,
"cap": "Un componente en DipTrace tiene dos partes que se crean por separado y luego se enlazan.",
"say": "Vamos con símbolo y patrón: dos mitades de un componente. Un componente en DipTrace tiene dos partes que se crean por separado y luego se enlazan. El símbolo (en la librería.eli ) es su dibujo en el esquema: la forma, los pines con su nombre y número y el tipo de pin."
},
{
"t": "img",
"src": "reels-img/t6-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "mapa",
"head": "Símbolo y patrón: dos mitades…",
"items": [
"Un componente en DipTrace tiene dos partes que se crean por separado y luego se…",
"El símbolo (en la librería .eli ) es su dibujo en el esquema: la forma, los…",
"El patrón o huella (en la librería .lib ) es lo que se ve en la placa: las…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un componente en DipTrace tiene dos partes que se crean por separado y luego se enlazan. La segunda: el símbolo (en la librería.eli ) es su dibujo en el esquema: la forma, los pines con su nombre y número y el tipo de pin. Y la tercera: el patrón o huella (en la librería.lib ) es lo que se ve en la placa: las pastillas (pads) y su distancia, el taladro y el contorno de serigrafía.",
"_head": "En pocas ideas",
"_items": [
"Un componente en DipTrace tiene dos partes que se crean por separado y luego se enlazan.",
"El símbolo (en la librería .eli ) es su dibujo en el esquema: la forma, los pines con su…",
"El patrón o huella (en la librería .lib ) es lo que se ve en la placa: las pastillas (pads) y…"
]
},
{
"t": "end",
"items": [
"Un componente en DipTrace tiene dos partes que se crean por separado y luego se enlazan.",
"El símbolo (en la librería .eli ) es su dibujo en el esquema: la forma, los pines con…",
"El patrón o huella (en la librería .lib ) es lo que se ve en la placa: las pastillas…"
],
"d": 7,
"say": "Repasemos. Un componente en DipTrace tiene dos partes que se crean por separado y luego se enlazan. El símbolo (en la librería.eli ) es su dibujo en el esquema: la forma, los pines con su nombre y número y el tipo de pin. Con esto ya tienes lo importante de símbolo y patrón: dos mitades de un componente."
}
]
},
{
"id": "t6-3",
"tema": "T6",
"title": "Pasos para crear un componente y comprobar el…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Pasos para crear un componente y comprobar el esquema",
"sub": "Receta de examen: Component Editor → componente nuevo → nombre y referencia (R, C, U, Q…) → dibujar la forma → añadir…",
"d": 6,
"cap": "Receta de examen: Component Editor → componente nuevo → nombre y referencia (R, C, U, Q…) → dibujar la forma → añadir pines (número, nombre, tipo) →…",
"say": "Vamos con pasos para crear un componente y comprobar el esquema. Receta de examen: Component Editor → componente nuevo → nombre y referencia (R, C, U, Q…) → dibujar la forma → añadir pines (número, nombre, tipo) → asignar el patrón → guardar en la librería indicada. El tipo de pin importa para el ERC : si una salida se une a otra salida, o un pin de alimentación se declara como entrada, la comprobación avisa."
},
{
"t": "img",
"src": "reels-img/t6-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Las etiquetas de red conectan puntos distantes y la comprobación de reglas eléctricas detecta errores antes de pasar a la placa.",
"say": "Mira esta figura del tema. Las etiquetas de red conectan puntos distantes y la comprobación de reglas eléctricas detecta errores antes de pasar a la placa."
},
{
"t": "mapa",
"head": "Pasos para crear un componente…",
"items": [
"Receta de examen: Component Editor → componente nuevo → nombre y referencia (R…",
"El tipo de pin importa para el ERC : si una salida se une a otra salida, o un…",
"Antes de pasar a placa se ejecutan el ERC y la comprobación de netlist; luego…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: receta de examen: Component Editor → componente nuevo → nombre y referencia (R, C, U, Q…) → dibujar la forma → añadir pines (número, nombre, tipo) → asignar el patrón → guardar en la librería indicada. La segunda: el tipo de pin importa para el ERC : si una salida se une a otra salida, o un pin de alimentación se declara como entrada, la comprobación avisa. Y la tercera: antes de pasar a placa se ejecutan el ERC y la comprobación de netlist; luego Convert to PCB.",
"_head": "En pocas ideas",
"_items": [
"Receta de examen: Component Editor → componente nuevo → nombre y referencia (R, C, U, Q…) →…",
"El tipo de pin importa para el ERC : si una salida se une a otra salida, o un pin de…",
"Antes de pasar a placa se ejecutan el ERC y la comprobación de netlist; luego Convert to PCB ."
]
},
{
"t": "end",
"items": [
"Receta de examen: Component Editor → componente nuevo → nombre y referencia (R, C, U…",
"El tipo de pin importa para el ERC : si una salida se une a otra salida, o un pin de…",
"Antes de pasar a placa se ejecutan el ERC y la comprobación de netlist; luego Convert…"
],
"d": 7,
"say": "Repasemos. El tipo de pin importa para el ERC : si una salida se une a otra salida, o un pin de alimentación se declara como entrada, la comprobación avisa. Antes de pasar a placa se ejecutan el ERC y la comprobación de netlist; luego Convert to PCB. Con esto ya tienes lo importante de pasos para crear un componente y comprobar el esquema."
}
]
},
{
"id": "t6-5",
"tema": "T6",
"title": "Esquemático y símbolo",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Esquemático y símbolo",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con esquemático y símbolo."
},
{
"t": "img",
"src": "reels-img/t6-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Cambia el tipo de encapsulado y observa cómo se reparten los pines y las pastillas.",
"say": "Mira esta figura del tema. Cambia el tipo de encapsulado y observa cómo se reparten los pines y las pastillas."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Esquemático: la conexión lógica entre componentes.",
"Símbolo: la representación gráfica de un componente, con sus pines.",
"Huella (footprint): las dimensiones físicas de los pads sobre la placa. Son cosas distintas…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, esquemático: la conexión lógica entre componentes. Después, símbolo: la representación gráfica de un componente, con sus pines. Y por último, huella (footprint): las dimensiones físicas de los pads sobre la placa. Son cosas distintas: el símbolo no determina el encapsulado."
},
{
"t": "text",
"head": "Crear un componente nuevo",
"body": "Dibuja el símbolo con los pines en la cuadrícula.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Dibuja el símbolo con los pines en la cuadrícula. Asigna a cada pin su número y nombre según la hoja de datos. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Si la huella no coincide con el encapsulado real, la placa no se puede montar. Comprueba la hoja de datos del fabricante.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Si la huella no coincide con el encapsulado real, la placa no se puede montar. Comprueba la hoja de datos del fabricante."
},
{
"t": "end",
"items": [
"Esquemático: la conexión lógica entre componentes.",
"Símbolo: la representación gráfica de un componente, con sus pines.",
"Huella (footprint): las dimensiones físicas de los pads sobre la placa. Son cosas…"
],
"d": 7,
"say": "Repasemos. Esquemático: la conexión lógica entre componentes. Símbolo: la representación gráfica de un componente, con sus pines. Con esto ya tienes lo importante de esquemático y símbolo."
}
]
},
{
"id": "t6-7",
"tema": "T6",
"title": "Método paso a paso · Captura de esquemáticos y…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Método paso a paso · Captura de esquemáticos y…",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Captura de esquemáticos y…."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Busca la hoja de características y localiza el diagrama de pines y el encapsulado.",
"Crea el símbolo agrupando los pines por función (entradas a la izquierda, salidas a la…",
"Numera los pines exactamente como en la hoja: es lo que une el símbolo con la huella.",
"Asigna el patrón y comprueba la correspondencia pin a pad."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, busca la hoja de características y localiza el diagrama de pines y el encapsulado. Después, crea el símbolo agrupando los pines por función (entradas a la izquierda, salidas a la derecha, alimentación arriba y masa abajo), no por su posición física en el chip. Luego, numera los pines exactamente como en la hoja: es lo que une el símbolo con la huella. Y por último, asigna el patrón y comprueba la correspondencia pin a pad."
},
{
"t": "text",
"head": "Cuidado",
"body": "Numerar mal los pines : el esquema funciona, pero la placa queda cruzada. Es el error más caro, porque se descubre con la placa fabricada. Colocar pines fuera de rejilla: los hilos no se conectan aunque…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Numerar mal los pines : el esquema funciona, pero la placa queda cruzada. Es el error más caro, porque se descubre con la placa fabricada."
},
{
"t": "end",
"items": [
"Busca la hoja de características y localiza el diagrama de pines y el encapsulado.",
"Crea el símbolo agrupando los pines por función (entradas a la izquierda, salidas a la…",
"Numera los pines exactamente como en la hoja: es lo que une el símbolo con la huella."
],
"d": 7,
"say": "Repasemos. Busca la hoja de características y localiza el diagrama de pines y el encapsulado. Crea el símbolo agrupando los pines por función (entradas a la izquierda, salidas a la derecha, alimentación arriba y masa abajo), no por su posición física en el chip. Con esto ya tienes lo importante de método paso a paso · Captura de esquemáticos y…."
}
]
},
{
"id": "t7-1",
"tema": "T7",
"title": "Componentes SMD y encapsulados en 30 s",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Componentes SMD y encapsulados en 30 s",
"sub": "Objetivo: conocer los tamaños y códigos de los componentes de montaje superficial, sus ventajas frente al through-hole…",
"d": 6,
"cap": "Objetivo: conocer los tamaños y códigos de los componentes de montaje superficial, sus ventajas frente al through-hole y lo que implican para el…",
"say": "En un minuto, lo esencial de componentes SMD y encapsulados. Objetivo: conocer los tamaños y códigos de los componentes de montaje superficial, sus ventajas frente al through-hole y lo que implican para el diseño y el montaje de la placa."
},
{
"t": "img",
"src": "reels-img/t7-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "El código de cuatro cifras indica largo y ancho en centésimas de pulgada; elegir tamaño es compromiso entre densidad y facilidad de montaje.",
"say": "Mira esta figura del tema. El código de cuatro cifras indica largo y ancho en centésimas de pulgada; elegir tamaño es compromiso entre densidad y facilidad de montaje."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El SMD (Surface Mounting Device) se suelda sobre la superficie del cobre, sin atravesar la…",
"El código de tamaño son las dimensiones en centésimas de pulgada: 0805 = 0,08 × 0,05 pulgadas…",
"Los tamaños habituales van del 0402 (1,0 × 0,5 mm, 1/16 W) al 2512 (6,3 × 3,2 mm, 1 W). Menor…",
"Las ventajas no son sólo de espacio: el SMD tiene mucha menos inductancia parásita , lo que…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, el SMD (Surface Mounting Device) se suelda sobre la superficie del cobre, sin atravesar la placa. Permite montaje automático y componentes mucho más pequeños. Después, el código de tamaño son las dimensiones en centésimas de pulgada: 0805 = 0,08 × 0,05 pulgadas = 2,0 × 1,25 mm. Luego, los tamaños habituales van del 0402 (1,0 × 0,5 mm, 1/16 W) al 2512 (6,3 × 3,2 mm, 1 W). Menor tamaño = menos potencia disipable. Y por último, las ventajas no son sólo de espacio: el SMD tiene mucha menos inductancia parásita, lo que importa en alta frecuencia y en los condensadores de desacoplo."
},
{
"t": "end",
"items": [
"Objetivo: conocer los tamaños y códigos de los componentes de montaje superficial, sus…",
"El SMD (Surface Mounting Device) se suelda sobre la superficie del cobre, sin atravesar…",
"El código de tamaño son las dimensiones en centésimas de pulgada: 0805 = 0,08 × 0,05…"
],
"d": 7,
"say": "Repasemos. Objetivo: conocer los tamaños y códigos de los componentes de montaje superficial, sus ventajas frente al through-hole y lo que implican para el diseño y el montaje de la placa. El SMD (Surface Mounting Device) se suelda sobre la superficie del cobre, sin atravesar la placa. Permite montaje automático y componentes mucho más pequeños. Con esto ya tienes lo importante de componentes SMD y encapsulados."
}
]
},
{
"id": "t7-2",
"tema": "T7",
"title": "Los códigos de los componentes SMD",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Los códigos de los componentes SMD",
"sub": "En SMD no hay espacio para bandas de colores: se imprime un código numérico.",
"d": 6,
"cap": "En SMD no hay espacio para bandas de colores: se imprime un código numérico.",
"say": "Vamos con los códigos de los componentes SMD. En SMD no hay espacio para bandas de colores: se imprime un código numérico. En resistencias de 3 cifras, las dos primeras son significativas y la tercera es el número de ceros: 473 = 47 × 10³ = 47 kΩ."
},
{
"t": "img",
"src": "reels-img/t7-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "mapa",
"head": "Los códigos de los componentes…",
"items": [
"En SMD no hay espacio para bandas de colores: se imprime un código numérico.",
"En resistencias de 3 cifras , las dos primeras son significativas y la tercera…",
"Si aparece la letra R, es la coma: 4R7 = 4,7 Ω ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: en SMD no hay espacio para bandas de colores: se imprime un código numérico. La segunda: en resistencias de 3 cifras, las dos primeras son significativas y la tercera es el número de ceros: 473 = 47 × 10³ = 47 kΩ. Y la tercera: si aparece la letra R, es la coma: 4R7 = 4,7 Ω.",
"_head": "En pocas ideas",
"_items": [
"En SMD no hay espacio para bandas de colores: se imprime un código numérico.",
"En resistencias de 3 cifras , las dos primeras son significativas y la tercera es el número de…",
"Si aparece la letra R, es la coma: 4R7 = 4,7 Ω ."
]
},
{
"t": "end",
"items": [
"En SMD no hay espacio para bandas de colores: se imprime un código numérico.",
"En resistencias de 3 cifras , las dos primeras son significativas y la tercera es el…",
"Si aparece la letra R, es la coma: 4R7 = 4,7 Ω ."
],
"d": 7,
"say": "Repasemos. En SMD no hay espacio para bandas de colores: se imprime un código numérico. En resistencias de 3 cifras, las dos primeras son significativas y la tercera es el número de ceros: 473 = 47 × 10³ = 47 kΩ. Con esto ya tienes lo importante de los códigos de los componentes SMD."
}
]
},
{
"id": "t7-3",
"tema": "T7",
"title": "Tamaño, potencia y proceso de soldadura",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Tamaño, potencia y proceso de soldadura",
"sub": "El tamaño del encapsulado fija también la potencia : 0402 → 1/16 W; 0603 → 0,1 W; 0805 → 1/8 W; 1206 → 1/4 W; 2512 → 1…",
"d": 6,
"cap": "El tamaño del encapsulado fija también la potencia : 0402 → 1/16 W; 0603 → 0,1 W; 0805 → 1/8 W; 1206 → 1/4 W; 2512 → 1 W.",
"say": "Vamos con tamaño, potencia y proceso de soldadura. El tamaño del encapsulado fija también la potencia : 0402 → 1/16 W; 0603 → 0,1 W; 0805 → 1/8 W; 1206 → 1/4 W; 2512 → 1 W. Para elegirlo: calcula P=V^{2}/R y deja un margen del 50 % o más."
},
{
"t": "img",
"src": "reels-img/t7-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Cambia el valor y el tamaño: se calcula el código impreso y la potencia máxima.",
"say": "Mira esta figura del tema. Cambia el valor y el tamaño: se calcula el código impreso y la potencia máxima."
},
{
"t": "mapa",
"head": "Tamaño, potencia y proceso de…",
"items": [
"El tamaño del encapsulado fija también la potencia : 0402 → 1/16 W; 0603 → 0,1…",
"Para elegirlo: calcula P=V^{2}/R y deja un margen del 50 % o más.",
"Los integrados vienen en SOT-23 (transistores), SOT-223 y DPAK (reguladores con…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el tamaño del encapsulado fija también la potencia : 0402 → 1/16 W; 0603 → 0,1 W; 0805 → 1/8 W; 1206 → 1/4 W; 2512 → 1 W. La segunda: para elegirlo: calcula P=V^{2}/R y deja un margen del 50 % o más. Y la tercera: los integrados vienen en SOT-23 (transistores), SOT-223 y DPAK (reguladores con pastilla térmica), SOIC, TSSOP, QFP, QFN y BGA; y sus equivalentes en agujero pasante son DIP, TO-92, TO-220 y TO-3.",
"_head": "En pocas ideas",
"_items": [
"El tamaño del encapsulado fija también la potencia : 0402 → 1/16 W; 0603 → 0,1 W; 0805 → 1/8…",
"Para elegirlo: calcula P=V^{2}/R y deja un margen del 50 % o más.",
"Los integrados vienen en SOT-23 (transistores), SOT-223 y DPAK (reguladores con pastilla…"
]
},
{
"t": "end",
"items": [
"El tamaño del encapsulado fija también la potencia : 0402 → 1/16 W; 0603 → 0,1 W; 0805…",
"Para elegirlo: calcula P=V^{2}/R y deja un margen del 50 % o más.",
"Los integrados vienen en SOT-23 (transistores), SOT-223 y DPAK (reguladores con…"
],
"d": 7,
"say": "Repasemos. El tamaño del encapsulado fija también la potencia : 0402 → 1/16 W; 0603 → 0,1 W; 0805 → 1/8 W; 1206 → 1/4 W; 2512 → 1 W. Para elegirlo: calcula P=V^{2}/R y deja un margen del 50 % o más. Con esto ya tienes lo importante de tamaño, potencia y proceso de soldadura."
}
]
},
{
"id": "t7-5",
"tema": "T7",
"title": "Componentes de montaje superficial",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Componentes de montaje superficial",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con componentes de montaje superficial."
},
{
"t": "img",
"src": "reels-img/t7-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Cada familia sirve a un tipo de componente; los QFN y BGA ocultan los contactos bajo el cuerpo y obligan a un montaje más cuidadoso.",
"say": "Mira esta figura del tema. Cada familia sirve a un tipo de componente; los QFN y BGA ocultan los contactos bajo el cuerpo y obligan a un montaje más cuidadoso."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"SMD : se sueldan sobre la cara de la placa, sin agujeros. Ocupan menos y permiten montaje…",
"Códigos de tamaño : 0603 significa 0,06 × 0,03 pulgadas (1,6 × 0,8 mm). Cuanto menor el…",
"Encapsulados como SOT-23 (transistores), SOIC (circuitos integrados) o QFN (con pads por…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, SMD : se sueldan sobre la cara de la placa, sin agujeros. Ocupan menos y permiten montaje automático. Después, códigos de tamaño : 0603 significa 0,06 × 0,03 pulgadas (1,6 × 0,8 mm). Cuanto menor el número, más pequeño el componente. Y por último, encapsulados como SOT-23 (transistores), SOIC (circuitos integrados) o QFN (con pads por debajo)."
},
{
"t": "end",
"items": [
"SMD : se sueldan sobre la cara de la placa, sin agujeros. Ocupan menos y permiten…",
"Códigos de tamaño : 0603 significa 0,06 × 0,03 pulgadas (1,6 × 0,8 mm). Cuanto menor el…",
"Encapsulados como SOT-23 (transistores), SOIC (circuitos integrados) o QFN (con pads…"
],
"d": 7,
"say": "Repasemos. SMD : se sueldan sobre la cara de la placa, sin agujeros. Ocupan menos y permiten montaje automático. Códigos de tamaño : 0603 significa 0,06 × 0,03 pulgadas (1,6 × 0,8 mm). Cuanto menor el número, más pequeño el componente. Con esto ya tienes lo importante de componentes de montaje superficial."
}
]
},
{
"id": "t7-6",
"tema": "T7",
"title": "Soldadura y montaje",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Soldadura y montaje",
"sub": "La soldadura en horno de refusión usa pasta de soldadura sobre los pads, colocación automática y calentamiento…",
"d": 6,
"cap": "La soldadura en horno de refusión usa pasta de soldadura sobre los pads, colocación automática y calentamiento controlado.",
"say": "Vamos con soldadura y montaje. La soldadura en horno de refusión usa pasta de soldadura sobre los pads, colocación automática y calentamiento controlado. Para prototipo a mano, se usa soldador con punta fina y flujo."
},
{
"t": "mapa",
"head": "Soldadura y montaje",
"items": [
"La soldadura en horno de refusión usa pasta de soldadura sobre los pads…",
"Para prototipo a mano, se usa soldador con punta fina y flujo."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la soldadura en horno de refusión usa pasta de soldadura sobre los pads, colocación automática y calentamiento controlado. La segunda: para prototipo a mano, se usa soldador con punta fina y flujo.",
"_head": "En pocas ideas",
"_items": [
"La soldadura en horno de refusión usa pasta de soldadura sobre los pads, colocación automática…",
"Para prototipo a mano, se usa soldador con punta fina y flujo."
]
},
{
"t": "text",
"head": "Cuidado",
"body": "Un componente con tolerancia de temperatura o de humedad (MSL) debe almacenarse y hornearse según su nivel. Si no, el encapsulado puede agrietarse en el horno.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Un componente con tolerancia de temperatura o de humedad (MSL) debe almacenarse y hornearse según su nivel. Si no, el encapsulado puede agrietarse en el horno."
},
{
"t": "end",
"items": [
"La soldadura en horno de refusión usa pasta de soldadura sobre los pads, colocación…",
"Para prototipo a mano, se usa soldador con punta fina y flujo."
],
"d": 7,
"say": "Repasemos. La soldadura en horno de refusión usa pasta de soldadura sobre los pads, colocación automática y calentamiento controlado. Para prototipo a mano, se usa soldador con punta fina y flujo. Con esto ya tienes lo importante de soldadura y montaje."
}
]
},
{
"id": "t7-8",
"tema": "T7",
"title": "Método paso a paso · Componentes SMD y…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Método paso a paso · Componentes SMD y encapsulados",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Componentes SMD y encapsulados."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Elige el tamaño por tres criterios : potencia a disipar, espacio disponible y si la placa se…",
"Para prototipos soldados a mano, no bajes de 0603 ; el 0805 es el tamaño cómodo.",
"Comprueba la potencia : una 0805 de 1/8 W a 100 Ω sólo admite 35 mA.",
"Para desacoplo, usa el encapsulado más pequeño posible y colócalo lo más cerca que puedas del…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, elige el tamaño por tres criterios : potencia a disipar, espacio disponible y si la placa se va a soldar a mano o en horno. Después, para prototipos soldados a mano, no bajes de 0603; el 0805 es el tamaño cómodo. Luego, comprueba la potencia : una 0805 de 1/8 W a 100 Ω sólo admite 35 mA. Y por último, para desacoplo, usa el encapsulado más pequeño posible y colócalo lo más cerca que puedas del pin de alimentación: ahí lo que manda es la inductancia del bucle."
},
{
"t": "text",
"head": "Cuidado",
"body": "Elegir 0402 en un prototipo que hay que soldar a mano. Olvidar la potencia del encapsulado: una resistencia de 0805 en una fuente de alimentación puede quemarse. Confundir el código de tamaño en pulgadas con…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Elegir 0402 en un prototipo que hay que soldar a mano. Olvidar la potencia del encapsulado: una resistencia de 0805 en una fuente de alimentación puede quemarse."
},
{
"t": "end",
"items": [
"Elige el tamaño por tres criterios : potencia a disipar, espacio disponible y si la…",
"Para prototipos soldados a mano, no bajes de 0603 ; el 0805 es el tamaño cómodo.",
"Comprueba la potencia : una 0805 de 1/8 W a 100 Ω sólo admite 35 mA."
],
"d": 7,
"say": "Repasemos. Elige el tamaño por tres criterios : potencia a disipar, espacio disponible y si la placa se va a soldar a mano o en horno. Para prototipos soldados a mano, no bajes de 0603; el 0805 es el tamaño cómodo. Con esto ya tienes lo importante de método paso a paso · Componentes SMD y encapsulados."
}
]
},
{
"id": "t8-1",
"tema": "T8",
"title": "Filtros pasivos y activos en 30 s",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Filtros pasivos y activos en 30 s",
"sub": "Objetivo: diseñar filtros RC pasivos y filtros activos con operacionales: frecuencia de corte, orden, factor Q y…",
"d": 6,
"cap": "Objetivo: diseñar filtros RC pasivos y filtros activos con operacionales: frecuencia de corte, orden, factor Q y lectura del diagrama de Bode.",
"say": "En un minuto, lo esencial de filtros pasivos y activos. Objetivo: diseñar filtros RC pasivos y filtros activos con operacionales: frecuencia de corte, orden, factor Q y lectura del diagrama de Bode."
},
{
"t": "img",
"src": "reels-img/t8-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "La frecuencia de corte depende del producto R·C; por encima de ella la salida cae 20 dB por década.",
"say": "Mira esta figura del tema. La frecuencia de corte depende del producto R·C; por encima de ella la salida cae 20 dB por década."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un filtro pasivo RC de primer orden es la base: una resistencia y un condensador, frecuencia…",
"En f_{c} la amplitud cae a 1/√2=0,707 ( −3 dB ) y la fase es de ∓45° . Esos dos números…",
"Encadenar filtros pasivos no funciona bien: cada etapa carga a la anterior y la frecuencia de…",
"Un filtro activo con operacional aísla las etapas, permite ganancia y, sobre todo, permite…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un filtro pasivo RC de primer orden es la base: una resistencia y un condensador, frecuencia de corte f_{c}=1/(2π RC) y caída de 20 dB por década. Después, en f_{c} la amplitud cae a 1/√2=0,707 ( −3 dB ) y la fase es de ∓45°. Esos dos números identifican el corte en cualquier gráfica. Luego, encadenar filtros pasivos no funciona bien: cada etapa carga a la anterior y la frecuencia de corte se desplaza. Por eso aparecen los activos. Y por último, un filtro activo con operacional aísla las etapas, permite ganancia y, sobre todo, permite elegir el factor Q, que decide la forma de la respuesta cerca del corte."
},
{
"t": "end",
"items": [
"Objetivo: diseñar filtros RC pasivos y filtros activos con operacionales: frecuencia de…",
"Un filtro pasivo RC de primer orden es la base: una resistencia y un condensador…",
"En f_{c} la amplitud cae a 1/√2=0,707 ( −3 dB ) y la fase es de ∓45° . Esos dos números…"
],
"d": 7,
"say": "Repasemos. Objetivo: diseñar filtros RC pasivos y filtros activos con operacionales: frecuencia de corte, orden, factor Q y lectura del diagrama de Bode. Un filtro pasivo RC de primer orden es la base: una resistencia y un condensador, frecuencia de corte f_{c}=1/(2π RC) y caída de 20 dB por década. Con esto ya tienes lo importante de filtros pasivos y activos."
}
]
},
{
"id": "t8-2",
"tema": "T8",
"title": "Un filtro es un divisor de tensión que depende…",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Un filtro es un divisor de tensión que depende de la…",
"sub": "El filtro RC paso bajo es un divisor con un condensador: a baja frecuencia el condensador es un circuito abierto y todo…",
"d": 6,
"cap": "El filtro RC paso bajo es un divisor con un condensador: a baja frecuencia el condensador es un circuito abierto y todo pasa; a alta es un…",
"say": "Vamos con un filtro es un divisor de tensión que depende de la frecuencia. El filtro RC paso bajo es un divisor con un condensador: a baja frecuencia el condensador es un circuito abierto y todo pasa; a alta es un cortocircuito y no pasa nada. La frecuencia donde pasa justo el 70,7 % (−3 dB) es f_{c}=1/(2π RC)."
},
{
"t": "img",
"src": "reels-img/t8-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Sube K: el pico de resonancia aumenta y, cerca de 3, el filtro se vuelve inestable.",
"say": "Mira esta figura del tema. Sube K: el pico de resonancia aumenta y, cerca de 3, el filtro se vuelve inestable."
},
{
"t": "mapa",
"head": "Un filtro es un divisor de…",
"items": [
"El filtro RC paso bajo es un divisor con un condensador: a baja frecuencia el…",
"La frecuencia donde pasa justo el 70,7 % (−3 dB) es f_{c}=1/(2π RC).",
"A partir de ahí, la ganancia cae 20 dB por década (la señal se divide por 10…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el filtro RC paso bajo es un divisor con un condensador: a baja frecuencia el condensador es un circuito abierto y todo pasa; a alta es un cortocircuito y no pasa nada. La segunda: la frecuencia donde pasa justo el 70,7 % (−3 dB) es f_{c}=1/(2π RC). Y la tercera: A partir de ahí, la ganancia cae 20 dB por década (la señal se divide por 10 cada vez que la frecuencia se multiplica por 10), y la fase llega a −90°; en f_{c} vale −45°.",
"_head": "En pocas ideas",
"_items": [
"El filtro RC paso bajo es un divisor con un condensador: a baja frecuencia el condensador es…",
"La frecuencia donde pasa justo el 70,7 % (−3 dB) es f_{c}=1/(2π RC).",
"A partir de ahí, la ganancia cae 20 dB por década (la señal se divide por 10 cada vez que la…"
]
},
{
"t": "end",
"items": [
"El filtro RC paso bajo es un divisor con un condensador: a baja frecuencia el…",
"La frecuencia donde pasa justo el 70,7 % (−3 dB) es f_{c}=1/(2π RC).",
"A partir de ahí, la ganancia cae 20 dB por década (la señal se divide por 10 cada vez…"
],
"d": 7,
"say": "Repasemos. El filtro RC paso bajo es un divisor con un condensador: a baja frecuencia el condensador es un circuito abierto y todo pasa; a alta es un cortocircuito y no pasa nada. La frecuencia donde pasa justo el 70,7 % (−3 dB) es f_{c}=1/(2π RC). Con esto ya tienes lo importante de un filtro es un divisor de tensión que depende de la frecuencia."
}
]
},
{
"id": "t8-3",
"tema": "T8",
"title": "Filtros activos: Sallen-Key y el factor Q",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Filtros activos: Sallen-Key y el factor Q",
"sub": "Un filtro pasivo RC no puede dar una caída más rápida que 20 dB/déc sin cargar la etapa anterior.",
"d": 6,
"cap": "Un filtro pasivo RC no puede dar una caída más rápida que 20 dB/déc sin cargar la etapa anterior.",
"say": "Vamos con filtros activos: Sallen-Key y el factor Q. Un filtro pasivo RC no puede dar una caída más rápida que 20 dB/déc sin cargar la etapa anterior. Con un amplificador operacional se encadenan etapas de segundo orden (40 dB/déc)."
},
{
"t": "mapa",
"head": "Filtros activos: Sallen-Key y…",
"items": [
"Un filtro pasivo RC no puede dar una caída más rápida que 20 dB/déc sin cargar…",
"Con un amplificador operacional se encadenan etapas de segundo orden (40…",
"El Sallen-Key con R y C iguales tiene f_{0}=1/(2π RC) y Q=1/(3-K), siendo…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un filtro pasivo RC no puede dar una caída más rápida que 20 dB/déc sin cargar la etapa anterior. La segunda: con un amplificador operacional se encadenan etapas de segundo orden (40 dB/déc). Y la tercera: el Sallen-Key con R y C iguales tiene f_{0}=1/(2π RC) y Q=1/(3-K), siendo K=1+R_{b}/R_{a} la ganancia del amplificador.",
"_head": "En pocas ideas",
"_items": [
"Un filtro pasivo RC no puede dar una caída más rápida que 20 dB/déc sin cargar la etapa…",
"Con un amplificador operacional se encadenan etapas de segundo orden (40 dB/déc).",
"El Sallen-Key con R y C iguales tiene f_{0}=1/(2π RC) y Q=1/(3-K), siendo K=1+R_{b}/R_{a} la…"
]
},
{
"t": "end",
"items": [
"Un filtro pasivo RC no puede dar una caída más rápida que 20 dB/déc sin cargar la etapa…",
"Con un amplificador operacional se encadenan etapas de segundo orden (40 dB/déc).",
"El Sallen-Key con R y C iguales tiene f_{0}=1/(2π RC) y Q=1/(3-K), siendo…"
],
"d": 7,
"say": "Repasemos. Un filtro pasivo RC no puede dar una caída más rápida que 20 dB/déc sin cargar la etapa anterior. Con un amplificador operacional se encadenan etapas de segundo orden (40 dB/déc). Con esto ya tienes lo importante de filtros activos: Sallen-Key y el factor Q."
}
]
},
{
"id": "t8-5",
"tema": "T8",
"title": "Filtro pasivo: RC",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Filtro pasivo: RC",
"sub": "Un filtro pasivo usa solo resistencias, condensadores y bobinas.",
"d": 6,
"cap": "La frecuencia de corte marca el paso entre frecuencias que pasan y las que se atenúan.",
"say": "Vamos con filtro pasivo: RC. Un filtro pasivo usa solo resistencias, condensadores y bobinas. La frecuencia de corte marca el paso entre frecuencias que pasan y las que se atenúan."
},
{
"t": "img",
"src": "reels-img/t8-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Según qué banda de frecuencias se quiera conservar, el filtro es de paso bajo, alto, banda o de rechazo.",
"say": "Mira esta figura del tema. Según qué banda de frecuencias se quiera conservar, el filtro es de paso bajo, alto, banda o de rechazo."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"f_c=\\frac{1}{2\\pi\\sqrt{R_1R_2C_1C_2}}\\quad\\text{(paso bajo, ganancia unidad)}",
"f_c=\\frac{1}{2\\pi RC}"
],
"alt": "f_{c}=1/(2π√(R_{1}R_{2}C_{1}C_{2})) (paso bajo, ganancia…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que f_{c}=1/(2π√(R_{1}R_{2}C_{1}C_{2})) (paso bajo, ganancia unidad). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Paso bajo: R en serie, C a masa. Paso alto: C en serie, R a masa.",
"A la frecuencia de corte, la señal se atenúa 3 dB (1/√2)."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, paso bajo: R en serie, C a masa. Paso alto: C en serie, R a masa. Y por último, A la frecuencia de corte, la señal se atenúa 3 dB (1/√2)."
},
{
"t": "text",
"head": "Filtro activo: Sallen-Key",
"body": "Con un amplificador operacional se consiguen filtros de orden más alto sin bobinas, con ganancia controlada.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Con un amplificador operacional se consiguen filtros de orden más alto sin bobinas, con ganancia controlada. Cuidado. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"f_{c}=1/(2π√(R_{1}R_{2}C_{1}C_{2})) (paso bajo, ganancia unidad)",
"Un filtro pasivo usa solo resistencias, condensadores y bobinas.",
"Paso bajo: R en serie, C a masa. Paso alto: C en serie, R a masa."
],
"d": 7,
"say": "Repasemos. Un filtro pasivo usa solo resistencias, condensadores y bobinas. Paso bajo: R en serie, C a masa. Paso alto: C en serie, R a masa. Con esto ya tienes lo importante de filtro pasivo: RC."
}
]
},
{
"id": "t8-7",
"tema": "T8",
"title": "Método paso a paso · Filtros pasivos y activos",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Método paso a paso · Filtros pasivos y activos",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Filtros pasivos y activos."
},
{
"t": "img",
"src": "reels-img/t8-7.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Determina qué tipo de filtro necesitas y la frecuencia de corte .",
"Elige primero el condensador (los valores comerciales son más escasos) y despeja R=1/(2π…",
"Redondea R al valor E12/E24 más próximo y recalcula la f_{c} real.",
"Si hace falta más pendiente, encadena etapas activas (no pasivas) y reparte el orden."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, determina qué tipo de filtro necesitas y la frecuencia de corte. Después, elige primero el condensador (los valores comerciales son más escasos) y despeja R=1/(2π f_{c}C). Luego, redondea R al valor E12/E24 más próximo y recalcula la f_{c} real. Y por último, si hace falta más pendiente, encadena etapas activas (no pasivas) y reparte el orden."
},
{
"t": "text",
"head": "Cuidado",
"body": "Encadenar dos RC pasivos y suponer que la f_{c} no cambia: sí cambia , por el efecto de carga. Olvidar el 2π: f_{c}=1/(2π RC), no 1/(RC) (eso es la pulsación). Confundir −3 dB con la mitad de la amplitud: −3…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Encadenar dos RC pasivos y suponer que la f_{c} no cambia: sí cambia, por el efecto de carga. Olvidar el 2π: f_{c}=1/(2π RC), no 1/(RC) (eso es la pulsación)."
},
{
"t": "end",
"items": [
"Determina qué tipo de filtro necesitas y la frecuencia de corte .",
"Elige primero el condensador (los valores comerciales son más escasos) y despeja…",
"Redondea R al valor E12/E24 más próximo y recalcula la f_{c} real."
],
"d": 7,
"say": "Repasemos. Determina qué tipo de filtro necesitas y la frecuencia de corte. Elige primero el condensador (los valores comerciales son más escasos) y despeja R=1/(2π f_{c}C). Con esto ya tienes lo importante de método paso a paso · Filtros pasivos y activos."
}
]
},
{
"id": "t9-1",
"tema": "T9",
"title": "Diseño de la PCB: colocación y ruteo en 30 s",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Diseño de la PCB: colocación y ruteo en 30 s",
"sub": "Objetivo: colocar los componentes y rutear la placa con criterio: anchos de pista según corriente, separaciones según…",
"d": 6,
"cap": "Objetivo: colocar los componentes y rutear la placa con criterio: anchos de pista según corriente, separaciones según tensión, planos de masa, vías y…",
"say": "En un minuto, lo esencial de diseño de la PCB: colocación y ruteo. Objetivo: colocar los componentes y rutear la placa con criterio: anchos de pista según corriente, separaciones según tensión, planos de masa, vías y reglas de diseño."
},
{
"t": "img",
"src": "reels-img/t9-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Se sitúan los componentes por bloques funcionales y luego se unen con pistas; las vías permiten cambiar de capa cuando hace falta.",
"say": "Mira esta figura del tema. Se sitúan los componentes por bloques funcionales y luego se unen con pistas; las vías permiten cambiar de capa cuando hace falta."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La colocación decide el resultado. Un buen reparto hace que el ruteo salga casi solo; uno malo…",
"Orden de colocación: primero lo que tiene posición obligada (conectores, pulsadores…",
"Los condensadores de desacoplo van pegados al pin de alimentación del integrado, con el camino…",
"El ancho de pista se calcula por corriente (norma IPC-2221) y la separación por tensión. No…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la colocación decide el resultado. Un buen reparto hace que el ruteo salga casi solo; uno malo obliga a rodeos que alargan pistas, trocean planos y generan ruido. Después, orden de colocación: primero lo que tiene posición obligada (conectores, pulsadores, indicadores), luego los componentes de potencia y por último la señal, agrupada por bloques funcionales siguiendo el esquema. Luego, los condensadores de desacoplo van pegados al pin de alimentación del integrado, con el camino a masa lo más corto posible. Y por último, el ancho de pista se calcula por corriente (norma IPC-2221) y la separación por tensión. No son cifras negociables: son seguridad."
},
{
"t": "end",
"items": [
"Objetivo: colocar los componentes y rutear la placa con criterio: anchos de pista según…",
"La colocación decide el resultado. Un buen reparto hace que el ruteo salga casi solo…",
"Orden de colocación: primero lo que tiene posición obligada (conectores, pulsadores…"
],
"d": 7,
"say": "Repasemos. Objetivo: colocar los componentes y rutear la placa con criterio: anchos de pista según corriente, separaciones según tensión, planos de masa, vías y reglas de diseño. La colocación decide el resultado. Un buen reparto hace que el ruteo salga casi solo; uno malo obliga a rodeos que alargan pistas, trocean planos y generan ruido. Con esto ya tienes lo importante de diseño de la PCB: colocación y ruteo."
}
]
},
{
"id": "t9-2",
"tema": "T9",
"title": "Cuatro reglas que gobiernan una pista",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Cuatro reglas que gobiernan una pista",
"sub": "Una pista de cobre es un conductor y obedece cuatro límites, que hay que respetar a la vez: (1) la corriente la…",
"d": 6,
"cap": "Una pista de cobre es un conductor y obedece cuatro límites, que hay que respetar a la vez: (1) la corriente la calienta: más corriente exige más…",
"say": "Vamos con cuatro reglas que gobiernan una pista. Una pista de cobre es un conductor y obedece cuatro límites, que hay que respetar a la vez: (1) la corriente la calienta: más corriente exige más sección (ancho×espesor); (2) su resistencia R=ρ L/(wt) provoca caída de tensión (criterio: < 3 % en alimentación); (3) la separación con otras pistas depende de la tensión (0,6 mm hasta 50 V; 1,25 mm hasta 170 V; 2,5 mm a 250 V); (4) el fabricante impone mínimos (pista y aislamiento ≥ 0,15 mm, taladro ≥ 0,3 mm). Se calcula cada uno y se coge el más restrictivo."
},
{
"t": "img",
"src": "reels-img/t9-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Modifica el ancho y la corriente: observa la elevación de temperatura y la caída de tensión.",
"say": "Mira esta figura del tema. Modifica el ancho y la corriente: observa la elevación de temperatura y la caída de tensión."
},
{
"t": "mapa",
"head": "Cuatro reglas que gobiernan una…",
"items": [
"Una pista de cobre es un conductor y obedece cuatro límites, que hay que…",
"Se calcula cada uno y se coge el más restrictivo."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una pista de cobre es un conductor y obedece cuatro límites, que hay que respetar a la vez: (1) la corriente la calienta: más corriente exige más sección (ancho×espesor); (2) su resistencia R=ρ L/(wt) provoca caída de tensión (criterio: < 3 % en alimentación); (3) la separación con otras pistas depende de la tensión (0,6 mm hasta 50 V; 1,25 mm hasta 170 V; 2,5 mm a 250 V); (4) el fabricante impone mínimos (pista y aislamiento ≥ 0,15 mm, taladro ≥ 0,3 mm). La segunda: se calcula cada uno y se coge el más restrictivo.",
"_head": "En pocas ideas",
"_items": [
"Una pista de cobre es un conductor y obedece cuatro límites, que hay que respetar a la vez…",
"Se calcula cada uno y se coge el más restrictivo."
]
},
{
"t": "end",
"items": [
"Una pista de cobre es un conductor y obedece cuatro límites, que hay que respetar a la…",
"Se calcula cada uno y se coge el más restrictivo."
],
"d": 7,
"say": "Repasemos. Se calcula cada uno y se coge el más restrictivo. Con esto ya tienes lo importante de cuatro reglas que gobiernan una pista."
}
]
},
{
"id": "t9-3",
"tema": "T9",
"title": "Ancho por corriente y vías",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Ancho por corriente y vías",
"sub": "La fórmula de IPC-2221 relaciona la sección con la corriente y el calentamiento permitido: A=(I/(kΔ…",
"d": 6,
"cap": "La fórmula de IPC-2221 relaciona la sección con la corriente y el calentamiento permitido: A=(I/(kΔ T^{0,44}))^{1/0,725} (mils²) con k=0,048 en capa…",
"say": "Vamos con ancho por corriente y vías. La fórmula de IPC-2221 relaciona la sección con la corriente y el calentamiento permitido: A=(I/(kΔ T^{0,44}))^{1/0,725} (mils²) con k=0,048 en capa externa y 0,024 en interna (la interna se enfría peor); el ancho es w=A/(1,378· oz). Valores de memoria para 35 µm y 10 °C: 1 A ≈ 0,3 mm; 2 A ≈ 0,8 mm; 3 A ≈ 1,4 mm; 5 A ≈ 2,8 mm."
},
{
"t": "mapa",
"head": "Ancho por corriente y vías",
"items": [
"La fórmula de IPC-2221 relaciona la sección con la corriente y el calentamiento…",
"Valores de memoria para 35 µm y 10 °C: 1 A ≈ 0,3 mm; 2 A ≈ 0,8 mm; 3 A ≈ 1,4…",
"Una vía de 0,3 mm admite unos 1 A: para más corriente se ponen varias en…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la fórmula de IPC-2221 relaciona la sección con la corriente y el calentamiento permitido: A=(I/(kΔ T^{0,44}))^{1/0,725} (mils²) con k=0,048 en capa externa y 0,024 en interna (la interna se enfría peor); el ancho es w=A/(1,378· oz). La segunda: valores de memoria para 35 µm y 10 °C: 1 A ≈ 0,3 mm; 2 A ≈ 0,8 mm; 3 A ≈ 1,4 mm; 5 A ≈ 2,8 mm. Y la tercera: una vía de 0,3 mm admite unos 1 A: para más corriente se ponen varias en paralelo.",
"_head": "En pocas ideas",
"_items": [
"La fórmula de IPC-2221 relaciona la sección con la corriente y el calentamiento permitido…",
"Valores de memoria para 35 µm y 10 °C: 1 A ≈ 0,3 mm; 2 A ≈ 0,8 mm; 3 A ≈ 1,4 mm; 5 A ≈ 2,8 mm.",
"Una vía de 0,3 mm admite unos 1 A: para más corriente se ponen varias en paralelo."
]
},
{
"t": "end",
"items": [
"La fórmula de IPC-2221 relaciona la sección con la corriente y el calentamiento…",
"Valores de memoria para 35 µm y 10 °C: 1 A ≈ 0,3 mm; 2 A ≈ 0,8 mm; 3 A ≈ 1,4 mm; 5 A ≈…",
"Una vía de 0,3 mm admite unos 1 A: para más corriente se ponen varias en paralelo."
],
"d": 7,
"say": "Repasemos. Valores de memoria para 35 µm y 10 °C: 1 A ≈ 0,3 mm; 2 A ≈ 0,8 mm; 3 A ≈ 1,4 mm; 5 A ≈ 2,8 mm. Una vía de 0,3 mm admite unos 1 A: para más corriente se ponen varias en paralelo. Con esto ya tienes lo importante de ancho por corriente y vías."
}
]
},
{
"id": "t9-5",
"tema": "T9",
"title": "Colocación de componentes",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Colocación de componentes",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con colocación de componentes."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Coloca primero los componentes de potencia y conectores (en los bordes), luego el control y…",
"Mantén los lazos de corriente de alta frecuencia pequeños: por ejemplo, el condensador de…",
"Separa la masa analógica de la digital en un único punto de unión, si el circuito tiene las…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, coloca primero los componentes de potencia y conectores (en los bordes), luego el control y, por último, lo pasivo. Después, mantén los lazos de corriente de alta frecuencia pequeños: por ejemplo, el condensador de desacoplo cerca del pin de alimentación del integrado. Y por último, separa la masa analógica de la digital en un único punto de unión, si el circuito tiene las dos."
},
{
"t": "end",
"items": [
"Coloca primero los componentes de potencia y conectores (en los bordes), luego el…",
"Mantén los lazos de corriente de alta frecuencia pequeños: por ejemplo, el condensador…",
"Separa la masa analógica de la digital en un único punto de unión, si el circuito tiene…"
],
"d": 7,
"say": "Repasemos. Coloca primero los componentes de potencia y conectores (en los bordes), luego el control y, por último, lo pasivo. Mantén los lazos de corriente de alta frecuencia pequeños: por ejemplo, el condensador de desacoplo cerca del pin de alimentación del integrado. Con esto ya tienes lo importante de colocación de componentes."
}
]
},
{
"id": "t9-6",
"tema": "T9",
"title": "Ruteo de pistas",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Ruteo de pistas",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con ruteo de pistas."
},
{
"t": "img",
"src": "reels-img/t9-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Una placa multicapa reserva capas enteras a GND y alimentación; eso baja la impedancia y mejora la integridad de señal.",
"say": "Mira esta figura del tema. Una placa multicapa reserva capas enteras a GND y alimentación; eso baja la impedancia y mejora la integridad de señal."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Ancho de pista según la corriente que debe llevar (tablas IPC): a más corriente, pista más…",
"Pistas de señal cortas y sin ángulos de 90°; prefiere ángulos de 45°.",
"Planos de masa continuos siempre que sea posible, para reducir el ruido y la impedancia del…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, ancho de pista según la corriente que debe llevar (tablas IPC): a más corriente, pista más ancha. Después, pistas de señal cortas y sin ángulos de 90°; prefiere ángulos de 45°. Y por último, planos de masa continuos siempre que sea posible, para reducir el ruido y la impedancia del retorno."
},
{
"t": "text",
"head": "Cuidado",
"body": "La corriente de retorno sigue el camino de menor impedancia, no el de la pista. Un plano de masa roto obliga a la corriente a dar un rodeo.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. La corriente de retorno sigue el camino de menor impedancia, no el de la pista. Un plano de masa roto obliga a la corriente a dar un rodeo."
},
{
"t": "end",
"items": [
"Ancho de pista según la corriente que debe llevar (tablas IPC): a más corriente, pista…",
"Pistas de señal cortas y sin ángulos de 90°; prefiere ángulos de 45°.",
"Planos de masa continuos siempre que sea posible, para reducir el ruido y la impedancia…"
],
"d": 7,
"say": "Repasemos. Ancho de pista según la corriente que debe llevar (tablas IPC): a más corriente, pista más ancha. Pistas de señal cortas y sin ángulos de 90°; prefiere ángulos de 45°. Con esto ya tienes lo importante de ruteo de pistas."
}
]
},
{
"id": "t9-8",
"tema": "T9",
"title": "Método paso a paso · Diseño de la PCB…",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Método paso a paso · Diseño de la PCB: colocación y…",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Diseño de la PCB: colocación y…."
},
{
"t": "img",
"src": "reels-img/t9-8.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Define primero las reglas de diseño (anchos, aislamientos, taladros) según el fabricante y las…",
"Coloca conectores y elementos de posición fija , después potencia y por último señal, por…",
"Pon los desacoplos junto a sus integrados antes de rutear nada.",
"Rutea a mano las pistas críticas : alimentación, masas de potencia, señales rápidas o…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, define primero las reglas de diseño (anchos, aislamientos, taladros) según el fabricante y las corrientes. Después, coloca conectores y elementos de posición fija, después potencia y por último señal, por bloques. Luego, pon los desacoplos junto a sus integrados antes de rutear nada. Y por último, rutea a mano las pistas críticas : alimentación, masas de potencia, señales rápidas o sensibles."
},
{
"t": "text",
"head": "Cuidado",
"body": "Rutear antes de colocar bien. Es el error estructural: casi siempre obliga a empezar de nuevo. Usar el mismo ancho para señal y para potencia: las pistas de alimentación se calientan y caen de tensión. Trocear…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Rutear antes de colocar bien. Es el error estructural: casi siempre obliga a empezar de nuevo."
},
{
"t": "end",
"items": [
"Define primero las reglas de diseño (anchos, aislamientos, taladros) según el…",
"Coloca conectores y elementos de posición fija , después potencia y por último señal…",
"Pon los desacoplos junto a sus integrados antes de rutear nada."
],
"d": 7,
"say": "Repasemos. Define primero las reglas de diseño (anchos, aislamientos, taladros) según el fabricante y las corrientes. Coloca conectores y elementos de posición fija, después potencia y por último señal, por bloques. Con esto ya tienes lo importante de método paso a paso · Diseño de la PCB: colocación y…."
}
]
},
{
"id": "t10-1",
"tema": "T10",
"title": "Salida a fábrica, DFM y normativa en 30 s",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Salida a fábrica, DFM y normativa en 30 s",
"sub": "Objetivo: generar y revisar los ficheros de fabricación (Gerber, Excellon, BOM), entender el diseño para fabricación…",
"d": 6,
"cap": "Objetivo: generar y revisar los ficheros de fabricación (Gerber, Excellon, BOM), entender el diseño para fabricación (DFM) y conocer la normativa que…",
"say": "En un minuto, lo esencial de salida a fábrica, DFM y normativa. Objetivo: generar y revisar los ficheros de fabricación (Gerber, Excellon, BOM), entender el diseño para fabricación (DFM) y conocer la normativa que afecta a la placa."
},
{
"t": "img",
"src": "reels-img/t10-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Cada fabricante publica sus límites mínimos; el DRC con esas reglas evita rechazos y sobrecostes.",
"say": "Mira esta figura del tema. Cada fabricante publica sus límites mínimos; el DRC con esas reglas evita rechazos y sobrecostes."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La placa se envía como un conjunto de ficheros , no como el proyecto: un Gerber por capa, el…",
"El formato estándar es RS-274X (Gerber extendido); el moderno es Gerber X2 , que lleva…",
"La máscara de soldadura es una capa negativa : donde hay dibujo, el cobre queda al descubierto…",
"DFM (Design For Manufacturing) es diseñar pensando en cómo se fabrica: respetar los mínimos…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la placa se envía como un conjunto de ficheros, no como el proyecto: un Gerber por capa, el taladro en Excellon, el contorno, y para el montaje el BOM y el fichero de posiciones. Después, el formato estándar es RS-274X (Gerber extendido); el moderno es Gerber X2, que lleva metadatos de capa. También existe IPC-2581, que mete todo en un único fichero. Luego, la máscara de soldadura es una capa negativa : donde hay dibujo, el cobre queda al descubierto. Confundirlo produce una placa inservible. Y por último, DFM (Design For Manufacturing) es diseñar pensando en cómo se fabrica: respetar los mínimos del fabricante, evitar geometrías problemáticas y dejar margen de proceso."
},
{
"t": "end",
"items": [
"Objetivo: generar y revisar los ficheros de fabricación (Gerber, Excellon, BOM)…",
"La placa se envía como un conjunto de ficheros , no como el proyecto: un Gerber por…",
"El formato estándar es RS-274X (Gerber extendido); el moderno es Gerber X2 , que lleva…"
],
"d": 7,
"say": "Repasemos. Objetivo: generar y revisar los ficheros de fabricación (Gerber, Excellon, BOM), entender el diseño para fabricación (DFM) y conocer la normativa que afecta a la placa. La placa se envía como un conjunto de ficheros, no como el proyecto: un Gerber por capa, el taladro en Excellon, el contorno, y para el montaje el BOM y el fichero de posiciones. Con esto ya tienes lo importante de salida a fábrica, DFM y normativa."
}
]
},
{
"id": "t10-2",
"tema": "T10",
"title": "Del diseño a la placa real: los ficheros de…",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Del diseño a la placa real: los ficheros de fabricación",
"sub": "Al fabricante no se le envía la placa de DipTrace, sino ficheros neutros: un Gerber (RS-274X) por cada capa (cobre…",
"d": 6,
"cap": "Al fabricante no se le envía la placa de DipTrace, sino ficheros neutros: un Gerber (RS-274X) por cada capa (cobre superior .GTL e inferior .GBL …",
"say": "Vamos con del diseño a la placa real: los ficheros de fabricación. Al fabricante no se le envía la placa de DipTrace, sino ficheros neutros: un Gerber (RS-274X) por cada capa (cobre superior.GTL e inferior.GBL, máscaras.GTS/.GBS, serigrafías.GTO/.GBO, pasta.GTP, contorno.GKO ) y los taladros Excellon. Para el montaje se añade el BOM y el fichero de posiciones."
},
{
"t": "img",
"src": "reels-img/t10-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "mapa",
"head": "Del diseño a la placa real: los…",
"items": [
"Al fabricante no se le envía la placa de DipTrace, sino ficheros neutros: un…",
"Para el montaje se añade el BOM y el fichero de posiciones .",
"Antes de enviar conviene abrir los Gerber en un visor y comprobar que se ven…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: al fabricante no se le envía la placa de DipTrace, sino ficheros neutros: un Gerber (RS-274X) por cada capa (cobre superior.GTL e inferior.GBL, máscaras.GTS/.GBS, serigrafías.GTO/.GBO, pasta.GTP, contorno.GKO ) y los taladros Excellon. La segunda: para el montaje se añade el BOM y el fichero de posiciones. Y la tercera: antes de enviar conviene abrir los Gerber en un visor y comprobar que se ven todas las capas y que el contorno es el esperado.",
"_head": "En pocas ideas",
"_items": [
"Al fabricante no se le envía la placa de DipTrace, sino ficheros neutros: un Gerber (RS-274X)…",
"Para el montaje se añade el BOM y el fichero de posiciones .",
"Antes de enviar conviene abrir los Gerber en un visor y comprobar que se ven todas las capas y…"
]
},
{
"t": "end",
"items": [
"Al fabricante no se le envía la placa de DipTrace, sino ficheros neutros: un Gerber…",
"Para el montaje se añade el BOM y el fichero de posiciones .",
"Antes de enviar conviene abrir los Gerber en un visor y comprobar que se ven todas las…"
],
"d": 7,
"say": "Repasemos. Para el montaje se añade el BOM y el fichero de posiciones. Antes de enviar conviene abrir los Gerber en un visor y comprobar que se ven todas las capas y que el contorno es el esperado. Con esto ya tienes lo importante de del diseño a la placa real: los ficheros de fabricación."
}
]
},
{
"id": "t10-3",
"tema": "T10",
"title": "DFM: diseñar pensando en que se pueda fabricar",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "DFM: diseñar pensando en que se pueda fabricar",
"sub": "DFM (Design For Manufacturing) es comprobar que el diseño cumple las capacidades del fabricante: pista y aislamiento ≥…",
"d": 6,
"cap": "DFM (Design For Manufacturing) es comprobar que el diseño cumple las capacidades del fabricante: pista y aislamiento ≥ 0,15 mm, taladro ≥ 0,3 mm…",
"say": "Vamos con DFM: diseñar pensando en que se pueda fabricar. DFM (Design For Manufacturing) es comprobar que el diseño cumple las capacidades del fabricante: pista y aislamiento ≥ 0,15 mm, taladro ≥ 0,3 mm, anillo ≥ 0,15 mm. Buenas prácticas: evitar ángulos agudos ( acid traps ), separar la serigrafía de los pads, usar teardrops en las uniones pista–pad y repartir el cobre para que la placa no se deforme."
},
{
"t": "mapa",
"head": "DFM: diseñar pensando en que se…",
"items": [
"DFM (Design For Manufacturing) es comprobar que el diseño cumple las…",
"Buenas prácticas: evitar ángulos agudos ( acid traps ), separar la serigrafía…",
"El acabado importa: HASL (barato, irregular), ENIG (plano, para paso fino, más…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: DFM (Design For Manufacturing) es comprobar que el diseño cumple las capacidades del fabricante: pista y aislamiento ≥ 0,15 mm, taladro ≥ 0,3 mm, anillo ≥ 0,15 mm. La segunda: buenas prácticas: evitar ángulos agudos ( acid traps ), separar la serigrafía de los pads, usar teardrops en las uniones pista–pad y repartir el cobre para que la placa no se deforme. Y la tercera: el acabado importa: HASL (barato, irregular), ENIG (plano, para paso fino, más caro) u OSP (plano y económico, de vida corta).",
"_head": "En pocas ideas",
"_items": [
"DFM (Design For Manufacturing) es comprobar que el diseño cumple las capacidades del…",
"Buenas prácticas: evitar ángulos agudos ( acid traps ), separar la serigrafía de los pads…",
"El acabado importa: HASL (barato, irregular), ENIG (plano, para paso fino, más caro) u OSP…"
]
},
{
"t": "end",
"items": [
"DFM (Design For Manufacturing) es comprobar que el diseño cumple las capacidades del…",
"Buenas prácticas: evitar ángulos agudos ( acid traps ), separar la serigrafía de los…",
"El acabado importa: HASL (barato, irregular), ENIG (plano, para paso fino, más caro) u…"
],
"d": 7,
"say": "Repasemos. DFM (Design For Manufacturing) es comprobar que el diseño cumple las capacidades del fabricante: pista y aislamiento ≥ 0,15 mm, taladro ≥ 0,3 mm, anillo ≥ 0,15 mm. Buenas prácticas: evitar ángulos agudos ( acid traps ), separar la serigrafía de los pads, usar teardrops en las uniones pista–pad y repartir el cobre para que la placa no se deforme. Con esto ya tienes lo importante de DFM: diseñar pensando en que se pueda fabricar."
}
]
},
{
"id": "t10-5",
"tema": "T10",
"title": "Qué es DFM",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Qué es DFM",
"sub": "DFM (design for manufacturing) es diseñar pensando en cómo se fabricará la placa.",
"d": 6,
"cap": "Una placa difícil de fabricar cuesta más y tiene más fallos.",
"say": "Vamos con qué es DFM. DFM (design for manufacturing) es diseñar pensando en cómo se fabricará la placa. Una placa difícil de fabricar cuesta más y tiene más fallos."
},
{
"t": "img",
"src": "reels-img/t10-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Los Gerber describen cobre, máscara y serigrafía; el fichero de taladros y la lista de materiales completan el paquete de fabricación.",
"say": "Mira esta figura del tema. Los Gerber describen cobre, máscara y serigrafía; el fichero de taladros y la lista de materiales completan el paquete de fabricación."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Distancias mínimas entre pistas y pads, y tamaños mínimos de taladro, según el fabricante.",
"Marcas de referencia (fiduciales) para la colocación automática.",
"Documentación completa: archivos Gerber, lista de materiales (BOM) y plano de taladros."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, distancias mínimas entre pistas y pads, y tamaños mínimos de taladro, según el fabricante. Después, marcas de referencia (fiduciales) para la colocación automática. Y por último, documentación completa: archivos Gerber, lista de materiales (BOM) y plano de taladros."
},
{
"t": "text",
"head": "Archivos de salida",
"body": "Gerber : una capa por archivo (cobre, máscara, serigrafía).",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Gerber : una capa por archivo (cobre, máscara, serigrafía). BOM : lista de componentes con referencia, valor y encapsulado. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"DFM (design for manufacturing) es diseñar pensando en cómo se fabricará la placa.",
"Distancias mínimas entre pistas y pads, y tamaños mínimos de taladro, según el…",
"Marcas de referencia (fiduciales) para la colocación automática."
],
"d": 7,
"say": "Repasemos. DFM (design for manufacturing) es diseñar pensando en cómo se fabricará la placa. Distancias mínimas entre pistas y pads, y tamaños mínimos de taladro, según el fabricante. Con esto ya tienes lo importante de qué es DFM."
}
]
},
{
"id": "t10-6",
"tema": "T10",
"title": "Normativa",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Normativa",
"sub": "La normativa de seguridad y de compatibilidad electromagnética (EMC) exige distancias de aislamiento y filtrado.",
"d": 6,
"cap": "La normativa de seguridad y de compatibilidad electromagnética (EMC) exige distancias de aislamiento y filtrado.",
"say": "Vamos con normativa. La normativa de seguridad y de compatibilidad electromagnética (EMC) exige distancias de aislamiento y filtrado. Comprueba los requisitos del producto antes del diseño, no al final."
},
{
"t": "mapa",
"head": "Normativa",
"items": [
"La normativa de seguridad y de compatibilidad electromagnética (EMC) exige…",
"Comprueba los requisitos del producto antes del diseño, no al final."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la normativa de seguridad y de compatibilidad electromagnética (EMC) exige distancias de aislamiento y filtrado. La segunda: comprueba los requisitos del producto antes del diseño, no al final.",
"_head": "En pocas ideas",
"_items": [
"La normativa de seguridad y de compatibilidad electromagnética (EMC) exige distancias de…",
"Comprueba los requisitos del producto antes del diseño, no al final."
]
},
{
"t": "end",
"items": [
"La normativa de seguridad y de compatibilidad electromagnética (EMC) exige distancias…",
"Comprueba los requisitos del producto antes del diseño, no al final."
],
"d": 7,
"say": "Repasemos. La normativa de seguridad y de compatibilidad electromagnética (EMC) exige distancias de aislamiento y filtrado. Comprueba los requisitos del producto antes del diseño, no al final. Con esto ya tienes lo importante de normativa."
}
]
},
{
"id": "t10-8",
"tema": "T10",
"title": "Método paso a paso · Salida a fábrica, DFM y…",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Método paso a paso · Salida a fábrica, DFM y normativa",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Salida a fábrica, DFM y normativa."
},
{
"t": "img",
"src": "reels-img/t10-8.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Activa y desactiva capas: es lo que verás en un visor Gerber antes de mandar a fabricar.",
"say": "Mira esta figura del tema. Activa y desactiva capas: es lo que verás en un visor Gerber antes de mandar a fabricar."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Antes de generar nada, pasa el DRC con las reglas del fabricante concreto.",
"Genera los Gerber marcando todas las capas necesarias, incluido el contorno , que es el que…",
"Genera el taladro por separado, indicando si las medidas son del agujero acabado o antes de…",
"Abre todo en un visor de Gerber y revisa capa por capa: cobre, máscara, serigrafía, contorno y…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, antes de generar nada, pasa el DRC con las reglas del fabricante concreto. Después, genera los Gerber marcando todas las capas necesarias, incluido el contorno, que es el que más se olvida. Luego, genera el taladro por separado, indicando si las medidas son del agujero acabado o antes de metalizar. Y por último, abre todo en un visor de Gerber y revisa capa por capa: cobre, máscara, serigrafía, contorno y taladros superpuestos."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar el contorno: la fábrica no sabe por dónde cortar. No enviar el fichero de taladros o enviarlo con unidades distintas de las del Gerber. Confundir el sentido de la máscara . Serigrafía sobre los pads…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar el contorno: la fábrica no sabe por dónde cortar. No enviar el fichero de taladros o enviarlo con unidades distintas de las del Gerber."
},
{
"t": "end",
"items": [
"Antes de generar nada, pasa el DRC con las reglas del fabricante concreto.",
"Genera los Gerber marcando todas las capas necesarias, incluido el contorno , que es el…",
"Genera el taladro por separado, indicando si las medidas son del agujero acabado o…"
],
"d": 7,
"say": "Repasemos. Antes de generar nada, pasa el DRC con las reglas del fabricante concreto. Genera los Gerber marcando todas las capas necesarias, incluido el contorno, que es el que más se olvida. Con esto ya tienes lo importante de método paso a paso · Salida a fábrica, DFM y normativa."
}
]
}
];
