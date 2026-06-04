grammar Cron;

//Gramatica
schedule: time_field(WS+ time_field)* EOF ;

time_field: value
            |range 
            |step 
            |wildcard
            |list
            |predefined 
            ;
value: NUMBER ;
range: NUMBER GUION NUMBER (BARRA NUMBER)? ; 
step: (wildcard | range | value) BARRA NUMBER ;
wildcard: ASTERISCO ;
list: item (COMA item)+ ;
item: value | range  ;
predefined: PRE_YEARLY | PRE_MONTHLY | PRE_WEEKLY | PRE_DAILY | PRE_HOURLY | PRE_REBOOT ;

//Lexemas
NUMBER: [0-9]+ ;
ASTERISCO : '*';
BARRA : '/';
GUION : '-';
COMA: ',' ;
WS: [ \t\r\n]+ ; // los espacioos si importan 
PRE_YEARLY: '@yearly' ;
PRE_MONTHLY: '@monthly' ;
PRE_WEEKLY: '@weekly' ;
PRE_DAILY: '@daily' ;
PRE_HOURLY: '@hourly' ;
PRE_REBOOT: '@reboot' ;