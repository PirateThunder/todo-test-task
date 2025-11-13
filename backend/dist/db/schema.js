import { boolean, integer, pgTable, text, varchar } from "drizzle-orm/pg-core";
export const tasksTable = pgTable("tasks", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).notNull(),
    text: text().notNull().unique(),
    completed: boolean().notNull().default(false),
    editedByAdmin: boolean().notNull().default(false),
});
//# sourceMappingURL=schema.js.map