/* Reels generados a partir del desarrollo teórico de cada tema. */
window.REELS = [
{
"id": "t1-1",
"tema": "T1",
"title": "Introducción a la electrónica en 30 s",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Introducción a la electrónica en 30 s",
"sub": "Objetivo: Situar la electrónica analógica y digital, repasar los conceptos de circuito necesarios (divisores, Thévenin…",
"d": 6,
"cap": "Objetivo: Situar la electrónica analógica y digital, repasar los conceptos de circuito necesarios (divisores, Thévenin, carga) y entender los…",
"say": "En un minuto, lo esencial de introducción a la electrónica. Objetivo: Situar la electrónica analógica y digital, repasar los conceptos de circuito necesarios (divisores, Thévenin, carga) y entender los semiconductores, el dopado y la unión PN. La electrónica trabaja con señales que llevan información."
},
{
"t": "img",
"src": "reels-img/t1-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Un átomo con un electrón de más aporta un portador libre (N); uno con uno de menos deja un hueco que se comporta como carga positiva (P).",
"say": "Mira esta figura del tema. Un átomo con un electrón de más aporta un portador libre (N); uno con uno de menos deja un hueco que se comporta como carga positiva (P)."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Divisor de tensión V_{x}=V(R_{x})/(Σ R) y divisor de corriente .",
"Thévenin : cualquier red lineal vista desde dos terminales equivale a V_{th} en serie con…",
"Efecto de carga : si la etapa siguiente tiene una resistencia de entrada comparable a R_{th}…",
"Potencia P=VI=I^{2}R: en el examen hay que comprobar que ningún componente supera su potencia…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, divisor de tensión V_{x}=V(R_{x})/(Σ R) y divisor de corriente. Después, thévenin : cualquier red lineal vista desde dos terminales equivale a V_{th} en serie con R_{th}. Es la forma de analizar la base de un transistor con divisor. Luego, efecto de carga : si la etapa siguiente tiene una resistencia de entrada comparable a R_{th}, «roba» tensión. Por eso se intercala un seguidor (tema 5). Y por último, potencia P=VI=I^{2}R: en el examen hay que comprobar que ningún componente supera su potencia máxima (las resistencias se eligen «priorizando que la potencia no supere 250 mW»)."
},
{
"t": "end",
"items": [
"Objetivo: Situar la electrónica analógica y digital, repasar los conceptos de circuito…",
"Divisor de tensión V_{x}=V(R_{x})/(Σ R) y divisor de corriente .",
"Thévenin : cualquier red lineal vista desde dos terminales equivale a V_{th} en serie…"
],
"d": 7,
"say": "Repasemos. Objetivo: Situar la electrónica analógica y digital, repasar los conceptos de circuito necesarios (divisores, Thévenin, carga) y entender los semiconductores, el dopado y la unión PN. Divisor de tensión V_{x}=V(R_{x})/(Σ R) y divisor de corriente. Con esto ya tienes lo importante de introducción a la electrónica."
}
]
},
{
"id": "t1-2",
"tema": "T1",
"title": "Los semiconductores en dos ideas",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Los semiconductores en dos ideas",
"sub": "El silicio puro conduce poco.",
"d": 6,
"cap": "El silicio puro conduce poco.",
"say": "Vamos con los semiconductores en dos ideas. El silicio puro conduce poco. Se le dopa : con átomos pentavalentes (fósforo) sobran electrones libres → tipo N; con trivalentes (boro) faltan electrones, es decir, sobran huecos → tipo P."
},
{
"t": "img",
"src": "reels-img/t1-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Electrones y huecos se recombinan en la unión y dejan iones fijos que crean un campo eléctrico opuesto a seguir difundiendo.",
"say": "Mira esta figura del tema. Electrones y huecos se recombinan en la unión y dejan iones fijos que crean un campo eléctrico opuesto a seguir difundiendo."
},
{
"t": "mapa",
"head": "Los semiconductores en dos ideas",
"items": [
"El silicio puro conduce poco.",
"Se le dopa : con átomos pentavalentes (fósforo) sobran electrones libres → tipo…",
"Ambos tipos son eléctricamente neutros ; solo cambia qué portador es…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el silicio puro conduce poco. La segunda: se le dopa : con átomos pentavalentes (fósforo) sobran electrones libres → tipo N; con trivalentes (boro) faltan electrones, es decir, sobran huecos → tipo P. Y la tercera: ambos tipos son eléctricamente neutros; solo cambia qué portador es mayoritario.",
"_head": "En pocas ideas",
"_items": [
"El silicio puro conduce poco.",
"Se le dopa : con átomos pentavalentes (fósforo) sobran electrones libres → tipo N ; con…",
"Ambos tipos son eléctricamente neutros ; solo cambia qué portador es mayoritario."
]
},
{
"t": "end",
"items": [
"El silicio puro conduce poco.",
"Se le dopa : con átomos pentavalentes (fósforo) sobran electrones libres → tipo N ; con…",
"Ambos tipos son eléctricamente neutros ; solo cambia qué portador es mayoritario."
],
"d": 7,
"say": "Repasemos. El silicio puro conduce poco. Se le dopa : con átomos pentavalentes (fósforo) sobran electrones libres → tipo N; con trivalentes (boro) faltan electrones, es decir, sobran huecos → tipo P. Con esto ya tienes lo importante de los semiconductores en dos ideas."
}
]
},
{
"id": "t1-3",
"tema": "T1",
"title": "Dos herramientas que usarás en todo el curso",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Dos herramientas que usarás en todo el curso",
"sub": "Divisor de tensión: dos resistencias en serie reparten la tensión en proporción a su valor, V_{x}=VR_{x}/Σ R, pero solo…",
"d": 6,
"cap": "Divisor de tensión: dos resistencias en serie reparten la tensión en proporción a su valor, V_{x}=VR_{x}/Σ R, pero solo si no se saca corriente .",
"say": "Vamos con dos herramientas que usarás en todo el curso. Divisor de tensión: dos resistencias en serie reparten la tensión en proporción a su valor, V_{x}=VR_{x}/Σ R, pero solo si no se saca corriente. Si conectas una carga, esta queda en paralelo con una de las resistencias y la tensión baja ( efecto de carga )."
},
{
"t": "img",
"src": "reels-img/t1-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen."
},
{
"t": "mapa",
"head": "Dos herramientas que usarás en…",
"items": [
"Divisor de tensión: dos resistencias en serie reparten la tensión en proporción…",
"Si conectas una carga, esta queda en paralelo con una de las resistencias y la…",
"Thévenin resume cualquier red lineal vista desde dos bornes como una fuente…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: divisor de tensión: dos resistencias en serie reparten la tensión en proporción a su valor, V_{x}=VR_{x}/Σ R, pero solo si no se saca corriente. La segunda: si conectas una carga, esta queda en paralelo con una de las resistencias y la tensión baja ( efecto de carga ). Y la tercera: thévenin resume cualquier red lineal vista desde dos bornes como una fuente V_{th} en serie con R_{th}: así, cualquier carga se calcula en un solo paso.",
"_head": "En pocas ideas",
"_items": [
"Divisor de tensión: dos resistencias en serie reparten la tensión en proporción a su valor…",
"Si conectas una carga, esta queda en paralelo con una de las resistencias y la tensión baja (…",
"Thévenin resume cualquier red lineal vista desde dos bornes como una fuente V_{th} en serie…"
]
},
{
"t": "end",
"items": [
"Divisor de tensión: dos resistencias en serie reparten la tensión en proporción a su…",
"Si conectas una carga, esta queda en paralelo con una de las resistencias y la tensión…",
"Thévenin resume cualquier red lineal vista desde dos bornes como una fuente V_{th} en…"
],
"d": 7,
"say": "Repasemos. Divisor de tensión: dos resistencias en serie reparten la tensión en proporción a su valor, V_{x}=VR_{x}/Σ R, pero solo si no se saca corriente. Si conectas una carga, esta queda en paralelo con una de las resistencias y la tensión baja ( efecto de carga ). Con esto ya tienes lo importante de dos herramientas que usarás en todo el curso."
}
]
},
{
"id": "t1-5",
"tema": "T1",
"title": "Magnitudes básicas",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Magnitudes básicas",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con magnitudes básicas."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Tensión V (voltios): diferencia de potencial entre dos puntos.",
"Corriente I (amperios): carga que pasa por unidad de tiempo, I=dq/dt.",
"Potencia P=VI (vatios). Energía W=Pt (julios o kWh)."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, tensión V (voltios): diferencia de potencial entre dos puntos. Después, corriente I (amperios): carga que pasa por unidad de tiempo, I=dq/dt. Y por último, potencia P=VI (vatios). Energía W=Pt (julios o kWh)."
},
{
"t": "text",
"head": "Cuidado",
"body": "La corriente se mide en serie (el amperímetro se intercala) y la tensión en paralelo (el voltímetro se conecta entre los dos puntos).",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. La corriente se mide en serie (el amperímetro se intercala) y la tensión en paralelo (el voltímetro se conecta entre los dos puntos)."
},
{
"t": "end",
"items": [
"Tensión V (voltios): diferencia de potencial entre dos puntos.",
"Corriente I (amperios): carga que pasa por unidad de tiempo, I=dq/dt.",
"Potencia P=VI (vatios). Energía W=Pt (julios o kWh)."
],
"d": 7,
"say": "Repasemos. Tensión V (voltios): diferencia de potencial entre dos puntos. Corriente I (amperios): carga que pasa por unidad de tiempo, I=dq/dt. Con esto ya tienes lo importante de magnitudes básicas."
}
]
},
{
"id": "t1-6",
"tema": "T1",
"title": "Ley de Ohm y resistencia",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Ley de Ohm y resistencia",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con ley de Ohm y resistencia."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"V=R\\,I\\qquad R=\\rho\\,\\frac{L}{A}"
],
"alt": "V=RI R=ρL/A",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que V=RI R=ρL/A. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"ρ es la resistividad del material. Depende de la temperatura: en metales, la resistencia sube…",
"Potencia disipada en una resistencia: P=RI^{2}=V^{2}/R. Es calor y debe calcularse para elegir…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, ρ es la resistividad del material. Depende de la temperatura: en metales, la resistencia sube al calentar. Y por último, potencia disipada en una resistencia: P=RI^{2}=V^{2}/R. Es calor y debe calcularse para elegir la potencia nominal del componente."
},
{
"t": "text",
"head": "Leyes de Kirchhoff",
"body": "Nudos (KCL): la suma de corrientes que entran en un nudo es igual a la suma de las que salen.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Nudos (KCL): la suma de corrientes que entran en un nudo es igual a la suma de las que salen. Mallas (KVL): la suma de tensiones a lo largo de una malla cerrada es cero. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"V=RI R=ρL/A",
"ρ es la resistividad del material. Depende de la temperatura: en metales, la…",
"Potencia disipada en una resistencia: P=RI^{2}=V^{2}/R. Es calor y debe calcularse para…"
],
"d": 7,
"say": "Repasemos. ρ es la resistividad del material. Depende de la temperatura: en metales, la resistencia sube al calentar. Potencia disipada en una resistencia: P=RI^{2}=V^{2}/R. Es calor y debe calcularse para elegir la potencia nominal del componente. Con esto ya tienes lo importante de ley de Ohm y resistencia."
}
]
},
{
"id": "t1-7",
"tema": "T1",
"title": "Asociación de resistencias",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Asociación de resistencias",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con asociación de resistencias."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Serie: R_{eq}=R_{1}+R_{2}+…. Misma corriente en todas.",
"Paralelo: 1/R_{eq}=1/R_{1}+1/R_{2}+…. Misma tensión en todas. Para dos…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, serie: R_{eq}=R_{1}+R_{2}+…. Misma corriente en todas. Y por último, paralelo: 1/R_{eq}=1/R_{1}+1/R_{2}+…. Misma tensión en todas. Para dos: R_{eq}=(R_{1}R_{2})/(R_{1}+R_{2})."
},
{
"t": "text",
"head": "Cuidado",
"body": "Una resistencia en paralelo con otra menor da un valor menor que las dos, siempre.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Una resistencia en paralelo con otra menor da un valor menor que las dos, siempre."
},
{
"t": "end",
"items": [
"Serie: R_{eq}=R_{1}+R_{2}+…. Misma corriente en todas.",
"Paralelo: 1/R_{eq}=1/R_{1}+1/R_{2}+…. Misma tensión en todas. Para dos…"
],
"d": 7,
"say": "Repasemos. Serie: R_{eq}=R_{1}+R_{2}+…. Misma corriente en todas. Paralelo: 1/R_{eq}=1/R_{1}+1/R_{2}+…. Misma tensión en todas. Para dos: R_{eq}=(R_{1}R_{2})/(R_{1}+R_{2}). Con esto ya tienes lo importante de asociación de resistencias."
}
]
},
{
"id": "t1-9",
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
"Identifica el bloque del sistema en el que estás: sensor, acondicionamiento, conversión o…",
"Reduce la parte lineal con divisores o Thévenin antes de meter el componente no lineal.",
"Comprueba siempre corrientes y potencias frente a los máximos de la hoja de características."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, identifica el bloque del sistema en el que estás: sensor, acondicionamiento, conversión o actuación. Después, reduce la parte lineal con divisores o Thévenin antes de meter el componente no lineal. Y por último, comprueba siempre corrientes y potencias frente a los máximos de la hoja de características."
},
{
"t": "text",
"head": "Cuidado",
"body": "Creer que un semiconductor dopado tiene carga neta: es neutro. Olvidar el efecto de carga al conectar etapas. Elegir una resistencia sin comprobar su potencia.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Creer que un semiconductor dopado tiene carga neta: es neutro. Olvidar el efecto de carga al conectar etapas."
},
{
"t": "end",
"items": [
"Identifica el bloque del sistema en el que estás: sensor, acondicionamiento, conversión…",
"Reduce la parte lineal con divisores o Thévenin antes de meter el componente no lineal.",
"Comprueba siempre corrientes y potencias frente a los máximos de la hoja de…"
],
"d": 7,
"say": "Repasemos. Identifica el bloque del sistema en el que estás: sensor, acondicionamiento, conversión o actuación. Reduce la parte lineal con divisores o Thévenin antes de meter el componente no lineal. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t1-10",
"tema": "T1",
"title": "Problema tipo",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Problema tipo",
"sub": "Enunciado (Repaso previo al tema 2) Una fuente de 15 V alimenta un divisor con R_{1}=10 kΩ y R_{2}=5 kΩ. a) Tensión en…",
"d": 6,
"cap": "Enunciado (Repaso previo al tema 2) Una fuente de 15 V alimenta un divisor con R_{1}=10 kΩ y R_{2}=5 kΩ. a) Tensión en R_{2} en vacío. b) ¿Qué ocurre…",
"say": "Vamos con problema tipo. Enunciado (Repaso previo al tema 2) Una fuente de 15 V alimenta un divisor con R_{1}=10 kΩ y R_{2}=5 kΩ. a) Tensión en R_{2} en vacío. b) ¿Qué ocurre si se conecta una carga de 5 kΩ en paralelo con R_{2}? c) ¿Y si en lugar de la carga se conecta un seguidor de tensión? ✓ Ver solución paso a paso a) V_{2}=155/15=5 V. Equivalente Thévenin visto desde R_{2}: V_{th}=5 V, R_{th}=10∥5=3,33 kΩ. b) Con R_{L}=5 kΩ: R_{2}∥ R_{L}=2,5 kΩ ⇒ V=152,5/12,5=3 V."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Repaso previo al tema 2) Una fuente de 15 V alimenta un divisor con…",
"Equivalente Thévenin visto desde R_{2}: V_{th}=5 V, R_{th}=10∥5=3,33 kΩ. b) Con…",
"La carga ha hundido la tensión un 40 % : ése es el efecto de carga, y es la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Repaso previo al tema 2) Una fuente de 15 V alimenta un divisor con R_{1}=10 kΩ y R_{2}=5 kΩ. a) Tensión en R_{2} en vacío. b) ¿Qué ocurre si se conecta una carga de 5 kΩ en paralelo con R_{2}? c) ¿Y si en lugar de la carga se conecta un seguidor de tensión? ✓ Ver solución paso a paso a) V_{2}=155/15=5 V. La segunda: equivalente Thévenin visto desde R_{2}: V_{th}=5 V, R_{th}=10∥5=3,33 kΩ. b) Con R_{L}=5 kΩ: R_{2}∥ R_{L}=2,5 kΩ ⇒ V=152,5/12,5=3 V. Y la tercera: la carga ha hundido la tensión un 40 % : ése es el efecto de carga, y es la razón de que los problemas de examen pidan «añadir los componentes necesarios para que la corriente de entrada del circuito B no altere el valor». c) Un seguidor de tensión con amplificador operacional tiene resistencia de entrada enorme (idealmente infinita): no consume corriente, así que la tensión sigue siendo 5 V y la etapa siguiente recibe esa misma tensión con resistencia de salida casi nula.",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Repaso previo al tema 2) Una fuente de 15 V alimenta un divisor con R_{1}=10 kΩ y…",
"Equivalente Thévenin visto desde R_{2}: V_{th}=5 V, R_{th}=10∥5=3,33 kΩ. b) Con R_{L}=5 kΩ…",
"La carga ha hundido la tensión un 40 % : ése es el efecto de carga, y es la razón de que los…"
]
},
{
"t": "end",
"items": [
"Enunciado (Repaso previo al tema 2) Una fuente de 15 V alimenta un divisor con R_{1}=10…",
"Equivalente Thévenin visto desde R_{2}: V_{th}=5 V, R_{th}=10∥5=3,33 kΩ. b) Con R_{L}=5…",
"La carga ha hundido la tensión un 40 % : ése es el efecto de carga, y es la razón de…"
],
"d": 7,
"say": "Repasemos. Equivalente Thévenin visto desde R_{2}: V_{th}=5 V, R_{th}=10∥5=3,33 kΩ. b) Con R_{L}=5 kΩ: R_{2}∥ R_{L}=2,5 kΩ ⇒ V=152,5/12,5=3 V. Es la solución estándar. Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t2-1",
"tema": "T2",
"title": "El diodo rectificador en 30 s",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "El diodo rectificador en 30 s",
"sub": "Objetivo: Analizar circuitos con diodos mediante los modelos ideal y de 0,7 V, leer hojas de características y calcular…",
"d": 6,
"cap": "Objetivo: Analizar circuitos con diodos mediante los modelos ideal y de 0,7 V, leer hojas de características y calcular rectificadores de media onda…",
"say": "En un minuto, lo esencial de el diodo rectificador. Objetivo: Analizar circuitos con diodos mediante los modelos ideal y de 0,7 V, leer hojas de características y calcular rectificadores de media onda, onda completa y puente con filtro. Curva característica: el diodo conduce en directa a partir de V_{γ}≈0,7 V (silicio) y bloquea en inversa hasta V_{RRM}."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Ideal : interruptor cerrado en directa, abierto en inversa.",
"Con caída (el habitual): fuente de 0,7 V en directa.",
"Con resistencia r_{d}: para análisis más finos de pequeña señal.",
"Media onda : V_{dc}=(V_{p})/π, sólo conduce medio ciclo; PIV = V_{p}."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, ideal : interruptor cerrado en directa, abierto en inversa. Después, con caída (el habitual): fuente de 0,7 V en directa. Luego, con resistencia r_{d}: para análisis más finos de pequeña señal. Y por último, media onda : V_{dc}=(V_{p})/π, sólo conduce medio ciclo; PIV = V_{p}."
},
{
"t": "end",
"items": [
"Objetivo: Analizar circuitos con diodos mediante los modelos ideal y de 0,7 V, leer…",
"Ideal : interruptor cerrado en directa, abierto en inversa.",
"Con caída (el habitual): fuente de 0,7 V en directa."
],
"d": 7,
"say": "Repasemos. Objetivo: Analizar circuitos con diodos mediante los modelos ideal y de 0,7 V, leer hojas de características y calcular rectificadores de media onda, onda completa y puente con filtro. Ideal : interruptor cerrado en directa, abierto en inversa. Con esto ya tienes lo importante de el diodo rectificador."
}
]
},
{
"id": "t2-2",
"tema": "T2",
"title": "Un diodo es una válvula de una sola dirección",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Un diodo es una válvula de una sola dirección",
"sub": "Modelo práctico: ON si hay tensión directa ≥ 0,7 V (se comporta como una fuente de 0,7 V que no deja pasar corriente…",
"d": 6,
"cap": "Modelo práctico: ON si hay tensión directa ≥ 0,7 V (se comporta como una fuente de 0,7 V que no deja pasar corriente hacia atrás); OFF si no…",
"say": "Vamos con un diodo es una válvula de una sola dirección. Modelo práctico: ON si hay tensión directa ≥ 0,7 V (se comporta como una fuente de 0,7 V que no deja pasar corriente hacia atrás); OFF si no (circuito abierto). En todo problema de diodos haz lo mismo: 1) supón un estado, 2) resuelve el circuito, 3) comprueba: en un diodo ON la corriente debe salir positiva; en uno OFF la tensión V_{AK} debe ser < 0,7 V."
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
"t": "mapa",
"head": "Un diodo es una válvula de una…",
"items": [
"Modelo práctico: ON si hay tensión directa ≥ 0,7 V (se comporta como una fuente…",
"En todo problema de diodos haz lo mismo: 1) supón un estado, 2) resuelve el…",
"Si falla, cambia la hipótesis."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: modelo práctico: ON si hay tensión directa ≥ 0,7 V (se comporta como una fuente de 0,7 V que no deja pasar corriente hacia atrás); OFF si no (circuito abierto). La segunda: en todo problema de diodos haz lo mismo: 1) supón un estado, 2) resuelve el circuito, 3) comprueba: en un diodo ON la corriente debe salir positiva; en uno OFF la tensión V_{AK} debe ser < 0,7 V. Y la tercera: si falla, cambia la hipótesis.",
"_head": "En pocas ideas",
"_items": [
"Modelo práctico: ON si hay tensión directa ≥ 0,7 V (se comporta como una fuente de 0,7 V que…",
"En todo problema de diodos haz lo mismo: 1) supón un estado, 2) resuelve el circuito, 3)…",
"Si falla, cambia la hipótesis."
]
},
{
"t": "end",
"items": [
"Modelo práctico: ON si hay tensión directa ≥ 0,7 V (se comporta como una fuente de 0,7…",
"En todo problema de diodos haz lo mismo: 1) supón un estado, 2) resuelve el circuito…",
"Si falla, cambia la hipótesis."
],
"d": 7,
"say": "Repasemos. Modelo práctico: ON si hay tensión directa ≥ 0,7 V (se comporta como una fuente de 0,7 V que no deja pasar corriente hacia atrás); OFF si no (circuito abierto). En todo problema de diodos haz lo mismo: 1) supón un estado, 2) resuelve el circuito, 3) comprueba: en un diodo ON la corriente debe salir positiva; en uno OFF la tensión V_{AK} debe ser < 0,7 V. Con esto ya tienes lo importante de un diodo es una válvula de una sola dirección."
}
]
},
{
"id": "t2-3",
"tema": "T2",
"title": "De la alterna a la continua",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "De la alterna a la continua",
"sub": "Un rectificador deja pasar solo un sentido de la corriente.",
"d": 6,
"cap": "Un rectificador deja pasar solo un sentido de la corriente.",
"say": "Vamos con de la alterna a la continua. Un rectificador deja pasar solo un sentido de la corriente. En media onda usa un diodo (conduce medio ciclo, V_{dc}=V_{p}/π); en onda completa (puente de 4 diodos) aprovecha ambos semiciclos (V_{dc}=2V_{p}/π), pero caen dos diodos (1,4 V)."
},
{
"t": "img",
"src": "reels-img/t2-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "El diodo corta los semiciclos negativos; un condensador en paralelo con la carga alisa los pulsos y deja una tensión casi continua con un pequeño…",
"say": "Mira esta figura del tema. El diodo corta los semiciclos negativos; un condensador en paralelo con la carga alisa los pulsos y deja una tensión casi continua con un pequeño rizado."
},
{
"t": "mapa",
"head": "De la alterna a la continua",
"items": [
"Un rectificador deja pasar solo un sentido de la corriente.",
"En media onda usa un diodo (conduce medio ciclo, V_{dc}=V_{p}/π); en onda…",
"Para obtener una tensión casi constante se añade un condensador de filtro : se…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un rectificador deja pasar solo un sentido de la corriente. La segunda: en media onda usa un diodo (conduce medio ciclo, V_{dc}=V_{p}/π); en onda completa (puente de 4 diodos) aprovecha ambos semiciclos (V_{dc}=2V_{p}/π), pero caen dos diodos (1,4 V). Y la tercera: para obtener una tensión casi constante se añade un condensador de filtro : se carga hasta el pico y se descarga lentamente sobre la carga entre picos.",
"_head": "En pocas ideas",
"_items": [
"Un rectificador deja pasar solo un sentido de la corriente.",
"En media onda usa un diodo (conduce medio ciclo, V_{dc}=V_{p}/π); en onda completa (puente de…",
"Para obtener una tensión casi constante se añade un condensador de filtro : se carga hasta el…"
]
},
{
"t": "end",
"items": [
"Un rectificador deja pasar solo un sentido de la corriente.",
"En media onda usa un diodo (conduce medio ciclo, V_{dc}=V_{p}/π); en onda completa…",
"Para obtener una tensión casi constante se añade un condensador de filtro : se carga…"
],
"d": 7,
"say": "Repasemos. Un rectificador deja pasar solo un sentido de la corriente. En media onda usa un diodo (conduce medio ciclo, V_{dc}=V_{p}/π); en onda completa (puente de 4 diodos) aprovecha ambos semiciclos (V_{dc}=2V_{p}/π), pero caen dos diodos (1,4 V). Con esto ya tienes lo importante de de la alterna a la continua."
}
]
},
{
"id": "t2-5",
"tema": "T2",
"title": "Qué es la unión PN",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Qué es la unión PN",
"sub": "Al unir un semiconductor tipo P (huecos) con uno tipo N (electrones) aparece una zona de carga espacial que impide el…",
"d": 6,
"cap": "Así se logra el comportamiento rectificador.",
"say": "Vamos con qué es la unión PN. Al unir un semiconductor tipo P (huecos) con uno tipo N (electrones) aparece una zona de carga espacial que impide el paso de corriente en un sentido. Así se logra el comportamiento rectificador."
},
{
"t": "img",
"src": "reels-img/t2-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "En directa la corriente crece exponencialmente a partir de unos 0,7 V; en inversa solo circula una pequeña fuga.",
"say": "Mira esta figura del tema. En directa la corriente crece exponencialmente a partir de unos 0,7 V; en inversa solo circula una pequeña fuga."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Polarización directa: el ánodo es más positivo. Conduce a partir de unos 0,6–0,7 V en silicio.",
"Polarización inversa: apenas circula una corriente de fuga, hasta la tensión de ruptura."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, polarización directa: el ánodo es más positivo. Conduce a partir de unos 0,6–0,7 V en silicio. Y por último, polarización inversa: apenas circula una corriente de fuga, hasta la tensión de ruptura."
},
{
"t": "end",
"items": [
"Al unir un semiconductor tipo P (huecos) con uno tipo N (electrones) aparece una zona…",
"Polarización directa: el ánodo es más positivo. Conduce a partir de unos 0,6–0,7 V en…",
"Polarización inversa: apenas circula una corriente de fuga, hasta la tensión de ruptura."
],
"d": 7,
"say": "Repasemos. Al unir un semiconductor tipo P (huecos) con uno tipo N (electrones) aparece una zona de carga espacial que impide el paso de corriente en un sentido. Polarización directa: el ánodo es más positivo. Conduce a partir de unos 0,6–0,7 V en silicio. Con esto ya tienes lo importante de qué es la unión PN."
}
]
},
{
"id": "t2-6",
"tema": "T2",
"title": "Modelo de diodo ideal y aproximaciones",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Modelo de diodo ideal y aproximaciones",
"sub": "En primera aproximación, el diodo es un interruptor : cerrado en directa e inverso en inversa.",
"d": 6,
"cap": "En primera aproximación, el diodo es un interruptor : cerrado en directa e inverso en inversa.",
"say": "Vamos con modelo de diodo ideal y aproximaciones. En primera aproximación, el diodo es un interruptor : cerrado en directa e inverso en inversa. Con la caída de tensión, el diodo es una fuente de V_{γ}≈0,7 V en serie con un interruptor."
},
{
"t": "img",
"src": "reels-img/t2-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Sube el paso: se identifica la parte conductora, se resta la caída del diodo, y se obtienen Vdc, Idc y la tensión inversa de pico.",
"say": "Mira esta figura del tema. Sube el paso: se identifica la parte conductora, se resta la caída del diodo, y se obtienen Vdc, Idc y la tensión inversa de pico."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"I=I_S\\left(e^{V/(n V_T)}-1\\right)\\qquad V_T\\approx26\\ \\text{mV a }300\\ \\text{K}"
],
"alt": "I=I_{S}(e^{V/(n V_{T})}-1) V_{T}≈26 mV a300 K",
"note": "En primera aproximación, el diodo es un interruptor : cerrado en directa e inverso en inversa.",
"d": 9,
"cap": "Con la caída de tensión, el diodo es una fuente de V_{γ}≈0,7 V en serie con un interruptor.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que I=I_{S}(e^{V/(n V_{T})}-1) V_{T}≈26 mV a300 K. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "text",
"head": "Rectificador de media onda",
"body": "Dibuja la entrada senoidal v_{i}.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Dibuja la entrada senoidal v_{i}. Cuando v_{i}>V_{γ}, el diodo conduce y v_{o}=v_{i}-V_{γ}. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "La exponencial hace que una pequeña subida de tensión produzca una gran subida de corriente. Por eso se usa el modelo de caída constante.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. La exponencial hace que una pequeña subida de tensión produzca una gran subida de corriente. Por eso se usa el modelo de caída constante."
},
{
"t": "end",
"items": [
"I=I_{S}(e^{V/(n V_{T})}-1) V_{T}≈26 mV a300 K",
"En primera aproximación, el diodo es un interruptor : cerrado en directa e inverso en…",
"Con la caída de tensión, el diodo es una fuente de V_{γ}≈0,7 V en serie con un…"
],
"d": 7,
"say": "Repasemos. En primera aproximación, el diodo es un interruptor : cerrado en directa e inverso en inversa. Con la caída de tensión, el diodo es una fuente de V_{γ}≈0,7 V en serie con un interruptor. Con esto ya tienes lo importante de modelo de diodo ideal y aproximaciones."
}
]
},
{
"id": "t2-7",
"tema": "T2",
"title": "Rectificador de onda completa y filtrado",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Rectificador de onda completa y filtrado",
"sub": "Un condensador mayor reduce el rizado, pero aumenta la corriente de pico que deben soportar los diodos en la carga…",
"d": 6,
"cap": "Un condensador mayor reduce el rizado, pero aumenta la corriente de pico que deben soportar los diodos en la carga inicial.",
"say": "Vamos con rectificador de onda completa y filtrado. Un condensador mayor reduce el rizado, pero aumenta la corriente de pico que deben soportar los diodos en la carga inicial."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"V_{med}=\\frac{2V_p}{\\pi}\\quad\\text{(onda completa)}"
],
"alt": "V_{med}=(2V_{p})/π (onda completa)",
"note": "Un condensador mayor reduce el rizado, pero aumenta la corriente de pico que deben soportar los diodos en la carga inicial.",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que V_{med}=(2V_{p})/π (onda completa). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Puente de Graetz (cuatro diodos): ambos semiciclos aprovechan la corriente; la frecuencia del…",
"Condensador de filtrado: en paralelo con la carga, se carga en los picos y se descarga entre…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, puente de Graetz (cuatro diodos): ambos semiciclos aprovechan la corriente; la frecuencia del rizado se duplica. Y por último, condensador de filtrado: en paralelo con la carga, se carga en los picos y se descarga entre ellos. Rizado aproximado: Δ V≈I/fC."
},
{
"t": "end",
"items": [
"V_{med}=(2V_{p})/π (onda completa)",
"Un condensador mayor reduce el rizado, pero aumenta la corriente de pico que deben…",
"Puente de Graetz (cuatro diodos): ambos semiciclos aprovechan la corriente; la…"
],
"d": 7,
"say": "Repasemos. Un condensador mayor reduce el rizado, pero aumenta la corriente de pico que deben soportar los diodos en la carga inicial. Puente de Graetz (cuatro diodos): ambos semiciclos aprovechan la corriente; la frecuencia del rizado se duplica. Con esto ya tienes lo importante de rectificador de onda completa y filtrado."
}
]
},
{
"id": "t2-9",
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
"Supón el estado de cada diodo y marca el circuito equivalente.",
"Resuelve con las leyes de Kirchhoff y comprueba cada hipótesis (corriente positiva en los ON…",
"En rectificadores, dibuja la forma de onda y marca los valores de pico, medio y de rizado.",
"Comprueba I_{F}, V_{RRM} y la potencia frente a la hoja de características."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, supón el estado de cada diodo y marca el circuito equivalente. Después, resuelve con las leyes de Kirchhoff y comprueba cada hipótesis (corriente positiva en los ON, V_{AK}<0,7 en los OFF). Luego, en rectificadores, dibuja la forma de onda y marca los valores de pico, medio y de rizado. Y por último, comprueba I_{F}, V_{RRM} y la potencia frente a la hoja de características."
},
{
"t": "text",
"head": "Cuidado",
"body": "No comprobar la hipótesis ON/OFF (es la mitad de la nota del problema). Olvidar que en el puente caen dos diodos (1,4 V) y en el de toma media sólo uno. Confundir el valor eficaz del secundario con el de pico…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. No comprobar la hipótesis ON/OFF (es la mitad de la nota del problema). Olvidar que en el puente caen dos diodos (1,4 V) y en el de toma media sólo uno."
},
{
"t": "end",
"items": [
"Supón el estado de cada diodo y marca el circuito equivalente.",
"Resuelve con las leyes de Kirchhoff y comprueba cada hipótesis (corriente positiva en…",
"En rectificadores, dibuja la forma de onda y marca los valores de pico, medio y de…"
],
"d": 7,
"say": "Repasemos. Supón el estado de cada diodo y marca el circuito equivalente. Resuelve con las leyes de Kirchhoff y comprueba cada hipótesis (corriente positiva en los ON, V_{AK}<0,7 en los OFF). Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t2-10",
"tema": "T2",
"title": "Rectificador de media onda, paso a paso",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Rectificador de media onda, paso a paso",
"sub": "En un rectificador con un solo diodo, la salida es la mitad positiva de la entrada, desplazada por la caída del diodo.",
"d": 6,
"cap": "En un rectificador con un solo diodo, la salida es la mitad positiva de la entrada, desplazada por la caída del diodo.",
"say": "Vamos con rectificador de media onda, paso a paso. En un rectificador con un solo diodo, la salida es la mitad positiva de la entrada, desplazada por la caída del diodo. Con esa forma de onda se calculan el valor medio, la corriente y la tensión inversa que soporta el diodo."
},
{
"t": "mapa",
"head": "Rectificador de media onda…",
"items": [
"En un rectificador con un solo diodo, la salida es la mitad positiva de la…",
"Con esa forma de onda se calculan el valor medio, la corriente y la tensión…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: en un rectificador con un solo diodo, la salida es la mitad positiva de la entrada, desplazada por la caída del diodo. La segunda: con esa forma de onda se calculan el valor medio, la corriente y la tensión inversa que soporta el diodo.",
"_head": "En pocas ideas",
"_items": [
"En un rectificador con un solo diodo, la salida es la mitad positiva de la entrada, desplazada…",
"Con esa forma de onda se calculan el valor medio, la corriente y la tensión inversa que…"
]
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar Vm/π sin restar antes la caída del diodo. Confundir el valor medio con el valor eficaz de la salida. Olvidar que en el semiciclo negativo la salida es cero, no negativa.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar Vm/π sin restar antes la caída del diodo. Confundir el valor medio con el valor eficaz de la salida."
},
{
"t": "end",
"items": [
"En un rectificador con un solo diodo, la salida es la mitad positiva de la entrada…",
"Con esa forma de onda se calculan el valor medio, la corriente y la tensión inversa que…"
],
"d": 7,
"say": "Repasemos. En un rectificador con un solo diodo, la salida es la mitad positiva de la entrada, desplazada por la caída del diodo. Con esa forma de onda se calculan el valor medio, la corriente y la tensión inversa que soporta el diodo. Con esto ya tienes lo importante de rectificador de media onda, paso a paso."
}
]
},
{
"id": "t2-11",
"tema": "T2",
"title": "Problema tipo",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Problema tipo",
"sub": "Enunciado (Tipo examen) Fuente de alimentación con transformador de 230/12 V eficaces, puente de diodos 1N4001…",
"d": 6,
"cap": "Enunciado (Tipo examen) Fuente de alimentación con transformador de 230/12 V eficaces, puente de diodos 1N4001, condensador de 1000 µF y carga de 220…",
"say": "Vamos con problema tipo. Enunciado (Tipo examen) Fuente de alimentación con transformador de 230/12 V eficaces, puente de diodos 1N4001, condensador de 1000 µF y carga de 220 Ω a 50 Hz. Calcular la tensión de pico a la salida, el rizado, la tensión media, la corriente media por cada diodo y la PIV; comprobar que los diodos valen. ✓ Ver solución paso a paso Pico del secundario : V_{p}=√2·12=16,97 V."
},
{
"t": "img",
"src": "reels-img/t2-11.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Sube el paso: se calcula la tensión de pico, el rizado y la tensión media.",
"say": "Mira esta figura del tema. Sube el paso: se calcula la tensión de pico, el rizado y la tensión media."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Tipo examen) Fuente de alimentación con transformador de 230/12 V…",
"Calcular la tensión de pico a la salida, el rizado, la tensión media, la…",
"Con el puente caen dos diodos: V_{p}'=16,97-1,4=15,57 V."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Tipo examen) Fuente de alimentación con transformador de 230/12 V eficaces, puente de diodos 1N4001, condensador de 1000 µF y carga de 220 Ω a 50 Hz. La segunda: calcular la tensión de pico a la salida, el rizado, la tensión media, la corriente media por cada diodo y la PIV; comprobar que los diodos valen. ✓ Ver solución paso a paso Pico del secundario : V_{p}=√2·12=16,97 V. Y la tercera: con el puente caen dos diodos: V_{p}'=16,97-1,4=15,57 V.",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Tipo examen) Fuente de alimentación con transformador de 230/12 V eficaces, puente…",
"Calcular la tensión de pico a la salida, el rizado, la tensión media, la corriente media por…",
"Con el puente caen dos diodos: V_{p}'=16,97-1,4=15,57 V."
]
},
{
"t": "end",
"items": [
"Enunciado (Tipo examen) Fuente de alimentación con transformador de 230/12 V eficaces…",
"Calcular la tensión de pico a la salida, el rizado, la tensión media, la corriente…",
"Con el puente caen dos diodos: V_{p}'=16,97-1,4=15,57 V."
],
"d": 7,
"say": "Repasemos. Enunciado (Tipo examen) Fuente de alimentación con transformador de 230/12 V eficaces, puente de diodos 1N4001, condensador de 1000 µF y carga de 220 Ω a 50 Hz. Con el puente caen dos diodos: V_{p}'=16,97-1,4=15,57 V. Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t2-12",
"tema": "T2",
"title": "Rectificador en puente con filtro de condensador",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Rectificador en puente con filtro de condensador",
"sub": "Con un condensador a la salida del rectificador la tensión es casi continua; el rizado depende de la corriente, la…",
"d": 6,
"cap": "Con un condensador a la salida del rectificador la tensión es casi continua; el rizado depende de la corriente, la frecuencia y la capacidad.",
"say": "Vamos con rectificador en puente con filtro de condensador. Con un condensador a la salida del rectificador la tensión es casi continua; el rizado depende de la corriente, la frecuencia y la capacidad. Vídeos para aprender y practicar."
},
{
"t": "mapa",
"head": "Rectificador en puente con…",
"items": [
"Con un condensador a la salida del rectificador la tensión es casi continua; el…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: con un condensador a la salida del rectificador la tensión es casi continua; el rizado depende de la corriente, la frecuencia y la capacidad. La segunda: vídeos para aprender y practicar. Y la tercera: vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios parecidos paso a paso.",
"_head": "En pocas ideas",
"_items": [
"Con un condensador a la salida del rectificador la tensión es casi continua; el rizado depende…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios…"
]
},
{
"t": "end",
"items": [
"Con un condensador a la salida del rectificador la tensión es casi continua; el rizado…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 7,
"say": "Repasemos. Con un condensador a la salida del rectificador la tensión es casi continua; el rizado depende de la corriente, la frecuencia y la capacidad. Vídeos para aprender y practicar. Con esto ya tienes lo importante de rectificador en puente con filtro de condensador."
}
]
},
{
"id": "t3-1",
"tema": "T3",
"title": "Otros diodos: zener, LED y fotodiodos en 30 s",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Otros diodos: zener, LED y fotodiodos en 30 s",
"sub": "Objetivo: Diseñar y analizar reguladores y limitadores con diodo zener, dimensionar circuitos con LED y conocer…",
"d": 6,
"cap": "Objetivo: Diseñar y analizar reguladores y limitadores con diodo zener, dimensionar circuitos con LED y conocer fotodiodos, LDR y diodos especiales.",
"say": "En un minuto, lo esencial de otros diodos: zener, LED y fotodiodos. Objetivo: Diseñar y analizar reguladores y limitadores con diodo zener, dimensionar circuitos con LED y conocer fotodiodos, LDR y diodos especiales. Diodo zener: se usa en polarización inversa, trabajando en la zona de ruptura, donde mantiene una tensión casi constante V_{Z} aunque varíe la corriente."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Con V_{in} mínima y carga máxima (la que más corriente pide), debe quedar I_{Z}≥ I_{Zmin} ⇒…",
"Con V_{in} máxima y sin carga , todo I_{S} pasa por el zener: debe ser I_{Z}≤ I_{ZM} y…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, con V_{in} mínima y carga máxima (la que más corriente pide), debe quedar I_{Z}≥ I_{Zmin} ⇒ fija el valor máximo de R_{S}. Y por último, con V_{in} máxima y sin carga, todo I_{S} pasa por el zener: debe ser I_{Z}≤ I_{ZM} y P=V_{Z}I_{Z}≤ P_{D} ⇒ fija el valor mínimo de R_{S}."
},
{
"t": "end",
"items": [
"Objetivo: Diseñar y analizar reguladores y limitadores con diodo zener, dimensionar…",
"Con V_{in} mínima y carga máxima (la que más corriente pide), debe quedar I_{Z}≥…",
"Con V_{in} máxima y sin carga , todo I_{S} pasa por el zener: debe ser I_{Z}≤ I_{ZM} y…"
],
"d": 7,
"say": "Repasemos. Objetivo: Diseñar y analizar reguladores y limitadores con diodo zener, dimensionar circuitos con LED y conocer fotodiodos, LDR y diodos especiales. Con V_{in} mínima y carga máxima (la que más corriente pide), debe quedar I_{Z}≥ I_{Zmin} ⇒ fija el valor máximo de R_{S}. Con esto ya tienes lo importante de otros diodos: zener, LED y fotodiodos."
}
]
},
{
"id": "t3-2",
"tema": "T3",
"title": "El zener: un diodo hecho para trabajar en…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "El zener: un diodo hecho para trabajar en inversa",
"sub": "Un diodo zener se construye para que, polarizado en inversa , entre en ruptura a una tensión definida V_{Z} y la…",
"d": 6,
"cap": "Un diodo zener se construye para que, polarizado en inversa , entre en ruptura a una tensión definida V_{Z} y la mantenga casi constante aunque…",
"say": "Vamos con el zener: un diodo hecho para trabajar en inversa. Un diodo zener se construye para que, polarizado en inversa, entre en ruptura a una tensión definida V_{Z} y la mantenga casi constante aunque cambie la corriente (entre I_{Zmin} e I_{ZM}). Se usa como regulador : una resistencia serie R_{S} absorbe el exceso de tensión, y el zener fija la salida."
},
{
"t": "img",
"src": "reels-img/t3-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Polarizado en inversa, el Zener mantiene casi constante su tensión aunque cambie la corriente; la resistencia en serie absorbe el exceso.",
"say": "Mira esta figura del tema. Polarizado en inversa, el Zener mantiene casi constante su tensión aunque cambie la corriente; la resistencia en serie absorbe el exceso."
},
{
"t": "mapa",
"head": "El zener: un diodo hecho para…",
"items": [
"Un diodo zener se construye para que, polarizado en inversa , entre en ruptura…",
"Se usa como regulador : una resistencia serie R_{S} absorbe el exceso de…",
"Receta: (1) comprueba que el zener está en ruptura (quítalo y mira si la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un diodo zener se construye para que, polarizado en inversa, entre en ruptura a una tensión definida V_{Z} y la mantenga casi constante aunque cambie la corriente (entre I_{Zmin} e I_{ZM}). La segunda: se usa como regulador : una resistencia serie R_{S} absorbe el exceso de tensión, y el zener fija la salida. Y la tercera: receta: (1) comprueba que el zener está en ruptura (quítalo y mira si la tensión en vacío supera V_{Z}); (2) I_{S}=(V_{in}-V_{Z})/R_{S}; (3) I_{Z}=I_{S}-I_{L}; (4) verifica I_{Zmin}≤ I_{Z}≤ I_{ZM} y P_{Z}=V_{Z}I_{Z}≤ P_{D}.",
"_head": "En pocas ideas",
"_items": [
"Un diodo zener se construye para que, polarizado en inversa , entre en ruptura a una tensión…",
"Se usa como regulador : una resistencia serie R_{S} absorbe el exceso de tensión, y el zener…",
"Receta: (1) comprueba que el zener está en ruptura (quítalo y mira si la tensión en vacío…"
]
},
{
"t": "end",
"items": [
"Un diodo zener se construye para que, polarizado en inversa , entre en ruptura a una…",
"Se usa como regulador : una resistencia serie R_{S} absorbe el exceso de tensión, y el…",
"Receta: (1) comprueba que el zener está en ruptura (quítalo y mira si la tensión en…"
],
"d": 7,
"say": "Repasemos. Un diodo zener se construye para que, polarizado en inversa, entre en ruptura a una tensión definida V_{Z} y la mantenga casi constante aunque cambie la corriente (entre I_{Zmin} e I_{ZM}). Se usa como regulador : una resistencia serie R_{S} absorbe el exceso de tensión, y el zener fija la salida. Con esto ya tienes lo importante de el zener: un diodo hecho para trabajar en inversa."
}
]
},
{
"id": "t3-3",
"tema": "T3",
"title": "LED, fotodiodos y recortadores",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "LED, fotodiodos y recortadores",
"sub": "Un LED es un diodo que emite luz: cae V_{F} (1,8–3,3 V según el color) y necesita su corriente limitada por una…",
"d": 6,
"cap": "Un LED es un diodo que emite luz: cae V_{F} (1,8–3,3 V según el color) y necesita su corriente limitada por una resistencia , R=(V-V_{F})/I_{F} (típ.",
"say": "Vamos con LED, fotodiodos y recortadores. Un LED es un diodo que emite luz: cae V_{F} (1,8–3,3 V según el color) y necesita su corriente limitada por una resistencia, R=(V-V_{F})/I_{F} (típ. Un fotodiodo en inversa genera corriente proporcional a la luz; una LDR baja su resistencia con la luz (se usa con un divisor)."
},
{
"t": "mapa",
"head": "LED, fotodiodos y recortadores",
"items": [
"Un LED es un diodo que emite luz: cae V_{F} (1,8–3,3 V según el color) y…",
"I_{F}≈10–20 mA).",
"Un fotodiodo en inversa genera corriente proporcional a la luz; una LDR baja su…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un LED es un diodo que emite luz: cae V_{F} (1,8–3,3 V según el color) y necesita su corriente limitada por una resistencia, R=(V-V_{F})/I_{F} (típ. La segunda: i_{F}≈10–20 mA). Y la tercera: un fotodiodo en inversa genera corriente proporcional a la luz; una LDR baja su resistencia con la luz (se usa con un divisor).",
"_head": "En pocas ideas",
"_items": [
"Un LED es un diodo que emite luz: cae V_{F} (1,8–3,3 V según el color) y necesita su corriente…",
"I_{F}≈10–20 mA).",
"Un fotodiodo en inversa genera corriente proporcional a la luz; una LDR baja su resistencia…"
]
},
{
"t": "end",
"items": [
"Un LED es un diodo que emite luz: cae V_{F} (1,8–3,3 V según el color) y necesita su…",
"I_{F}≈10–20 mA).",
"Un fotodiodo en inversa genera corriente proporcional a la luz; una LDR baja su…"
],
"d": 7,
"say": "Repasemos. Un LED es un diodo que emite luz: cae V_{F} (1,8–3,3 V según el color) y necesita su corriente limitada por una resistencia, R=(V-V_{F})/I_{F} (típ. I_{F}≈10–20 mA). Con esto ya tienes lo importante de LED, fotodiodos y recortadores."
}
]
},
{
"id": "t3-5",
"tema": "T3",
"title": "Diodo zener",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Diodo zener",
"sub": "El diodo zener se polariza en inversa por encima de su tensión zener V_{Z}.",
"d": 6,
"cap": "Ahí la tensión queda fija, casi independiente de la corriente.",
"say": "Vamos con diodo zener. El diodo zener se polariza en inversa por encima de su tensión zener V_{Z}. Ahí la tensión queda fija, casi independiente de la corriente."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"R_S=\\frac{V_{in}-V_Z}{I_Z+I_L}"
],
"alt": "R_{S}=(V_{in}-V_{Z})/(I_{Z}+I_{L})",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que R_{S}=(V_{in}-V_{Z})/(I_{Z}+I_{L}). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Resistencia R_{S} en serie para limitar la corriente y disipar la diferencia de tensión.",
"Corriente mínima para mantenerse en zona zener y máxima por potencia: hay que respetar ambos…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, resistencia R_{S} en serie para limitar la corriente y disipar la diferencia de tensión. Y por último, corriente mínima para mantenerse en zona zener y máxima por potencia: hay que respetar ambos límites."
},
{
"t": "text",
"head": "Cuidado",
"body": "Si la corriente de carga cambia mucho, el zener deja de regular. Comprueba siempre la corriente mínima y la máxima.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Si la corriente de carga cambia mucho, el zener deja de regular. Comprueba siempre la corriente mínima y la máxima."
},
{
"t": "end",
"items": [
"R_{S}=(V_{in}-V_{Z})/(I_{Z}+I_{L})",
"El diodo zener se polariza en inversa por encima de su tensión zener V_{Z}.",
"Resistencia R_{S} en serie para limitar la corriente y disipar la diferencia de tensión."
],
"d": 7,
"say": "Repasemos. El diodo zener se polariza en inversa por encima de su tensión zener V_{Z}. Resistencia R_{S} en serie para limitar la corriente y disipar la diferencia de tensión. Con esto ya tienes lo importante de diodo zener."
}
]
},
{
"id": "t3-6",
"tema": "T3",
"title": "LED y fotodiodo",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "LED y fotodiodo",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con LED y fotodiodo."
},
{
"t": "img",
"src": "reels-img/t3-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "El LED conduce desde su tensión directa y la corriente solo la fija el resto del circuito, así que la resistencia la limita al valor deseado.",
"say": "Mira esta figura del tema. El LED conduce desde su tensión directa y la corriente solo la fija el resto del circuito, así que la resistencia la limita al valor deseado."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"R=\\frac{V_{fuente}-V_{LED}}{I_{LED}}"
],
"alt": "R=(V_{fuente}-V_{LED})/(I_{LED})",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que R=(V_{fuente}-V_{LED})/(I_{LED}). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"LED : al conducir en directa emite luz. Su caída de tensión depende del color: ~1,8 V (rojo) a…",
"Fotodiodo : en inversa, la luz genera corriente proporcional a la iluminación. Se usa como…",
"Ambos necesitan resistencia limitadora en directa, igual que cualquier diodo."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, LED : al conducir en directa emite luz. Su caída de tensión depende del color: ~1,8 V (rojo) a ~3,2 V (azul o blanco). Después, fotodiodo : en inversa, la luz genera corriente proporcional a la iluminación. Se usa como sensor. Y por último, ambos necesitan resistencia limitadora en directa, igual que cualquier diodo."
},
{
"t": "text",
"head": "Diseño de la resistencia de un LED",
"body": "Ejemplo: fuente de 5 V, LED rojo de 1,8 V y 15 mA.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Ejemplo: fuente de 5 V, LED rojo de 1,8 V y 15 mA. R=(5-1,8)/0,015≈213Ω; se elige el valor normalizado superior, 220 Ω. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"R=(V_{fuente}-V_{LED})/(I_{LED})",
"LED : al conducir en directa emite luz. Su caída de tensión depende del color: ~1,8 V…",
"Fotodiodo : en inversa, la luz genera corriente proporcional a la iluminación. Se usa…"
],
"d": 7,
"say": "Repasemos. LED : al conducir en directa emite luz. Su caída de tensión depende del color: ~1,8 V (rojo) a ~3,2 V (azul o blanco). Fotodiodo : en inversa, la luz genera corriente proporcional a la iluminación. Se usa como sensor. Con esto ya tienes lo importante de LED y fotodiodo."
}
]
},
{
"id": "t3-8",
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
"t": "img",
"src": "reels-img/t3-8.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Comprueba primero si el zener está en ruptura (quítalo y mira la tensión en vacío).",
"Calcula I_{S}, I_{L} e I_{Z}=I_{S}-I_{L} y verifica I_{Zmin}≤ I_{Z}≤ I_{ZM} y la potencia.",
"Para diseñar R_{S}, estudia los DOS casos extremos (Vin mín con carga máxima y Vin máx sin…",
"Con LED: fija I_{F}, calcula R, redondea al valor comercial y comprueba la potencia de la…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, comprueba primero si el zener está en ruptura (quítalo y mira la tensión en vacío). Después, calcula I_{S}, I_{L} e I_{Z}=I_{S}-I_{L} y verifica I_{Zmin}≤ I_{Z}≤ I_{ZM} y la potencia. Luego, para diseñar R_{S}, estudia los DOS casos extremos (Vin mín con carga máxima y Vin máx sin carga) y toma un valor intermedio. Y por último, con LED: fija I_{F}, calcula R, redondea al valor comercial y comprueba la potencia de la resistencia."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar el zener en directa: trabaja en INVERSA (en directa es un diodo normal de 0,7 V). Olvidar comprobar que el zener está en ruptura antes de aplicar las fórmulas. Dimensionar R_{S} sólo para el caso nominal…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar el zener en directa: trabaja en INVERSA (en directa es un diodo normal de 0,7 V). Olvidar comprobar que el zener está en ruptura antes de aplicar las fórmulas."
},
{
"t": "end",
"items": [
"Comprueba primero si el zener está en ruptura (quítalo y mira la tensión en vacío).",
"Calcula I_{S}, I_{L} e I_{Z}=I_{S}-I_{L} y verifica I_{Zmin}≤ I_{Z}≤ I_{ZM} y la…",
"Para diseñar R_{S}, estudia los DOS casos extremos (Vin mín con carga máxima y Vin máx…"
],
"d": 7,
"say": "Repasemos. Comprueba primero si el zener está en ruptura (quítalo y mira la tensión en vacío). Calcula I_{S}, I_{L} e I_{Z}=I_{S}-I_{L} y verifica I_{Zmin}≤ I_{Z}≤ I_{ZM} y la potencia. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t3-9",
"tema": "T3",
"title": "Problema tipo",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Problema tipo",
"sub": "Enunciado (Examen de enero de 2023, problema 1) Un LED se enciende según la luz que recibe una LDR.",
"d": 6,
"cap": "Enunciado (Examen de enero de 2023, problema 1) Un LED se enciende según la luz que recibe una LDR.",
"say": "Vamos con problema tipo. Enunciado (Examen de enero de 2023, problema 1) Un LED se enciende según la luz que recibe una LDR. La base del transistor la alimenta un divisor desde +5 V con R=10 kΩ arriba y la LDR a masa; en el colector, desde +12 V, están R_{C}=470 Ω y el LED."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Examen de enero de 2023, problema 1) Un LED se enciende según la luz…",
"La base del transistor la alimenta un divisor desde +5 V con R=10 kΩ arriba y…",
"Datos: LED V_{F}=1,8 V, I_{Fmin}=5 mA, I_{Fmax}=50 mA; transistor β = 100…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Examen de enero de 2023, problema 1) Un LED se enciende según la luz que recibe una LDR. La segunda: la base del transistor la alimenta un divisor desde +5 V con R=10 kΩ arriba y la LDR a masa; en el colector, desde +12 V, están R_{C}=470 Ω y el LED. Y la tercera: datos: LED V_{F}=1,8 V, I_{Fmin}=5 mA, I_{Fmax}=50 mA; transistor β = 100, V_{BE}=0,8 V, V_{CEsat}=0,1 V; LDR 50 kΩ a oscuras y 1 kΩ con mucha luz. a) Corriente del LED con R_{LDR}=15 kΩ. b) ¿Para qué valores de R_{LDR} está apagado (I_{F}<5 mA)? c) ¿Se enciende con luz o con oscuridad? ✓ Ver solución paso a paso a) Thévenin en la base con R_{LDR}=15 kΩ: V_{th}=515/(10+15)=3 V y R_{th}=10∥15=6 kΩ.",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Examen de enero de 2023, problema 1) Un LED se enciende según la luz que recibe una…",
"La base del transistor la alimenta un divisor desde +5 V con R=10 kΩ arriba y la LDR a masa …",
"Datos: LED V_{F}=1,8 V, I_{Fmin}=5 mA, I_{Fmax}=50 mA; transistor β = 100, V_{BE}=0,8 V…"
]
},
{
"t": "end",
"items": [
"Enunciado (Examen de enero de 2023, problema 1) Un LED se enciende según la luz que…",
"La base del transistor la alimenta un divisor desde +5 V con R=10 kΩ arriba y la LDR a…",
"Datos: LED V_{F}=1,8 V, I_{Fmin}=5 mA, I_{Fmax}=50 mA; transistor β = 100, V_{BE}=0,8 V…"
],
"d": 7,
"say": "Repasemos. Enunciado (Examen de enero de 2023, problema 1) Un LED se enciende según la luz que recibe una LDR. La base del transistor la alimenta un divisor desde +5 V con R=10 kΩ arriba y la LDR a masa; en el colector, desde +12 V, están R_{C}=470 Ω y el LED. Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t4-1",
"tema": "T4",
"title": "El transistor: BJT y MOSFET en 30 s",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "El transistor: BJT y MOSFET en 30 s",
"sub": "Objetivo: Polarizar y analizar transistores bipolares y MOSFET, distinguir sus zonas de trabajo, trazar la recta de…",
"d": 6,
"cap": "Objetivo: Polarizar y analizar transistores bipolares y MOSFET, distinguir sus zonas de trabajo, trazar la recta de carga y diseñar circuitos de…",
"say": "En un minuto, lo esencial de el transistor: BJT y MOSFET. Objetivo: Polarizar y analizar transistores bipolares y MOSFET, distinguir sus zonas de trabajo, trazar la recta de carga y diseñar circuitos de conmutación. BJT: tres terminales (base, colector, emisor) y dos uniones."
},
{
"t": "img",
"src": "reels-img/t4-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "En la zona activa las curvas son casi horizontales: I_C depende de I_B y apenas de V_CE, lo que permite amplificar.",
"say": "Mira esta figura del tema. En la zona activa las curvas son casi horizontales: I_C depende de I_B y apenas de V_CE, lo que permite amplificar."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Corte : V_{BE} Activa : (V_{BE}≈0,7 V y I_{C}=β I_{B} con V_{CE}>V_{CEsat} (amplificador).…",
"Corte : V_{GS} Saturación (zona activa, la de amplificación): (V_{GS}>V_{T} y V_{DS}≥…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, corte : V_{BE} Activa : (V_{BE}≈0,7 V y I_{C}=β I_{B} con V_{CE}>V_{CEsat} (amplificador). Saturación : V_{CE}=V_{CEsat}≈0,2 V, I_{C}<β I_{B} (interruptor cerrado). Y por último, corte : V_{GS} Saturación (zona activa, la de amplificación): (V_{GS}>V_{T} y V_{DS}≥ V_{GS}-V_{T} ⇒ I_{D}=K/2(V_{GS}-V_{T})^{2} — en los problemas de la asignatura se da K en mA/V². Óhmica : \\(V_{DS}."
},
{
"t": "end",
"items": [
"Objetivo: Polarizar y analizar transistores bipolares y MOSFET, distinguir sus zonas de…",
"Corte : V_{BE} Activa : (V_{BE}≈0,7 V y I_{C}=β I_{B} con V_{CE}>V_{CEsat}…",
"Corte : V_{GS} Saturación (zona activa, la de amplificación): (V_{GS}>V_{T} y V_{DS}≥…"
],
"d": 7,
"say": "Repasemos. Objetivo: Polarizar y analizar transistores bipolares y MOSFET, distinguir sus zonas de trabajo, trazar la recta de carga y diseñar circuitos de conmutación. Corte : V_{BE} Activa : (V_{BE}≈0,7 V y I_{C}=β I_{B} con V_{CE}>V_{CEsat} (amplificador). Saturación : V_{CE}=V_{CEsat}≈0,2 V, I_{C}<β I_{B} (interruptor cerrado). Con esto ya tienes lo importante de el transistor: BJT y MOSFET."
}
]
},
{
"id": "t4-2",
"tema": "T4",
"title": "El BJT: una corriente pequeña controla una…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "El BJT: una corriente pequeña controla una grande",
"sub": "En un BJT (NPN) una pequeña corriente de base I_{B} gobierna la de colector: I_{C}=β I_{B} mientras el transistor esté…",
"d": 6,
"cap": "En un BJT (NPN) una pequeña corriente de base I_{B} gobierna la de colector: I_{C}=β I_{B} mientras el transistor esté en zona activa .",
"say": "Vamos con el BJT: una corriente pequeña controla una grande. En un BJT (NPN) una pequeña corriente de base I_{B} gobierna la de colector: I_{C}=β I_{B} mientras el transistor esté en zona activa. Tiene tres regiones: corte (V_{BE}<0,7 V: I_{B}=0, I_{C}=0), activa (V_{BE}=0,7 V y V_{CE}>V_{CEsat}: amplificador) y saturación (V_{CE}≈0,2 V: el circuito exterior limita I_{C}, ya no vale β I_{B})."
},
{
"t": "mapa",
"head": "El BJT: una corriente pequeña…",
"items": [
"En un BJT (NPN) una pequeña corriente de base I_{B} gobierna la de colector…",
"Tiene tres regiones: corte (V_{BE}<0,7 V: I_{B}=0, I_{C}=0), activa (V_{BE}=0,7…",
"Como interruptor trabaja entre corte y saturación; como amplificador , en…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: en un BJT (NPN) una pequeña corriente de base I_{B} gobierna la de colector: I_{C}=β I_{B} mientras el transistor esté en zona activa. La segunda: tiene tres regiones: corte (V_{BE}<0,7 V: I_{B}=0, I_{C}=0), activa (V_{BE}=0,7 V y V_{CE}>V_{CEsat}: amplificador) y saturación (V_{CE}≈0,2 V: el circuito exterior limita I_{C}, ya no vale β I_{B}). Y la tercera: como interruptor trabaja entre corte y saturación; como amplificador, en activa.",
"_head": "En pocas ideas",
"_items": [
"En un BJT (NPN) una pequeña corriente de base I_{B} gobierna la de colector: I_{C}=β I_{B}…",
"Tiene tres regiones: corte (V_{BE}<0,7 V: I_{B}=0, I_{C}=0), activa (V_{BE}=0,7 V y…",
"Como interruptor trabaja entre corte y saturación; como amplificador , en activa."
]
},
{
"t": "end",
"items": [
"En un BJT (NPN) una pequeña corriente de base I_{B} gobierna la de colector: I_{C}=β…",
"Tiene tres regiones: corte (V_{BE}<0,7 V: I_{B}=0, I_{C}=0), activa (V_{BE}=0,7 V y…",
"Como interruptor trabaja entre corte y saturación; como amplificador , en activa."
],
"d": 7,
"say": "Repasemos. En un BJT (NPN) una pequeña corriente de base I_{B} gobierna la de colector: I_{C}=β I_{B} mientras el transistor esté en zona activa. Tiene tres regiones: corte (V_{BE}<0,7 V: I_{B}=0, I_{C}=0), activa (V_{BE}=0,7 V y V_{CE}>V_{CEsat}: amplificador) y saturación (V_{CE}≈0,2 V: el circuito exterior limita I_{C}, ya no vale β I_{B}). Con esto ya tienes lo importante de el BJT: una corriente pequeña controla una grande."
}
]
},
{
"id": "t4-3",
"tema": "T4",
"title": "El MOSFET: la puerta controla con tensión",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "El MOSFET: la puerta controla con tensión",
"sub": "El MOSFET de enriquecimiento (canal N) se controla con la tensión V_{GS}: no entra corriente por la puerta (I_{G}=0).",
"d": 6,
"cap": "El MOSFET de enriquecimiento (canal N) se controla con la tensión V_{GS}: no entra corriente por la puerta (I_{G}=0).",
"say": "Vamos con el MOSFET: la puerta controla con tensión. El MOSFET de enriquecimiento (canal N) se controla con la tensión V_{GS}: no entra corriente por la puerta (I_{G}=0). Si V_{GS}>V_{T} hay canal y dos opciones: con V_{DS}≥ V_{GS}-V_{T}, saturación (zona de fuente de corriente): I_{D}=()/K2(V_{GS}-V_{T})^{2}; con V_{DS}<V_{GS}-V_{T}, zona óhmica (resistencia controlada): I_{D}=K[(V_{GS}-V_{T})V_{DS}-(V_{DS}^{2})/2]."
},
{
"t": "mapa",
"head": "El MOSFET: la puerta controla…",
"items": [
"El MOSFET de enriquecimiento (canal N) se controla con la tensión V_{GS}: no…",
"Si V_{GS}<V_{T}: corte .",
"Si V_{GS}>V_{T} hay canal y dos opciones: con V_{DS}≥ V_{GS}-V_{T}, saturación…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el MOSFET de enriquecimiento (canal N) se controla con la tensión V_{GS}: no entra corriente por la puerta (I_{G}=0). La segunda: si V_{GS}<V_{T}: corte. Y la tercera: si V_{GS}>V_{T} hay canal y dos opciones: con V_{DS}≥ V_{GS}-V_{T}, saturación (zona de fuente de corriente): I_{D}=()/K2(V_{GS}-V_{T})^{2}; con V_{DS}<V_{GS}-V_{T}, zona óhmica (resistencia controlada): I_{D}=K[(V_{GS}-V_{T})V_{DS}-(V_{DS}^{2})/2].",
"_head": "En pocas ideas",
"_items": [
"El MOSFET de enriquecimiento (canal N) se controla con la tensión V_{GS}: no entra corriente…",
"Si V_{GS}<V_{T}: corte .",
"Si V_{GS}>V_{T} hay canal y dos opciones: con V_{DS}≥ V_{GS}-V_{T}, saturación (zona de fuente…"
]
},
{
"t": "end",
"items": [
"El MOSFET de enriquecimiento (canal N) se controla con la tensión V_{GS}: no entra…",
"Si V_{GS}<V_{T}: corte .",
"Si V_{GS}>V_{T} hay canal y dos opciones: con V_{DS}≥ V_{GS}-V_{T}, saturación (zona de…"
],
"d": 7,
"say": "Repasemos. El MOSFET de enriquecimiento (canal N) se controla con la tensión V_{GS}: no entra corriente por la puerta (I_{G}=0). Si V_{GS}<V_{T}: corte. Con esto ya tienes lo importante de el MOSFET: la puerta controla con tensión."
}
]
},
{
"id": "t4-5",
"tema": "T4",
"title": "Transistor bipolar (BJT)",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Transistor bipolar (BJT)",
"sub": "Un BJT tiene tres terminales: base, colector y emisor.",
"d": 6,
"cap": "Una pequeña corriente de base controla una corriente de colector mucho mayor.",
"say": "Vamos con transistor bipolar (BJT). Un BJT tiene tres terminales: base, colector y emisor. Una pequeña corriente de base controla una corriente de colector mucho mayor."
},
{
"t": "img",
"src": "reels-img/t4-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Pulsa «Nuevas preguntas» para generar otras tres. Primero estima \\(I_B\\) o \\(V_{GS}\\), después compara con el valor de saturación.",
"say": "Mira esta figura del tema. Pulsa «Nuevas preguntas» para generar otras tres. Primero estima \\(I_B\\) o \\(V_{GS}\\), después compara con el valor de saturación."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"I_C=\\beta\\,I_B\\qquad I_E=I_B+I_C"
],
"alt": "I_{C}=βI_{B} I_{E}=I_{B}+I_{C}",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que I_{C}=βI_{B} I_{E}=I_{B}+I_{C}. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Corte: sin corriente de base, el transistor no conduce (interruptor abierto).",
"Saturación: conduce al máximo (interruptor cerrado). V_{CE} muy baja (~0,2 V).",
"Activa: zona de amplificación, con I_{C}=β I_{B}."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, corte: sin corriente de base, el transistor no conduce (interruptor abierto). Después, saturación: conduce al máximo (interruptor cerrado). V_{CE} muy baja (~0,2 V). Y por último, activa: zona de amplificación, con I_{C}=β I_{B}."
},
{
"t": "end",
"items": [
"I_{C}=βI_{B} I_{E}=I_{B}+I_{C}",
"Un BJT tiene tres terminales: base, colector y emisor.",
"Corte: sin corriente de base, el transistor no conduce (interruptor abierto)."
],
"d": 7,
"say": "Repasemos. Un BJT tiene tres terminales: base, colector y emisor. Corte: sin corriente de base, el transistor no conduce (interruptor abierto). Con esto ya tienes lo importante de transistor bipolar (BJT)."
}
]
},
{
"id": "t4-6",
"tema": "T4",
"title": "MOSFET",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "MOSFET",
"sub": "El MOSFET es un transistor controlado por tensión : la puerta (gate) apenas consume corriente.",
"d": 6,
"cap": "Por eso se usa mucho en conmutación y potencia.",
"say": "Vamos con MOSFET. El MOSFET es un transistor controlado por tensión : la puerta (gate) apenas consume corriente. Por eso se usa mucho en conmutación y potencia."
},
{
"t": "img",
"src": "reels-img/t4-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Sin tensión en el gate no hay canal y el transistor está cortado; superado el umbral, el canal conduce y actúa como un interruptor cerrado.",
"say": "Mira esta figura del tema. Sin tensión en el gate no hay canal y el transistor está cortado; superado el umbral, el canal conduce y actúa como un interruptor cerrado."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Tipos: canal N (más común) y canal P . En modo de enriquecimiento, necesita una tensión V_{GS}…",
"Como interruptor de potencia, su resistencia en conducción R_{DS(on)} determina la pérdida de…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, tipos: canal N (más común) y canal P. En modo de enriquecimiento, necesita una tensión V_{GS} mayor que la tensión umbral V_{th} para conducir. Y por último, como interruptor de potencia, su resistencia en conducción R_{DS(on)} determina la pérdida de energía."
},
{
"t": "text",
"head": "Polarización: punto de trabajo",
"body": "Para que el transistor amplifique, hay que fijar un punto de trabajo (Q) con una red de resistencias.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Para que el transistor amplifique, hay que fijar un punto de trabajo (Q) con una red de resistencias. La recta de carga une los puntos de corte y de saturación en la curva de salida. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Las puertas MOSFET son sensibles a la electricidad estática. Manipúlalas con las precauciones ESD.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Las puertas MOSFET son sensibles a la electricidad estática. Manipúlalas con las precauciones ESD."
},
{
"t": "end",
"items": [
"El MOSFET es un transistor controlado por tensión : la puerta (gate) apenas consume…",
"Tipos: canal N (más común) y canal P . En modo de enriquecimiento, necesita una tensión…",
"Como interruptor de potencia, su resistencia en conducción R_{DS(on)} determina la…"
],
"d": 7,
"say": "Repasemos. El MOSFET es un transistor controlado por tensión : la puerta (gate) apenas consume corriente. Tipos: canal N (más común) y canal P. En modo de enriquecimiento, necesita una tensión V_{GS} mayor que la tensión umbral V_{th} para conducir. Con esto ya tienes lo importante de MOSFET."
}
]
},
{
"id": "t4-8",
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
"t": "img",
"src": "reels-img/t4-8.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Reduce la malla de entrada con Thévenin si hay divisor.",
"Supón zona activa , calcula I_{B}, I_{C}=β I_{B} y V_{CE}.",
"Comprueba : si V_{CE} sale menor que V_{CEsat} (o negativa), el transistor está SATURADO…",
"Dibuja la recta de carga y sitúa el punto Q; comprueba I_{C}, V_{CE} y la potencia frente a…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, reduce la malla de entrada con Thévenin si hay divisor. Después, supón zona activa, calcula I_{B}, I_{C}=β I_{B} y V_{CE}. Luego, comprueba : si V_{CE} sale menor que V_{CEsat} (o negativa), el transistor está SATURADO: recalcula con V_{CE}=0,2 V. Y por último, dibuja la recta de carga y sitúa el punto Q; comprueba I_{C}, V_{CE} y la potencia frente a los máximos."
},
{
"t": "text",
"head": "Cuidado",
"body": "Dar por buena la zona activa sin comprobar V_{CE}: si sale negativa, está saturado. Usar I_{C}=β I_{B} en saturación (ahí I_{C} la fija el circuito exterior, no β). Olvidar (β+1)R_{E} en la malla de base…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Dar por buena la zona activa sin comprobar V_{CE}: si sale negativa, está saturado. Usar I_{C}=β I_{B} en saturación (ahí I_{C} la fija el circuito exterior, no β)."
},
{
"t": "end",
"items": [
"Reduce la malla de entrada con Thévenin si hay divisor.",
"Supón zona activa , calcula I_{B}, I_{C}=β I_{B} y V_{CE}.",
"Comprueba : si V_{CE} sale menor que V_{CEsat} (o negativa), el transistor está…"
],
"d": 7,
"say": "Repasemos. Reduce la malla de entrada con Thévenin si hay divisor. Supón zona activa, calcula I_{B}, I_{C}=β I_{B} y V_{CE}. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t4-9",
"tema": "T4",
"title": "Problema tipo",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Problema tipo",
"sub": "Enunciado (Problema 3 del examen de enero de 2023 + diseño de relé) a) MOSFET con V_{DD}=12 V, R_{D}=2 kΩ, R_{G}=10 kΩ…",
"d": 6,
"cap": "Enunciado (Problema 3 del examen de enero de 2023 + diseño de relé) a) MOSFET con V_{DD}=12 V, R_{D}=2 kΩ, R_{G}=10 kΩ conectada a la puerta, K=0,48…",
"say": "Vamos con problema tipo. Enunciado (Problema 3 del examen de enero de 2023 + diseño de relé) a) MOSFET con V_{DD}=12 V, R_{D}=2 kΩ, R_{G}=10 kΩ conectada a la puerta, K=0,48 mA/V², V_{T}=3 V, con el divisor que da V_{G}=6 V: hallar V_{GS}, I_{D}, V_{DS} y la zona de trabajo. b) Diseñar el ataque de un relé (bobina 70 Ω a 5 V) desde un microcontrolador que da 4,5 V y 40 mA máximos, con LED indicador y protección. ✓ Ver solución paso a paso a) Por la puerta no circula corriente ⇒ no hay caída en R_{G} ⇒ V_{GS}=V_{G}=6 V. Suponiendo saturación (zona activa): I_{D}=K/2(V_{GS}-V_{T})^{2}=0,48/2(6-3)^{2}=0,24·9=2,16 mA."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Problema 3 del examen de enero de 2023 + diseño de relé) a) MOSFET…",
"Suponiendo saturación (zona activa)…",
"V_{DS}=V_{DD}-I_{D}R_{D}=12-2,16·2=7,68 V."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Problema 3 del examen de enero de 2023 + diseño de relé) a) MOSFET con V_{DD}=12 V, R_{D}=2 kΩ, R_{G}=10 kΩ conectada a la puerta, K=0,48 mA/V², V_{T}=3 V, con el divisor que da V_{G}=6 V: hallar V_{GS}, I_{D}, V_{DS} y la zona de trabajo. b) Diseñar el ataque de un relé (bobina 70 Ω a 5 V) desde un microcontrolador que da 4,5 V y 40 mA máximos, con LED indicador y protección. ✓ Ver solución paso a paso a) Por la puerta no circula corriente ⇒ no hay caída en R_{G} ⇒ V_{GS}=V_{G}=6 V. La segunda: suponiendo saturación (zona activa): I_{D}=K/2(V_{GS}-V_{T})^{2}=0,48/2(6-3)^{2}=0,24·9=2,16 mA. Y la tercera: v_{DS}=V_{DD}-I_{D}R_{D}=12-2,16·2=7,68 V.",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Problema 3 del examen de enero de 2023 + diseño de relé) a) MOSFET con V_{DD}=12 V…",
"Suponiendo saturación (zona activa): I_{D}=K/2(V_{GS}-V_{T})^{2}=0,48/2(6-3)^{2}=0,24·9=2,16…",
"V_{DS}=V_{DD}-I_{D}R_{D}=12-2,16·2=7,68 V."
]
},
{
"t": "end",
"items": [
"Enunciado (Problema 3 del examen de enero de 2023 + diseño de relé) a) MOSFET con…",
"Suponiendo saturación (zona activa)…",
"V_{DS}=V_{DD}-I_{D}R_{D}=12-2,16·2=7,68 V."
],
"d": 7,
"say": "Repasemos. Suponiendo saturación (zona activa): I_{D}=K/2(V_{GS}-V_{T})^{2}=0,48/2(6-3)^{2}=0,24·9=2,16 mA. V_{DS}=V_{DD}-I_{D}R_{D}=12-2,16·2=7,68 V. Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t5-1",
"tema": "T5",
"title": "Amplificadores operacionales en 30 s",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Amplificadores operacionales en 30 s",
"sub": "Objetivo: Analizar y diseñar las configuraciones básicas del AO (inversor, no inversor, seguidor, sumador, restador)…",
"d": 6,
"cap": "Objetivo: Analizar y diseñar las configuraciones básicas del AO (inversor, no inversor, seguidor, sumador, restador), aplicar el cortocircuito…",
"say": "En un minuto, lo esencial de amplificadores operacionales. Objetivo: Analizar y diseñar las configuraciones básicas del AO (inversor, no inversor, seguidor, sumador, restador), aplicar el cortocircuito virtual, acondicionar señales y usar comparadores. El AO ideal : ganancia en lazo abierto infinita, impedancia de entrada infinita (i_{+}=i_{-}=0) e impedancia de salida nula."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"No inversor : V_{o}=V_{i}(1+(R_{f})/(R_{1})), entrada de impedancia muy alta.",
"Seguidor (caso particular con R_{f}=0): V_{o}=V_{i}. Sirve para adaptar impedancias y eliminar…",
"Inversor : V_{o}=-V_{i}(R_{f})/(R_{1}), con impedancia de entrada R_{1}.",
"Sumador inversor : V_{o}=-R_{f}((V_{1})/(R_{1})+(V_{2})/(R_{2})+⋯). Con una entrada a una…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, no inversor : V_{o}=V_{i}(1+(R_{f})/(R_{1})), entrada de impedancia muy alta. Después, seguidor (caso particular con R_{f}=0): V_{o}=V_{i}. Sirve para adaptar impedancias y eliminar el efecto de carga. Luego, inversor : V_{o}=-V_{i}(R_{f})/(R_{1}), con impedancia de entrada R_{1}. Y por último, sumador inversor : V_{o}=-R_{f}((V_{1})/(R_{1})+(V_{2})/(R_{2})+⋯). Con una entrada a una tensión fija de referencia, permite desplazar el nivel (offset)."
},
{
"t": "end",
"items": [
"Objetivo: Analizar y diseñar las configuraciones básicas del AO (inversor, no inversor…",
"No inversor : V_{o}=V_{i}(1+(R_{f})/(R_{1})), entrada de impedancia muy alta.",
"Seguidor (caso particular con R_{f}=0): V_{o}=V_{i}. Sirve para adaptar impedancias y…"
],
"d": 7,
"say": "Repasemos. Objetivo: Analizar y diseñar las configuraciones básicas del AO (inversor, no inversor, seguidor, sumador, restador), aplicar el cortocircuito virtual, acondicionar señales y usar comparadores. No inversor : V_{o}=V_{i}(1+(R_{f})/(R_{1})), entrada de impedancia muy alta. Con esto ya tienes lo importante de amplificadores operacionales."
}
]
},
{
"id": "t5-2",
"tema": "T5",
"title": "Dos reglas para analizar cualquier amplificador…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Dos reglas para analizar cualquier amplificador operacional",
"sub": "Un AO ideal tiene ganancia infinita y no consume corriente en sus entradas.",
"d": 6,
"cap": "Un AO ideal tiene ganancia infinita y no consume corriente en sus entradas.",
"say": "Vamos con dos reglas para analizar cualquier amplificador operacional. Un AO ideal tiene ganancia infinita y no consume corriente en sus entradas. Con realimentación negativa (una resistencia de la salida a la entrada inversora) la salida se ajusta hasta que V_{+}=V_{-} ( cortocircuito virtual ) y i_{+}=i_{-}=0."
},
{
"t": "mapa",
"head": "Dos reglas para analizar…",
"items": [
"Un AO ideal tiene ganancia infinita y no consume corriente en sus entradas.",
"Con realimentación negativa (una resistencia de la salida a la entrada…",
"Con esas dos reglas: (1) escribe V_{-} (igual a V_{+}), (2) plantea la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un AO ideal tiene ganancia infinita y no consume corriente en sus entradas. La segunda: con realimentación negativa (una resistencia de la salida a la entrada inversora) la salida se ajusta hasta que V_{+}=V_{-} ( cortocircuito virtual ) y i_{+}=i_{-}=0. Y la tercera: con esas dos reglas: (1) escribe V_{-} (igual a V_{+}), (2) plantea la corriente en el nudo inversor, (3) despeja V_{o}.",
"_head": "En pocas ideas",
"_items": [
"Un AO ideal tiene ganancia infinita y no consume corriente en sus entradas.",
"Con realimentación negativa (una resistencia de la salida a la entrada inversora) la salida se…",
"Con esas dos reglas: (1) escribe V_{-} (igual a V_{+}), (2) plantea la corriente en el nudo…"
]
},
{
"t": "end",
"items": [
"Un AO ideal tiene ganancia infinita y no consume corriente en sus entradas.",
"Con realimentación negativa (una resistencia de la salida a la entrada inversora) la…",
"Con esas dos reglas: (1) escribe V_{-} (igual a V_{+}), (2) plantea la corriente en el…"
],
"d": 7,
"say": "Repasemos. Un AO ideal tiene ganancia infinita y no consume corriente en sus entradas. Con realimentación negativa (una resistencia de la salida a la entrada inversora) la salida se ajusta hasta que V_{+}=V_{-} ( cortocircuito virtual ) y i_{+}=i_{-}=0. Con esto ya tienes lo importante de dos reglas para analizar cualquier amplificador operacional."
}
]
},
{
"id": "t5-3",
"tema": "T5",
"title": "Las configuraciones básicas",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Las configuraciones básicas",
"sub": "Inversor: V_{o}=-(R_{f}/R_{1})V_{i}.",
"d": 6,
"cap": "Inversor: V_{o}=-(R_{f}/R_{1})V_{i}.",
"say": "Vamos con las configuraciones básicas. Inversor: V_{o}=-(R_{f}/R_{1})V_{i}. No inversor : V_{o}=(1+R_{f}/R_{1})V_{i}, con resistencia de entrada enorme."
},
{
"t": "mapa",
"head": "Las configuraciones básicas",
"items": [
"Inversor: V_{o}=-(R_{f}/R_{1})V_{i}.",
"No inversor : V_{o}=(1+R_{f}/R_{1})V_{i}, con resistencia de entrada enorme.",
"Seguidor : V_{o}=V_{i}; sirve para aislar etapas y evitar el efecto de carga."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: inversor: V_{o}=-(R_{f}/R_{1})V_{i}. La segunda: no inversor : V_{o}=(1+R_{f}/R_{1})V_{i}, con resistencia de entrada enorme. Y la tercera: seguidor : V_{o}=V_{i}; sirve para aislar etapas y evitar el efecto de carga.",
"_head": "En pocas ideas",
"_items": [
"Inversor: V_{o}=-(R_{f}/R_{1})V_{i}.",
"No inversor : V_{o}=(1+R_{f}/R_{1})V_{i}, con resistencia de entrada enorme.",
"Seguidor : V_{o}=V_{i}; sirve para aislar etapas y evitar el efecto de carga."
]
},
{
"t": "end",
"items": [
"Inversor: V_{o}=-(R_{f}/R_{1})V_{i}.",
"No inversor : V_{o}=(1+R_{f}/R_{1})V_{i}, con resistencia de entrada enorme.",
"Seguidor : V_{o}=V_{i}; sirve para aislar etapas y evitar el efecto de carga."
],
"d": 7,
"say": "Repasemos. Inversor: V_{o}=-(R_{f}/R_{1})V_{i}. No inversor : V_{o}=(1+R_{f}/R_{1})V_{i}, con resistencia de entrada enorme. Con esto ya tienes lo importante de las configuraciones básicas."
}
]
},
{
"id": "t5-5",
"tema": "T5",
"title": "El amplificador operacional ideal",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "El amplificador operacional ideal",
"sub": "Un amplificador operacional (AO) amplifica la diferencia entre sus dos entradas.",
"d": 6,
"cap": "En el modelo ideal, la ganancia es infinita, la impedancia de entrada infinita y la de salida nula.",
"say": "Vamos con el amplificador operacional ideal. Un amplificador operacional (AO) amplifica la diferencia entre sus dos entradas. En el modelo ideal, la ganancia es infinita, la impedancia de entrada infinita y la de salida nula."
},
{
"t": "img",
"src": "reels-img/t5-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "El seguidor copia la tensión sin cargar la fuente; el no inversor la amplifica con ganancia siempre mayor o igual que 1.",
"say": "Mira esta figura del tema. El seguidor copia la tensión sin cargar la fuente; el no inversor la amplifica con ganancia siempre mayor o igual que 1."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"A_v=-\\frac{R_f}{R_1}",
"A_v=1+\\frac{R_f}{R_1}\\qquad\\text{(seguidor: }v_o=v_i\\text{)}"
],
"alt": "A_{v}=-(R_{f})/(R_{1})",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que A_{v}=-(R_{f})/(R_{1}). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Con realimentación negativa, la salida ajusta la entrada hasta que v_{+}=v_{-}: es la regla de…",
"Las corrientes de entrada son nulas (i_{+}=i_{-}=0)."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, con realimentación negativa, la salida ajusta la entrada hasta que v_{+}=v_{-}: es la regla de oro del AO. Y por último, las corrientes de entrada son nulas (i_{+}=i_{-}=0)."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"v_o=A\\,(v_+-v_-)"
],
"alt": "v_{o}=A(v_{+}-v_{-})",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio.",
"say": "Junto a ella suelen aparecer estas otras."
},
{
"t": "text",
"head": "Configuración no inversora y seguidor",
"body": "El seguidor tiene impedancia de entrada muy alta y se usa para aislar etapas sin cargar la anterior.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? El seguidor tiene impedancia de entrada muy alta y se usa para aislar etapas sin cargar la anterior. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Sin realimentación negativa, el AO satura: su salida va a la tensión de alimentación. Las reglas de análisis solo valen con realimentación negativa.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Sin realimentación negativa, el AO satura: su salida va a la tensión de alimentación. Las reglas de análisis solo valen con realimentación negativa."
},
{
"t": "end",
"items": [
"A_{v}=-(R_{f})/(R_{1})",
"Un amplificador operacional (AO) amplifica la diferencia entre sus dos entradas.",
"Con realimentación negativa, la salida ajusta la entrada hasta que v_{+}=v_{-}: es la…"
],
"d": 7,
"say": "Repasemos. Un amplificador operacional (AO) amplifica la diferencia entre sus dos entradas. Con realimentación negativa, la salida ajusta la entrada hasta que v_{+}=v_{-}: es la regla de oro del AO. Con esto ya tienes lo importante de el amplificador operacional ideal."
}
]
},
{
"id": "t5-6",
"tema": "T5",
"title": "Sumador y restador",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Sumador y restador",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con sumador y restador."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Sumador inversor: v_{o}=-R_{f}((v_{1})/(R_{1})+(v_{2})/(R_{2})).",
"Restador: amplifica la diferencia de las entradas, si las resistencias están bien emparejadas."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, sumador inversor: v_{o}=-R_{f}((v_{1})/(R_{1})+(v_{2})/(R_{2})). Y por último, restador: amplifica la diferencia de las entradas, si las resistencias están bien emparejadas."
},
{
"t": "end",
"items": [
"Sumador inversor: v_{o}=-R_{f}((v_{1})/(R_{1})+(v_{2})/(R_{2})).",
"Restador: amplifica la diferencia de las entradas, si las resistencias están bien…"
],
"d": 7,
"say": "Repasemos. Sumador inversor: v_{o}=-R_{f}((v_{1})/(R_{1})+(v_{2})/(R_{2})). Restador: amplifica la diferencia de las entradas, si las resistencias están bien emparejadas. Con esto ya tienes lo importante de sumador y restador."
}
]
},
{
"id": "t5-8",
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
"t": "img",
"src": "reels-img/t5-8.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Con realimentación negativa la ganancia depende solo del cociente de dos resistencias, lo que la hace precisa y estable.",
"say": "Mira esta figura del tema. Con realimentación negativa la ganancia depende solo del cociente de dos resistencias, lo que la hace precisa y estable."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Comprueba si hay realimentación negativa : si la hay, aplica V_{+}=V_{-}; si no (o es…",
"Plantea la corriente en el nudo inversor (no entra corriente al AO) y despeja V_{o}.",
"En diseño: calcula m y n, reparte en una etapa de ganancia y otra de offset, elige…",
"Añade seguidores entre etapas y protección (zeners o diodos) donde el enunciado lo pida."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, comprueba si hay realimentación negativa : si la hay, aplica V_{+}=V_{-}; si no (o es positiva), es un comparador y la salida sólo puede valer ± V_{sat}. Después, plantea la corriente en el nudo inversor (no entra corriente al AO) y despeja V_{o}. Luego, en diseño: calcula m y n, reparte en una etapa de ganancia y otra de offset, elige resistencias de valor razonable (kΩ) y comprueba la corriente de salida y la saturación. Y por último, añade seguidores entre etapas y protección (zeners o diodos) donde el enunciado lo pida."
},
{
"t": "text",
"head": "Cuidado",
"body": "Aplicar V_{+}=V_{-} en un comparador (sin realimentación negativa no hay cortocircuito virtual). Olvidar que la salida no puede superar ± V_{sat}. No comprobar la corriente de salida del AO (40 mA) con…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Aplicar V_{+}=V_{-} en un comparador (sin realimentación negativa no hay cortocircuito virtual). Olvidar que la salida no puede superar ± V_{sat}."
},
{
"t": "end",
"items": [
"Comprueba si hay realimentación negativa : si la hay, aplica V_{+}=V_{-}; si no (o es…",
"Plantea la corriente en el nudo inversor (no entra corriente al AO) y despeja V_{o}.",
"En diseño: calcula m y n, reparte en una etapa de ganancia y otra de offset, elige…"
],
"d": 7,
"say": "Repasemos. Comprueba si hay realimentación negativa : si la hay, aplica V_{+}=V_{-}; si no (o es positiva), es un comparador y la salida sólo puede valer ± V_{sat}. Plantea la corriente en el nudo inversor (no entra corriente al AO) y despeja V_{o}. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t5-9",
"tema": "T5",
"title": "Problema tipo",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Problema tipo",
"sub": "Enunciado (Problema 2 del examen de enero de 2023) Un sensor da 10 mV/°C y se quiere medir de 0 a 45 °C con un ADC de 0…",
"d": 6,
"cap": "Enunciado (Problema 2 del examen de enero de 2023) Un sensor da 10 mV/°C y se quiere medir de 0 a 45 °C con un ADC de 0 a 5 V. a) Diseñar el…",
"say": "Vamos con problema tipo. Enunciado (Problema 2 del examen de enero de 2023) Un sensor da 10 mV/°C y se quiere medir de 0 a 45 °C con un ADC de 0 a 5 V. a) Diseñar el acondicionamiento. b) Añadir protección para que la entrada del ADC no supere 5 V ni baje de −0,7 V, sabiendo que la temperatura puede llegar a 55 °C o bajar a −15 °C, sin alterar el valor en el rango normal. ✓ Ver solución paso a paso a) El sensor da V_{A}=0 V a 0 °C y V_{A}=0,45 V a 45 °C. Se quiere V_{B}=0 V y 5 V ⇒ m=(5-0)/(0,45-0)=11,1 y n=0-11,1·0=0."
},
{
"t": "img",
"src": "reels-img/t5-9.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura calcula lo mismo que tú harías a mano en el examen."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Problema 2 del examen de enero de 2023) Un sensor da 10 mV/°C y se…",
"Se quiere V_{B}=0 V y 5 V ⇒ m=(5-0)/(0,45-0)=11,1 y n=0-11,1·0=0.",
"Como no hace falta offset, basta un amplificador no inversor de ganancia 11,1…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Problema 2 del examen de enero de 2023) Un sensor da 10 mV/°C y se quiere medir de 0 a 45 °C con un ADC de 0 a 5 V. a) Diseñar el acondicionamiento. b) Añadir protección para que la entrada del ADC no supere 5 V ni baje de −0,7 V, sabiendo que la temperatura puede llegar a 55 °C o bajar a −15 °C, sin alterar el valor en el rango normal. ✓ Ver solución paso a paso a) El sensor da V_{A}=0 V a 0 °C y V_{A}=0,45 V a 45 °C. La segunda: se quiere V_{B}=0 V y 5 V ⇒ m=(5-0)/(0,45-0)=11,1 y n=0-11,1·0=0. Y la tercera: como no hace falta offset, basta un amplificador no inversor de ganancia 11,1: 1+(R_{f})/(R_{1})=11,1 ⇒ con R_{1}=10 kΩ, R_{f}=101 kΩ ⇒ valor comercial 100 kΩ (ganancia 11, error del 1 %), o 100 kΩ + ajuste.",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Problema 2 del examen de enero de 2023) Un sensor da 10 mV/°C y se quiere medir de…",
"Se quiere V_{B}=0 V y 5 V ⇒ m=(5-0)/(0,45-0)=11,1 y n=0-11,1·0=0.",
"Como no hace falta offset, basta un amplificador no inversor de ganancia 11,1…"
]
},
{
"t": "end",
"items": [
"Enunciado (Problema 2 del examen de enero de 2023) Un sensor da 10 mV/°C y se quiere…",
"Se quiere V_{B}=0 V y 5 V ⇒ m=(5-0)/(0,45-0)=11,1 y n=0-11,1·0=0.",
"Como no hace falta offset, basta un amplificador no inversor de ganancia 11,1…"
],
"d": 7,
"say": "Repasemos. Se quiere V_{B}=0 V y 5 V ⇒ m=(5-0)/(0,45-0)=11,1 y n=0-11,1·0=0. Comprobación de los extremos : a 55 °C el acondicionador daría 0,55·11,1=6,1 V, que la pareja zener + diodo recorta en 5,0 V ✓; a −15 °C daría −1,67 V, que el diodo recorta a −0,7 V ✓. Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t6-1",
"tema": "T6",
"title": "Introducción a la electrónica digital en 30 s",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Introducción a la electrónica digital en 30 s",
"sub": "Objetivo: pasar de la electrónica analógica a la digital: numeración binaria, álgebra de Boole, puertas lógicas…",
"d": 6,
"cap": "Objetivo: pasar de la electrónica analógica a la digital: numeración binaria, álgebra de Boole, puertas lógicas, simplificación por Karnaugh y los…",
"say": "En un minuto, lo esencial de introducción a la electrónica digital. Objetivo: pasar de la electrónica analógica a la digital: numeración binaria, álgebra de Boole, puertas lógicas, simplificación por Karnaugh y los bloques combinacionales y secuenciales básicos. Es la unidad 2 del temario oficial."
},
{
"t": "mapa",
"head": "Introducción a la electrónica…",
"items": [
"Objetivo: pasar de la electrónica analógica a la digital: numeración binaria…",
"Es la unidad 2 del temario oficial.",
"En analógica la señal vale cualquier cosa; en digital solo dos valores, que se…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: objetivo: pasar de la electrónica analógica a la digital: numeración binaria, álgebra de Boole, puertas lógicas, simplificación por Karnaugh y los bloques combinacionales y secuenciales básicos. La segunda: es la unidad 2 del temario oficial. Y la tercera: en analógica la señal vale cualquier cosa; en digital solo dos valores, que se asocian a dos márgenes de tensión.",
"_head": "En pocas ideas",
"_items": [
"Objetivo: pasar de la electrónica analógica a la digital: numeración binaria, álgebra de…",
"Es la unidad 2 del temario oficial.",
"En analógica la señal vale cualquier cosa; en digital solo dos valores, que se asocian a dos…"
]
},
{
"t": "end",
"items": [
"Objetivo: pasar de la electrónica analógica a la digital: numeración binaria, álgebra…",
"Es la unidad 2 del temario oficial.",
"En analógica la señal vale cualquier cosa; en digital solo dos valores, que se asocian…"
],
"d": 7,
"say": "Repasemos. Objetivo: pasar de la electrónica analógica a la digital: numeración binaria, álgebra de Boole, puertas lógicas, simplificación por Karnaugh y los bloques combinacionales y secuenciales básicos. Es la unidad 2 del temario oficial. Con esto ya tienes lo importante de introducción a la electrónica digital."
}
]
},
{
"id": "t6-2",
"tema": "T6",
"title": "Por qué el mundo se pasó a digital",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Por qué el mundo se pasó a digital",
"sub": "Una señal analógica que recorre un cable acumula ruido, y ese ruido ya no se puede quitar: forma parte de la señal.",
"d": 6,
"cap": "Una señal analógica que recorre un cable acumula ruido, y ese ruido ya no se puede quitar: forma parte de la señal.",
"say": "Vamos con por qué el mundo se pasó a digital. Una señal analógica que recorre un cable acumula ruido, y ese ruido ya no se puede quitar: forma parte de la señal. En digital, mientras el ruido no saque al nivel de su margen, el receptor regenera el valor exacto, 0 o 1, y el error desaparece."
},
{
"t": "mapa",
"head": "Por qué el mundo se pasó a…",
"items": [
"Una señal analógica que recorre un cable acumula ruido, y ese ruido ya no se…",
"En digital, mientras el ruido no saque al nivel de su margen, el receptor…",
"Eso se paga con el margen de ruido : la diferencia entre lo que una puerta…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una señal analógica que recorre un cable acumula ruido, y ese ruido ya no se puede quitar: forma parte de la señal. La segunda: en digital, mientras el ruido no saque al nivel de su margen, el receptor regenera el valor exacto, 0 o 1, y el error desaparece. Y la tercera: eso se paga con el margen de ruido : la diferencia entre lo que una puerta garantiza a la salida y lo que exige a la entrada.",
"_head": "En pocas ideas",
"_items": [
"Una señal analógica que recorre un cable acumula ruido, y ese ruido ya no se puede quitar…",
"En digital, mientras el ruido no saque al nivel de su margen, el receptor regenera el valor…",
"Eso se paga con el margen de ruido : la diferencia entre lo que una puerta garantiza a la…"
]
},
{
"t": "end",
"items": [
"Una señal analógica que recorre un cable acumula ruido, y ese ruido ya no se puede…",
"En digital, mientras el ruido no saque al nivel de su margen, el receptor regenera el…",
"Eso se paga con el margen de ruido : la diferencia entre lo que una puerta garantiza a…"
],
"d": 7,
"say": "Repasemos. Una señal analógica que recorre un cable acumula ruido, y ese ruido ya no se puede quitar: forma parte de la señal. En digital, mientras el ruido no saque al nivel de su margen, el receptor regenera el valor exacto, 0 o 1, y el error desaparece. Con esto ya tienes lo importante de por qué el mundo se pasó a digital."
}
]
},
{
"id": "t6-3",
"tema": "T6",
"title": "El camino de un problema de combinacional",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "El camino de un problema de combinacional",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con el camino de un problema de combinacional."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Enunciado → tabla de verdad. Una fila por combinación de entradas; con n entradas hay 2^{n}…",
"Tabla → suma de productos. Un minitérmino por cada fila que vale 1.",
"Karnaugh. Se vuelca la tabla en el mapa y se agrupan unos adyacentes en bloques de tamaño…",
"Expresión mínima. Cada grupo es un producto: se quedan las variables que no cambian dentro del…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, enunciado → tabla de verdad. Una fila por combinación de entradas; con n entradas hay 2^{n} filas. Después, tabla → suma de productos. Un minitérmino por cada fila que vale 1. Luego, karnaugh. Se vuelca la tabla en el mapa y se agrupan unos adyacentes en bloques de tamaño potencia de 2, lo más grandes posible. Y por último, expresión mínima. Cada grupo es un producto: se quedan las variables que no cambian dentro del grupo."
},
{
"t": "text",
"head": "Cuidado",
"body": "En el mapa de Karnaugh las columnas van en código Gray (00, 01, 11, 10), no en binario natural. Si se ordenan 00, 01, 10, 11 las casillas adyacentes dejan de diferir en un solo bit y las agrupaciones salen…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. En el mapa de Karnaugh las columnas van en código Gray (00, 01, 11, 10), no en binario natural. Si se ordenan 00, 01, 10, 11 las casillas adyacentes dejan de diferir en un solo bit y las agrupaciones salen mal."
},
{
"t": "end",
"items": [
"Enunciado → tabla de verdad. Una fila por combinación de entradas; con n entradas hay…",
"Tabla → suma de productos. Un minitérmino por cada fila que vale 1.",
"Karnaugh. Se vuelca la tabla en el mapa y se agrupan unos adyacentes en bloques de…"
],
"d": 7,
"say": "Repasemos. Enunciado → tabla de verdad. Una fila por combinación de entradas; con n entradas hay 2^{n} filas. Tabla → suma de productos. Un minitérmino por cada fila que vale 1. Con esto ya tienes lo importante de el camino de un problema de combinacional."
}
]
},
{
"id": "t6-4",
"tema": "T6",
"title": "Sistemas de numeración y códigos",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Sistemas de numeración y códigos",
"sub": "Con n bits en complemento a dos el rango es de -2^{n-1} a +2^{n-1}-1: con 8 bits, de −128 a +127.",
"d": 6,
"cap": "El rango es asimétrico, y ese detalle es fuente de errores en programación.",
"say": "Vamos con sistemas de numeración y códigos. Con n bits en complemento a dos el rango es de -2^{n-1} a +2^{n-1}-1: con 8 bits, de −128 a +127. El rango es asimétrico, y ese detalle es fuente de errores en programación."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"-N = \\overline{N} + 1 \\qquad\\text{(en } n \\text{ bits)}"
],
"alt": "-N = N + 1 (en n bits)",
"note": "La conversión de decimal a binario se hace por divisiones sucesivas entre 2, leyendo los restos del último al primero.",
"d": 9,
"cap": "La inversa, multiplicando cada bit por su peso 2^{k}.",
"say": "Ahora, la fórmula que tienes que dominar. La conversión de decimal a binario se hace por divisiones sucesivas entre 2, leyendo los restos del último al primero. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Hexadecimal es solo una taquigrafía del binario: cada dígito hex son 4 bits exactos, así que…",
"BCD: cada dígito decimal se codifica con 4 bits por separado. Se usa en displays y relojes…",
"Código Gray: dos valores consecutivos difieren en un solo bit. Se usa en encoders de posición…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, hexadecimal es solo una taquigrafía del binario: cada dígito hex son 4 bits exactos, así que se pasa de uno a otro agrupando de cuatro en cuatro, sin cuentas. Después, BCD: cada dígito decimal se codifica con 4 bits por separado. Se usa en displays y relojes, porque facilita mostrar el número, aunque desperdicia combinaciones. Y por último, código Gray: dos valores consecutivos difieren en un solo bit. Se usa en encoders de posición para que un error de lectura entre dos posiciones nunca dé un salto grande."
},
{
"t": "end",
"items": [
"-N = N + 1 (en n bits)",
"Con n bits en complemento a dos el rango es de -2^{n-1} a +2^{n-1}-1: con 8 bits, de…",
"Hexadecimal es solo una taquigrafía del binario: cada dígito hex son 4 bits exactos…"
],
"d": 7,
"say": "Repasemos. Con n bits en complemento a dos el rango es de -2^{n-1} a +2^{n-1}-1: con 8 bits, de −128 a +127. Hexadecimal es solo una taquigrafía del binario: cada dígito hex son 4 bits exactos, así que se pasa de uno a otro agrupando de cuatro en cuatro, sin cuentas. Con esto ya tienes lo importante de sistemas de numeración y códigos."
}
]
},
{
"id": "t6-5",
"tema": "T6",
"title": "Álgebra de Boole",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Álgebra de Boole",
"sub": "De Morgan es la herramienta práctica del tema: sirve para convertir cualquier circuito a NAND, que es lo que de verdad…",
"d": 6,
"cap": "En palabras: «la barra se parte y el signo cambia».",
"say": "Vamos con álgebra de Boole. De Morgan es la herramienta práctica del tema: sirve para convertir cualquier circuito a NAND, que es lo que de verdad se fabrica, y para simplificar expresiones con barras largas. En palabras: «la barra se parte y el signo cambia»."
},
{
"t": "mapa",
"head": "Álgebra de Boole",
"items": [
"Todas las propiedades vienen por pares duales : cambiando AND por OR y 0 por 1…",
"Eso permite memorizar la mitad."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: todas las propiedades vienen por pares duales : cambiando AND por OR y 0 por 1 se pasa de una a la otra. La segunda: eso permite memorizar la mitad.",
"_head": "En pocas ideas",
"_items": [
"Todas las propiedades vienen por pares duales : cambiando AND por OR y 0 por 1 se pasa de una…",
"Eso permite memorizar la mitad."
]
},
{
"t": "end",
"items": [
"De Morgan es la herramienta práctica del tema: sirve para convertir cualquier circuito…",
"Todas las propiedades vienen por pares duales : cambiando AND por OR y 0 por 1 se pasa…",
"Eso permite memorizar la mitad."
],
"d": 7,
"say": "Repasemos. De Morgan es la herramienta práctica del tema: sirve para convertir cualquier circuito a NAND, que es lo que de verdad se fabrica, y para simplificar expresiones con barras largas. Todas las propiedades vienen por pares duales : cambiando AND por OR y 0 por 1 se pasa de una a la otra. Con esto ya tienes lo importante de álgebra de Boole."
}
]
},
{
"id": "t6-6",
"tema": "T6",
"title": "Puertas lógicas y universalidad",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Puertas lógicas y universalidad",
"sub": "La NAND es universal : con ella sola se hacen las demás.",
"d": 6,
"cap": "La NAND es universal : con ella sola se hacen las demás.",
"say": "Vamos con puertas lógicas y universalidad. La NAND es universal : con ella sola se hacen las demás. Esto no es una curiosidad académica: los circuitos integrados reales se fabrican con NAND y NOR porque en tecnología CMOS son las más sencillas y rápidas, con menos transistores que una AND o una OR."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"NOT: las dos entradas de la NAND unidas.",
"AND: una NAND seguida de otra como inversor.",
"OR: invertir las dos entradas y meterlas a una NAND (De Morgan)."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, NOT: las dos entradas de la NAND unidas. Después, AND: una NAND seguida de otra como inversor. Y por último, OR: invertir las dos entradas y meterlas a una NAND (De Morgan)."
},
{
"t": "end",
"items": [
"La NAND es universal : con ella sola se hacen las demás.",
"NOT: las dos entradas de la NAND unidas.",
"AND: una NAND seguida de otra como inversor."
],
"d": 7,
"say": "Repasemos. La NAND es universal : con ella sola se hacen las demás. NOT: las dos entradas de la NAND unidas. Con esto ya tienes lo importante de puertas lógicas y universalidad."
}
]
},
{
"id": "t6-7",
"tema": "T6",
"title": "Mapas de Karnaugh",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Mapas de Karnaugh",
"sub": "Cada vez que un grupo duplica su tamaño, desaparece una variable del producto.",
"d": 6,
"cap": "Un grupo de cuatro casillas en un mapa de cuatro variables deja un producto de dos literales.",
"say": "Vamos con mapas de Karnaugh. Cada vez que un grupo duplica su tamaño, desaparece una variable del producto. Un grupo de cuatro casillas en un mapa de cuatro variables deja un producto de dos literales."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Dibuja el mapa con las variables en código Gray (00, 01, 11, 10).",
"Rellena con los valores de la tabla de verdad.",
"Agrupa los unos en rectángulos de 1, 2, 4, 8… casillas. Los grupos pueden solaparse y el mapa…",
"Haz los grupos lo más grandes posible y usa los menos grupos que cubran todos los unos."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, dibuja el mapa con las variables en código Gray (00, 01, 11, 10). Después, rellena con los valores de la tabla de verdad. Luego, agrupa los unos en rectángulos de 1, 2, 4, 8… casillas. Los grupos pueden solaparse y el mapa se cierra sobre sí mismo (los bordes son adyacentes, y también las cuatro esquinas). Y por último, haz los grupos lo más grandes posible y usa los menos grupos que cubran todos los unos."
},
{
"t": "text",
"head": "Cuidado",
"body": "Con más de cuatro variables Karnaugh se vuelve impracticable y se pasa al método de Quine-McCluskey o a una herramienta software. En examen rara vez pasan de cuatro.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Con más de cuatro variables Karnaugh se vuelve impracticable y se pasa al método de Quine-McCluskey o a una herramienta software. En examen rara vez pasan de cuatro."
},
{
"t": "end",
"items": [
"Cada vez que un grupo duplica su tamaño, desaparece una variable del producto.",
"Dibuja el mapa con las variables en código Gray (00, 01, 11, 10).",
"Rellena con los valores de la tabla de verdad."
],
"d": 7,
"say": "Repasemos. Cada vez que un grupo duplica su tamaño, desaparece una variable del producto. Dibuja el mapa con las variables en código Gray (00, 01, 11, 10). Con esto ya tienes lo importante de mapas de Karnaugh."
}
]
},
{
"id": "t6-8",
"tema": "T6",
"title": "Bloques combinacionales",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Bloques combinacionales",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con bloques combinacionales."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Codificador: 2^{n} entradas → n salidas. Con prioridad si puede haber varias activas a la vez.",
"Decodificador: n entradas → 2^{n} salidas, solo una activa. El clásico es el BCD a 7 segmentos.",
"Multiplexor: elige una de 2^{n} entradas con n líneas de selección. Sirve además como…",
"Demultiplexor: la operación inversa."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, codificador: 2^{n} entradas → n salidas. Con prioridad si puede haber varias activas a la vez. Después, decodificador: n entradas → 2^{n} salidas, solo una activa. El clásico es el BCD a 7 segmentos. Luego, multiplexor: elige una de 2^{n} entradas con n líneas de selección. Sirve además como generador de funciones : cualquier función de n variables se implementa con un MUX de n selectores. Y por último, demultiplexor: la operación inversa."
},
{
"t": "end",
"items": [
"Codificador: 2^{n} entradas → n salidas. Con prioridad si puede haber varias activas a…",
"Decodificador: n entradas → 2^{n} salidas, solo una activa. El clásico es el BCD a 7…",
"Multiplexor: elige una de 2^{n} entradas con n líneas de selección. Sirve además como…"
],
"d": 7,
"say": "Repasemos. Codificador: 2^{n} entradas → n salidas. Con prioridad si puede haber varias activas a la vez. Decodificador: n entradas → 2^{n} salidas, solo una activa. El clásico es el BCD a 7 segmentos. Con esto ya tienes lo importante de bloques combinacionales."
}
]
},
{
"id": "t6-9",
"tema": "T6",
"title": "Primer vistazo a lo secuencial",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Primer vistazo a lo secuencial",
"sub": "La diferencia entre un sistema síncrono (todos los biestables comparten reloj) y uno asíncrono (cada uno dispara al…",
"d": 6,
"cap": "En diseño real se trabaja siempre síncrono.",
"say": "Vamos con primer vistazo a lo secuencial. La diferencia entre un sistema síncrono (todos los biestables comparten reloj) y uno asíncrono (cada uno dispara al siguiente) es la fiabilidad: el asíncrono acumula retardos y genera estados transitorios falsos. En diseño real se trabaja siempre síncrono."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Latch SR: dos NAND realimentadas. Set pone a 1, Reset a 0, y la combinación de ambas a la vez…",
"Flip-flop D: copia la entrada en el flanco de reloj. Es el que se usa en la práctica para…",
"Flip-flop JK: con J = K = 1 conmuta en cada flanco; sirve para contadores."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, latch SR: dos NAND realimentadas. Set pone a 1, Reset a 0, y la combinación de ambas a la vez está prohibida. Después, flip-flop D: copia la entrada en el flanco de reloj. Es el que se usa en la práctica para registros. Y por último, flip-flop JK: con J = K = 1 conmuta en cada flanco; sirve para contadores."
},
{
"t": "end",
"items": [
"La diferencia entre un sistema síncrono (todos los biestables comparten reloj) y uno…",
"Latch SR: dos NAND realimentadas. Set pone a 1, Reset a 0, y la combinación de ambas a…",
"Flip-flop D: copia la entrada en el flanco de reloj. Es el que se usa en la práctica…"
],
"d": 7,
"say": "Repasemos. Latch SR: dos NAND realimentadas. Set pone a 1, Reset a 0, y la combinación de ambas a la vez está prohibida. Flip-flop D: copia la entrada en el flanco de reloj. Es el que se usa en la práctica para registros. Con esto ya tienes lo importante de primer vistazo a lo secuencial."
}
]
}
];
