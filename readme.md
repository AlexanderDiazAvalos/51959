# Analizador de Expresiones Cron

Proyecto desarrollado para la materia `Sintaxis y Semántica de los Lenguajes` , enfocado en la construcción de un analizador sintáctico y traductor mediante ANTLR4 y Node.js.

## Estructura del Proyecto
- `Cron.g4`: Gramática definida para el lenguaje Cron.
- `cron_runner.js`: Script principal que ejecuta el proceso de análisis.
- `CustomCronVisitor.js`: Lógica de interpretación que traduce la expresión a JavaScript.
- `generated/`: Archivos generados automáticamente por ANTLR.
- `input_cronX.txt`: Archivos de prueba (1y2 correctos, 3y4 incorrectos).

## Requisitos
- Node.js instalado (v16 o superior recomendado).
- VS Code instalado para poder hacer los cambios de input en el codigo y abrir la terminal en VS.
- npm que se instala automaticamaente con Node.js.

## Instrucciones de Instalación y Ejecución
1. Instalar las dependencias necesarias, deespues de clonar o descargar el repositorio, con este comando en la terminal de VS con bash:
    npm install
2. Para ejecutar el proyecto utiliza el siguiente comando en bash o en la terminal:
    npm start
3. Para verificar los distintos ejemplos se debe cambiar en "cron_runner.js" el "input_cron1.txt" haciendo variar el 1 hasta el 4, quedando "input_cron2.txt" , "input_cron3.txt" , "input_cron4.txt". Al realizar el cambio se debe guardar con CTRL + S y luego ejecutar el proyecto,  como en el paso 2.


## Imagen de la Tarea Asignada 
![Ejecución del analizador](./TareaPrincipal.jpeg)

## Hecho por Alexander Diaz 51959 c: 