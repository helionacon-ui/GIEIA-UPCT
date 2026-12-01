/* Reels generados a partir del desarrollo teórico de cada tema. */
window.REELS = [
{
"id": "t1-1",
"tema": "T1",
"title": "El microcontrolador PIC16F84A en 30 s",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "El microcontrolador PIC16F84A en 30 s",
"sub": "Objetivo: conocer la arquitectura del PIC, su mapa de memoria, los registros de función especial y el ciclo de…",
"d": 6,
"cap": "Objetivo: conocer la arquitectura del PIC, su mapa de memoria, los registros de función especial y el ciclo de instrucción.",
"say": "En un minuto, lo esencial de el microcontrolador PIC16F84A. Objetivo: conocer la arquitectura del PIC, su mapa de memoria, los registros de función especial y el ciclo de instrucción."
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
"Un microcontrolador no es un microprocesador: lleva dentro del mismo chip la CPU, la memoria…",
"El PIC16F84A es un microcontrolador de 8 bits con arquitectura Harvard : memoria de programa y…",
"Su juego de instrucciones es RISC : sólo 35 instrucciones , todas de la misma longitud (14…",
"Hay tres memorias : la de programa (flash, 1 K palabras de 14 bits), la de datos (RAM, 68…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un microcontrolador no es un microprocesador: lleva dentro del mismo chip la CPU, la memoria de programa, la de datos y los periféricos (puertos, temporizadores, conversores). Un microprocesador necesita todo eso fuera. Por eso un microcontrolador se usa para controlar un sistema concreto y un microprocesador para computar. Después, el PIC16F84A es un microcontrolador de 8 bits con arquitectura Harvard : memoria de programa y de datos separadas, con buses distintos. Eso permite buscar la siguiente instrucción mientras se ejecuta la actual, que es lo que hace que casi todas duren un solo ciclo. Luego, su juego de instrucciones es RISC : sólo 35 instrucciones, todas de la misma longitud (14 bits) y casi todas de un ciclo. Pocas instrucciones, muy regulares: es más fácil de aprender que un repertorio CISC, a costa de necesitar más instrucciones para hacer lo mismo. Y por último, hay tres memorias : la de programa (flash, 1 K palabras de 14 bits), la de datos (RAM, 68 bytes de propósito general más los registros especiales) y la EEPROM de datos (64 bytes, no volátil, para guardar configuraciones)."
},
{
"t": "end",
"items": [
"Objetivo: conocer la arquitectura del PIC, su mapa de memoria, los registros de función…",
"Un microcontrolador no es un microprocesador: lleva dentro del mismo chip la CPU, la…",
"El PIC16F84A es un microcontrolador de 8 bits con arquitectura Harvard : memoria de…"
],
"d": 7,
"say": "Repasemos. Objetivo: conocer la arquitectura del PIC, su mapa de memoria, los registros de función especial y el ciclo de instrucción. Con esto ya tienes lo importante de el microcontrolador PIC16F84A."
}
]
},
{
"id": "t1-2",
"tema": "T1",
"title": "Qué es un microcontrolador y cómo trabaja",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Qué es un microcontrolador y cómo trabaja",
"sub": "Un microcontrolador es un computador completo en un solo chip: CPU, memoria de programa (Flash), memoria de datos…",
"d": 6,
"cap": "Un microcontrolador es un computador completo en un solo chip: CPU, memoria de programa (Flash), memoria de datos (RAM), memoria EEPROM…",
"say": "Vamos con qué es un microcontrolador y cómo trabaja. Un microcontrolador es un computador completo en un solo chip: CPU, memoria de programa (Flash), memoria de datos (RAM), memoria EEPROM, temporizadores y puertas de entrada/salida. El PIC16F84A tiene arquitectura Harvard : programa y datos están en memorias y buses separados, por eso una instrucción (14 bits) se lee a la vez que se trabaja con un dato (8 bits)."
},
{
"t": "mapa",
"head": "Qué es un microcontrolador y…",
"items": [
"Un microcontrolador es un computador completo en un solo chip: CPU, memoria de…",
"El PIC16F84A tiene arquitectura Harvard : programa y datos están en memorias y…",
"Un ciclo de instrucción (CI) son 4 ciclos de reloj: T_{CI}=4/F_{osc}, con…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un microcontrolador es un computador completo en un solo chip: CPU, memoria de programa (Flash), memoria de datos (RAM), memoria EEPROM, temporizadores y puertas de entrada/salida. La segunda: el PIC16F84A tiene arquitectura Harvard : programa y datos están en memorias y buses separados, por eso una instrucción (14 bits) se lee a la vez que se trabaja con un dato (8 bits). Y la tercera: un ciclo de instrucción (CI) son 4 ciclos de reloj: T_{CI}=4/F_{osc}, con F_{osc}=4 MHz da 1 µs por instrucción.",
"_head": "En pocas ideas",
"_items": [
"Un microcontrolador es un computador completo en un solo chip: CPU, memoria de programa…",
"El PIC16F84A tiene arquitectura Harvard : programa y datos están en memorias y buses…",
"Un ciclo de instrucción (CI) son 4 ciclos de reloj: T_{CI}=4/F_{osc}, con F_{osc}=4 MHz da 1…"
]
},
{
"t": "end",
"items": [
"Un microcontrolador es un computador completo en un solo chip: CPU, memoria de programa…",
"El PIC16F84A tiene arquitectura Harvard : programa y datos están en memorias y buses…",
"Un ciclo de instrucción (CI) son 4 ciclos de reloj: T_{CI}=4/F_{osc}, con F_{osc}=4 MHz…"
],
"d": 7,
"say": "Repasemos. Un microcontrolador es un computador completo en un solo chip: CPU, memoria de programa (Flash), memoria de datos (RAM), memoria EEPROM, temporizadores y puertas de entrada/salida. El PIC16F84A tiene arquitectura Harvard : programa y datos están en memorias y buses separados, por eso una instrucción (14 bits) se lee a la vez que se trabaja con un dato (8 bits). Con esto ya tienes lo importante de qué es un microcontrolador y cómo trabaja."
}
]
},
{
"id": "t1-3",
"tema": "T1",
"title": "Los dos bancos y el registro STATUS",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Los dos bancos y el registro STATUS",
"sub": "Los registros de control (como TRISA/TRISB u OPTION) viven en el banco 1 , y los de uso diario (PORTA, PORTB, TMR0…",
"d": 6,
"cap": "Los registros de control (como TRISA/TRISB u OPTION) viven en el banco 1 , y los de uso diario (PORTA, PORTB, TMR0, STATUS) en el banco 0 .",
"say": "Vamos con los dos bancos y el registro STATUS. Los registros de control (como TRISA/TRISB u OPTION) viven en el banco 1, y los de uso diario (PORTA, PORTB, TMR0, STATUS) en el banco 0. Se elige banco con el bit RP0 del registro STATUS: bsf STATUS,RP0 pasa al banco 1 y bcf STATUS,RP0 vuelve al 0."
},
{
"t": "mapa",
"head": "Los dos bancos y el registro…",
"items": [
"Los registros de control (como TRISA/TRISB u OPTION) viven en el banco 1 , y…",
"Se elige banco con el bit RP0 del registro STATUS: bsf STATUS,RP0 pasa al banco…",
"Olvidarlo es el error más común: escribes en el registro equivocado y el…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: los registros de control (como TRISA/TRISB u OPTION) viven en el banco 1, y los de uso diario (PORTA, PORTB, TMR0, STATUS) en el banco 0. La segunda: se elige banco con el bit RP0 del registro STATUS: bsf STATUS,RP0 pasa al banco 1 y bcf STATUS,RP0 vuelve al 0. Y la tercera: olvidarlo es el error más común: escribes en el registro equivocado y el programa «no hace nada».",
"_head": "En pocas ideas",
"_items": [
"Los registros de control (como TRISA/TRISB u OPTION) viven en el banco 1 , y los de uso diario…",
"Se elige banco con el bit RP0 del registro STATUS: bsf STATUS,RP0 pasa al banco 1 y bcf…",
"Olvidarlo es el error más común: escribes en el registro equivocado y el programa «no hace…"
]
},
{
"t": "end",
"items": [
"Los registros de control (como TRISA/TRISB u OPTION) viven en el banco 1 , y los de uso…",
"Se elige banco con el bit RP0 del registro STATUS: bsf STATUS,RP0 pasa al banco 1 y bcf…",
"Olvidarlo es el error más común: escribes en el registro equivocado y el programa «no…"
],
"d": 7,
"say": "Repasemos. Los registros de control (como TRISA/TRISB u OPTION) viven en el banco 1, y los de uso diario (PORTA, PORTB, TMR0, STATUS) en el banco 0. Se elige banco con el bit RP0 del registro STATUS: bsf STATUS,RP0 pasa al banco 1 y bcf STATUS,RP0 vuelve al 0. Con esto ya tienes lo importante de los dos bancos y el registro STATUS."
}
]
},
{
"id": "t1-4",
"tema": "T1",
"title": "Qué es un microcontrolador",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Qué es un microcontrolador",
"sub": "Un microcontrolador integra en un solo chip el procesador, la memoria y los periféricos.",
"d": 6,
"cap": "Está pensado para controlar un sistema, no para cálculo de propósito general.",
"say": "Vamos con qué es un microcontrolador. Un microcontrolador integra en un solo chip el procesador, la memoria y los periféricos. Está pensado para controlar un sistema, no para cálculo de propósito general."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"CPU con su registro de trabajo (W).",
"Memorias : programa (flash) y datos (RAM y EEPROM).",
"Periféricos : puertos de entrada y salida, temporizadores, interrupciones."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, CPU con su registro de trabajo (W). Después, memorias : programa (flash) y datos (RAM y EEPROM). Y por último, periféricos : puertos de entrada y salida, temporizadores, interrupciones."
},
{
"t": "end",
"items": [
"Un microcontrolador integra en un solo chip el procesador, la memoria y los periféricos.",
"CPU con su registro de trabajo (W).",
"Memorias : programa (flash) y datos (RAM y EEPROM)."
],
"d": 7,
"say": "Repasemos. Un microcontrolador integra en un solo chip el procesador, la memoria y los periféricos. CPU con su registro de trabajo (W). Con esto ya tienes lo importante de qué es un microcontrolador."
}
]
},
{
"id": "t1-5",
"tema": "T1",
"title": "Arquitectura Harvard",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Arquitectura Harvard",
"sub": "El PIC16F84A usa arquitectura Harvard : memoria de programa y de datos separadas, con buses distintos.",
"d": 6,
"cap": "El PIC16F84A usa arquitectura Harvard : memoria de programa y de datos separadas, con buses distintos.",
"say": "Vamos con arquitectura Harvard. El PIC16F84A usa arquitectura Harvard : memoria de programa y de datos separadas, con buses distintos. Así puede leer la siguiente instrucción mientras ejecuta la actual."
},
{
"t": "mapa",
"head": "Arquitectura Harvard",
"items": [
"El PIC16F84A usa arquitectura Harvard : memoria de programa y de datos…",
"Así puede leer la siguiente instrucción mientras ejecuta la actual."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el PIC16F84A usa arquitectura Harvard : memoria de programa y de datos separadas, con buses distintos. La segunda: así puede leer la siguiente instrucción mientras ejecuta la actual.",
"_head": "En pocas ideas",
"_items": [
"El PIC16F84A usa arquitectura Harvard : memoria de programa y de datos separadas, con buses…",
"Así puede leer la siguiente instrucción mientras ejecuta la actual."
]
},
{
"t": "text",
"head": "Cuidado",
"body": "En Harvard, el programa y los datos no comparten bus. Por eso no se pueden leer instrucciones como si fueran datos sin instrucciones especiales.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. En Harvard, el programa y los datos no comparten bus. Por eso no se pueden leer instrucciones como si fueran datos sin instrucciones especiales."
},
{
"t": "end",
"items": [
"El PIC16F84A usa arquitectura Harvard : memoria de programa y de datos separadas, con…",
"Así puede leer la siguiente instrucción mientras ejecuta la actual."
],
"d": 7,
"say": "Repasemos. El PIC16F84A usa arquitectura Harvard : memoria de programa y de datos separadas, con buses distintos. Así puede leer la siguiente instrucción mientras ejecuta la actual. Con esto ya tienes lo importante de arquitectura Harvard."
}
]
},
{
"id": "t1-6",
"tema": "T1",
"title": "Fórmulas y conceptos que hay que saber · El…",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Fórmulas y conceptos que hay que saber · El…",
"sub": "Ciclo de instrucción: F_{osc} 4 MHz 8 MHz 10 MHz 20 MHz T_{CI} 1 µs 0,5 µs 0,4 µs 0,2 µs Mapa de memoria de datos (los…",
"d": 6,
"cap": "Banco 0 Banco 1 Para qué 00h INDF INDF direccionamiento indirecto 01h TMR0 OPTION temporizador / su configuración 02h PCL PCL parte baja del contador…",
"say": "Vamos con fórmulas y conceptos que hay que saber · El microcontrolador PIC16F84A. Ciclo de instrucción: F_{osc} 4 MHz 8 MHz 10 MHz 20 MHz T_{CI} 1 µs 0,5 µs 0,4 µs 0,2 µs Mapa de memoria de datos (los que más se usan): Dir. Banco 0 Banco 1 Para qué 00h INDF INDF direccionamiento indirecto 01h TMR0 OPTION temporizador / su configuración 02h PCL PCL parte baja del contador de programa 03h STATUS STATUS banderas y selección de banco 04h FSR FSR puntero para el indirecto 05h PORTA TRISA puerta A / su dirección 06h PORTB TRISB puerta B / su dirección 08h EEDATA EECON1 dato EEPROM / control 09h EEADR EECON2 dirección EEPROM 0Bh INTCON INTCON interrupciones (en los dos bancos) 0Ch–4Fh 68 bytes de propósito general tus variables Registro STATUS: 7 6 5 4 3 2 1 0 IRP RP1 RP0 TO PD Z DC C RP0 = 0 → banco 0 · RP0 = 1 → banco 1 · Z = 1 si el resultado es cero · C = acarreo."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"T_{CI}=\\frac{4}{F_{osc}}=4\\,T_{osc}"
],
"alt": "T_{CI}=4/(F_{osc})=4T_{osc}",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que T_{CI}=4/(F_{osc})=4T_{osc}. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "end",
"items": [
"T_{CI}=4/(F_{osc})=4T_{osc}",
"Ciclo de instrucción: F_{osc} 4 MHz 8 MHz 10 MHz 20 MHz T_{CI} 1 µs 0,5 µs 0,4 µs 0,2…"
],
"d": 7,
"say": "Repasemos. Ciclo de instrucción: F_{osc} 4 MHz 8 MHz 10 MHz 20 MHz T_{CI} 1 µs 0,5 µs 0,4 µs 0,2 µs Mapa de memoria de datos (los que más se usan): Dir. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · El microcontrolador PIC16F84A."
}
]
},
{
"id": "t1-7",
"tema": "T1",
"title": "Método paso a paso · El microcontrolador…",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Método paso a paso · El microcontrolador PIC16F84A",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · El microcontrolador PIC16F84A."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para cambiar de banco: bsf STATUS,RP0 para ir al 1 y bcf STATUS,RP0 para volver al 0.…",
"Para calcular un tiempo , parte de T_{CI}=4/F_{osc} y cuenta ciclos, recordando los que valen…",
"Para localizar un registro , mira la tabla: si es de configuración (TRIS, OPTION), está en el…",
"Para empezar un programa: list P=16F84A , #include , definición de variables a partir de 0x0C…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, para cambiar de banco: bsf STATUS,RP0 para ir al 1 y bcf STATUS,RP0 para volver al 0. Configura siempre en el banco 1 y vuelve al 0 antes de trabajar. Después, para calcular un tiempo, parte de T_{CI}=4/F_{osc} y cuenta ciclos, recordando los que valen dos. Luego, para localizar un registro, mira la tabla: si es de configuración (TRIS, OPTION), está en el banco 1; si es de trabajo (PORT, TMR0), en el 0. Y por último, para empezar un programa: list P=16F84A, #include, definición de variables a partir de 0x0C, org 0x00 y un goto Inicio."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar cambiar de banco. Escribir en TRISB desde el banco 0 escribe en realidad en PORTB: el programa compila, se ejecuta y no funciona. Olvidar volver al banco 0 después de configurar. Usar direcciones por…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar cambiar de banco. Escribir en TRISB desde el banco 0 escribe en realidad en PORTB: el programa compila, se ejecuta y no funciona."
},
{
"t": "end",
"items": [
"Para cambiar de banco: bsf STATUS,RP0 para ir al 1 y bcf STATUS,RP0 para volver al 0.…",
"Para calcular un tiempo , parte de T_{CI}=4/F_{osc} y cuenta ciclos, recordando los que…",
"Para localizar un registro , mira la tabla: si es de configuración (TRIS, OPTION), está…"
],
"d": 7,
"say": "Repasemos. Para cambiar de banco: bsf STATUS,RP0 para ir al 1 y bcf STATUS,RP0 para volver al 0. Configura siempre en el banco 1 y vuelve al 0 antes de trabajar. Para calcular un tiempo, parte de T_{CI}=4/F_{osc} y cuenta ciclos, recordando los que valen dos. Con esto ya tienes lo importante de método paso a paso · El microcontrolador PIC16F84A."
}
]
},
{
"id": "t2-1",
"tema": "T2",
"title": "El repertorio de instrucciones y la estructura…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "El repertorio de instrucciones y la estructura de un…",
"sub": "Objetivo: manejar las 35 instrucciones del PIC, entender el bit de destino y escribir la estructura completa de un…",
"d": 6,
"cap": "Objetivo: manejar las 35 instrucciones del PIC, entender el bit de destino y escribir la estructura completa de un programa en ensamblador.",
"say": "En un minuto, lo esencial de el repertorio de instrucciones y la estructura de un programa. Objetivo: manejar las 35 instrucciones del PIC, entender el bit de destino y escribir la estructura completa de un programa en ensamblador."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Las 35 instrucciones del PIC se agrupan en tres familias: orientadas a byte (operan sobre un…",
"El detalle que más confunde al principio es el bit de destino d de las instrucciones…",
"Las instrucciones que saltan no son saltos al uso: btfsc , btfss , decfsz e incfsz « saltan la…",
"No existe una instrucción de «salto si igual». La comparación se hace restando : subwf y…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, las 35 instrucciones del PIC se agrupan en tres familias: orientadas a byte (operan sobre un registro completo), orientadas a bit (ponen, borran o comprueban un bit) y literales y de control (trabajan con una constante o alteran el flujo). Después, el detalle que más confunde al principio es el bit de destino d de las instrucciones orientadas a byte: d=0 (o W ) guarda el resultado en el registro W; d=1 (o F ) lo guarda en el propio registro. Así, movf VAR,0 lleva VAR a W, y movf VAR,1 deja VAR como estaba… pero actualiza la bandera Z, que es precisamente para lo que se usa. Luego, las instrucciones que saltan no son saltos al uso: btfsc, btfss, decfsz e incfsz « saltan la siguiente instrucción » si se cumple la condición. Por eso el patrón habitual es poner un goto justo detrás, que se ejecutará o no. Y por último, no existe una instrucción de «salto si igual». La comparación se hace restando : subwf y después mirar las banderas Z (iguales) y C (mayor o igual)."
},
{
"t": "end",
"items": [
"Objetivo: manejar las 35 instrucciones del PIC, entender el bit de destino y escribir…",
"Las 35 instrucciones del PIC se agrupan en tres familias: orientadas a byte (operan…",
"El detalle que más confunde al principio es el bit de destino d de las instrucciones…"
],
"d": 7,
"say": "Repasemos. Objetivo: manejar las 35 instrucciones del PIC, entender el bit de destino y escribir la estructura completa de un programa en ensamblador. No existe una instrucción de «salto si igual». La comparación se hace restando : subwf y después mirar las banderas Z (iguales) y C (mayor o igual). Con esto ya tienes lo importante de el repertorio de instrucciones y la estructura de un programa."
}
]
},
{
"id": "t2-2",
"tema": "T2",
"title": "Cómo leer una instrucción",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Cómo leer una instrucción",
"sub": "Cada instrucción del PIC16F84A tiene un nombre (mnemónico) y operandos.",
"d": 6,
"cap": "Cada instrucción del PIC16F84A tiene un nombre (mnemónico) y operandos.",
"say": "Vamos con cómo leer una instrucción. Cada instrucción del PIC16F84A tiene un nombre (mnemónico) y operandos. Dos ideas lo explican casi todo: W es el registro de trabajo (el «acumulador») y f es un registro de la memoria de datos."
},
{
"t": "mapa",
"head": "Cómo leer una instrucción",
"items": [
"Cada instrucción del PIC16F84A tiene un nombre (mnemónico) y operandos.",
"Dos ideas lo explican casi todo: W es el registro de trabajo (el «acumulador»)…",
"En las instrucciones con destino, ,0 deja el resultado en W y ,1 lo deja en f."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: cada instrucción del PIC16F84A tiene un nombre (mnemónico) y operandos. La segunda: dos ideas lo explican casi todo: W es el registro de trabajo (el «acumulador») y f es un registro de la memoria de datos. Y la tercera: en las instrucciones con destino,,0 deja el resultado en W y,1 lo deja en f.",
"_head": "En pocas ideas",
"_items": [
"Cada instrucción del PIC16F84A tiene un nombre (mnemónico) y operandos.",
"Dos ideas lo explican casi todo: W es el registro de trabajo (el «acumulador») y f es un…",
"En las instrucciones con destino, ,0 deja el resultado en W y ,1 lo deja en f."
]
},
{
"t": "end",
"items": [
"Cada instrucción del PIC16F84A tiene un nombre (mnemónico) y operandos.",
"Dos ideas lo explican casi todo: W es el registro de trabajo (el «acumulador») y f es…",
"En las instrucciones con destino, ,0 deja el resultado en W y ,1 lo deja en f."
],
"d": 7,
"say": "Repasemos. Cada instrucción del PIC16F84A tiene un nombre (mnemónico) y operandos. Dos ideas lo explican casi todo: W es el registro de trabajo (el «acumulador») y f es un registro de la memoria de datos. Con esto ya tienes lo importante de cómo leer una instrucción."
}
]
},
{
"id": "t2-3",
"tema": "T2",
"title": "Estructura de un programa y saltos condicionales",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Estructura de un programa y saltos condicionales",
"sub": "Un programa típico tiene: cabecera ( list , include , definición de variables con equ ), org 0x00 (vector de reinicio)…",
"d": 6,
"cap": "Un programa típico tiene: cabecera ( list , include , definición de variables con equ ), org 0x00 (vector de reinicio), la configuración (puertos)…",
"say": "Vamos con estructura de un programa y saltos condicionales. Un programa típico tiene: cabecera ( list, include, definición de variables con equ ), org 0x00 (vector de reinicio), la configuración (puertos), el programa principal en bucle y las subrutinas (que acaban en return ). La siguiente instrucción suele ser un goto."
},
{
"t": "mapa",
"head": "Estructura de un programa y…",
"items": [
"Un programa típico tiene: cabecera ( list , include , definición de variables…",
"No hay instrucciones de «si»: el salto condicional se hace en dos pasos: una…",
"La siguiente instrucción suele ser un goto ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un programa típico tiene: cabecera ( list, include, definición de variables con equ ), org 0x00 (vector de reinicio), la configuración (puertos), el programa principal en bucle y las subrutinas (que acaban en return ). La segunda: no hay instrucciones de «si»: el salto condicional se hace en dos pasos: una instrucción que modifica una bandera (o la comprobación de un bit) y luego una que salta la siguiente según el valor. btfsc f,b salta si el bit b está a 0 ( clear ) y btfss si está a 1 ( set ); decfsz decrementa y salta si el resultado es 0 (bucles). Y la tercera: la siguiente instrucción suele ser un goto.",
"_head": "En pocas ideas",
"_items": [
"Un programa típico tiene: cabecera ( list , include , definición de variables con equ ), org…",
"No hay instrucciones de «si»: el salto condicional se hace en dos pasos: una instrucción que…",
"La siguiente instrucción suele ser un goto ."
]
},
{
"t": "end",
"items": [
"Un programa típico tiene: cabecera ( list , include , definición de variables con equ…",
"No hay instrucciones de «si»: el salto condicional se hace en dos pasos: una…",
"La siguiente instrucción suele ser un goto ."
],
"d": 7,
"say": "Repasemos. La siguiente instrucción suele ser un goto. Con esto ya tienes lo importante de estructura de un programa y saltos condicionales."
}
]
},
{
"id": "t2-4",
"tema": "T2",
"title": "Ciclo de instrucción",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Ciclo de instrucción",
"sub": "Cada instrucción se ejecuta en un ciclo de máquina, formado por cuatro ciclos de reloj.",
"d": 6,
"cap": "El reloj del sistema divide la velocidad de ejecución.",
"say": "Vamos con ciclo de instrucción. Cada instrucción se ejecuta en un ciclo de máquina, formado por cuatro ciclos de reloj. El reloj del sistema divide la velocidad de ejecución."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"T_{ciclo}=\\frac{4}{f_{osc}}"
],
"alt": "T_{ciclo}=4/(f_{osc})",
"note": "Con un oscilador de 4 MHz, cada ciclo de máquina dura 1 µs.",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Con un oscilador de 4 MHz, cada ciclo de máquina dura 1 µs. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "text",
"head": "Formato de instrucciones",
"body": "Orientadas a byte : operan sobre un registro de archivo y pueden guardar el resultado en W o en el registro.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Orientadas a byte : operan sobre un registro de archivo y pueden guardar el resultado en W o en el registro. Orientadas a bit : ponen o borran un bit de un registro. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"T_{ciclo}=4/(f_{osc})",
"Cada instrucción se ejecuta en un ciclo de máquina, formado por cuatro ciclos de reloj.",
"Con un oscilador de 4 MHz, cada ciclo de máquina dura 1 µs."
],
"d": 7,
"say": "Repasemos. Cada instrucción se ejecuta en un ciclo de máquina, formado por cuatro ciclos de reloj. Con un oscilador de 4 MHz, cada ciclo de máquina dura 1 µs. Con esto ya tienes lo importante de ciclo de instrucción."
}
]
},
{
"id": "t2-5",
"tema": "T2",
"title": "Registros especiales",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Registros especiales",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con registros especiales."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"W : registro de trabajo, acumulador de las operaciones.",
"STATUS : contiene los indicadores (Z, C, DC) y los bits de página.",
"PC : contador de programa, apunta a la siguiente instrucción."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, W : registro de trabajo, acumulador de las operaciones. Después, STATUS : contiene los indicadores (Z, C, DC) y los bits de página. Y por último, PC : contador de programa, apunta a la siguiente instrucción."
},
{
"t": "text",
"head": "Cuidado",
"body": "El bit Z del registro STATUS se activa si el resultado es cero. Muchas decisiones del programa dependen de él.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. El bit Z del registro STATUS se activa si el resultado es cero. Muchas decisiones del programa dependen de él."
},
{
"t": "end",
"items": [
"W : registro de trabajo, acumulador de las operaciones.",
"STATUS : contiene los indicadores (Z, C, DC) y los bits de página.",
"PC : contador de programa, apunta a la siguiente instrucción."
],
"d": 7,
"say": "Repasemos. W : registro de trabajo, acumulador de las operaciones. STATUS : contiene los indicadores (Z, C, DC) y los bits de página. Con esto ya tienes lo importante de registros especiales."
}
]
},
{
"id": "t2-7",
"tema": "T2",
"title": "Método paso a paso · El repertorio de…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Método paso a paso · El repertorio de instrucciones y…",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · El repertorio de instrucciones y…."
},
{
"t": "img",
"src": "reels-img/t2-7.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Escribe primero el esqueleto (cabecera, variables, org, configuración de puertos, bucle, end)…",
"Para cada operación, decide el destino: ¿quieres el resultado en W o en el registro? Ese es el…",
"Para una condición: resta con subwf , mira las banderas y usa btfsc STATUS,Z o btfss STATUS,C…",
"Para repetir n veces: carga n en una variable y usa el par decfsz + goto ."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, escribe primero el esqueleto (cabecera, variables, org, configuración de puertos, bucle, end) y después rellena. En el examen, el esqueleto ya puntúa. Después, para cada operación, decide el destino: ¿quieres el resultado en W o en el registro? Ese es el,0 o,1. Luego, para una condición: resta con subwf, mira las banderas y usa btfsc STATUS,Z o btfss STATUS,C seguido del goto. Y por último, para repetir n veces: carga n en una variable y usa el par decfsz + goto."
},
{
"t": "text",
"head": "Cuidado",
"body": "Confundir el bit de destino . addwf VAR,0 no modifica VAR; addwf VAR,1 sí. Creer que btfsc salta a algún sitio. Lo que hace es saltarse la instrucción siguiente. Invertir el sentido de subwf : calcula f − W …",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Confundir el bit de destino. addwf VAR,0 no modifica VAR; addwf VAR,1 sí. Creer que btfsc salta a algún sitio."
},
{
"t": "end",
"items": [
"Escribe primero el esqueleto (cabecera, variables, org, configuración de puertos…",
"Para cada operación, decide el destino: ¿quieres el resultado en W o en el registro?…",
"Para una condición: resta con subwf , mira las banderas y usa btfsc STATUS,Z o btfss…"
],
"d": 7,
"say": "Repasemos. Escribe primero el esqueleto (cabecera, variables, org, configuración de puertos, bucle, end) y después rellena. En el examen, el esqueleto ya puntúa. Para cada operación, decide el destino: ¿quieres el resultado en W o en el registro? Ese es el,0 o,1. Con esto ya tienes lo importante de método paso a paso · El repertorio de instrucciones y…."
}
]
},
{
"id": "t3-1",
"tema": "T3",
"title": "Operaciones aritméticas y lógicas…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Operaciones aritméticas y lógicas: comparaciones y máscaras…",
"sub": "Objetivo: comparar valores con las banderas de STATUS y usar máscaras para aislar, forzar o invertir bits sin tocar los…",
"d": 6,
"cap": "Objetivo: comparar valores con las banderas de STATUS y usar máscaras para aislar, forzar o invertir bits sin tocar los demás.",
"say": "En un minuto, lo esencial de operaciones aritméticas y lógicas: comparaciones y máscaras. Objetivo: comparar valores con las banderas de STATUS y usar máscaras para aislar, forzar o invertir bits sin tocar los demás."
},
{
"t": "img",
"src": "reels-img/t3-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El PIC no tiene instrucción de comparación. Lo que hay es la resta subwf f,0 , que calcula f-W…",
"Las dos banderas se leen así: Z = 1 significa que el resultado es cero, es decir, que los dos…",
"Ojo con el convenio del carry en la resta : en el PIC, C se comporta como «no hubo préstamo» .…",
"Una máscara es una constante que se combina con un dato mediante una operación lógica para…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, el PIC no tiene instrucción de comparación. Lo que hay es la resta subwf f,0, que calcula f-W sin modificar f (destino W) y deja el resultado reflejado en las banderas Z y C del registro STATUS. Después, las dos banderas se leen así: Z = 1 significa que el resultado es cero, es decir, que los dos valores eran iguales. C = 1 significa que no hubo préstamo, es decir, que f≥ W. Con esas dos banderas se cubren las seis comparaciones posibles. Luego, ojo con el convenio del carry en la resta : en el PIC, C se comporta como «no hubo préstamo». Por eso C=1 quiere decir mayor o igual y C=0 menor. Es al revés de lo que muchos esperan. Y por último, una máscara es una constante que se combina con un dato mediante una operación lógica para tocar sólo algunos bits y dejar el resto como estaba. Es la herramienta fundamental cuando se trabaja con puertos, porque casi nunca interesan los ocho bits a la vez."
},
{
"t": "end",
"items": [
"Objetivo: comparar valores con las banderas de STATUS y usar máscaras para aislar…",
"El PIC no tiene instrucción de comparación. Lo que hay es la resta subwf f,0 , que…",
"Las dos banderas se leen así: Z = 1 significa que el resultado es cero, es decir, que…"
],
"d": 7,
"say": "Repasemos. Objetivo: comparar valores con las banderas de STATUS y usar máscaras para aislar, forzar o invertir bits sin tocar los demás. El PIC no tiene instrucción de comparación. Lo que hay es la resta subwf f,0, que calcula f-W sin modificar f (destino W) y deja el resultado reflejado en las banderas Z y C del registro STATUS. Con esto ya tienes lo importante de operaciones aritméticas y lógicas: comparaciones y máscaras."
}
]
},
{
"id": "t3-2",
"tema": "T3",
"title": "Comparar sin instrucción de comparar",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Comparar sin instrucción de comparar",
"sub": "El PIC no tiene cmp .",
"d": 6,
"cap": "El PIC no tiene cmp .",
"say": "Vamos con comparar sin instrucción de comparar. El PIC no tiene cmp. Para comparar VAR con una constante k: movlw k y subwf VAR,0, que calcula VAR-k en W (sin tocar VAR)."
},
{
"t": "mapa",
"head": "Comparar sin instrucción de…",
"items": [
"El PIC no tiene cmp .",
"Para comparar VAR con una constante k: movlw k y subwf VAR,0 , que calcula…",
"Después, las banderas responden a todas las preguntas: Z = 1 si VAR=k; C = 1 si…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el PIC no tiene cmp. La segunda: para comparar VAR con una constante k: movlw k y subwf VAR,0, que calcula VAR-k en W (sin tocar VAR). Y la tercera: después, las banderas responden a todas las preguntas: Z = 1 si VAR=k; C = 1 si VAR≥ k (no hubo préstamo); C = 0 si VAR k es «C = 1 y Z = 0»; VAR≤ k es «C = 0 o Z = 1».",
"_head": "En pocas ideas",
"_items": [
"El PIC no tiene cmp .",
"Para comparar VAR con una constante k: movlw k y subwf VAR,0 , que calcula VAR-k en W (sin…",
"Después, las banderas responden a todas las preguntas: Z = 1 si VAR=k; C = 1 si VAR≥ k (no…"
]
},
{
"t": "end",
"items": [
"El PIC no tiene cmp .",
"Para comparar VAR con una constante k: movlw k y subwf VAR,0 , que calcula VAR-k en W…",
"Después, las banderas responden a todas las preguntas: Z = 1 si VAR=k; C = 1 si VAR≥ k…"
],
"d": 7,
"say": "Repasemos. El PIC no tiene cmp. Para comparar VAR con una constante k: movlw k y subwf VAR,0, que calcula VAR-k en W (sin tocar VAR). Con esto ya tienes lo importante de comparar sin instrucción de comparar."
}
]
},
{
"id": "t3-3",
"tema": "T3",
"title": "Máscaras: AND, OR y XOR sobre bits concretos",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Máscaras: AND, OR y XOR sobre bits concretos",
"sub": "Una máscara es una constante con la que operas un registro para tocar solo ciertos bits.",
"d": 6,
"cap": "Una máscara es una constante con la que operas un registro para tocar solo ciertos bits.",
"say": "Vamos con máscaras: AND, OR y XOR sobre bits concretos. Una máscara es una constante con la que operas un registro para tocar solo ciertos bits. AND con 1 conserva el bit y con 0 lo borra: sirve para aislar o borrar bits ( andlw b'00001111' deja el nibble bajo)."
},
{
"t": "mapa",
"head": "Máscaras: AND, OR y XOR sobre…",
"items": [
"Una máscara es una constante con la que operas un registro para tocar solo…",
"AND con 1 conserva el bit y con 0 lo borra: sirve para aislar o borrar bits (…",
"OR con 1 fuerza el bit a 1 y con 0 lo deja como está: sirve para activar bits."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una máscara es una constante con la que operas un registro para tocar solo ciertos bits. La segunda: AND con 1 conserva el bit y con 0 lo borra: sirve para aislar o borrar bits ( andlw b'00001111' deja el nibble bajo). Y la tercera: OR con 1 fuerza el bit a 1 y con 0 lo deja como está: sirve para activar bits.",
"_head": "En pocas ideas",
"_items": [
"Una máscara es una constante con la que operas un registro para tocar solo ciertos bits.",
"AND con 1 conserva el bit y con 0 lo borra: sirve para aislar o borrar bits ( andlw…",
"OR con 1 fuerza el bit a 1 y con 0 lo deja como está: sirve para activar bits."
]
},
{
"t": "end",
"items": [
"Una máscara es una constante con la que operas un registro para tocar solo ciertos bits.",
"AND con 1 conserva el bit y con 0 lo borra: sirve para aislar o borrar bits ( andlw…",
"OR con 1 fuerza el bit a 1 y con 0 lo deja como está: sirve para activar bits."
],
"d": 7,
"say": "Repasemos. Una máscara es una constante con la que operas un registro para tocar solo ciertos bits. AND con 1 conserva el bit y con 0 lo borra: sirve para aislar o borrar bits ( andlw b'00001111' deja el nibble bajo). Con esto ya tienes lo importante de máscaras: AND, OR y XOR sobre bits concretos."
}
]
},
{
"id": "t3-4",
"tema": "T3",
"title": "Operaciones aritméticas",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Operaciones aritméticas",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con operaciones aritméticas."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"ADDWF y SUBWF : suman y restan W con un registro.",
"Acarreo (C) y acarreo auxiliar (DC) indican si el resultado no cabe en 8 o en 4 bits.",
"La resta se hace en complemento a 2: A-B=A+B+1."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, ADDWF y SUBWF : suman y restan W con un registro. Después, acarreo (C) y acarreo auxiliar (DC) indican si el resultado no cabe en 8 o en 4 bits. Y por último, la resta se hace en complemento a 2: A-B=A+B+1."
},
{
"t": "text",
"head": "Comparaciones",
"body": "Una comparación se hace con una resta, sin guardar el resultado.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Una comparación se hace con una resta, sin guardar el resultado. Después se miran los bits Z y C para decidir si el valor es mayor, menor o igual. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "En el PIC, el bit C de la resta es un acarreo invertido: C=1 indica que no hubo préstamo. Léelo al revés que en otros procesadores.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. En el PIC, el bit C de la resta es un acarreo invertido: C=1 indica que no hubo préstamo. Léelo al revés que en otros procesadores."
},
{
"t": "end",
"items": [
"ADDWF y SUBWF : suman y restan W con un registro.",
"Acarreo (C) y acarreo auxiliar (DC) indican si el resultado no cabe en 8 o en 4 bits.",
"La resta se hace en complemento a 2: A-B=A+B+1."
],
"d": 7,
"say": "Repasemos. ADDWF y SUBWF : suman y restan W con un registro. Acarreo (C) y acarreo auxiliar (DC) indican si el resultado no cabe en 8 o en 4 bits. Con esto ya tienes lo importante de operaciones aritméticas."
}
]
},
{
"id": "t3-5",
"tema": "T3",
"title": "Lógica",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Lógica",
"sub": "Las operaciones AND, OR y XOR trabajan bit a bit.",
"d": 6,
"cap": "Las operaciones AND, OR y XOR trabajan bit a bit.",
"say": "Vamos con lógica. Las operaciones AND, OR y XOR trabajan bit a bit. Se usan para enmascarar bits y comprobar o cambiar un estado concreto de un puerto."
},
{
"t": "mapa",
"head": "Lógica",
"items": [
"Las operaciones AND, OR y XOR trabajan bit a bit.",
"Se usan para enmascarar bits y comprobar o cambiar un estado concreto de un…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: las operaciones AND, OR y XOR trabajan bit a bit. La segunda: se usan para enmascarar bits y comprobar o cambiar un estado concreto de un puerto.",
"_head": "En pocas ideas",
"_items": [
"Las operaciones AND, OR y XOR trabajan bit a bit.",
"Se usan para enmascarar bits y comprobar o cambiar un estado concreto de un puerto."
]
},
{
"t": "end",
"items": [
"Las operaciones AND, OR y XOR trabajan bit a bit.",
"Se usan para enmascarar bits y comprobar o cambiar un estado concreto de un puerto."
],
"d": 7,
"say": "Repasemos. Las operaciones AND, OR y XOR trabajan bit a bit. Se usan para enmascarar bits y comprobar o cambiar un estado concreto de un puerto. Con esto ya tienes lo importante de lógica."
}
]
},
{
"id": "t3-7",
"tema": "T3",
"title": "Método paso a paso · Operaciones aritméticas y…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Método paso a paso · Operaciones aritméticas y…",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Operaciones aritméticas y…."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para comparar: carga la constante en W con movlw , resta con subwf VAR,0 (destino W, para no…",
"Para aislar unos bits: AND con una máscara que tenga 1 en esos bits y 0 en el resto.",
"Para activar sin tocar lo demás: OR con 1 en los bits a activar.",
"Para desactivar sin tocar lo demás: AND con 0 en los bits a desactivar y 1 en el resto."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, para comparar: carga la constante en W con movlw, resta con subwf VAR,0 (destino W, para no estropear VAR) y comprueba Z o C. Después, para aislar unos bits: AND con una máscara que tenga 1 en esos bits y 0 en el resto. Luego, para activar sin tocar lo demás: OR con 1 en los bits a activar. Y por último, para desactivar sin tocar lo demás: AND con 0 en los bits a desactivar y 1 en el resto."
},
{
"t": "text",
"head": "Cuidado",
"body": "Invertir el sentido de la resta: subwf VAR,0 es VAR − W . Usar destino 1 en la resta de comparación: subwf VAR,1 machaca VAR con el resultado. Interpretar el carry al revés. En la resta, C = 1 significa mayor…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Invertir el sentido de la resta: subwf VAR,0 es VAR − W. Usar destino 1 en la resta de comparación: subwf VAR,1 machaca VAR con el resultado."
},
{
"t": "end",
"items": [
"Para comparar: carga la constante en W con movlw , resta con subwf VAR,0 (destino W…",
"Para aislar unos bits: AND con una máscara que tenga 1 en esos bits y 0 en el resto.",
"Para activar sin tocar lo demás: OR con 1 en los bits a activar."
],
"d": 7,
"say": "Repasemos. Para comparar: carga la constante en W con movlw, resta con subwf VAR,0 (destino W, para no estropear VAR) y comprueba Z o C. Para aislar unos bits: AND con una máscara que tenga 1 en esos bits y 0 en el resto. Con esto ya tienes lo importante de método paso a paso · Operaciones aritméticas y…."
}
]
},
{
"id": "t4-1",
"tema": "T4",
"title": "Gestión del tiempo por cuenta de instrucciones…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Gestión del tiempo por cuenta de instrucciones en 30 s",
"sub": "Objetivo: calcular con exactitud el tiempo de ejecución de un fragmento de código y diseñar subrutinas de retardo de la…",
"d": 6,
"cap": "Objetivo: calcular con exactitud el tiempo de ejecución de un fragmento de código y diseñar subrutinas de retardo de la duración pedida.",
"say": "En un minuto, lo esencial de gestión del tiempo por cuenta de instrucciones. Objetivo: calcular con exactitud el tiempo de ejecución de un fragmento de código y diseñar subrutinas de retardo de la duración pedida."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La primera forma de medir tiempo en un PIC no necesita ningún periférico: basta con contar…",
"La regla es simple: un ciclo casi todas, dos ciclos las que rompen la secuencia (GOTO, CALL…",
"El bucle de retardo canónico es decfsz VAR,1 seguido de goto . Mientras la variable no llega a…",
"Un bucle con una variable de 8 bits llega como mucho a 256 vueltas, es decir, menos de 1 ms a…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la primera forma de medir tiempo en un PIC no necesita ningún periférico: basta con contar instrucciones. Como casi todas duran exactamente un ciclo y el ciclo dura 4/F_{osc}, el tiempo de un trozo de código se conoce con total exactitud. Después, la regla es simple: un ciclo casi todas, dos ciclos las que rompen la secuencia (GOTO, CALL, RETURN, RETFIE) y las condicionales cuando saltan. Luego, el bucle de retardo canónico es decfsz VAR,1 seguido de goto. Mientras la variable no llega a cero, cada vuelta cuesta 3 ciclos (1 del decfsz + 2 del goto ); en la última vuelta, el decfsz salta y cuesta 2 ciclos, sin goto. Y por último, un bucle con una variable de 8 bits llega como mucho a 256 vueltas, es decir, menos de 1 ms a 4 MHz. Para tiempos mayores se anidan bucles: uno dentro de otro multiplica las cuentas."
},
{
"t": "end",
"items": [
"Objetivo: calcular con exactitud el tiempo de ejecución de un fragmento de código y…",
"La primera forma de medir tiempo en un PIC no necesita ningún periférico: basta con…",
"La regla es simple: un ciclo casi todas, dos ciclos las que rompen la secuencia (GOTO…"
],
"d": 7,
"say": "Repasemos. Objetivo: calcular con exactitud el tiempo de ejecución de un fragmento de código y diseñar subrutinas de retardo de la duración pedida. La regla es simple: un ciclo casi todas, dos ciclos las que rompen la secuencia (GOTO, CALL, RETURN, RETFIE) y las condicionales cuando saltan. Con esto ya tienes lo importante de gestión del tiempo por cuenta de instrucciones."
}
]
},
{
"id": "t4-2",
"tema": "T4",
"title": "Retardos contando ciclos",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Retardos contando ciclos",
"sub": "La forma más simple de esperar un tiempo es gastar ciclos : un bucle que no hace nada útil.",
"d": 6,
"cap": "La forma más simple de esperar un tiempo es gastar ciclos : un bucle que no hace nada útil.",
"say": "Vamos con retardos contando ciclos. La forma más simple de esperar un tiempo es gastar ciclos : un bucle que no hace nada útil. Conociendo T_{CI}, el tiempo es t=N_{CI}· T_{CI} y todo se reduce a contar cuántos ciclos cuesta el código."
},
{
"t": "img",
"src": "reels-img/t4-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Sube el paso: se suman los ciclos de cada instrucción y se despeja N.",
"say": "Mira esta figura del tema. Sube el paso: se suman los ciclos de cada instrucción y se despeja N."
},
{
"t": "mapa",
"head": "Retardos contando ciclos",
"items": [
"La forma más simple de esperar un tiempo es gastar ciclos : un bucle que no…",
"Conociendo T_{CI}, el tiempo es t=N_{CI}· T_{CI} y todo se reduce a contar…",
"Reglas para no fallar: (1) una instrucción normal cuesta 1 CI…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la forma más simple de esperar un tiempo es gastar ciclos : un bucle que no hace nada útil. La segunda: conociendo T_{CI}, el tiempo es t=N_{CI}· T_{CI} y todo se reduce a contar cuántos ciclos cuesta el código. Y la tercera: reglas para no fallar: (1) una instrucción normal cuesta 1 CI; salto/llamada/retorno, 2 CI; (2) decfsz cuesta 1 CI cuando no salta y 2 cuando salta (en la última vuelta); (3) con la variable cargada a n, el bucle recorre completo n-1 veces (decfsz 1 + goto 2) y en la última vuelta el decfsz cuesta 2 y no hay goto.",
"_head": "En pocas ideas",
"_items": [
"La forma más simple de esperar un tiempo es gastar ciclos : un bucle que no hace nada útil.",
"Conociendo T_{CI}, el tiempo es t=N_{CI}· T_{CI} y todo se reduce a contar cuántos ciclos…",
"Reglas para no fallar: (1) una instrucción normal cuesta 1 CI; salto/llamada/retorno, 2 CI…"
]
},
{
"t": "end",
"items": [
"La forma más simple de esperar un tiempo es gastar ciclos : un bucle que no hace nada…",
"Conociendo T_{CI}, el tiempo es t=N_{CI}· T_{CI} y todo se reduce a contar cuántos…",
"Reglas para no fallar: (1) una instrucción normal cuesta 1 CI; salto/llamada/retorno, 2…"
],
"d": 7,
"say": "Repasemos. La forma más simple de esperar un tiempo es gastar ciclos : un bucle que no hace nada útil. Conociendo T_{CI}, el tiempo es t=N_{CI}· T_{CI} y todo se reduce a contar cuántos ciclos cuesta el código. Con esto ya tienes lo importante de retardos contando ciclos."
}
]
},
{
"id": "t4-3",
"tema": "T4",
"title": "Diseñar un retardo con dos bucles",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Diseñar un retardo con dos bucles",
"sub": "Con un bucle interior de n vueltas dentro de otro exterior de m vueltas, el coste es N=(3n+4)m+6 CI (el 6 son las…",
"d": 6,
"cap": "Con un bucle interior de n vueltas dentro de otro exterior de m vueltas, el coste es N=(3n+4)m+6 CI (el 6 son las cargas iniciales y el retorno).",
"say": "Vamos con diseñar un retardo con dos bucles. Con un bucle interior de n vueltas dentro de otro exterior de m vueltas, el coste es N=(3n+4)m+6 CI (el 6 son las cargas iniciales y el retorno). Para un tiempo objetivo t: N_{CI}=t/T_{CI}."
},
{
"t": "mapa",
"head": "Diseñar un retardo con dos…",
"items": [
"Con un bucle interior de n vueltas dentro de otro exterior de m vueltas, el…",
"Para un tiempo objetivo t: N_{CI}=t/T_{CI}.",
"Elige un n cómodo, despeja m≈(N_{CI}-6)/(3n+4) y redondea ; el error es el que…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: con un bucle interior de n vueltas dentro de otro exterior de m vueltas, el coste es N=(3n+4)m+6 CI (el 6 son las cargas iniciales y el retorno). La segunda: para un tiempo objetivo t: N_{CI}=t/T_{CI}. Y la tercera: elige un n cómodo, despeja m≈(N_{CI}-6)/(3n+4) y redondea; el error es el que sale de redondear.",
"_head": "En pocas ideas",
"_items": [
"Con un bucle interior de n vueltas dentro de otro exterior de m vueltas, el coste es…",
"Para un tiempo objetivo t: N_{CI}=t/T_{CI}.",
"Elige un n cómodo, despeja m≈(N_{CI}-6)/(3n+4) y redondea ; el error es el que sale de…"
]
},
{
"t": "end",
"items": [
"Con un bucle interior de n vueltas dentro de otro exterior de m vueltas, el coste es…",
"Para un tiempo objetivo t: N_{CI}=t/T_{CI}.",
"Elige un n cómodo, despeja m≈(N_{CI}-6)/(3n+4) y redondea ; el error es el que sale de…"
],
"d": 7,
"say": "Repasemos. Con un bucle interior de n vueltas dentro de otro exterior de m vueltas, el coste es N=(3n+4)m+6 CI (el 6 son las cargas iniciales y el retorno). Para un tiempo objetivo t: N_{CI}=t/T_{CI}. Con esto ya tienes lo importante de diseñar un retardo con dos bucles."
}
]
},
{
"id": "t4-4",
"tema": "T4",
"title": "Ciclo de reloj y tiempo de ejecución",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Ciclo de reloj y tiempo de ejecución",
"sub": "El tiempo de un programa es la suma de los ciclos de máquina de sus instrucciones.",
"d": 6,
"cap": "Saber calcularlo permite diseñar retardos exactos.",
"say": "Vamos con ciclo de reloj y tiempo de ejecución. El tiempo de un programa es la suma de los ciclos de máquina de sus instrucciones. Saber calcularlo permite diseñar retardos exactos."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"T_{total}=N_{ciclos}\\cdot\\frac{4}{f_{osc}}"
],
"alt": "T_{total}=N_{ciclos}·4/(f_{osc})",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que T_{total}=N_{ciclos}·4/(f_{osc}). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "text",
"head": "Retardos por software",
"body": "Un bucle de decremento de un registro produce un retardo proporcional al valor cargado.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Un bucle de decremento de un registro produce un retardo proporcional al valor cargado. Para retardos largos se anidan bucles. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"T_{total}=N_{ciclos}·4/(f_{osc})",
"El tiempo de un programa es la suma de los ciclos de máquina de sus instrucciones."
],
"d": 7,
"say": "Repasemos. El tiempo de un programa es la suma de los ciclos de máquina de sus instrucciones. Con esto ya tienes lo importante de ciclo de reloj y tiempo de ejecución."
}
]
},
{
"id": "t4-5",
"tema": "T4",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Fórmulas y conceptos que hay que saber · Gestión del tiempo…",
"sub": "Base de todo: Bucle simple con una variable cargada a n: movlw d'n' ; 1 CI movwf VAR ; 1 CI Atras decfsz VAR,1 ; 1 CI…",
"d": 6,
"cap": "Es la rutina Delay de referencia de la asignatura.",
"say": "Vamos con fórmulas y conceptos que hay que saber · Gestión del tiempo por cuenta de…. Base de todo: Bucle simple con una variable cargada a n: movlw d'n'; 1 CI movwf VAR; 1 CI Atras decfsz VAR,1; 1 CI (2 en la última vuelta) goto Atras; 2 CI (no se ejecuta la última) return; 2 CI Con n=82: N=3·82+3=249 CI, es decir 249 µs a 4 MHz. Es la rutina Delay de referencia de la asignatura."
},
{
"t": "img",
"src": "reels-img/t4-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"T_{CI}=\\frac{4}{F_{osc}}\\qquad\\Longrightarrow\\qquad t=N_{CI}\\cdot T_{CI}",
"N=1+1+3(n-1)+2+2=3n+3\\ \\text{CI}"
],
"alt": "T_{CI}=4/(F_{osc}) Longrightarrow t=N_{CI}· T_{CI}",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que T_{CI}=4/(F_{osc}) Longrightarrow t=N_{CI}· T_{CI}. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"N_{\\text{interior}}=1+1+3(n-1)+2+1+2=3n+4\\ \\text{CI}",
"N_{\\text{total}}=1+1+(3n+4)\\,m+2+2\\ \\text{CI}"
],
"alt": "N_{interior}=1+1+3(n-1)+2+1+2=3n+4 CI",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio.",
"say": "Junto a ella suelen aparecer estas otras."
},
{
"t": "end",
"items": [
"T_{CI}=4/(F_{osc}) Longrightarrow t=N_{CI}· T_{CI}",
"Base de todo: Bucle simple con una variable cargada a n: movlw d'n' ; 1 CI movwf VAR …"
],
"d": 7,
"say": "Repasemos. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Gestión del tiempo por cuenta de…."
}
]
},
{
"id": "t4-6",
"tema": "T4",
"title": "Método paso a paso · Gestión del tiempo por…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Método paso a paso · Gestión del tiempo por cuenta de…",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Gestión del tiempo por cuenta de…."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Comenta cada línea con sus ciclos. Es la forma de no perderse.",
"Separa lo que se ejecuta una sola vez (la carga inicial y el retorno) de lo que está dentro…",
"Cuenta las vueltas completas: con la variable cargada a n, el bucle se recorre entero n-1…",
"Para anidar: calcula primero el bucle interior completo y trátalo como un bloque que se repite…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, comenta cada línea con sus ciclos. Es la forma de no perderse. Después, separa lo que se ejecuta una sola vez (la carga inicial y el retorno) de lo que está dentro del bucle. Luego, cuenta las vueltas completas: con la variable cargada a n, el bucle se recorre entero n-1 veces y la última cuesta un ciclo más y no lleva goto. Y por último, para anidar: calcula primero el bucle interior completo y trátalo como un bloque que se repite m veces."
},
{
"t": "text",
"head": "Cuidado",
"body": "Contar n vueltas completas en vez de n-1. Olvidar que el decfsz de la última vuelta cuesta 2 ciclos y que entonces no se ejecuta el goto . Incluir el goto de la última vuelta en la cuenta. Olvidar los 2 ciclos…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Contar n vueltas completas en vez de n-1. Olvidar que el decfsz de la última vuelta cuesta 2 ciclos y que entonces no se ejecuta el goto."
},
{
"t": "end",
"items": [
"Comenta cada línea con sus ciclos. Es la forma de no perderse.",
"Separa lo que se ejecuta una sola vez (la carga inicial y el retorno) de lo que está…",
"Cuenta las vueltas completas: con la variable cargada a n, el bucle se recorre entero…"
],
"d": 7,
"say": "Repasemos. Comenta cada línea con sus ciclos. Es la forma de no perderse. Separa lo que se ejecuta una sola vez (la carga inicial y el retorno) de lo que está dentro del bucle. Con esto ya tienes lo importante de método paso a paso · Gestión del tiempo por cuenta de…."
}
]
},
{
"id": "t4-7",
"tema": "T4",
"title": "Retardo por bucle: de los microsegundos al…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Retardo por bucle: de los microsegundos al valor del…",
"sub": "Para generar un retardo exacto sin temporizador se cuentan ciclos de instrucción; este ejemplo calcula el valor del…",
"d": 6,
"cap": "Para generar un retardo exacto sin temporizador se cuentan ciclos de instrucción; este ejemplo calcula el valor del contador.",
"say": "Vamos con retardo por bucle: de los microsegundos al valor del contador. Para generar un retardo exacto sin temporizador se cuentan ciclos de instrucción; este ejemplo calcula el valor del contador. Vídeos para aprender y practicar."
},
{
"t": "mapa",
"head": "Retardo por bucle: de los…",
"items": [
"Para generar un retardo exacto sin temporizador se cuentan ciclos de…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: para generar un retardo exacto sin temporizador se cuentan ciclos de instrucción; este ejemplo calcula el valor del contador. La segunda: vídeos para aprender y practicar. Y la tercera: vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios parecidos paso a paso.",
"_head": "En pocas ideas",
"_items": [
"Para generar un retardo exacto sin temporizador se cuentan ciclos de instrucción; este ejemplo…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios…"
]
},
{
"t": "end",
"items": [
"Para generar un retardo exacto sin temporizador se cuentan ciclos de instrucción; este…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 7,
"say": "Repasemos. Para generar un retardo exacto sin temporizador se cuentan ciclos de instrucción; este ejemplo calcula el valor del contador. Vídeos para aprender y practicar. Con esto ya tienes lo importante de retardo por bucle: de los microsegundos al valor del contador."
}
]
},
{
"id": "t5-1",
"tema": "T5",
"title": "El temporizador TMR0 y el divisor de…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "El temporizador TMR0 y el divisor de frecuencias en 30 s",
"sub": "Objetivo: configurar el registro OPTION, calcular el valor a precargar en TMR0 para un tiempo dado y detectar el…",
"d": 6,
"cap": "Objetivo: configurar el registro OPTION, calcular el valor a precargar en TMR0 para un tiempo dado y detectar el desbordamiento.",
"say": "En un minuto, lo esencial de el temporizador TMR0 y el divisor de frecuencias. Objetivo: configurar el registro OPTION, calcular el valor a precargar en TMR0 para un tiempo dado y detectar el desbordamiento."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El TMR0 es un contador de 8 bits que se incrementa solo , sin que el programa intervenga. Esa…",
"Puede incrementarse por dos estímulos distintos, y eso lo decide el bit T0CS del registro…",
"Entre el estímulo y el contador se puede intercalar un divisor de frecuencias o preescalador…",
"El preescalador es compartido entre el TMR0 y el perro guardián: el bit PSA decide a cuál de…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, el TMR0 es un contador de 8 bits que se incrementa solo, sin que el programa intervenga. Esa es toda su gracia: mientras cuenta, el microcontrolador puede estar haciendo otra cosa. Después, puede incrementarse por dos estímulos distintos, y eso lo decide el bit T0CS del registro OPTION: con el oscilador interno (T0CS = 0) se incrementa una vez por ciclo de instrucción y funciona como temporizador; con los flancos de la patilla RA4 (T0CS = 1) funciona como contador de eventos externos. Luego, entre el estímulo y el contador se puede intercalar un divisor de frecuencias o preescalador: hacen falta DF estímulos para un incremento. Los valores van de 1:2 a 1:256 en potencias de dos. Y por último, el preescalador es compartido entre el TMR0 y el perro guardián: el bit PSA decide a cuál de los dos se asigna. Si se asigna al WDT (PSA = 1), el TMR0 trabaja sin división, es decir, DF = 1."
},
{
"t": "end",
"items": [
"Objetivo: configurar el registro OPTION, calcular el valor a precargar en TMR0 para un…",
"El TMR0 es un contador de 8 bits que se incrementa solo , sin que el programa…",
"Puede incrementarse por dos estímulos distintos, y eso lo decide el bit T0CS del…"
],
"d": 7,
"say": "Repasemos. Objetivo: configurar el registro OPTION, calcular el valor a precargar en TMR0 para un tiempo dado y detectar el desbordamiento. El TMR0 es un contador de 8 bits que se incrementa solo, sin que el programa intervenga. Esa es toda su gracia: mientras cuenta, el microcontrolador puede estar haciendo otra cosa. Con esto ya tienes lo importante de el temporizador TMR0 y el divisor de frecuencias."
}
]
},
{
"id": "t5-2",
"tema": "T5",
"title": "El TMR0: un contador que se desborda",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "El TMR0: un contador que se desborda",
"sub": "El TMR0 es un contador de 8 bits que se incrementa solo, sin que el programa tenga que hacer nada.",
"d": 6,
"cap": "El TMR0 es un contador de 8 bits que se incrementa solo, sin que el programa tenga que hacer nada.",
"say": "Vamos con el TMR0: un contador que se desborda. El TMR0 es un contador de 8 bits que se incrementa solo, sin que el programa tenga que hacer nada. Cuenta ciclos de instrucción (modo temporizador ) o pulsos externos por RA4 (modo contador )."
},
{
"t": "img",
"src": "reels-img/t5-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "mapa",
"head": "El TMR0: un contador que se…",
"items": [
"El TMR0 es un contador de 8 bits que se incrementa solo, sin que el programa…",
"Cuenta ciclos de instrucción (modo temporizador ) o pulsos externos por RA4…",
"Cuando pasa de 255 a 0 se produce un desbordamiento y se activa la bandera T0IF…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el TMR0 es un contador de 8 bits que se incrementa solo, sin que el programa tenga que hacer nada. La segunda: cuenta ciclos de instrucción (modo temporizador ) o pulsos externos por RA4 (modo contador ). Y la tercera: cuando pasa de 255 a 0 se produce un desbordamiento y se activa la bandera T0IF.",
"_head": "En pocas ideas",
"_items": [
"El TMR0 es un contador de 8 bits que se incrementa solo, sin que el programa tenga que hacer…",
"Cuenta ciclos de instrucción (modo temporizador ) o pulsos externos por RA4 (modo contador ).",
"Cuando pasa de 255 a 0 se produce un desbordamiento y se activa la bandera T0IF ."
]
},
{
"t": "end",
"items": [
"El TMR0 es un contador de 8 bits que se incrementa solo, sin que el programa tenga que…",
"Cuenta ciclos de instrucción (modo temporizador ) o pulsos externos por RA4 (modo…",
"Cuando pasa de 255 a 0 se produce un desbordamiento y se activa la bandera T0IF ."
],
"d": 7,
"say": "Repasemos. El TMR0 es un contador de 8 bits que se incrementa solo, sin que el programa tenga que hacer nada. Cuenta ciclos de instrucción (modo temporizador ) o pulsos externos por RA4 (modo contador ). Con esto ya tienes lo importante de el TMR0: un contador que se desborda."
}
]
},
{
"id": "t5-3",
"tema": "T5",
"title": "Configurar OPTION y calcular la precarga",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Configurar OPTION y calcular la precarga",
"sub": "Se configura con el registro OPTION (banco 1): T0CS = 0 (reloj interno), PSA = 0 (el divisor se asigna al TMR0) y…",
"d": 6,
"cap": "Se configura con el registro OPTION (banco 1): T0CS = 0 (reloj interno), PSA = 0 (el divisor se asigna al TMR0) y PS2:PS0 eligen DF (000→2, 001→4, …",
"say": "Vamos con configurar OPTION y calcular la precarga. Se configura con el registro OPTION (banco 1): T0CS = 0 (reloj interno), PSA = 0 (el divisor se asigna al TMR0) y PS2:PS0 eligen DF (000→2, 001→4, …. Para el tiempo t deseado: (1) elige DF para que t/(T_{CI}DF)≤256; (2) calcula n=256-t/(T_{CI}DF) y redondea al entero; (3) recalcula el tiempo real y el error."
},
{
"t": "mapa",
"head": "Configurar OPTION y calcular la…",
"items": [
"Se configura con el registro OPTION (banco 1): T0CS = 0 (reloj interno), PSA =…",
"Para el tiempo t deseado: (1) elige DF para que t/(T_{CI}DF)≤256; (2) calcula…",
"Si el tiempo que necesitas supera el máximo (con DF=256 a 4 MHz, 65,5 ms), usa…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: se configura con el registro OPTION (banco 1): T0CS = 0 (reloj interno), PSA = 0 (el divisor se asigna al TMR0) y PS2:PS0 eligen DF (000→2, 001→4, …. La segunda: para el tiempo t deseado: (1) elige DF para que t/(T_{CI}DF)≤256; (2) calcula n=256-t/(T_{CI}DF) y redondea al entero; (3) recalcula el tiempo real y el error. Y la tercera: si el tiempo que necesitas supera el máximo (con DF=256 a 4 MHz, 65,5 ms), usa un tiempo base (por ejemplo 50 ms) y cuenta desbordamientos con una variable.",
"_head": "En pocas ideas",
"_items": [
"Se configura con el registro OPTION (banco 1): T0CS = 0 (reloj interno), PSA = 0 (el divisor…",
"Para el tiempo t deseado: (1) elige DF para que t/(T_{CI}DF)≤256; (2) calcula…",
"Si el tiempo que necesitas supera el máximo (con DF=256 a 4 MHz, 65,5 ms), usa un tiempo base…"
]
},
{
"t": "end",
"items": [
"Se configura con el registro OPTION (banco 1): T0CS = 0 (reloj interno), PSA = 0 (el…",
"Para el tiempo t deseado: (1) elige DF para que t/(T_{CI}DF)≤256; (2) calcula…",
"Si el tiempo que necesitas supera el máximo (con DF=256 a 4 MHz, 65,5 ms), usa un…"
],
"d": 7,
"say": "Repasemos. Se configura con el registro OPTION (banco 1): T0CS = 0 (reloj interno), PSA = 0 (el divisor se asigna al TMR0) y PS2:PS0 eligen DF (000→2, 001→4, …. Para el tiempo t deseado: (1) elige DF para que t/(T_{CI}DF)≤256; (2) calcula n=256-t/(T_{CI}DF) y redondea al entero; (3) recalcula el tiempo real y el error. Con esto ya tienes lo importante de configurar OPTION y calcular la precarga."
}
]
},
{
"id": "t5-4",
"tema": "T5",
"title": "El temporizador TMR0",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "El temporizador TMR0",
"sub": "TMR0 es un contador de 8 bits que avanza con el reloj interno o con un pulso externo.",
"d": 6,
"cap": "Al desbordar (de 255 a 0) activa un indicador de interrupción.",
"say": "Vamos con el temporizador TMR0. TMR0 es un contador de 8 bits que avanza con el reloj interno o con un pulso externo. Al desbordar (de 255 a 0) activa un indicador de interrupción."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"T_{desb}=\\frac{4}{f_{osc}}\\cdot\\text{Presc}\\cdot(256-\\text{TMR0}_0)"
],
"alt": "T_{desb}=4/(f_{osc})·Presc·(256-TMR0_{0})",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que T_{desb}=4/(f_{osc})·Presc·(256-TMR0_{0}). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Puede llevar un divisor de frecuencia (preescaler) de 1:2 a 1:256.",
"Con el divisor, el contador avanza más lento: sirve para medir tiempos largos."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, puede llevar un divisor de frecuencia (preescaler) de 1:2 a 1:256. Y por último, con el divisor, el contador avanza más lento: sirve para medir tiempos largos."
},
{
"t": "text",
"head": "Calcular el periodo de desbordamiento",
"body": "TMR0_{0} es el valor inicial cargado.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? TMR0_{0} es el valor inicial cargado. Con un preescaler de 1:256 y 4 MHz, el contador desborda cada 65,5 ms con inicio en cero. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"T_{desb}=4/(f_{osc})·Presc·(256-TMR0_{0})",
"TMR0 es un contador de 8 bits que avanza con el reloj interno o con un pulso externo.",
"Puede llevar un divisor de frecuencia (preescaler) de 1:2 a 1:256."
],
"d": 7,
"say": "Repasemos. TMR0 es un contador de 8 bits que avanza con el reloj interno o con un pulso externo. Puede llevar un divisor de frecuencia (preescaler) de 1:2 a 1:256. Con esto ya tienes lo importante de el temporizador TMR0."
}
]
},
{
"id": "t5-5",
"tema": "T5",
"title": "Fórmulas y conceptos que hay que saber · El…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Fórmulas y conceptos que hay que saber · El temporizador…",
"sub": "Fórmula fundamental: y despejando el valor a precargar: Registro OPTION (banco 1, dirección 0x81): 7 6 5 4 3 2 1 0 RBPU…",
"d": 6,
"cap": "Para más tiempo hay que contar desbordamientos con una variable.",
"say": "Vamos con fórmulas y conceptos que hay que saber · El temporizador TMR0 y el divisor…. Fórmula fundamental: y despejando el valor a precargar: Registro OPTION (banco 1, dirección 0x81): 7 6 5 4 3 2 1 0 RBPU INTEDG T0CS T0SE PSA PS2 PS1 PS0 Bit Significado T0CS 0 = oscilador interno (temporizador) · 1 = patilla RA4 (contador) T0SE 0 = flanco de subida en RA4 · 1 = flanco de bajada PSA 0 = preescalador al TMR0 · 1 = al perro guardián (TMR0 queda con DF = 1) PS2:PS0 valor del preescalador RBPU 0 = pull-up de PORTB activados PS2:PS0 000 001 010 011 100 101 110 111 DF (TMR0) 2 4 8 16 32 64 128 256 Tiempos máximos a 4 MHz (con n=0): sin preescalador, 256 µs; con 1:256, 65,536 ms. Para más tiempo hay que contar desbordamientos con una variable."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"t_{desb}=4\\,T_{osc}\\,(256-n)\\,DF=T_{CI}\\,(256-n)\\,DF",
"n=256-\\frac{t_{desb}}{T_{CI}\\cdot DF}"
],
"alt": "t_{desb}=4T_{osc}(256-n)DF=T_{CI}(256-n)DF",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que t_{desb}=4T_{osc}(256-n)DF=T_{CI}(256-n)DF. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "end",
"items": [
"t_{desb}=4T_{osc}(256-n)DF=T_{CI}(256-n)DF",
"Fórmula fundamental: y despejando el valor a precargar: Registro OPTION (banco 1…"
],
"d": 7,
"say": "Repasemos. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · El temporizador TMR0 y el divisor…."
}
]
},
{
"id": "t5-6",
"tema": "T5",
"title": "Método paso a paso · El temporizador TMR0 y el…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Método paso a paso · El temporizador TMR0 y el divisor…",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · El temporizador TMR0 y el divisor…."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Elige el preescalador : calcula 256· DF· T_{CI} y busca el DF más pequeño cuyo tiempo máximo…",
"Calcula n con la fórmula. Si sale decimal, prueba el entero por arriba y por abajo y quédate…",
"Monta la palabra de OPTION: T0CS = 0 para temporizar, PSA = 0 para asignar el preescalador al…",
"Escribe OPTION en el banco 1 y vuelve al banco 0."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, elige el preescalador : calcula 256· DF· T_{CI} y busca el DF más pequeño cuyo tiempo máximo supere el que necesitas. Un DF pequeño da más resolución. Después, calcula n con la fórmula. Si sale decimal, prueba el entero por arriba y por abajo y quédate con el que menos se desvíe. Luego, monta la palabra de OPTION: T0CS = 0 para temporizar, PSA = 0 para asignar el preescalador al TMR0 y PS2:PS0 según la tabla. Y por último, escribe OPTION en el banco 1 y vuelve al banco 0."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar borrar T0IF. El hardware lo pone a 1 pero nunca lo baja: si no lo borras, el bucle de espera sale inmediatamente la segunda vez. Configurar OPTION desde el banco 0 . Está en el banco 1. Poner PSA = 1…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar borrar T0IF. El hardware lo pone a 1 pero nunca lo baja: si no lo borras, el bucle de espera sale inmediatamente la segunda vez."
},
{
"t": "end",
"items": [
"Elige el preescalador : calcula 256· DF· T_{CI} y busca el DF más pequeño cuyo tiempo…",
"Calcula n con la fórmula. Si sale decimal, prueba el entero por arriba y por abajo y…",
"Monta la palabra de OPTION: T0CS = 0 para temporizar, PSA = 0 para asignar el…"
],
"d": 7,
"say": "Repasemos. Elige el preescalador : calcula 256· DF· T_{CI} y busca el DF más pequeño cuyo tiempo máximo supere el que necesitas. Un DF pequeño da más resolución. Calcula n con la fórmula. Si sale decimal, prueba el entero por arriba y por abajo y quédate con el que menos se desvíe. Con esto ya tienes lo importante de método paso a paso · El temporizador TMR0 y el divisor…."
}
]
},
{
"id": "t5-7",
"tema": "T5",
"title": "Retardo de 1 ms con TMR0, paso a paso",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Retardo de 1 ms con TMR0, paso a paso",
"sub": "TMR0 cuenta impulsos de reloj divididos por el prescaler.",
"d": 6,
"cap": "TMR0 cuenta impulsos de reloj divididos por el prescaler.",
"say": "Vamos con retardo de 1 ms con TMR0, paso a paso. TMR0 cuenta impulsos de reloj divididos por el prescaler. Con una precarga adecuada, el desbordamiento marca exactamente el tiempo que se quiere esperar."
},
{
"t": "mapa",
"head": "Retardo de 1 ms con TMR0, paso…",
"items": [
"TMR0 cuenta impulsos de reloj divididos por el prescaler.",
"Con una precarga adecuada, el desbordamiento marca exactamente el tiempo que se…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: TMR0 cuenta impulsos de reloj divididos por el prescaler. La segunda: con una precarga adecuada, el desbordamiento marca exactamente el tiempo que se quiere esperar.",
"_head": "En pocas ideas",
"_items": [
"TMR0 cuenta impulsos de reloj divididos por el prescaler.",
"Con una precarga adecuada, el desbordamiento marca exactamente el tiempo que se quiere esperar."
]
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar F_osc en lugar de F_osc/4 como reloj de instrucción. Olvidar el prescaler al calcular el periodo de incremento. Precargar con el número de cuentas en lugar de 256 menos ese número.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar F_osc en lugar de F_osc/4 como reloj de instrucción. Olvidar el prescaler al calcular el periodo de incremento."
},
{
"t": "end",
"items": [
"TMR0 cuenta impulsos de reloj divididos por el prescaler.",
"Con una precarga adecuada, el desbordamiento marca exactamente el tiempo que se quiere…"
],
"d": 7,
"say": "Repasemos. TMR0 cuenta impulsos de reloj divididos por el prescaler. Con una precarga adecuada, el desbordamiento marca exactamente el tiempo que se quiere esperar. Con esto ya tienes lo importante de retardo de 1 ms con TMR0, paso a paso."
}
]
},
{
"id": "t6-1",
"tema": "T6",
"title": "Puertas de entrada y salida en 30 s",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Puertas de entrada y salida en 30 s",
"sub": "Objetivo: configurar los puertos con los registros TRIS, leer entradas con seguridad y gobernar cargas respetando los…",
"d": 6,
"cap": "Objetivo: configurar los puertos con los registros TRIS, leer entradas con seguridad y gobernar cargas respetando los límites eléctricos del PIC.",
"say": "En un minuto, lo esencial de puertas de entrada y salida. Objetivo: configurar los puertos con los registros TRIS, leer entradas con seguridad y gobernar cargas respetando los límites eléctricos del PIC."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El PIC16F84A tiene dos puertas: PORTA con 5 patillas (RA0 a RA4) y PORTB con 8 (RB0 a RB7).…",
"Quien lo decide es el registro TRIS correspondiente, en el banco 1: un 1 configura la patilla…",
"Tras un reset , todos los TRIS valen 0xFF, es decir, todas las patillas son entradas . Si no…",
"La patilla RA4 es distinta de las demás: su salida es de drenador abierto , así que no puede…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, el PIC16F84A tiene dos puertas: PORTA con 5 patillas (RA0 a RA4) y PORTB con 8 (RB0 a RB7). Cada patilla puede ser entrada o salida, y se decide bit a bit. Después, quien lo decide es el registro TRIS correspondiente, en el banco 1: un 1 configura la patilla como entrada y un 0 como salida. La regla nemotécnica que se usa siempre: 1 = Input, 0 = Output. Luego, tras un reset, todos los TRIS valen 0xFF, es decir, todas las patillas son entradas. Si no configuras nada, el programa no saca nada por ningún sitio. Y por último, la patilla RA4 es distinta de las demás: su salida es de drenador abierto, así que no puede poner un 1 por sí misma y necesita una resistencia de pull-up externa. Es también la entrada de reloj del TMR0."
},
{
"t": "end",
"items": [
"Objetivo: configurar los puertos con los registros TRIS, leer entradas con seguridad y…",
"El PIC16F84A tiene dos puertas: PORTA con 5 patillas (RA0 a RA4) y PORTB con 8 (RB0 a…",
"Quien lo decide es el registro TRIS correspondiente, en el banco 1: un 1 configura la…"
],
"d": 7,
"say": "Repasemos. Objetivo: configurar los puertos con los registros TRIS, leer entradas con seguridad y gobernar cargas respetando los límites eléctricos del PIC. El PIC16F84A tiene dos puertas: PORTA con 5 patillas (RA0 a RA4) y PORTB con 8 (RB0 a RB7). Cada patilla puede ser entrada o salida, y se decide bit a bit. Con esto ya tienes lo importante de puertas de entrada y salida."
}
]
},
{
"id": "t6-2",
"tema": "T6",
"title": "Entradas y salidas con TRIS",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Entradas y salidas con TRIS",
"sub": "Cada patilla de PORTA y PORTB puede ser entrada o salida.",
"d": 6,
"cap": "Cada patilla de PORTA y PORTB puede ser entrada o salida.",
"say": "Vamos con entradas y salidas con TRIS. Cada patilla de PORTA y PORTB puede ser entrada o salida. La dirección se elige en los registros TRISA y TRISB (banco 1): un 1 es I nput (entrada) y un 0 es O utput (salida): «1 se parece a I, 0 se parece a O»."
},
{
"t": "mapa",
"head": "Entradas y salidas con TRIS",
"items": [
"Cada patilla de PORTA y PORTB puede ser entrada o salida.",
"La dirección se elige en los registros TRISA y TRISB (banco 1): un 1 es I nput…",
"Para escribir en una salida se usa PORTx; para leer una entrada también PORTx…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: cada patilla de PORTA y PORTB puede ser entrada o salida. La segunda: la dirección se elige en los registros TRISA y TRISB (banco 1): un 1 es I nput (entrada) y un 0 es O utput (salida): «1 se parece a I, 0 se parece a O». Y la tercera: para escribir en una salida se usa PORTx; para leer una entrada también PORTx (no el TRIS).",
"_head": "En pocas ideas",
"_items": [
"Cada patilla de PORTA y PORTB puede ser entrada o salida.",
"La dirección se elige en los registros TRISA y TRISB (banco 1): un 1 es I nput (entrada) y un…",
"Para escribir en una salida se usa PORTx; para leer una entrada también PORTx (no el TRIS)."
]
},
{
"t": "end",
"items": [
"Cada patilla de PORTA y PORTB puede ser entrada o salida.",
"La dirección se elige en los registros TRISA y TRISB (banco 1): un 1 es I nput…",
"Para escribir en una salida se usa PORTx; para leer una entrada también PORTx (no el…"
],
"d": 7,
"say": "Repasemos. Cada patilla de PORTA y PORTB puede ser entrada o salida. La dirección se elige en los registros TRISA y TRISB (banco 1): un 1 es I nput (entrada) y un 0 es O utput (salida): «1 se parece a I, 0 se parece a O». Con esto ya tienes lo importante de entradas y salidas con TRIS."
}
]
},
{
"id": "t6-3",
"tema": "T6",
"title": "Límites eléctricos: LEDs y corrientes",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Límites eléctricos: LEDs y corrientes",
"sub": "Un pin del PIC16F84A puede dar o absorber como máximo 25 mA, y hay un tope por puerta (PORTB: 100 mA como fuente, 150…",
"d": 6,
"cap": "Un pin del PIC16F84A puede dar o absorber como máximo 25 mA, y hay un tope por puerta (PORTB: 100 mA como fuente, 150 mA como sumidero).",
"say": "Vamos con límites eléctricos: LEDs y corrientes. Un pin del PIC16F84A puede dar o absorber como máximo 25 mA, y hay un tope por puerta (PORTB: 100 mA como fuente, 150 mA como sumidero). Un LED siempre lleva una resistencia en serie: R=(V_{DD}-V_{LED})/(I_{LED}); se elige el valor normalizado superior para no pasarse de corriente."
},
{
"t": "mapa",
"head": "Límites eléctricos: LEDs y…",
"items": [
"Un pin del PIC16F84A puede dar o absorber como máximo 25 mA, y hay un tope por…",
"Un LED siempre lleva una resistencia en serie: R=(V_{DD}-V_{LED})/(I_{LED}); se…",
"Si el LED se enciende «dando» corriente por el pin, el pin no llega a V_{DD}…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un pin del PIC16F84A puede dar o absorber como máximo 25 mA, y hay un tope por puerta (PORTB: 100 mA como fuente, 150 mA como sumidero). La segunda: un LED siempre lleva una resistencia en serie: R=(V_{DD}-V_{LED})/(I_{LED}); se elige el valor normalizado superior para no pasarse de corriente. Y la tercera: si el LED se enciende «dando» corriente por el pin, el pin no llega a V_{DD} sino a V_{OH}≥ V_{DD}-0,7 V en el peor caso; si se enciende «absorbiendo», el pin baja hasta V_{OL}≤0,6 V.",
"_head": "En pocas ideas",
"_items": [
"Un pin del PIC16F84A puede dar o absorber como máximo 25 mA, y hay un tope por puerta (PORTB…",
"Un LED siempre lleva una resistencia en serie: R=(V_{DD}-V_{LED})/(I_{LED}); se elige el valor…",
"Si el LED se enciende «dando» corriente por el pin, el pin no llega a V_{DD} sino a V_{OH}≥…"
]
},
{
"t": "end",
"items": [
"Un pin del PIC16F84A puede dar o absorber como máximo 25 mA, y hay un tope por puerta…",
"Un LED siempre lleva una resistencia en serie: R=(V_{DD}-V_{LED})/(I_{LED}); se elige…",
"Si el LED se enciende «dando» corriente por el pin, el pin no llega a V_{DD} sino a…"
],
"d": 7,
"say": "Repasemos. Un pin del PIC16F84A puede dar o absorber como máximo 25 mA, y hay un tope por puerta (PORTB: 100 mA como fuente, 150 mA como sumidero). Un LED siempre lleva una resistencia en serie: R=(V_{DD}-V_{LED})/(I_{LED}); se elige el valor normalizado superior para no pasarse de corriente. Con esto ya tienes lo importante de límites eléctricos: LEDs y corrientes."
}
]
},
{
"id": "t6-4",
"tema": "T6",
"title": "Puertos de entrada y salida",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Puertos de entrada y salida",
"sub": "Un puerto es un conjunto de pines que se configuran como entrada o salida.",
"d": 6,
"cap": "Cada bit del registro TRIS decide la dirección de un pin.",
"say": "Vamos con puertos de entrada y salida. Un puerto es un conjunto de pines que se configuran como entrada o salida. Cada bit del registro TRIS decide la dirección de un pin."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"TRISx : 1 = entrada, 0 = salida.",
"PORTx : lee el estado de los pines (entrada) o escribe en ellos (salida).",
"Corriente máxima por pin: limitada. Para cargas grandes, usa un transistor o un relé."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, TRISx : 1 = entrada, 0 = salida. Después, PORTx : lee el estado de los pines (entrada) o escribe en ellos (salida). Y por último, corriente máxima por pin: limitada. Para cargas grandes, usa un transistor o un relé."
},
{
"t": "text",
"head": "Lectura de un pulsador",
"body": "Un pulsador conectado a masa con una resistencia de pull-up da 0 al pulsarse.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Un pulsador conectado a masa con una resistencia de pull-up da 0 al pulsarse. Hay que eliminar los rebotes con un retardo o con software antirrebote. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Un puerto es un conjunto de pines que se configuran como entrada o salida.",
"TRISx : 1 = entrada, 0 = salida.",
"PORTx : lee el estado de los pines (entrada) o escribe en ellos (salida)."
],
"d": 7,
"say": "Repasemos. Un puerto es un conjunto de pines que se configuran como entrada o salida. TRISx : 1 = entrada, 0 = salida. Con esto ya tienes lo importante de puertos de entrada y salida."
}
]
},
{
"id": "t6-5",
"tema": "T6",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Fórmulas y conceptos que hay que saber · Puertas de entrada…",
"sub": "Configuración de puertos: bsf STATUS,RP0 ; ---- banco 1 movlw b'00011111' movwf TRISA ; RA0-RA4 entradas movlw…",
"d": 6,
"cap": "Configuración de puertos: bsf STATUS,RP0 ; ---- banco 1 movlw b'00011111' movwf TRISA ; RA0-RA4 entradas movlw…",
"say": "Vamos con fórmulas y conceptos que hay que saber · Puertas de entrada y salida. Configuración de puertos: bsf STATUS,RP0; ---- banco 1 movlw b'00011111' movwf TRISA; RA0-RA4 entradas movlw b'11110000' movwf TRISB; RB0-RB3 salidas, RB4-RB7 entradas bcf OPTION_REG,RBPU; pull-up de PORTB activados bcf STATUS,RP0; ---- banco 0 clrf PORTB TRIS Patilla 1 I nput, entrada (alta impedancia) 0 O utput, salida Límites eléctricos del PIC16F84A: Parámetro Valor Corriente por patilla (fuente o sumidero) 25 mA Total de PORTA 50 mA fuente / 80 mA sumidero Total de PORTB 100 mA fuente / 150 mA sumidero Nivel alto de salida (VOH) ≥ VDD − 0,7 V Nivel bajo de salida (VOL) ≤ 0,6 V Resistencia para un LED: Montajes de pulsador: Montaje Sin pulsar Pulsado Resistencia Pull-up (el habitual) 1 0 a VDD (10 kΩ o interna) Pull-down 0 1 a masa (10 kΩ) Variable espejo (evita el problema de lectura-modificación-escritura): ESPEJO equ 0x0C bsf ESPEJO,3; modifica la copia en RAM movf ESPEJO,0 movwf PORTB; vuelca de una vez."
},
{
"t": "img",
"src": "reels-img/t6-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"R=\\frac{V_{DD}-V_{LED}}{I_{LED}}=\\frac{5-2}{0{,}010}=300\\ \\Omega\\ \\to\\ 330\\ \\Omega\\ \\text{(normalizada)}"
],
"alt": "R=(V_{DD}-V_{LED})/(I_{LED})=(5-2)/0,010=300 Ω → 330 Ω…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "end",
"items": [
"R=(V_{DD}-V_{LED})/(I_{LED})=(5-2)/0,010=300 Ω → 330 Ω (normalizada)",
"Configuración de puertos: bsf STATUS,RP0 ; ---- banco 1 movlw b'00011111' movwf TRISA …"
],
"d": 7,
"say": "Repasemos. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Puertas de entrada y salida."
}
]
},
{
"id": "t6-6",
"tema": "T6",
"title": "Método paso a paso · Puertas de entrada y salida",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Método paso a paso · Puertas de entrada y salida",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Puertas de entrada y salida."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Dibuja la tabla de patillas antes de programar: qué hay conectado en cada una y si es entrada…",
"Escribe los TRIS en binario , no en hexadecimal: se ve de un vistazo qué patilla es qué.",
"Configura en el banco 1 y vuelve al 0. Después, inicializa las salidas a un valor conocido.",
"Para leer entradas: lee el puerto a W, enmascara lo que no interese y compara."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, dibuja la tabla de patillas antes de programar: qué hay conectado en cada una y si es entrada o salida. Después, escribe los TRIS en binario, no en hexadecimal: se ve de un vistazo qué patilla es qué. Luego, configura en el banco 1 y vuelve al 0. Después, inicializa las salidas a un valor conocido. Y por último, para leer entradas: lee el puerto a W, enmascara lo que no interese y compara."
},
{
"t": "text",
"head": "Cuidado",
"body": "Invertir el criterio de TRIS. 1 es entrada , 0 es salida; no al revés. Configurar los TRIS desde el banco 0. Olvidar que tras el reset todo son entradas y preguntarse por qué no se enciende nada. Conectar un…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Invertir el criterio de TRIS. 1 es entrada, 0 es salida; no al revés."
},
{
"t": "end",
"items": [
"Dibuja la tabla de patillas antes de programar: qué hay conectado en cada una y si es…",
"Escribe los TRIS en binario , no en hexadecimal: se ve de un vistazo qué patilla es qué.",
"Configura en el banco 1 y vuelve al 0. Después, inicializa las salidas a un valor…"
],
"d": 7,
"say": "Repasemos. Dibuja la tabla de patillas antes de programar: qué hay conectado en cada una y si es entrada o salida. Escribe los TRIS en binario, no en hexadecimal: se ve de un vistazo qué patilla es qué. Con esto ya tienes lo importante de método paso a paso · Puertas de entrada y salida."
}
]
},
{
"id": "t7-1",
"tema": "T7",
"title": "Periféricos: displays, teclados y actuadores en…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Periféricos: displays, teclados y actuadores en 30 s",
"sub": "Objetivo: manejar displays de siete segmentos con multiplexación, barrer un teclado matricial y gobernar actuadores…",
"d": 6,
"cap": "Objetivo: manejar displays de siete segmentos con multiplexación, barrer un teclado matricial y gobernar actuadores desde el PIC.",
"say": "En un minuto, lo esencial de periféricos: displays, teclados y actuadores. Objetivo: manejar displays de siete segmentos con multiplexación, barrer un teclado matricial y gobernar actuadores desde el PIC."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un display de siete segmentos es un conjunto de ocho LED (siete segmentos más el punto). Los…",
"Un solo display ocupa siete patillas. Para varios dígitos no hay patillas suficientes, así que…",
"La multiplexación funciona gracias a la persistencia retiniana : si el barrido completo se…",
"Un teclado matricial de 4×4 usa sólo ocho líneas para 16 teclas: cuatro filas de salida y…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un display de siete segmentos es un conjunto de ocho LED (siete segmentos más el punto). Los hay de cátodo común (se encienden con 1 y el común va a masa) y de ánodo común (se encienden con 0 y el común va a VDD). Los patrones de uno son el complemento de los del otro. Después, un solo display ocupa siete patillas. Para varios dígitos no hay patillas suficientes, así que se multiplexa : todos los displays comparten las siete líneas de segmentos y cada uno tiene su línea de habilitación. Se enciende uno, se espera unos pocos milisegundos, se apaga y se pasa al siguiente. Luego, la multiplexación funciona gracias a la persistencia retiniana : si el barrido completo se repite más de unas 50 veces por segundo, el ojo ve todos los dígitos encendidos a la vez. Por debajo de eso se aprecia parpadeo. Y por último, un teclado matricial de 4×4 usa sólo ocho líneas para 16 teclas: cuatro filas de salida y cuatro columnas de entrada. El barrido consiste en activar una fila cada vez y leer las columnas; la intersección de la fila activa y la columna que responde identifica la tecla."
},
{
"t": "end",
"items": [
"Objetivo: manejar displays de siete segmentos con multiplexación, barrer un teclado…",
"Un display de siete segmentos es un conjunto de ocho LED (siete segmentos más el…",
"Un solo display ocupa siete patillas. Para varios dígitos no hay patillas suficientes…"
],
"d": 7,
"say": "Repasemos. Objetivo: manejar displays de siete segmentos con multiplexación, barrer un teclado matricial y gobernar actuadores desde el PIC. Con esto ya tienes lo importante de periféricos: displays, teclados y actuadores."
}
]
},
{
"id": "t7-2",
"tema": "T7",
"title": "Display de siete segmentos y tablas",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Display de siete segmentos y tablas",
"sub": "Un display de 7 segmentos son 7 LEDs (a–g) y un punto.",
"d": 6,
"cap": "Un display de 7 segmentos son 7 LEDs (a–g) y un punto.",
"say": "Vamos con display de siete segmentos y tablas. Un display de 7 segmentos son 7 LEDs (a–g) y un punto. En cátodo común los cátodos van a masa y un segmento se enciende con un 1; en ánodo común con un 0."
},
{
"t": "mapa",
"head": "Display de siete segmentos y…",
"items": [
"Un display de 7 segmentos son 7 LEDs (a–g) y un punto.",
"En cátodo común los cátodos van a masa y un segmento se enciende con un 1; en…",
"El patrón de cada dígito en el puerto se obtiene poniendo un bit por segmento…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un display de 7 segmentos son 7 LEDs (a–g) y un punto. La segunda: en cátodo común los cátodos van a masa y un segmento se enciende con un 1; en ánodo común con un 0. Y la tercera: el patrón de cada dígito en el puerto se obtiene poniendo un bit por segmento: con el orden b_{6}… b_{0}=gfedcba, el 0 en cátodo común es 3Fh y el 1 es 06h.",
"_head": "En pocas ideas",
"_items": [
"Un display de 7 segmentos son 7 LEDs (a–g) y un punto.",
"En cátodo común los cátodos van a masa y un segmento se enciende con un 1; en ánodo común con…",
"El patrón de cada dígito en el puerto se obtiene poniendo un bit por segmento: con el orden…"
]
},
{
"t": "end",
"items": [
"Un display de 7 segmentos son 7 LEDs (a–g) y un punto.",
"En cátodo común los cátodos van a masa y un segmento se enciende con un 1; en ánodo…",
"El patrón de cada dígito en el puerto se obtiene poniendo un bit por segmento: con el…"
],
"d": 7,
"say": "Repasemos. Un display de 7 segmentos son 7 LEDs (a–g) y un punto. En cátodo común los cátodos van a masa y un segmento se enciende con un 1; en ánodo común con un 0. Con esto ya tienes lo importante de display de siete segmentos y tablas."
}
]
},
{
"id": "t7-3",
"tema": "T7",
"title": "Multiplexación y teclado matricial",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Multiplexación y teclado matricial",
"sub": "Para no gastar 7 pines por dígito, se multiplexa : los segmentos son comunes a todos los dígitos y se enciende un solo…",
"d": 6,
"cap": "Para no gastar 7 pines por dígito, se multiplexa : los segmentos son comunes a todos los dígitos y se enciende un solo dígito cada vez, tan deprisa…",
"say": "Vamos con multiplexación y teclado matricial. Para no gastar 7 pines por dígito, se multiplexa : los segmentos son comunes a todos los dígitos y se enciende un solo dígito cada vez, tan deprisa que el ojo los ve todos (f_{r}≥50 Hz). Con N dígitos, cada uno luce 1/(N f_{r}), así que luce 1/N del tiempo y hay que subir la corriente de pico N veces para mantener el brillo medio (sin pasar del límite del pin)."
},
{
"t": "mapa",
"head": "Multiplexación y teclado…",
"items": [
"Para no gastar 7 pines por dígito, se multiplexa : los segmentos son comunes a…",
"Con N dígitos, cada uno luce 1/(N f_{r}), así que luce 1/N del tiempo y hay que…",
"Un teclado matricial 4×4 usa 8 pines en vez de 16: se pone una fila a 0 (las…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: para no gastar 7 pines por dígito, se multiplexa : los segmentos son comunes a todos los dígitos y se enciende un solo dígito cada vez, tan deprisa que el ojo los ve todos (f_{r}≥50 Hz). La segunda: con N dígitos, cada uno luce 1/(N f_{r}), así que luce 1/N del tiempo y hay que subir la corriente de pico N veces para mantener el brillo medio (sin pasar del límite del pin). Y la tercera: un teclado matricial 4×4 usa 8 pines en vez de 16: se pone una fila a 0 (las demás a 1), y se lee qué columna está a 0 (con pull-ups).",
"_head": "En pocas ideas",
"_items": [
"Para no gastar 7 pines por dígito, se multiplexa : los segmentos son comunes a todos los…",
"Con N dígitos, cada uno luce 1/(N f_{r}), así que luce 1/N del tiempo y hay que subir la…",
"Un teclado matricial 4×4 usa 8 pines en vez de 16: se pone una fila a 0 (las demás a 1), y se…"
]
},
{
"t": "end",
"items": [
"Para no gastar 7 pines por dígito, se multiplexa : los segmentos son comunes a todos…",
"Con N dígitos, cada uno luce 1/(N f_{r}), así que luce 1/N del tiempo y hay que subir…",
"Un teclado matricial 4×4 usa 8 pines en vez de 16: se pone una fila a 0 (las demás a…"
],
"d": 7,
"say": "Repasemos. Para no gastar 7 pines por dígito, se multiplexa : los segmentos son comunes a todos los dígitos y se enciende un solo dígito cada vez, tan deprisa que el ojo los ve todos (f_{r}≥50 Hz). Con N dígitos, cada uno luce 1/(N f_{r}), así que luce 1/N del tiempo y hay que subir la corriente de pico N veces para mantener el brillo medio (sin pasar del límite del pin). Con esto ya tienes lo importante de multiplexación y teclado matricial."
}
]
},
{
"id": "t7-4",
"tema": "T7",
"title": "Displays de siete segmentos",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Displays de siete segmentos",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con displays de siete segmentos."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Cátodo común : el cátodo a masa, se activa con 1 en el segmento.",
"Ánodo común : el ánodo a Vcc, se activa con 0.",
"Una tabla de conversión (código de cada dígito) define qué segmentos se encienden."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, cátodo común : el cátodo a masa, se activa con 1 en el segmento. Después, ánodo común : el ánodo a Vcc, se activa con 0. Y por último, una tabla de conversión (código de cada dígito) define qué segmentos se encienden."
},
{
"t": "text",
"head": "Multiplexado",
"body": "Para varios displays con pocos pines, se encienden uno a uno muy rápido.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Para varios displays con pocos pines, se encienden uno a uno muy rápido. La persistencia de la vista hace que parezcan encendidos todos a la vez. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Cátodo común : el cátodo a masa, se activa con 1 en el segmento.",
"Ánodo común : el ánodo a Vcc, se activa con 0.",
"Una tabla de conversión (código de cada dígito) define qué segmentos se encienden."
],
"d": 7,
"say": "Repasemos. Cátodo común : el cátodo a masa, se activa con 1 en el segmento. Ánodo común : el ánodo a Vcc, se activa con 0. Con esto ya tienes lo importante de displays de siete segmentos."
}
]
},
{
"id": "t7-5",
"tema": "T7",
"title": "Teclados matriciales",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Teclados matriciales",
"sub": "Un teclado de filas y columnas usa menos pines que un teclado de pulsadores separados.",
"d": 6,
"cap": "Un teclado de filas y columnas usa menos pines que un teclado de pulsadores separados.",
"say": "Vamos con teclados matriciales. Un teclado de filas y columnas usa menos pines que un teclado de pulsadores separados. Se explora cada fila poniéndola a 0 y se lee qué columna cae a 0."
},
{
"t": "mapa",
"head": "Teclados matriciales",
"items": [
"Un teclado de filas y columnas usa menos pines que un teclado de pulsadores…",
"Se explora cada fila poniéndola a 0 y se lee qué columna cae a 0."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un teclado de filas y columnas usa menos pines que un teclado de pulsadores separados. La segunda: se explora cada fila poniéndola a 0 y se lee qué columna cae a 0.",
"_head": "En pocas ideas",
"_items": [
"Un teclado de filas y columnas usa menos pines que un teclado de pulsadores separados.",
"Se explora cada fila poniéndola a 0 y se lee qué columna cae a 0."
]
},
{
"t": "end",
"items": [
"Un teclado de filas y columnas usa menos pines que un teclado de pulsadores separados.",
"Se explora cada fila poniéndola a 0 y se lee qué columna cae a 0."
],
"d": 7,
"say": "Repasemos. Un teclado de filas y columnas usa menos pines que un teclado de pulsadores separados. Se explora cada fila poniéndola a 0 y se lee qué columna cae a 0. Con esto ya tienes lo importante de teclados matriciales."
}
]
},
{
"id": "t7-6",
"tema": "T7",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Fórmulas y conceptos que hay que saber · Periféricos…",
"sub": "Patrones de siete segmentos (cátodo común, orden b_{6}b_{5}b_{4}b_{3}b_{2}b_{1}b_{0}=gfedcba): Dígito 0 1 2 3 4 5 6 7 8…",
"d": 6,
"cap": "El brillo baja a 1/N, así que se compensa subiendo la corriente de pico.",
"say": "Vamos con fórmulas y conceptos que hay que saber · Periféricos: displays, teclados y…. Patrones de siete segmentos (cátodo común, orden b_{6}b_{5}b_{4}b_{3}b_{2}b_{1}b_{0}=gfedcba): Dígito 0 1 2 3 4 5 6 7 8 9 Cátodo 3F 06 5B 4F 66 6D 7D 07 7F 6F Ánodo C0 F9 A4 B0 99 92 82 F8 80 90 Multiplexación: con N displays y frecuencia de refresco f_{r}, Con 4 dígitos y f_{r}=100 Hz, cada uno se enciende 2,5 ms. El brillo baja a 1/N, así que se compensa subiendo la corriente de pico."
},
{
"t": "img",
"src": "reels-img/t7-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"t_{\\text{por dígito}}=\\frac{1}{N\\,f_r},\\qquad f_r\\ge50\\ \\text{Hz}"
],
"alt": "t_{por dígito}=1/(Nf_{r}), f_{r}≥50 Hz",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que t_{por dígito}=1/(Nf_{r}), f_{r}≥50 Hz. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "end",
"items": [
"t_{por dígito}=1/(Nf_{r}), f_{r}≥50 Hz",
"Patrones de siete segmentos (cátodo común, orden…"
],
"d": 7,
"say": "Repasemos. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Periféricos: displays, teclados y…."
}
]
},
{
"id": "t7-7",
"tema": "T7",
"title": "Método paso a paso · Periféricos: displays…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Método paso a paso · Periféricos: displays, teclados y…",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Periféricos: displays, teclados y…."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para un display: monta la tabla con retlw y colócala con su propio org , lejos del vector de…",
"Para varios displays: escribe una rutina de barrido que, en cada pasada, saque el patrón de un…",
"Para un teclado: activa una fila a nivel bajo, lee las columnas enmascaradas, y si alguna está…",
"Añade antirrebote : tras detectar la tecla, espera a que se suelte y mete 20 ms de retardo."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, para un display: monta la tabla con retlw y colócala con su propio org, lejos del vector de interrupción. Después, para varios displays: escribe una rutina de barrido que, en cada pasada, saque el patrón de un dígito, active su habilitación, espere t=1/(Nf_{r}) y lo apague antes de pasar al siguiente. Apagar antes de cambiar evita el efecto fantasma. Luego, para un teclado: activa una fila a nivel bajo, lee las columnas enmascaradas, y si alguna está a 0, identifica la tecla por la combinación fila-columna. Y por último, añade antirrebote : tras detectar la tecla, espera a que se suelte y mete 20 ms de retardo."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar los patrones de cátodo común en un display de ánodo común. Hay que complementarlos. Refrescar demasiado despacio y ver parpadeo, o no apagar el dígito anterior antes de cambiar el patrón, que produce el…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar los patrones de cátodo común en un display de ánodo común. Hay que complementarlos."
},
{
"t": "end",
"items": [
"Para un display: monta la tabla con retlw y colócala con su propio org , lejos del…",
"Para varios displays: escribe una rutina de barrido que, en cada pasada, saque el…",
"Para un teclado: activa una fila a nivel bajo, lee las columnas enmascaradas, y si…"
],
"d": 7,
"say": "Repasemos. Para un display: monta la tabla con retlw y colócala con su propio org, lejos del vector de interrupción. Para un teclado: activa una fila a nivel bajo, lee las columnas enmascaradas, y si alguna está a 0, identifica la tecla por la combinación fila-columna. Con esto ya tienes lo importante de método paso a paso · Periféricos: displays, teclados y…."
}
]
},
{
"id": "t8-1",
"tema": "T8",
"title": "Interrupciones en 30 s",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Interrupciones en 30 s",
"sub": "Objetivo: habilitar y atender las interrupciones del PIC, escribir una rutina de servicio correcta y salvar el contexto.",
"d": 6,
"cap": "Objetivo: habilitar y atender las interrupciones del PIC, escribir una rutina de servicio correcta y salvar el contexto.",
"say": "En un minuto, lo esencial de interrupciones. Objetivo: habilitar y atender las interrupciones del PIC, escribir una rutina de servicio correcta y salvar el contexto."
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
"Una interrupción es un aviso del hardware que obliga al procesador a dejar lo que está…",
"El PIC16F84A tiene cuatro fuentes de interrupción: desbordamiento del TMR0 , cambio en la…",
"Todas comparten un único vector : la dirección 0x004 . Por eso, lo primero que hace cualquier…",
"Cada fuente tiene dos bits en el registro INTCON: uno de habilitación (termina en E: T0IE…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, una interrupción es un aviso del hardware que obliga al procesador a dejar lo que está haciendo, atender el suceso y volver exactamente donde estaba. Es la alternativa al sondeo (preguntar continuamente), y su ventaja es que el programa principal no pierde tiempo comprobando nada. Después, el PIC16F84A tiene cuatro fuentes de interrupción: desbordamiento del TMR0, cambio en la patilla RB0/INT (flanco externo), cambio de estado en RB4-RB7 y fin de escritura en la EEPROM. Luego, todas comparten un único vector : la dirección 0x004. Por eso, lo primero que hace cualquier rutina de servicio es averiguar quién ha interrumpido, comprobando los señalizadores. Y por último, cada fuente tiene dos bits en el registro INTCON: uno de habilitación (termina en E: T0IE, INTE, RBIE) y otro de señalización (termina en F: T0IF, INTF, RBIF). Además hay un interruptor general, GIE, que las habilita todas."
},
{
"t": "end",
"items": [
"Objetivo: habilitar y atender las interrupciones del PIC, escribir una rutina de…",
"Una interrupción es un aviso del hardware que obliga al procesador a dejar lo que está…",
"El PIC16F84A tiene cuatro fuentes de interrupción: desbordamiento del TMR0 , cambio en…"
],
"d": 7,
"say": "Repasemos. Objetivo: habilitar y atender las interrupciones del PIC, escribir una rutina de servicio correcta y salvar el contexto. El PIC16F84A tiene cuatro fuentes de interrupción: desbordamiento del TMR0, cambio en la patilla RB0/INT (flanco externo), cambio de estado en RB4-RB7 y fin de escritura en la EEPROM. Con esto ya tienes lo importante de interrupciones."
}
]
},
{
"id": "t8-2",
"tema": "T8",
"title": "Qué es una interrupción y qué pasa cuando llega",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Qué es una interrupción y qué pasa cuando llega",
"sub": "Una interrupción es un aviso de hardware que obliga al procesador a dejar lo que hace, ejecutar una rutina corta y…",
"d": 6,
"cap": "Una interrupción es un aviso de hardware que obliga al procesador a dejar lo que hace, ejecutar una rutina corta y volver exactamente donde estaba.",
"say": "Vamos con qué es una interrupción y qué pasa cuando llega. Una interrupción es un aviso de hardware que obliga al procesador a dejar lo que hace, ejecutar una rutina corta y volver exactamente donde estaba. Evita la espera activa (preguntar todo el rato «¿ya?»)."
},
{
"t": "mapa",
"head": "Qué es una interrupción y qué…",
"items": [
"Una interrupción es un aviso de hardware que obliga al procesador a dejar lo…",
"Evita la espera activa (preguntar todo el rato «¿ya?»).",
"En el PIC16F84A hay cuatro fuentes: TMR0 (desbordamiento), INT en RB0 (flanco)…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una interrupción es un aviso de hardware que obliga al procesador a dejar lo que hace, ejecutar una rutina corta y volver exactamente donde estaba. La segunda: evita la espera activa (preguntar todo el rato «¿ya?»). Y la tercera: en el PIC16F84A hay cuatro fuentes: TMR0 (desbordamiento), INT en RB0 (flanco), cambio en RB4–RB7 y fin de escritura en EEPROM.",
"_head": "En pocas ideas",
"_items": [
"Una interrupción es un aviso de hardware que obliga al procesador a dejar lo que hace…",
"Evita la espera activa (preguntar todo el rato «¿ya?»).",
"En el PIC16F84A hay cuatro fuentes: TMR0 (desbordamiento), INT en RB0 (flanco), cambio en…"
]
},
{
"t": "end",
"items": [
"Una interrupción es un aviso de hardware que obliga al procesador a dejar lo que hace…",
"Evita la espera activa (preguntar todo el rato «¿ya?»).",
"En el PIC16F84A hay cuatro fuentes: TMR0 (desbordamiento), INT en RB0 (flanco), cambio…"
],
"d": 7,
"say": "Repasemos. Una interrupción es un aviso de hardware que obliga al procesador a dejar lo que hace, ejecutar una rutina corta y volver exactamente donde estaba. Evita la espera activa (preguntar todo el rato «¿ya?»). Con esto ya tienes lo importante de qué es una interrupción y qué pasa cuando llega."
}
]
},
{
"id": "t8-3",
"tema": "T8",
"title": "Guardar y restaurar contexto",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Guardar y restaurar contexto",
"sub": "La rutina de interrupción usa W y modifica STATUS, pero el programa principal no sabe que ha sido interrumpido: hay que…",
"d": 6,
"cap": "La rutina de interrupción usa W y modifica STATUS, pero el programa principal no sabe que ha sido interrumpido: hay que salvar W y STATUS al entrar y…",
"say": "Vamos con guardar y restaurar contexto. La rutina de interrupción usa W y modifica STATUS, pero el programa principal no sabe que ha sido interrumpido: hay que salvar W y STATUS al entrar y restaurarlos al salir, o el programa se corrompe. Orden para habilitar : configurar la fuente, borrar su bandera, activar su habilitación (T0IE, INTE…) y, por último, GIE."
},
{
"t": "mapa",
"head": "Guardar y restaurar contexto",
"items": [
"La rutina de interrupción usa W y modifica STATUS, pero el programa principal…",
"El PIC no puede copiar STATUS con movf (modifica Z); se usa swapf , que no toca…",
"Orden para habilitar : configurar la fuente, borrar su bandera , activar su…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la rutina de interrupción usa W y modifica STATUS, pero el programa principal no sabe que ha sido interrumpido: hay que salvar W y STATUS al entrar y restaurarlos al salir, o el programa se corrompe. La segunda: el PIC no puede copiar STATUS con movf (modifica Z); se usa swapf, que no toca ninguna bandera: movwf W_TMP, swapf STATUS,0, movwf S_TMP al entrar; y al salir, swapf S_TMP,0, movwf STATUS, swapf W_TMP,1, swapf W_TMP,0 (dos swap dejan W intacto) y retfie. Y la tercera: orden para habilitar : configurar la fuente, borrar su bandera, activar su habilitación (T0IE, INTE…) y, por último, GIE.",
"_head": "En pocas ideas",
"_items": [
"La rutina de interrupción usa W y modifica STATUS, pero el programa principal no sabe que ha…",
"El PIC no puede copiar STATUS con movf (modifica Z); se usa swapf , que no toca ninguna…",
"Orden para habilitar : configurar la fuente, borrar su bandera , activar su habilitación…"
]
},
{
"t": "end",
"items": [
"La rutina de interrupción usa W y modifica STATUS, pero el programa principal no sabe…",
"El PIC no puede copiar STATUS con movf (modifica Z); se usa swapf , que no toca ninguna…",
"Orden para habilitar : configurar la fuente, borrar su bandera , activar su…"
],
"d": 7,
"say": "Repasemos. La rutina de interrupción usa W y modifica STATUS, pero el programa principal no sabe que ha sido interrumpido: hay que salvar W y STATUS al entrar y restaurarlos al salir, o el programa se corrompe. Orden para habilitar : configurar la fuente, borrar su bandera, activar su habilitación (T0IE, INTE…) y, por último, GIE. Con esto ya tienes lo importante de guardar y restaurar contexto."
}
]
},
{
"id": "t8-4",
"tema": "T8",
"title": "Qué es una interrupción",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Qué es una interrupción",
"sub": "Una interrupción detiene el programa principal cuando ocurre un evento y ejecuta una rutina de servicio.",
"d": 6,
"cap": "Después retoma el programa donde estaba.",
"say": "Vamos con qué es una interrupción. Una interrupción detiene el programa principal cuando ocurre un evento y ejecuta una rutina de servicio. Después retoma el programa donde estaba."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Fuentes : desbordamiento de TMR0, cambio en RB0/INT, cambio en RB4–RB7, fin de escritura en…",
"La rutina de servicio debe ser corta y guardar los registros de contexto (W y STATUS)."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, fuentes : desbordamiento de TMR0, cambio en RB0/INT, cambio en RB4–RB7, fin de escritura en EEPROM. Y por último, la rutina de servicio debe ser corta y guardar los registros de contexto (W y STATUS)."
},
{
"t": "text",
"head": "Pasos de una interrupción",
"body": "El evento activa su bandera de interrupción.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? El evento activa su bandera de interrupción. Si la máscara de interrupción (GIE y su máscara) está habilitada, el PC salta a la dirección 0004h. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Una interrupción detiene el programa principal cuando ocurre un evento y ejecuta una…",
"Fuentes : desbordamiento de TMR0, cambio en RB0/INT, cambio en RB4–RB7, fin de…",
"La rutina de servicio debe ser corta y guardar los registros de contexto (W y STATUS)."
],
"d": 7,
"say": "Repasemos. Una interrupción detiene el programa principal cuando ocurre un evento y ejecuta una rutina de servicio. Fuentes : desbordamiento de TMR0, cambio en RB0/INT, cambio en RB4–RB7, fin de escritura en EEPROM. Con esto ya tienes lo importante de qué es una interrupción."
}
]
},
{
"id": "t8-5",
"tema": "T8",
"title": "Prioridades y anidamiento",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Prioridades y anidamiento",
"sub": "El PIC16F84A tiene una sola dirección de interrupción, así que el software debe distinguir la fuente leyendo las…",
"d": 6,
"cap": "El PIC16F84A tiene una sola dirección de interrupción, así que el software debe distinguir la fuente leyendo las banderas.",
"say": "Vamos con prioridades y anidamiento. El PIC16F84A tiene una sola dirección de interrupción, así que el software debe distinguir la fuente leyendo las banderas. No hay prioridades por hardware entre fuentes."
},
{
"t": "mapa",
"head": "Prioridades y anidamiento",
"items": [
"El PIC16F84A tiene una sola dirección de interrupción, así que el software debe…",
"No hay prioridades por hardware entre fuentes."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el PIC16F84A tiene una sola dirección de interrupción, así que el software debe distinguir la fuente leyendo las banderas. La segunda: no hay prioridades por hardware entre fuentes.",
"_head": "En pocas ideas",
"_items": [
"El PIC16F84A tiene una sola dirección de interrupción, así que el software debe distinguir la…",
"No hay prioridades por hardware entre fuentes."
]
},
{
"t": "end",
"items": [
"El PIC16F84A tiene una sola dirección de interrupción, así que el software debe…",
"No hay prioridades por hardware entre fuentes."
],
"d": 7,
"say": "Repasemos. El PIC16F84A tiene una sola dirección de interrupción, así que el software debe distinguir la fuente leyendo las banderas. No hay prioridades por hardware entre fuentes. Con esto ya tienes lo importante de prioridades y anidamiento."
}
]
},
{
"id": "t8-7",
"tema": "T8",
"title": "Método paso a paso · Interrupciones",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Método paso a paso · Interrupciones",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · Interrupciones."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Decide qué fuente necesitas y configúrala (OPTION para el TMR0 o el flanco de INT).",
"Borra el señalizador F antes de habilitar, para no entrar en la interrupción inmediatamente…",
"Habilita primero la fuente concreta (T0IE, INTE…) y por último GIE .",
"En la rutina: salva W y STATUS, identifica la fuente mirando los bits F, atiende lo urgente…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, decide qué fuente necesitas y configúrala (OPTION para el TMR0 o el flanco de INT). Después, borra el señalizador F antes de habilitar, para no entrar en la interrupción inmediatamente por un aviso antiguo. Luego, habilita primero la fuente concreta (T0IE, INTE…) y por último GIE. Y por último, en la rutina: salva W y STATUS, identifica la fuente mirando los bits F, atiende lo urgente, borra el bit F, restaura el contexto y sal con retfie."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar borrar el bit F. Al ejecutar retfie se vuelve a entrar en la interrupción y el programa queda atrapado en un bucle infinito invisible. No salvar W y STATUS. El fallo aparece de forma aleatoria y es el…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar borrar el bit F. Al ejecutar retfie se vuelve a entrar en la interrupción y el programa queda atrapado en un bucle infinito invisible."
},
{
"t": "end",
"items": [
"Decide qué fuente necesitas y configúrala (OPTION para el TMR0 o el flanco de INT).",
"Borra el señalizador F antes de habilitar, para no entrar en la interrupción…",
"Habilita primero la fuente concreta (T0IE, INTE…) y por último GIE ."
],
"d": 7,
"say": "Repasemos. Decide qué fuente necesitas y configúrala (OPTION para el TMR0 o el flanco de INT). Borra el señalizador F antes de habilitar, para no entrar en la interrupción inmediatamente por un aviso antiguo. Con esto ya tienes lo importante de método paso a paso · Interrupciones."
}
]
},
{
"id": "t9-1",
"tema": "T9",
"title": "La memoria EEPROM de datos en 30 s",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "La memoria EEPROM de datos en 30 s",
"sub": "Objetivo: leer y escribir la EEPROM del PIC respetando la secuencia obligatoria y entender sus limitaciones.",
"d": 6,
"cap": "Objetivo: leer y escribir la EEPROM del PIC respetando la secuencia obligatoria y entender sus limitaciones.",
"say": "En un minuto, lo esencial de la memoria EEPROM de datos. Objetivo: leer y escribir la EEPROM del PIC respetando la secuencia obligatoria y entender sus limitaciones."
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
"La EEPROM de datos del PIC16F84A son 64 bytes de memoria no volátil : conservan su contenido…",
"No forma parte del mapa de memoria de datos: se accede a ella indirectamente , a través de…",
"La lectura es sencilla: se pone la dirección en EEADR, se activa el bit RD de EECON1 y el dato…",
"La escritura es otra cosa. Exige una secuencia obligatoria de desbloqueo: escribir 0x55 y…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la EEPROM de datos del PIC16F84A son 64 bytes de memoria no volátil : conservan su contenido al quitar la alimentación. Es donde se guardan configuraciones, contadores que deben sobrevivir a un corte de luz, calibraciones o el último estado del sistema. Después, no forma parte del mapa de memoria de datos: se accede a ella indirectamente, a través de cuatro registros. EEADR (dirección), EEDATA (dato), EECON1 (control) y EECON2 (un registro «fantasma» que sólo sirve para la secuencia de desbloqueo). Luego, la lectura es sencilla: se pone la dirección en EEADR, se activa el bit RD de EECON1 y el dato aparece en EEDATA en el ciclo siguiente. Y por último, la escritura es otra cosa. Exige una secuencia obligatoria de desbloqueo: escribir 0x55 y luego 0xAA en EECON2, y sólo entonces activar el bit WR. Si la secuencia se altera o se interrumpe, la escritura no ocurre."
},
{
"t": "end",
"items": [
"Objetivo: leer y escribir la EEPROM del PIC respetando la secuencia obligatoria y…",
"La EEPROM de datos del PIC16F84A son 64 bytes de memoria no volátil : conservan su…",
"No forma parte del mapa de memoria de datos: se accede a ella indirectamente , a través…"
],
"d": 7,
"say": "Repasemos. Objetivo: leer y escribir la EEPROM del PIC respetando la secuencia obligatoria y entender sus limitaciones. La lectura es sencilla: se pone la dirección en EEADR, se activa el bit RD de EECON1 y el dato aparece en EEDATA en el ciclo siguiente. Con esto ya tienes lo importante de la memoria EEPROM de datos."
}
]
},
{
"id": "t9-2",
"tema": "T9",
"title": "La EEPROM: memoria que no se borra al apagar",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "La EEPROM: memoria que no se borra al apagar",
"sub": "El PIC16F84A tiene 64 bytes de EEPROM de datos que conservan su contenido sin alimentación (configuración del usuario…",
"d": 6,
"cap": "El PIC16F84A tiene 64 bytes de EEPROM de datos que conservan su contenido sin alimentación (configuración del usuario, contadores, calibraciones).",
"say": "Vamos con la EEPROM: memoria que no se borra al apagar. El PIC16F84A tiene 64 bytes de EEPROM de datos que conservan su contenido sin alimentación (configuración del usuario, contadores, calibraciones). No está en el mapa de la RAM: se accede de forma indirecta a través de cuatro registros: EEADR (dirección, 0 a 63), EEDATA (dato), EECON1 (control: bits RD, WR, WREN, EEIF, WRERR) y EECON2 (solo para la secuencia de seguridad)."
},
{
"t": "mapa",
"head": "La EEPROM: memoria que no se…",
"items": [
"El PIC16F84A tiene 64 bytes de EEPROM de datos que conservan su contenido sin…",
"No está en el mapa de la RAM: se accede de forma indirecta a través de cuatro…",
"EEADR y EEDATA están en el banco 0; EECON1 y EECON2 en el banco 1, por eso hay…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el PIC16F84A tiene 64 bytes de EEPROM de datos que conservan su contenido sin alimentación (configuración del usuario, contadores, calibraciones). La segunda: no está en el mapa de la RAM: se accede de forma indirecta a través de cuatro registros: EEADR (dirección, 0 a 63), EEDATA (dato), EECON1 (control: bits RD, WR, WREN, EEIF, WRERR) y EECON2 (solo para la secuencia de seguridad). Y la tercera: EEADR y EEDATA están en el banco 0; EECON1 y EECON2 en el banco 1, por eso hay que ir cambiando de banco.",
"_head": "En pocas ideas",
"_items": [
"El PIC16F84A tiene 64 bytes de EEPROM de datos que conservan su contenido sin alimentación…",
"No está en el mapa de la RAM: se accede de forma indirecta a través de cuatro registros: EEADR…",
"EEADR y EEDATA están en el banco 0; EECON1 y EECON2 en el banco 1, por eso hay que ir…"
]
},
{
"t": "end",
"items": [
"El PIC16F84A tiene 64 bytes de EEPROM de datos que conservan su contenido sin…",
"No está en el mapa de la RAM: se accede de forma indirecta a través de cuatro…",
"EEADR y EEDATA están en el banco 0; EECON1 y EECON2 en el banco 1, por eso hay que ir…"
],
"d": 7,
"say": "Repasemos. El PIC16F84A tiene 64 bytes de EEPROM de datos que conservan su contenido sin alimentación (configuración del usuario, contadores, calibraciones). EEADR y EEDATA están en el banco 0; EECON1 y EECON2 en el banco 1, por eso hay que ir cambiando de banco. Con esto ya tienes lo importante de la EEPROM: memoria que no se borra al apagar."
}
]
},
{
"id": "t9-3",
"tema": "T9",
"title": "Secuencias de lectura y escritura",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Secuencias de lectura y escritura",
"sub": "Lectura: (5 pasos): banco 0, escribir la dirección en EEADR; banco 1, bsf EECON1,RD ; banco 0, movf EEDATA,0 : el dato…",
"d": 6,
"cap": "Lectura: (5 pasos): banco 0, escribir la dirección en EEADR; banco 1, bsf EECON1,RD ; banco 0, movf EEDATA,0 : el dato está en W.",
"say": "Vamos con secuencias de lectura y escritura. Lectura: (5 pasos): banco 0, escribir la dirección en EEADR; banco 1, bsf EECON1,RD; banco 0, movf EEDATA,0 : el dato está en W. Escritura : más delicada, porque una escritura accidental estropearía datos."
},
{
"t": "mapa",
"head": "Secuencias de lectura y…",
"items": [
"Lectura: (5 pasos): banco 0, escribir la dirección en EEADR; banco 1, bsf…",
"Escritura : más delicada, porque una escritura accidental estropearía datos.",
"Por eso exige una secuencia de seguridad obligatoria, sin interrupciones en…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: lectura: (5 pasos): banco 0, escribir la dirección en EEADR; banco 1, bsf EECON1,RD; banco 0, movf EEDATA,0 : el dato está en W. La segunda: escritura : más delicada, porque una escritura accidental estropearía datos. Y la tercera: por eso exige una secuencia de seguridad obligatoria, sin interrupciones en medio: (1) dirección en EEADR y dato en EEDATA (banco 0); (2) en el banco 1, bsf EECON1,WREN (permiso); (3) con las interrupciones desactivadas (GIE = 0), movlw 0x55, movwf EECON2, movlw 0xAA, movwf EECON2; (4) bsf EECON1,WR; (5) esperar el fin (WR vuelve a 0, o EEIF = 1), borrar EEIF y poner WREN a 0.",
"_head": "En pocas ideas",
"_items": [
"Lectura: (5 pasos): banco 0, escribir la dirección en EEADR; banco 1, bsf EECON1,RD ; banco 0…",
"Escritura : más delicada, porque una escritura accidental estropearía datos.",
"Por eso exige una secuencia de seguridad obligatoria, sin interrupciones en medio: (1)…"
]
},
{
"t": "end",
"items": [
"Lectura: (5 pasos): banco 0, escribir la dirección en EEADR; banco 1, bsf EECON1,RD …",
"Escritura : más delicada, porque una escritura accidental estropearía datos.",
"Por eso exige una secuencia de seguridad obligatoria, sin interrupciones en medio: (1)…"
],
"d": 7,
"say": "Repasemos. Lectura: (5 pasos): banco 0, escribir la dirección en EEADR; banco 1, bsf EECON1,RD; banco 0, movf EEDATA,0 : el dato está en W. Escritura : más delicada, porque una escritura accidental estropearía datos. Con esto ya tienes lo importante de secuencias de lectura y escritura."
}
]
},
{
"id": "t9-4",
"tema": "T9",
"title": "La memoria EEPROM de datos",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "La memoria EEPROM de datos",
"sub": "La EEPROM conserva los datos al apagar la alimentación.",
"d": 6,
"cap": "Es más lenta de escribir que la RAM, y tiene un número limitado de escrituras.",
"say": "Vamos con la memoria EEPROM de datos. La EEPROM conserva los datos al apagar la alimentación. Es más lenta de escribir que la RAM, y tiene un número limitado de escrituras."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Se accede a través de los registros EECON1, EEADR y EEDATA.",
"La escritura exige una secuencia fija de instrucciones (55h y AAh) para evitar escrituras…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, se accede a través de los registros EECON1, EEADR y EEDATA. Y por último, la escritura exige una secuencia fija de instrucciones (55h y AAh) para evitar escrituras accidentales."
},
{
"t": "text",
"head": "Escribir y leer un dato",
"body": "Carga la dirección en EEADR y el dato en EEDATA.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Carga la dirección en EEADR y el dato en EEDATA. Activa el bit de escritura (WREN). Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"La EEPROM conserva los datos al apagar la alimentación.",
"Se accede a través de los registros EECON1, EEADR y EEDATA.",
"La escritura exige una secuencia fija de instrucciones (55h y AAh) para evitar…"
],
"d": 7,
"say": "Repasemos. La EEPROM conserva los datos al apagar la alimentación. Se accede a través de los registros EECON1, EEADR y EEDATA. Con esto ya tienes lo importante de la memoria EEPROM de datos."
}
]
},
{
"id": "t9-6",
"tema": "T9",
"title": "Método paso a paso · La memoria EEPROM de datos",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Método paso a paso · La memoria EEPROM de datos",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con método paso a paso · La memoria EEPROM de datos."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para leer: dirección en EEADR, bsf EECON1,RD en el banco 1, y recoger el dato de EEDATA en el…",
"Para escribir: carga dirección y dato, deshabilita GIE , activa WREN, haz la secuencia…",
"Limpia después: borra WREN y EEIF y rehabilita GIE.",
"Escribe sólo cuando el dato cambie: lee primero, compara, y escribe únicamente si es distinto.…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, para leer: dirección en EEADR, bsf EECON1,RD en el banco 1, y recoger el dato de EEDATA en el banco 0. Después, para escribir: carga dirección y dato, deshabilita GIE, activa WREN, haz la secuencia 0x55/0xAA, activa WR y espera a que el hardware lo borre. Luego, limpia después: borra WREN y EEIF y rehabilita GIE. Y por último, escribe sólo cuando el dato cambie: lee primero, compara, y escribe únicamente si es distinto. Eso multiplica la vida de la memoria."
},
{
"t": "text",
"head": "Cuidado",
"body": "Alterar la secuencia 0x55/0xAA o meter instrucciones entre medias. La escritura simplemente no ocurre, sin ningún aviso. No deshabilitar las interrupciones durante la secuencia. Olvidar WREN : sin permiso, el…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Alterar la secuencia 0x55/0xAA o meter instrucciones entre medias. La escritura simplemente no ocurre, sin ningún aviso."
},
{
"t": "end",
"items": [
"Para leer: dirección en EEADR, bsf EECON1,RD en el banco 1, y recoger el dato de EEDATA…",
"Para escribir: carga dirección y dato, deshabilita GIE , activa WREN, haz la secuencia…",
"Limpia después: borra WREN y EEIF y rehabilita GIE."
],
"d": 7,
"say": "Repasemos. Para leer: dirección en EEADR, bsf EECON1,RD en el banco 1, y recoger el dato de EEDATA en el banco 0. Para escribir: carga dirección y dato, deshabilita GIE, activa WREN, haz la secuencia 0x55/0xAA, activa WR y espera a que el hardware lo borre. Con esto ya tienes lo importante de método paso a paso · La memoria EEPROM de datos."
}
]
}
];
