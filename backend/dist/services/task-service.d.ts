declare class TaskService {
    getTasks(page: number, limit: number, sortBy: "name" | "email" | "completed", order: "asc" | "desc"): Promise<{
        id: number;
        name: string;
        email: string;
        text: string;
        completed: boolean;
        editedByAdmin: boolean;
    }[] | undefined>;
    getTask(id: number): Promise<{
        id: number;
        name: string;
        email: string;
        text: string;
        completed: boolean;
        editedByAdmin: boolean;
    }[]>;
    createTask(name: string, email: string, text: string): Promise<{
        name: string;
        email: string;
        text: string;
        completed?: boolean | undefined;
        editedByAdmin?: boolean | undefined;
    }>;
    patchTask(id: number, name: string, email: string, text: string): Promise<import("pg").QueryResult<never>>;
    toggleTask(id: number): Promise<{
        id: number;
        name: string;
        email: string;
        text: string;
        completed: boolean;
        editedByAdmin: boolean;
    }[] | undefined>;
    deleteTask(id: number): Promise<import("pg").QueryResult<never>>;
    getTotalCount(): Promise<number>;
}
declare const taskService: TaskService;
export { taskService };
//# sourceMappingURL=task-service.d.ts.map