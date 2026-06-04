// Generated from c:/Users/junior/ssl-antlr-calculator/Cron.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import CronListener from './CronListener.js';
import CronVisitor from './CronVisitor.js';

const serializedATN = [4,1,13,94,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,
2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,1,0,1,0,4,0,21,8,0,11,0,12,0,22,1,0,1,0,
4,0,27,8,0,11,0,12,0,28,1,0,1,0,4,0,33,8,0,11,0,12,0,34,1,0,1,0,4,0,39,8,
0,11,0,12,0,40,1,0,1,0,4,0,45,8,0,11,0,12,0,46,1,0,3,0,50,8,0,1,0,1,0,1,
1,1,1,1,1,1,1,1,1,1,1,3,1,60,8,1,1,2,1,2,1,3,1,3,1,3,1,3,1,3,3,3,69,8,3,
1,4,1,4,1,4,3,4,74,8,4,1,4,1,4,1,4,1,5,1,5,1,6,1,6,1,6,4,6,84,8,6,11,6,12,
6,85,1,7,1,7,3,7,90,8,7,1,8,1,8,1,8,0,0,9,0,2,4,6,8,10,12,14,16,0,1,1,0,
7,12,100,0,18,1,0,0,0,2,59,1,0,0,0,4,61,1,0,0,0,6,63,1,0,0,0,8,73,1,0,0,
0,10,78,1,0,0,0,12,80,1,0,0,0,14,89,1,0,0,0,16,91,1,0,0,0,18,20,3,2,1,0,
19,21,5,6,0,0,20,19,1,0,0,0,21,22,1,0,0,0,22,20,1,0,0,0,22,23,1,0,0,0,23,
24,1,0,0,0,24,26,3,2,1,0,25,27,5,6,0,0,26,25,1,0,0,0,27,28,1,0,0,0,28,26,
1,0,0,0,28,29,1,0,0,0,29,30,1,0,0,0,30,32,3,2,1,0,31,33,5,6,0,0,32,31,1,
0,0,0,33,34,1,0,0,0,34,32,1,0,0,0,34,35,1,0,0,0,35,36,1,0,0,0,36,38,3,2,
1,0,37,39,5,6,0,0,38,37,1,0,0,0,39,40,1,0,0,0,40,38,1,0,0,0,40,41,1,0,0,
0,41,42,1,0,0,0,42,49,3,2,1,0,43,45,5,6,0,0,44,43,1,0,0,0,45,46,1,0,0,0,
46,44,1,0,0,0,46,47,1,0,0,0,47,48,1,0,0,0,48,50,5,13,0,0,49,44,1,0,0,0,49,
50,1,0,0,0,50,51,1,0,0,0,51,52,5,0,0,1,52,1,1,0,0,0,53,60,3,4,2,0,54,60,
3,6,3,0,55,60,3,8,4,0,56,60,3,10,5,0,57,60,3,12,6,0,58,60,3,16,8,0,59,53,
1,0,0,0,59,54,1,0,0,0,59,55,1,0,0,0,59,56,1,0,0,0,59,57,1,0,0,0,59,58,1,
0,0,0,60,3,1,0,0,0,61,62,5,1,0,0,62,5,1,0,0,0,63,64,5,1,0,0,64,65,5,4,0,
0,65,68,5,1,0,0,66,67,5,3,0,0,67,69,5,1,0,0,68,66,1,0,0,0,68,69,1,0,0,0,
69,7,1,0,0,0,70,74,3,10,5,0,71,74,3,6,3,0,72,74,3,4,2,0,73,70,1,0,0,0,73,
71,1,0,0,0,73,72,1,0,0,0,74,75,1,0,0,0,75,76,5,3,0,0,76,77,5,1,0,0,77,9,
1,0,0,0,78,79,5,2,0,0,79,11,1,0,0,0,80,83,3,14,7,0,81,82,5,5,0,0,82,84,3,
14,7,0,83,81,1,0,0,0,84,85,1,0,0,0,85,83,1,0,0,0,85,86,1,0,0,0,86,13,1,0,
0,0,87,90,3,4,2,0,88,90,3,6,3,0,89,87,1,0,0,0,89,88,1,0,0,0,90,15,1,0,0,
0,91,92,7,0,0,0,92,17,1,0,0,0,11,22,28,34,40,46,49,59,68,73,85,89];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class CronParser extends antlr4.Parser {

    static grammarFileName = "Cron.g4";
    static literalNames = [ null, null, "'*'", "'/'", "'-'", "','", null, 
                            "'@yearly'", "'@monthly'", "'@weekly'", "'@daily'", 
                            "'@hourly'", "'@reboot'" ];
    static symbolicNames = [ null, "NUMBER", "ASTERISCO", "BARRA", "GUION", 
                             "COMA", "WS", "PRE_YEARLY", "PRE_MONTHLY", 
                             "PRE_WEEKLY", "PRE_DAILY", "PRE_HOURLY", "PRE_REBOOT", 
                             "COMANDO" ];
    static ruleNames = [ "schedule", "time_field", "value", "range", "step", 
                         "wildcard", "list", "item", "predefined" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = CronParser.ruleNames;
        this.literalNames = CronParser.literalNames;
        this.symbolicNames = CronParser.symbolicNames;
    }



	schedule() {
	    let localctx = new ScheduleContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, CronParser.RULE_schedule);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 18;
	        this.time_field();
	        this.state = 20; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 19;
	            this.match(CronParser.WS);
	            this.state = 22; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===6);
	        this.state = 24;
	        this.time_field();
	        this.state = 26; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 25;
	            this.match(CronParser.WS);
	            this.state = 28; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===6);
	        this.state = 30;
	        this.time_field();
	        this.state = 32; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 31;
	            this.match(CronParser.WS);
	            this.state = 34; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===6);
	        this.state = 36;
	        this.time_field();
	        this.state = 38; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 37;
	            this.match(CronParser.WS);
	            this.state = 40; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===6);
	        this.state = 42;
	        this.time_field();
	        this.state = 49;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===6) {
	            this.state = 44; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            do {
	                this.state = 43;
	                this.match(CronParser.WS);
	                this.state = 46; 
	                this._errHandler.sync(this);
	                _la = this._input.LA(1);
	            } while(_la===6);
	            this.state = 48;
	            this.match(CronParser.COMANDO);
	        }

	        this.state = 51;
	        this.match(CronParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	time_field() {
	    let localctx = new Time_fieldContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, CronParser.RULE_time_field);
	    try {
	        this.state = 59;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,6,this._ctx);
	        switch(la_) {
	        case 1:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 53;
	            this.value();
	            break;

	        case 2:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 54;
	            this.range();
	            break;

	        case 3:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 55;
	            this.step();
	            break;

	        case 4:
	            this.enterOuterAlt(localctx, 4);
	            this.state = 56;
	            this.wildcard();
	            break;

	        case 5:
	            this.enterOuterAlt(localctx, 5);
	            this.state = 57;
	            this.list();
	            break;

	        case 6:
	            this.enterOuterAlt(localctx, 6);
	            this.state = 58;
	            this.predefined();
	            break;

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	value() {
	    let localctx = new ValueContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, CronParser.RULE_value);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 61;
	        this.match(CronParser.NUMBER);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	range() {
	    let localctx = new RangeContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, CronParser.RULE_range);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 63;
	        this.match(CronParser.NUMBER);
	        this.state = 64;
	        this.match(CronParser.GUION);
	        this.state = 65;
	        this.match(CronParser.NUMBER);
	        this.state = 68;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,7,this._ctx);
	        if(la_===1) {
	            this.state = 66;
	            this.match(CronParser.BARRA);
	            this.state = 67;
	            this.match(CronParser.NUMBER);

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	step() {
	    let localctx = new StepContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, CronParser.RULE_step);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 73;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,8,this._ctx);
	        switch(la_) {
	        case 1:
	            this.state = 70;
	            this.wildcard();
	            break;

	        case 2:
	            this.state = 71;
	            this.range();
	            break;

	        case 3:
	            this.state = 72;
	            this.value();
	            break;

	        }
	        this.state = 75;
	        this.match(CronParser.BARRA);
	        this.state = 76;
	        this.match(CronParser.NUMBER);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	wildcard() {
	    let localctx = new WildcardContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, CronParser.RULE_wildcard);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 78;
	        this.match(CronParser.ASTERISCO);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	list() {
	    let localctx = new ListContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, CronParser.RULE_list);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 80;
	        this.item();
	        this.state = 83; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 81;
	            this.match(CronParser.COMA);
	            this.state = 82;
	            this.item();
	            this.state = 85; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===5);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	item() {
	    let localctx = new ItemContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, CronParser.RULE_item);
	    try {
	        this.state = 89;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,10,this._ctx);
	        switch(la_) {
	        case 1:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 87;
	            this.value();
	            break;

	        case 2:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 88;
	            this.range();
	            break;

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	predefined() {
	    let localctx = new PredefinedContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 16, CronParser.RULE_predefined);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 91;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 8064) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

CronParser.EOF = antlr4.Token.EOF;
CronParser.NUMBER = 1;
CronParser.ASTERISCO = 2;
CronParser.BARRA = 3;
CronParser.GUION = 4;
CronParser.COMA = 5;
CronParser.WS = 6;
CronParser.PRE_YEARLY = 7;
CronParser.PRE_MONTHLY = 8;
CronParser.PRE_WEEKLY = 9;
CronParser.PRE_DAILY = 10;
CronParser.PRE_HOURLY = 11;
CronParser.PRE_REBOOT = 12;
CronParser.COMANDO = 13;

CronParser.RULE_schedule = 0;
CronParser.RULE_time_field = 1;
CronParser.RULE_value = 2;
CronParser.RULE_range = 3;
CronParser.RULE_step = 4;
CronParser.RULE_wildcard = 5;
CronParser.RULE_list = 6;
CronParser.RULE_item = 7;
CronParser.RULE_predefined = 8;

class ScheduleContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = CronParser.RULE_schedule;
    }

	time_field = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(Time_fieldContext);
	    } else {
	        return this.getTypedRuleContext(Time_fieldContext,i);
	    }
	};

	EOF() {
	    return this.getToken(CronParser.EOF, 0);
	};

	WS = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(CronParser.WS);
	    } else {
	        return this.getToken(CronParser.WS, i);
	    }
	};


	COMANDO() {
	    return this.getToken(CronParser.COMANDO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.enterSchedule(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.exitSchedule(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof CronVisitor ) {
	        return visitor.visitSchedule(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class Time_fieldContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = CronParser.RULE_time_field;
    }

	value() {
	    return this.getTypedRuleContext(ValueContext,0);
	};

	range() {
	    return this.getTypedRuleContext(RangeContext,0);
	};

	step() {
	    return this.getTypedRuleContext(StepContext,0);
	};

	wildcard() {
	    return this.getTypedRuleContext(WildcardContext,0);
	};

	list() {
	    return this.getTypedRuleContext(ListContext,0);
	};

	predefined() {
	    return this.getTypedRuleContext(PredefinedContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.enterTime_field(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.exitTime_field(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof CronVisitor ) {
	        return visitor.visitTime_field(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ValueContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = CronParser.RULE_value;
    }

	NUMBER() {
	    return this.getToken(CronParser.NUMBER, 0);
	};

	enterRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.enterValue(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.exitValue(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof CronVisitor ) {
	        return visitor.visitValue(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class RangeContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = CronParser.RULE_range;
    }

	NUMBER = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(CronParser.NUMBER);
	    } else {
	        return this.getToken(CronParser.NUMBER, i);
	    }
	};


	GUION() {
	    return this.getToken(CronParser.GUION, 0);
	};

	BARRA() {
	    return this.getToken(CronParser.BARRA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.enterRange(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.exitRange(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof CronVisitor ) {
	        return visitor.visitRange(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class StepContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = CronParser.RULE_step;
    }

	BARRA() {
	    return this.getToken(CronParser.BARRA, 0);
	};

	NUMBER() {
	    return this.getToken(CronParser.NUMBER, 0);
	};

	wildcard() {
	    return this.getTypedRuleContext(WildcardContext,0);
	};

	range() {
	    return this.getTypedRuleContext(RangeContext,0);
	};

	value() {
	    return this.getTypedRuleContext(ValueContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.enterStep(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.exitStep(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof CronVisitor ) {
	        return visitor.visitStep(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class WildcardContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = CronParser.RULE_wildcard;
    }

	ASTERISCO() {
	    return this.getToken(CronParser.ASTERISCO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.enterWildcard(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.exitWildcard(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof CronVisitor ) {
	        return visitor.visitWildcard(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ListContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = CronParser.RULE_list;
    }

	item = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ItemContext);
	    } else {
	        return this.getTypedRuleContext(ItemContext,i);
	    }
	};

	COMA = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(CronParser.COMA);
	    } else {
	        return this.getToken(CronParser.COMA, i);
	    }
	};


	enterRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.enterList(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.exitList(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof CronVisitor ) {
	        return visitor.visitList(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ItemContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = CronParser.RULE_item;
    }

	value() {
	    return this.getTypedRuleContext(ValueContext,0);
	};

	range() {
	    return this.getTypedRuleContext(RangeContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.enterItem(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.exitItem(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof CronVisitor ) {
	        return visitor.visitItem(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class PredefinedContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = CronParser.RULE_predefined;
    }

	PRE_YEARLY() {
	    return this.getToken(CronParser.PRE_YEARLY, 0);
	};

	PRE_MONTHLY() {
	    return this.getToken(CronParser.PRE_MONTHLY, 0);
	};

	PRE_WEEKLY() {
	    return this.getToken(CronParser.PRE_WEEKLY, 0);
	};

	PRE_DAILY() {
	    return this.getToken(CronParser.PRE_DAILY, 0);
	};

	PRE_HOURLY() {
	    return this.getToken(CronParser.PRE_HOURLY, 0);
	};

	PRE_REBOOT() {
	    return this.getToken(CronParser.PRE_REBOOT, 0);
	};

	enterRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.enterPredefined(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof CronListener ) {
	        listener.exitPredefined(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof CronVisitor ) {
	        return visitor.visitPredefined(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




CronParser.ScheduleContext = ScheduleContext; 
CronParser.Time_fieldContext = Time_fieldContext; 
CronParser.ValueContext = ValueContext; 
CronParser.RangeContext = RangeContext; 
CronParser.StepContext = StepContext; 
CronParser.WildcardContext = WildcardContext; 
CronParser.ListContext = ListContext; 
CronParser.ItemContext = ItemContext; 
CronParser.PredefinedContext = PredefinedContext; 
