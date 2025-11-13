import { eq, asc, desc } from "drizzle-orm";
import { db } from "../db/db.js";
import { tasksTable } from "../db/schema.js";
class TaskService {
    async getTasks(page, limit, sortBy, order) {
        if (order === 'asc') {
            const tasks = await db.select().from(tasksTable)
                .orderBy(asc(tasksTable[sortBy]))
                .limit(limit).offset((page - 1) * limit);
            return tasks;
        }
        if (order === 'desc') {
            const tasks = await db.select().from(tasksTable)
                .orderBy(desc(tasksTable[sortBy]))
                .limit(limit).offset((page - 1) * limit);
            return tasks;
        }
    }
    // async getTasks(page: number, limit: number, sortBy: "name" | "email" | "completed", order: "asc" | "desc") {
    //     const tasks = await db.select().from(tasksTable).orderBy(tasksTable[sortBy]).limit(limit).offset((page - 1) * limit);
    //     return tasks
    // }
    async getTask(id) {
        const task = (await db.select().from(tasksTable).where(eq(tasksTable.id, id)));
        return task;
    }
    async createTask(name, email, text) {
        const creatingTask = {
            name, email, text
        };
        await db.insert(tasksTable).values(creatingTask);
        return creatingTask;
    }
    async patchTask(id, name, email, text) {
        const patchedTask = await db.update(tasksTable)
            .set({ name, email, text, editedByAdmin: true })
            .where(eq(tasksTable.id, id));
        return patchedTask;
    }
    async toggleTask(id) {
        const task = await db.select().from(tasksTable).where(eq(tasksTable.id, id));
        if (task) {
            const updatedTask = db.update(tasksTable)
                .set({ completed: !(task[0].completed) })
                .where(eq(tasksTable.id, id))
                .returning();
            return updatedTask;
        }
    }
    async deleteTask(id) {
        const deletedTask = await db.delete(tasksTable).where(eq(tasksTable.id, id));
        return deletedTask;
    }
    async getTotalCount() {
        const count = await db.$count(tasksTable);
        return count;
    }
}
const taskService = new TaskService();
export { taskService };
//# sourceMappingURL=task-service.js.map