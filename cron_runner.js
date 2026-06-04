//priemero los import necesarios para el funcionamiento de mi programa
    import fs from 'fs';
    import  CronLexer  from './generated/CronLexer.js';
    import  CronParser  from './generated/CronParser.js';
    import antlr4, {CharStreams, CommonTokenStream, ParseTreeWalker} from 'antlr4';
    import CustomCronVisitor from './CustomCronVisitor.js';

//segundo el detector de errores de sintaxis personalizados
    class CustomCronListener extends antlr4.error.ErrorListener {  
    constructor() {
        super();
        this.errors = [];
    }
    syntaxError(recognizer, offendingSymbol, line, column, msg, e) {
        this.errors.push(`Error de sintaxis en línea ${line}:${column} - ${msg}`);
    }
}
//tercero la funcion principal que se encargara de leer el archivo, analizarlo y mostrar los resultados
function analizarcron(){
// Intento leer la entrada desde el archivo input_cron
    try {
        const input = fs.readFileSync('input_cron5.txt', 'utf-8').trim();   //para hacer la prueba cambiamos el input del 1 al 4 (1 y 2 correctos, 3 y 4 con errores)
        console.log('Contenido:', input);

        let chars = CharStreams.fromString(input);
        let lexer = new CronLexer(chars);
        let tokenStream = new CommonTokenStream(lexer);

        //imprimir la tabla de tokens del punto 2
        console.log("TABLA DE TOKENS:");
        tokenStream.fill();
        tokenStream.tokens.forEach(token => {
            let tipo = token.type === antlr4.Token.EOF ? "EOF" : token.type;
            console.log(`Texto: "${token.text}" | Tipo ID: ${tipo}`);
        });

 //verificamos si se produjeron errores de sintaxis
    tokenStream.seek(0);
    let parser = new CronParser(tokenStream);
    let errorListener = new CustomCronListener();
    parser.removeErrorListeners();
    parser.addErrorListener(errorListener);
 
 //muestra de errores
    console.log("Iniciando análisis sintáctico..."); //viasual mas que nada
    let tree = parser.schedule();  
    console.log("Análisis sintáctico completado."); // viasual mas que nada

    if (parser.syntaxErrorsCount > 0) {
        console.log(`Se encontraron ${parser.syntaxErrorsCount} errores de sintaxis:`);
        errorListener.errors.forEach(error => console.log(error));
    } else {
        console.log("Entrada válida.");
}
//imprimir el árbol del punto 3
    console.log("Arbol de derivación:");
    console.log(tree.toStringTree(parser.ruleNames));

//interpretacion, punto 4, (traaduccion a JavaScript)
    console.log("Interpretación:");
    const visitor = new CustomCronVisitor();
    visitor.visit(tree);
    }
        catch (err) {
            console.error('Error al leer el archivo:', err);
    }
}
//fin   
    analizarcron() 
