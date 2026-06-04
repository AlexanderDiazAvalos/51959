// Generated from c:/Users/junior/Desktop/Yo/Tp Sintaxis/51959/Cron.g4 by ANTLR 4.13.1
import org.antlr.v4.runtime.tree.ParseTreeListener;

/**
 * This interface defines a complete listener for a parse tree produced by
 * {@link CronParser}.
 */
public interface CronListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by {@link CronParser#schedule}.
	 * @param ctx the parse tree
	 */
	void enterSchedule(CronParser.ScheduleContext ctx);
	/**
	 * Exit a parse tree produced by {@link CronParser#schedule}.
	 * @param ctx the parse tree
	 */
	void exitSchedule(CronParser.ScheduleContext ctx);
	/**
	 * Enter a parse tree produced by {@link CronParser#time_field}.
	 * @param ctx the parse tree
	 */
	void enterTime_field(CronParser.Time_fieldContext ctx);
	/**
	 * Exit a parse tree produced by {@link CronParser#time_field}.
	 * @param ctx the parse tree
	 */
	void exitTime_field(CronParser.Time_fieldContext ctx);
	/**
	 * Enter a parse tree produced by {@link CronParser#value}.
	 * @param ctx the parse tree
	 */
	void enterValue(CronParser.ValueContext ctx);
	/**
	 * Exit a parse tree produced by {@link CronParser#value}.
	 * @param ctx the parse tree
	 */
	void exitValue(CronParser.ValueContext ctx);
	/**
	 * Enter a parse tree produced by {@link CronParser#range}.
	 * @param ctx the parse tree
	 */
	void enterRange(CronParser.RangeContext ctx);
	/**
	 * Exit a parse tree produced by {@link CronParser#range}.
	 * @param ctx the parse tree
	 */
	void exitRange(CronParser.RangeContext ctx);
	/**
	 * Enter a parse tree produced by {@link CronParser#step}.
	 * @param ctx the parse tree
	 */
	void enterStep(CronParser.StepContext ctx);
	/**
	 * Exit a parse tree produced by {@link CronParser#step}.
	 * @param ctx the parse tree
	 */
	void exitStep(CronParser.StepContext ctx);
	/**
	 * Enter a parse tree produced by {@link CronParser#wildcard}.
	 * @param ctx the parse tree
	 */
	void enterWildcard(CronParser.WildcardContext ctx);
	/**
	 * Exit a parse tree produced by {@link CronParser#wildcard}.
	 * @param ctx the parse tree
	 */
	void exitWildcard(CronParser.WildcardContext ctx);
	/**
	 * Enter a parse tree produced by {@link CronParser#list}.
	 * @param ctx the parse tree
	 */
	void enterList(CronParser.ListContext ctx);
	/**
	 * Exit a parse tree produced by {@link CronParser#list}.
	 * @param ctx the parse tree
	 */
	void exitList(CronParser.ListContext ctx);
	/**
	 * Enter a parse tree produced by {@link CronParser#item}.
	 * @param ctx the parse tree
	 */
	void enterItem(CronParser.ItemContext ctx);
	/**
	 * Exit a parse tree produced by {@link CronParser#item}.
	 * @param ctx the parse tree
	 */
	void exitItem(CronParser.ItemContext ctx);
	/**
	 * Enter a parse tree produced by {@link CronParser#predefined}.
	 * @param ctx the parse tree
	 */
	void enterPredefined(CronParser.PredefinedContext ctx);
	/**
	 * Exit a parse tree produced by {@link CronParser#predefined}.
	 * @param ctx the parse tree
	 */
	void exitPredefined(CronParser.PredefinedContext ctx);
}