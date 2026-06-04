import CronVisitor from './generated/CronVisitor.js';
export default class CustomCronVisitor extends CronVisitor {
    constructor() {
        super();
        this.campos = [];
    }
    visitSchedule(ctx) {
        for (let i = 0; i < ctx.getChildCount(); i++) {
            let hijo = ctx.getChild(i);
            if (hijo.getText() !== '<EOF>') {
                this.campos.push(hijo.getText())
            }
        }
        let comandoEjmplo = "/usr/bin/ejecutar_tarea.sh";
        let cronString = this.campos.join (' ') + comandoEjmplo;
        console.log('Cron String: ' + cronString);
        return cronString;
    }
}