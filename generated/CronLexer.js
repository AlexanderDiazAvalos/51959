// Generated from c:/Users/junior/ssl-antlr-calculator/Cron.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';


const serializedATN = [4,0,12,91,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,
4,7,4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,1,0,4,
0,27,8,0,11,0,12,0,28,1,1,1,1,1,2,1,2,1,3,1,3,1,4,1,4,1,5,4,5,40,8,5,11,
5,12,5,41,1,6,1,6,1,6,1,6,1,6,1,6,1,6,1,6,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,
7,1,7,1,8,1,8,1,8,1,8,1,8,1,8,1,8,1,8,1,9,1,9,1,9,1,9,1,9,1,9,1,9,1,10,1,
10,1,10,1,10,1,10,1,10,1,10,1,10,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,
0,0,12,1,1,3,2,5,3,7,4,9,5,11,6,13,7,15,8,17,9,19,10,21,11,23,12,1,0,2,1,
0,48,57,3,0,9,10,13,13,32,32,92,0,1,1,0,0,0,0,3,1,0,0,0,0,5,1,0,0,0,0,7,
1,0,0,0,0,9,1,0,0,0,0,11,1,0,0,0,0,13,1,0,0,0,0,15,1,0,0,0,0,17,1,0,0,0,
0,19,1,0,0,0,0,21,1,0,0,0,0,23,1,0,0,0,1,26,1,0,0,0,3,30,1,0,0,0,5,32,1,
0,0,0,7,34,1,0,0,0,9,36,1,0,0,0,11,39,1,0,0,0,13,43,1,0,0,0,15,51,1,0,0,
0,17,60,1,0,0,0,19,68,1,0,0,0,21,75,1,0,0,0,23,83,1,0,0,0,25,27,7,0,0,0,
26,25,1,0,0,0,27,28,1,0,0,0,28,26,1,0,0,0,28,29,1,0,0,0,29,2,1,0,0,0,30,
31,5,42,0,0,31,4,1,0,0,0,32,33,5,47,0,0,33,6,1,0,0,0,34,35,5,45,0,0,35,8,
1,0,0,0,36,37,5,44,0,0,37,10,1,0,0,0,38,40,7,1,0,0,39,38,1,0,0,0,40,41,1,
0,0,0,41,39,1,0,0,0,41,42,1,0,0,0,42,12,1,0,0,0,43,44,5,64,0,0,44,45,5,121,
0,0,45,46,5,101,0,0,46,47,5,97,0,0,47,48,5,114,0,0,48,49,5,108,0,0,49,50,
5,121,0,0,50,14,1,0,0,0,51,52,5,64,0,0,52,53,5,109,0,0,53,54,5,111,0,0,54,
55,5,110,0,0,55,56,5,116,0,0,56,57,5,104,0,0,57,58,5,108,0,0,58,59,5,121,
0,0,59,16,1,0,0,0,60,61,5,64,0,0,61,62,5,119,0,0,62,63,5,101,0,0,63,64,5,
101,0,0,64,65,5,107,0,0,65,66,5,108,0,0,66,67,5,121,0,0,67,18,1,0,0,0,68,
69,5,64,0,0,69,70,5,100,0,0,70,71,5,97,0,0,71,72,5,105,0,0,72,73,5,108,0,
0,73,74,5,121,0,0,74,20,1,0,0,0,75,76,5,64,0,0,76,77,5,104,0,0,77,78,5,111,
0,0,78,79,5,117,0,0,79,80,5,114,0,0,80,81,5,108,0,0,81,82,5,121,0,0,82,22,
1,0,0,0,83,84,5,64,0,0,84,85,5,114,0,0,85,86,5,101,0,0,86,87,5,98,0,0,87,
88,5,111,0,0,88,89,5,111,0,0,89,90,5,116,0,0,90,24,1,0,0,0,3,0,28,41,0];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

export default class CronLexer extends antlr4.Lexer {

    static grammarFileName = "Cron.g4";
    static channelNames = [ "DEFAULT_TOKEN_CHANNEL", "HIDDEN" ];
	static modeNames = [ "DEFAULT_MODE" ];
	static literalNames = [ null, null, "'*'", "'/'", "'-'", "','", null, "'@yearly'", 
                         "'@monthly'", "'@weekly'", "'@daily'", "'@hourly'", 
                         "'@reboot'" ];
	static symbolicNames = [ null, "NUMBER", "ASTERISCO", "BARRA", "GUION", 
                          "COMA", "WS", "PRE_YEARLY", "PRE_MONTHLY", "PRE_WEEKLY", 
                          "PRE_DAILY", "PRE_HOURLY", "PRE_REBOOT" ];
	static ruleNames = [ "NUMBER", "ASTERISCO", "BARRA", "GUION", "COMA", "WS", 
                      "PRE_YEARLY", "PRE_MONTHLY", "PRE_WEEKLY", "PRE_DAILY", 
                      "PRE_HOURLY", "PRE_REBOOT" ];

    constructor(input) {
        super(input)
        this._interp = new antlr4.atn.LexerATNSimulator(this, atn, decisionsToDFA, new antlr4.atn.PredictionContextCache());
    }
}

CronLexer.EOF = antlr4.Token.EOF;
CronLexer.NUMBER = 1;
CronLexer.ASTERISCO = 2;
CronLexer.BARRA = 3;
CronLexer.GUION = 4;
CronLexer.COMA = 5;
CronLexer.WS = 6;
CronLexer.PRE_YEARLY = 7;
CronLexer.PRE_MONTHLY = 8;
CronLexer.PRE_WEEKLY = 9;
CronLexer.PRE_DAILY = 10;
CronLexer.PRE_HOURLY = 11;
CronLexer.PRE_REBOOT = 12;



