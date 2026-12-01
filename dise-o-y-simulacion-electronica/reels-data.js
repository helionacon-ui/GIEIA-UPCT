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
"cap": "Objetivo: entender las etapas por las que pasa un diseño — especificaciones, esquemático, simulación, huellas, colocación, ruteo, salida y montaje —…"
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: entender las etapas por las que pasa un diseño — especificaciones…",
"La asignatura es un proyecto completo : se parte de unas especificaciones y se termina…",
"Las herramientas son DipTrace (captura de esquemáticos y PCB) y LTspice (simulación).…"
],
"d": 7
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
"cap": "El diseño electrónico sigue siempre la misma cadena: especificaciones → esquemático → simulación → huellas → colocación → ruteo → salida a fábrica →…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El diseño electrónico sigue siempre la misma cadena: especificaciones → esquemático →…",
"Cada etapa produce un fichero que alimenta a la siguiente y, si algo falla al final, casi…",
"Por eso la asignatura insiste en comprobar pronto: simular antes de dibujar la placa y pasar…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El diseño electrónico sigue siempre la misma cadena: especificaciones → esquemático →…",
"Cada etapa produce un fichero que alimenta a la siguiente y, si algo falla al final…",
"Por eso la asignatura insiste en comprobar pronto: simular antes de dibujar la placa y…"
],
"d": 7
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
"cap": "Se usan dos herramientas con propósitos distintos."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Se usan dos herramientas con propósitos distintos.",
"LTspice simula el circuito: el esquema es un .asc , los símbolos .asy , los modelos .lib/.mod…",
"DipTrace diseña la placa: esquemático .dch , librería de componentes .eli , librería de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Se usan dos herramientas con propósitos distintos.",
"LTspice simula el circuito: el esquema es un .asc , los símbolos .asy , los modelos…",
"DipTrace diseña la placa: esquemático .dch , librería de componentes .eli , librería de…"
],
"d": 7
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
"cap": "Los errores son mucho más baratos de corregir en la simulación que en la placa fabricada."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Iterar es normal",
"body": "El diseño es un bucle: se calcula, se simula, se mide y se vuelve a calcular.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"Los errores son mucho más baratos de corregir en la simulación que en la placa…",
"Especificación: qué debe hacer el circuito (tensión, corriente, precisión, coste…",
"Diseño y cálculo: elegir la topología y calcular los valores."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Dibujar antes de especificar : lleva a rehacer el diseño entero cuando aparece un requisito olvidado. Crear el componente sin asignarle huella: el esquema se captura, pero la placa no se puede generar. Simular…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Escribe las especificaciones en una tabla antes de dibujar nada: tensiones, corrientes…",
"Monta primero el esquema de simulación en LTspice y valida el funcionamiento con…",
"Pasa a DipTrace: captura el esquemático con los componentes de tu librería …"
],
"d": 7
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
"cap": "Objetivo: dimensionar una fuente lineal completa: transformador, rectificador, condensador de filtro y rizado, que es el problema teórico que aparece…"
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: dimensionar una fuente lineal completa: transformador, rectificador…",
"Una fuente lineal tiene cuatro etapas: transformación, rectificación, filtrado y…",
"El transformador se especifica por la tensión eficaz del secundario y la corriente.…"
],
"d": 7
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
"cap": "Una fuente lineal tiene cuatro bloques: el transformador baja la tensión de red; el puente rectificador da una onda siempre positiva; el condensador…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una fuente lineal tiene cuatro bloques: el transformador baja la tensión de red; el puente…",
"El condensador se carga en el pico y se descarga en el resto del ciclo: la tensión mínima es…",
"El pico no es √2V_{sec} exacto: cada diodo en conducción resta ~0,7 V, y en un puente conducen…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una fuente lineal tiene cuatro bloques: el transformador baja la tensión de red; el…",
"El condensador se carga en el pico y se descarga en el resto del ciclo: la tensión…",
"El pico no es √2V_{sec} exacto: cada diodo en conducción resta ~0,7 V, y en un puente…"
],
"d": 7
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
"cap": "Mientras el condensador alimenta la carga (sin ayuda del rectificador) pierde carga Q=It, y la caída es V_{r}=It/C."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Mientras el condensador alimenta la carga (sin ayuda del rectificador) pierde carga Q=It, y la…",
"El tiempo t es lo que dura el hueco entre picos: 10 ms en onda completa (puente, a 50 Hz) y 20…",
"De ahí C=It/(V_{r})."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Mientras el condensador alimenta la carga (sin ayuda del rectificador) pierde carga…",
"El tiempo t es lo que dura el hueco entre picos: 10 ms en onda completa (puente, a 50…",
"De ahí C=It/(V_{r})."
],
"d": 7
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
"cap": "Su componente de regulación disipa como calor la diferencia entre la entrada y la salida."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Transformador, rectificador, filtro (condensador) y regulador.",
"Rendimiento bajo cuando la diferencia de tensión es grande: η≈ V_{out}/V_{in}."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una fuente lineal convierte la red en una tensión continua estable.",
"Transformador, rectificador, filtro (condensador) y regulador.",
"Rendimiento bajo cuando la diferencia de tensión es grande: η≈ V_{out}/V_{in}."
],
"d": 7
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
"cap": ""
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
"cap": "Apúntatela: es la que más se usa en los ejercicios."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "La tensión de pico en vacío es mayor que con carga. Diseña con la tensión en vacío para no superar la tensión máxima del regulador.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"V_{p,sec}=√2V_{ef,sec} Δ V_{rizado}≈(I_{L})/2fC",
"Calcula la tensión de pico del secundario.",
"Resta 2 caídas de diodo (puente) para la tensión en el condensador."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar las dos caídas de diodo del puente (1,4 V), que a 12 V es más del 10 %. Usar t=T en un puente: el condensador sólo se descarga media red. Comprobar el margen del regulador con el valor medio en vez del…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Parte de la salida : tensión, corriente y rizado exigidos.",
"Decide el regulador y su V_dropout : eso fija la tensión mínima que debe llegar.",
"Elige un rizado en el condensador razonable (1-2 V es lo habitual) y calcula…"
],
"d": 7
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
"cap": "Objetivo: elegir y dimensionar el elemento estabilizador: zener con resistencia serie, regulador de tres terminales de la familia 78XX y reguladores…"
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: elegir y dimensionar el elemento estabilizador: zener con resistencia serie…",
"El zener con resistencia serie es el estabilizador más simple: la resistencia absorbe…",
"El 78XX es un regulador serie con realimentación: rechaza el rizado unos 65 dB , tiene…"
],
"d": 7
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
"cap": "El regulador más sencillo es el zener : una resistencia en serie y un zener en paralelo con la carga."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El regulador más sencillo es el zener : una resistencia en serie y un zener en paralelo con la…",
"El zener fija la tensión y la resistencia se queda con la diferencia.",
"La clave del diseño es el peor caso doble : con la entrada mínima y la carga máxima el zener…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El regulador más sencillo es el zener : una resistencia en serie y un zener en paralelo…",
"El zener fija la tensión y la resistencia se queda con la diferencia.",
"La clave del diseño es el peor caso doble : con la entrada mínima y la carga máxima el…"
],
"d": 7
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
"cap": "Un regulador lineal (78xx, LM317, LDO) se comporta como una resistencia variable en serie con la carga: «quema» la diferencia de tensión."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un regulador lineal (78xx, LM317, LDO) se comporta como una resistencia variable en serie con…",
"Potencia disipada: P_{d}=(V_{in}-V_{out})(I_{L}+I_{Q}) y rendimiento η≈ V_{out}/V_{in}.",
"Necesita una caída mínima (dropout): 2 V típico en un 7805, 0,2–0,5 V en un LDO; si la entrada…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un regulador lineal (78xx, LM317, LDO) se comporta como una resistencia variable en…",
"Potencia disipada: P_{d}=(V_{in}-V_{out})(I_{L}+I_{Q}) y rendimiento η≈ V_{out}/V_{in}.",
"Necesita una caída mínima (dropout): 2 V típico en un 7805, 0,2–0,5 V en un LDO; si la…"
],
"d": 7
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
"cap": "Así el zener solo soporta una corriente pequeña."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "text",
"head": "Regulador integrado lineal (serie 78xx)",
"body": "Tres terminales: entrada, masa y salida.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"V_{out}≈ V_{Z}-V_{BE}",
"Un zener fija la tensión de referencia, y un transistor en serie suministra la…"
],
"d": 7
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
"cap": "Un LDO (low dropout) funciona con una diferencia de tensión de pocas décimas de voltio."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un LDO (low dropout) funciona con una diferencia de tensión de pocas décimas de voltio.",
"Es la opción cuando la batería o la fuente tienen poco margen.",
"Atención a la corriente de reposo y a la estabilidad (condensador de salida con ESR adecuado)."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Un LDO sin condensador de salida, o con un condensador que no cumple el ESR indicado, puede oscilar.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Un LDO (low dropout) funciona con una diferencia de tensión de pocas décimas de voltio.",
"Es la opción cuando la batería o la fuente tienen poco margen.",
"Atención a la corriente de reposo y a la estabilidad (condensador de salida con ESR…"
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Dimensionar el zener con la carga conectada y olvidar el caso de carga desconectada , que es el que lo destruye. Comprobar el dropout con la tensión media de entrada en vez de la mínima. Calcular la disipación…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Calcula la tensión mínima de entrada (valle del rizado) y réstale la salida: eso es el…",
"Si el margen supera 2 V, el 78XX vale; si está entre 0,3 y 2 V, hace falta un LDO ; si…",
"Comprueba el rizado de salida con el rechazo del regulador y compáralo con la…"
],
"d": 7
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
"cap": "La resistencia serie de un zener se calcula para la peor situación (entrada mínima) y se comprueba en la máxima."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La resistencia serie de un zener se calcula para la peor situación (entrada mínima) y se…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La resistencia serie de un zener se calcula para la peor situación (entrada mínima) y…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 7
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
"cap": "Objetivo: calcular si un componente necesita disipador y cuál, con el modelo de resistencias térmicas en serie entre la unión y el ambiente."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: calcular si un componente necesita disipador y cuál, con el modelo de…",
"El calor se trata como un circuito eléctrico : la potencia disipada hace de corriente…",
"La cadena es T_{j}→ T_{c}→ T_{s}→ T_{a}: unión, cápsula, disipador y ambiente, con…"
],
"d": 7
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
"cap": "La analogía térmica es idéntica a la eléctrica: potencia disipada P_{d} = corriente , temperatura = tensión , y resistencia térmica R_{th} (°C/W) =…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La analogía térmica es idéntica a la eléctrica: potencia disipada P_{d} = corriente …",
"Del chip (unión) al aire hay tres tramos en serie: unión–cápsula R_{jc}, cápsula–disipador…",
"Por tanto: T_{j}=T_{a}+P_{d}(R_{jc}+R_{cs}+R_{sa})."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La analogía térmica es idéntica a la eléctrica: potencia disipada P_{d} = corriente …",
"Del chip (unión) al aire hay tres tramos en serie: unión–cápsula R_{jc}…",
"Por tanto: T_{j}=T_{a}+P_{d}(R_{jc}+R_{cs}+R_{sa})."
],
"d": 7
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
"cap": "Pasos: (1) calcula P_{d} en el peor caso (por ejemplo (V_{in,max}-V_{out})I_{max}); (2) fija T_{j,max} (125 °C en silicio comercial, mejor diseñar a…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Pasos: (1) calcula P_{d} en el peor caso (por ejemplo (V_{in,max}-V_{out})I_{max}); (2) fija…",
"Siempre se redondea hacia abajo (más disipador, no menos)."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Pasos: (1) calcula P_{d} en el peor caso (por ejemplo (V_{in,max}-V_{out})I_{max}); (2)…",
"Siempre se redondea hacia abajo (más disipador, no menos)."
],
"d": 7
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
"cap": "La temperatura de la unión no debe superar el límite T_{j} del fabricante, y para evitarlo se usa un disipador."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"R_{θ JA} es la resistencia térmica unión-ambiente (°C/W). Cuanto menor, mejor disipa.",
"Con disipador: la cadena es T_{j}=T_{a}+P(R_{θ JC}+R_{θ CS}+R_{θ SA})."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Ejemplo de cálculo",
"body": "Un regulador disipa 4 W, con T_{a}=40 °C y T_{j,max}=125 °C.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"T_{j}=T_{a}+PR_{θ JA}",
"Todo componente que disipa potencia se calienta.",
"R_{θ JA} es la resistencia térmica unión-ambiente (°C/W). Cuanto menor, mejor disipa."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar la temperatura ambiente de la habitación en lugar de la del interior de la caja . Olvidar R_{cs}: con aislante de mica puede ser 2 °C/W, nada despreciable. Calcular con la potencia nominal y no con la del…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Calcula la potencia disipada en el caso peor (tensión de entrada máxima, corriente…",
"Fija T_{j,max} (hoja de características) y T_{a} (ambiente real dentro de la caja, no…",
"Calcula R_{th,max}=(T_{j}-T_{a})/P_{d}."
],
"d": 7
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
"cap": "El calor de un componente sigue un camino de resistencias térmicas en serie, igual que la corriente en un circuito."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El calor de un componente sigue un camino de resistencias térmicas en serie, igual que la…",
"Con la potencia disipada y la temperatura máxima de la unión se obtiene la resistencia que…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar Tj − Ta con la temperatura de la carcasa en lugar de la de la unión. Olvidar la resistencia de la unión a la carcasa o la de la mica y la pasta térmica. Dejar el resultado justo en el límite: sin margen…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"El calor de un componente sigue un camino de resistencias térmicas en serie, igual que…",
"Con la potencia disipada y la temperatura máxima de la unión se obtiene la resistencia…"
],
"d": 7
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
"cap": "Objetivo: manejar LTspice: dibujar el esquema, elegir el análisis adecuado (.op, .tran, .ac, .dc, .noise), leer los resultados y hacer análisis…"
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: manejar LTspice: dibujar el esquema, elegir el análisis adecuado (.op, .tran…",
"LTspice es gratuito, rápido y el estándar de facto: lo que se simula aquí es lo que…",
"Cada tipo de análisis responde a una pregunta distinta: .op (punto de trabajo), .tran…"
],
"d": 7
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
"cap": "LTspice resuelve el mismo circuito de maneras distintas según la directiva que escribas."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"LTspice resuelve el mismo circuito de maneras distintas según la directiva que escribas.",
"Pregúntate qué quieres saber : ¿la tensión de reposo? → .op ; ¿cómo evoluciona en el tiempo? →…",
"Un solo esquema vale para todos; lo que cambia es la directiva y las fuentes (para .ac la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"LTspice resuelve el mismo circuito de maneras distintas según la directiva que escribas.",
"Pregúntate qué quieres saber : ¿la tensión de reposo? → .op ; ¿cómo evoluciona en el…",
"Un solo esquema vale para todos; lo que cambia es la directiva y las fuentes (para .ac…"
],
"d": 7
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
"cap": "En .tran 0 20m 0 10u los números son: tiempo inicial de guardado (0), tiempo final (20 ms), tiempo en que se empieza a guardar (0) y paso máximo (10…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"En .tran 0 20m 0 10u los números son: tiempo inicial de guardado (0), tiempo final (20 ms)…",
"Regla: usar al menos 100–200 puntos por periodo de la señal más rápida, y simular varios…",
"Con .ac dec 100 1 1Meg : 100 puntos por década entre 1 Hz y 1 MHz, es decir, 600 puntos."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"En .tran 0 20m 0 10u los números son: tiempo inicial de guardado (0), tiempo final (20…",
"Regla: usar al menos 100–200 puntos por periodo de la señal más rápida, y simular…",
"Con .ac dec 100 1 1Meg : 100 puntos por década entre 1 Hz y 1 MHz, es decir, 600 puntos."
],
"d": 7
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
"cap": "LTspice es una versión gratuita muy usada."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Buenas prácticas",
"body": "Empieza con un circuito simple y valida cada etapa.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"SPICE resuelve las ecuaciones del circuito (nudos, mallas y modelos de componentes)…",
"Operating point (.op): tensiones y corrientes en continua.",
"DC sweep (.dc): barrido de una fuente de continua."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar la masa : error de matriz singular. Hacer .ac con una fuente sin valor AC: la salida sale plana a cero. Simular con componentes ideales y creer que así se comportará el circuito real. Nodos que parecen…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Dibuja el circuito y coloca la masa : es obligatoria.",
"Pon el valor AC 1 en la fuente si vas a hacer respuesta en frecuencia, y SINE(0 1 1k)…",
"Elige el análisis con el icono de la directiva ( .op ) o escribiéndolo como texto SPICE."
],
"d": 7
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
"cap": "Objetivo: crear símbolos y librerías propias en DipTrace, capturar un esquema correcto y entender la relación entre símbolo, huella y netlist."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: crear símbolos y librerías propias en DipTrace, capturar un esquema correcto…",
"El esquemático no es un dibujo: es una base de datos de conectividad . Lo que importa…",
"Cada componente tiene un símbolo (en la librería .eli ) y debe tener asociado un patrón…"
],
"d": 7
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
"cap": "Un componente en DipTrace tiene dos partes que se crean por separado y luego se enlazan."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un componente en DipTrace tiene dos partes que se crean por separado y luego se enlazan.",
"El símbolo (en la librería .eli ) es su dibujo en el esquema: la forma, los pines con su…",
"El patrón o huella (en la librería .lib ) es lo que se ve en la placa: las pastillas (pads) y…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un componente en DipTrace tiene dos partes que se crean por separado y luego se enlazan.",
"El símbolo (en la librería .eli ) es su dibujo en el esquema: la forma, los pines con…",
"El patrón o huella (en la librería .lib ) es lo que se ve en la placa: las pastillas…"
],
"d": 7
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
"cap": "Receta de examen: Component Editor → componente nuevo → nombre y referencia (R, C, U, Q…) → dibujar la forma → añadir pines (número, nombre, tipo) →…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Receta de examen: Component Editor → componente nuevo → nombre y referencia (R, C, U, Q…) →…",
"El tipo de pin importa para el ERC : si una salida se une a otra salida, o un pin de…",
"Antes de pasar a placa se ejecutan el ERC y la comprobación de netlist; luego Convert to PCB ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Receta de examen: Component Editor → componente nuevo → nombre y referencia (R, C, U…",
"El tipo de pin importa para el ERC : si una salida se une a otra salida, o un pin de…",
"Antes de pasar a placa se ejecutan el ERC y la comprobación de netlist; luego Convert…"
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Crear un componente nuevo",
"body": "Dibuja el símbolo con los pines en la cuadrícula.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Si la huella no coincide con el encapsulado real, la placa no se puede montar. Comprueba la hoja de datos del fabricante.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Esquemático: la conexión lógica entre componentes.",
"Símbolo: la representación gráfica de un componente, con sus pines.",
"Huella (footprint): las dimensiones físicas de los pads sobre la placa. Son cosas…"
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Numerar mal los pines : el esquema funciona, pero la placa queda cruzada. Es el error más caro, porque se descubre con la placa fabricada. Colocar pines fuera de rejilla: los hilos no se conectan aunque…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Busca la hoja de características y localiza el diagrama de pines y el encapsulado.",
"Crea el símbolo agrupando los pines por función (entradas a la izquierda, salidas a la…",
"Numera los pines exactamente como en la hoja: es lo que une el símbolo con la huella."
],
"d": 7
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
"cap": "Objetivo: conocer los tamaños y códigos de los componentes de montaje superficial, sus ventajas frente al through-hole y lo que implican para el…"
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: conocer los tamaños y códigos de los componentes de montaje superficial, sus…",
"El SMD (Surface Mounting Device) se suelda sobre la superficie del cobre, sin atravesar…",
"El código de tamaño son las dimensiones en centésimas de pulgada: 0805 = 0,08 × 0,05…"
],
"d": 7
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
"cap": "En SMD no hay espacio para bandas de colores: se imprime un código numérico."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"En SMD no hay espacio para bandas de colores: se imprime un código numérico.",
"En resistencias de 3 cifras , las dos primeras son significativas y la tercera es el número de…",
"Si aparece la letra R, es la coma: 4R7 = 4,7 Ω ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"En SMD no hay espacio para bandas de colores: se imprime un código numérico.",
"En resistencias de 3 cifras , las dos primeras son significativas y la tercera es el…",
"Si aparece la letra R, es la coma: 4R7 = 4,7 Ω ."
],
"d": 7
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
"cap": "El tamaño del encapsulado fija también la potencia : 0402 → 1/16 W; 0603 → 0,1 W; 0805 → 1/8 W; 1206 → 1/4 W; 2512 → 1 W."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El tamaño del encapsulado fija también la potencia : 0402 → 1/16 W; 0603 → 0,1 W; 0805 → 1/8…",
"Para elegirlo: calcula P=V^{2}/R y deja un margen del 50 % o más.",
"Los integrados vienen en SOT-23 (transistores), SOT-223 y DPAK (reguladores con pastilla…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El tamaño del encapsulado fija también la potencia : 0402 → 1/16 W; 0603 → 0,1 W; 0805…",
"Para elegirlo: calcula P=V^{2}/R y deja un margen del 50 % o más.",
"Los integrados vienen en SOT-23 (transistores), SOT-223 y DPAK (reguladores con…"
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"SMD : se sueldan sobre la cara de la placa, sin agujeros. Ocupan menos y permiten…",
"Códigos de tamaño : 0603 significa 0,06 × 0,03 pulgadas (1,6 × 0,8 mm). Cuanto menor el…",
"Encapsulados como SOT-23 (transistores), SOIC (circuitos integrados) o QFN (con pads…"
],
"d": 7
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
"cap": "La soldadura en horno de refusión usa pasta de soldadura sobre los pads, colocación automática y calentamiento controlado."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La soldadura en horno de refusión usa pasta de soldadura sobre los pads, colocación automática…",
"Para prototipo a mano, se usa soldador con punta fina y flujo."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Un componente con tolerancia de temperatura o de humedad (MSL) debe almacenarse y hornearse según su nivel. Si no, el encapsulado puede agrietarse en el horno.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"La soldadura en horno de refusión usa pasta de soldadura sobre los pads, colocación…",
"Para prototipo a mano, se usa soldador con punta fina y flujo."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Elegir 0402 en un prototipo que hay que soldar a mano. Olvidar la potencia del encapsulado: una resistencia de 0805 en una fuente de alimentación puede quemarse. Confundir el código de tamaño en pulgadas con…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Elige el tamaño por tres criterios : potencia a disipar, espacio disponible y si la…",
"Para prototipos soldados a mano, no bajes de 0603 ; el 0805 es el tamaño cómodo.",
"Comprueba la potencia : una 0805 de 1/8 W a 100 Ω sólo admite 35 mA."
],
"d": 7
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
"cap": "Objetivo: diseñar filtros RC pasivos y filtros activos con operacionales: frecuencia de corte, orden, factor Q y lectura del diagrama de Bode."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: diseñar filtros RC pasivos y filtros activos con operacionales: frecuencia de…",
"Un filtro pasivo RC de primer orden es la base: una resistencia y un condensador…",
"En f_{c} la amplitud cae a 1/√2=0,707 ( −3 dB ) y la fase es de ∓45° . Esos dos números…"
],
"d": 7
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
"cap": "El filtro RC paso bajo es un divisor con un condensador: a baja frecuencia el condensador es un circuito abierto y todo pasa; a alta es un…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El filtro RC paso bajo es un divisor con un condensador: a baja frecuencia el condensador es…",
"La frecuencia donde pasa justo el 70,7 % (−3 dB) es f_{c}=1/(2π RC).",
"A partir de ahí, la ganancia cae 20 dB por década (la señal se divide por 10 cada vez que la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El filtro RC paso bajo es un divisor con un condensador: a baja frecuencia el…",
"La frecuencia donde pasa justo el 70,7 % (−3 dB) es f_{c}=1/(2π RC).",
"A partir de ahí, la ganancia cae 20 dB por década (la señal se divide por 10 cada vez…"
],
"d": 7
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
"cap": "Un filtro pasivo RC no puede dar una caída más rápida que 20 dB/déc sin cargar la etapa anterior."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un filtro pasivo RC no puede dar una caída más rápida que 20 dB/déc sin cargar la etapa…",
"Con un amplificador operacional se encadenan etapas de segundo orden (40 dB/déc).",
"El Sallen-Key con R y C iguales tiene f_{0}=1/(2π RC) y Q=1/(3-K), siendo K=1+R_{b}/R_{a} la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un filtro pasivo RC no puede dar una caída más rápida que 20 dB/déc sin cargar la etapa…",
"Con un amplificador operacional se encadenan etapas de segundo orden (40 dB/déc).",
"El Sallen-Key con R y C iguales tiene f_{0}=1/(2π RC) y Q=1/(3-K), siendo…"
],
"d": 7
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
"cap": "La frecuencia de corte marca el paso entre frecuencias que pasan y las que se atenúan."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Paso bajo: R en serie, C a masa. Paso alto: C en serie, R a masa.",
"A la frecuencia de corte, la señal se atenúa 3 dB (1/√2)."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Filtro activo: Sallen-Key",
"body": "Con un amplificador operacional se consiguen filtros de orden más alto sin bobinas, con ganancia controlada.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"f_{c}=1/(2π√(R_{1}R_{2}C_{1}C_{2})) (paso bajo, ganancia unidad)",
"Un filtro pasivo usa solo resistencias, condensadores y bobinas.",
"Paso bajo: R en serie, C a masa. Paso alto: C en serie, R a masa."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Encadenar dos RC pasivos y suponer que la f_{c} no cambia: sí cambia , por el efecto de carga. Olvidar el 2π: f_{c}=1/(2π RC), no 1/(RC) (eso es la pulsación). Confundir −3 dB con la mitad de la amplitud: −3…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Determina qué tipo de filtro necesitas y la frecuencia de corte .",
"Elige primero el condensador (los valores comerciales son más escasos) y despeja…",
"Redondea R al valor E12/E24 más próximo y recalcula la f_{c} real."
],
"d": 7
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
"cap": "Objetivo: colocar los componentes y rutear la placa con criterio: anchos de pista según corriente, separaciones según tensión, planos de masa, vías y…"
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: colocar los componentes y rutear la placa con criterio: anchos de pista según…",
"La colocación decide el resultado. Un buen reparto hace que el ruteo salga casi solo…",
"Orden de colocación: primero lo que tiene posición obligada (conectores, pulsadores…"
],
"d": 7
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
"cap": "Una pista de cobre es un conductor y obedece cuatro límites, que hay que respetar a la vez: (1) la corriente la calienta: más corriente exige más…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una pista de cobre es un conductor y obedece cuatro límites, que hay que respetar a la vez…",
"Se calcula cada uno y se coge el más restrictivo."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una pista de cobre es un conductor y obedece cuatro límites, que hay que respetar a la…",
"Se calcula cada uno y se coge el más restrictivo."
],
"d": 7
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
"cap": "La fórmula de IPC-2221 relaciona la sección con la corriente y el calentamiento permitido: A=(I/(kΔ T^{0,44}))^{1/0,725} (mils²) con k=0,048 en capa…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La fórmula de IPC-2221 relaciona la sección con la corriente y el calentamiento permitido…",
"Valores de memoria para 35 µm y 10 °C: 1 A ≈ 0,3 mm; 2 A ≈ 0,8 mm; 3 A ≈ 1,4 mm; 5 A ≈ 2,8 mm.",
"Una vía de 0,3 mm admite unos 1 A: para más corriente se ponen varias en paralelo."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La fórmula de IPC-2221 relaciona la sección con la corriente y el calentamiento…",
"Valores de memoria para 35 µm y 10 °C: 1 A ≈ 0,3 mm; 2 A ≈ 0,8 mm; 3 A ≈ 1,4 mm; 5 A ≈…",
"Una vía de 0,3 mm admite unos 1 A: para más corriente se ponen varias en paralelo."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Coloca primero los componentes de potencia y conectores (en los bordes), luego el…",
"Mantén los lazos de corriente de alta frecuencia pequeños: por ejemplo, el condensador…",
"Separa la masa analógica de la digital en un único punto de unión, si el circuito tiene…"
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "La corriente de retorno sigue el camino de menor impedancia, no el de la pista. Un plano de masa roto obliga a la corriente a dar un rodeo.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Ancho de pista según la corriente que debe llevar (tablas IPC): a más corriente, pista…",
"Pistas de señal cortas y sin ángulos de 90°; prefiere ángulos de 45°.",
"Planos de masa continuos siempre que sea posible, para reducir el ruido y la impedancia…"
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Rutear antes de colocar bien. Es el error estructural: casi siempre obliga a empezar de nuevo. Usar el mismo ancho para señal y para potencia: las pistas de alimentación se calientan y caen de tensión. Trocear…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Define primero las reglas de diseño (anchos, aislamientos, taladros) según el…",
"Coloca conectores y elementos de posición fija , después potencia y por último señal…",
"Pon los desacoplos junto a sus integrados antes de rutear nada."
],
"d": 7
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
"cap": "Objetivo: generar y revisar los ficheros de fabricación (Gerber, Excellon, BOM), entender el diseño para fabricación (DFM) y conocer la normativa que…"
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: generar y revisar los ficheros de fabricación (Gerber, Excellon, BOM)…",
"La placa se envía como un conjunto de ficheros , no como el proyecto: un Gerber por…",
"El formato estándar es RS-274X (Gerber extendido); el moderno es Gerber X2 , que lleva…"
],
"d": 7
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
"cap": "Al fabricante no se le envía la placa de DipTrace, sino ficheros neutros: un Gerber (RS-274X) por cada capa (cobre superior .GTL e inferior .GBL …"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Al fabricante no se le envía la placa de DipTrace, sino ficheros neutros: un Gerber (RS-274X)…",
"Para el montaje se añade el BOM y el fichero de posiciones .",
"Antes de enviar conviene abrir los Gerber en un visor y comprobar que se ven todas las capas y…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Al fabricante no se le envía la placa de DipTrace, sino ficheros neutros: un Gerber…",
"Para el montaje se añade el BOM y el fichero de posiciones .",
"Antes de enviar conviene abrir los Gerber en un visor y comprobar que se ven todas las…"
],
"d": 7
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
"cap": "DFM (Design For Manufacturing) es comprobar que el diseño cumple las capacidades del fabricante: pista y aislamiento ≥ 0,15 mm, taladro ≥ 0,3 mm…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"DFM (Design For Manufacturing) es comprobar que el diseño cumple las capacidades del…",
"Buenas prácticas: evitar ángulos agudos ( acid traps ), separar la serigrafía de los pads…",
"El acabado importa: HASL (barato, irregular), ENIG (plano, para paso fino, más caro) u OSP…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"DFM (Design For Manufacturing) es comprobar que el diseño cumple las capacidades del…",
"Buenas prácticas: evitar ángulos agudos ( acid traps ), separar la serigrafía de los…",
"El acabado importa: HASL (barato, irregular), ENIG (plano, para paso fino, más caro) u…"
],
"d": 7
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
"cap": "Una placa difícil de fabricar cuesta más y tiene más fallos."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Archivos de salida",
"body": "Gerber : una capa por archivo (cobre, máscara, serigrafía).",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"DFM (design for manufacturing) es diseñar pensando en cómo se fabricará la placa.",
"Distancias mínimas entre pistas y pads, y tamaños mínimos de taladro, según el…",
"Marcas de referencia (fiduciales) para la colocación automática."
],
"d": 7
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
"cap": "La normativa de seguridad y de compatibilidad electromagnética (EMC) exige distancias de aislamiento y filtrado."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La normativa de seguridad y de compatibilidad electromagnética (EMC) exige distancias de…",
"Comprueba los requisitos del producto antes del diseño, no al final."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La normativa de seguridad y de compatibilidad electromagnética (EMC) exige distancias…",
"Comprueba los requisitos del producto antes del diseño, no al final."
],
"d": 7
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
"cap": ""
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar el contorno: la fábrica no sabe por dónde cortar. No enviar el fichero de taladros o enviarlo con unidades distintas de las del Gerber. Confundir el sentido de la máscara . Serigrafía sobre los pads…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Antes de generar nada, pasa el DRC con las reglas del fabricante concreto.",
"Genera los Gerber marcando todas las capas necesarias, incluido el contorno , que es el…",
"Genera el taladro por separado, indicando si las medidas son del agujero acabado o…"
],
"d": 7
}
]
}
];
