import { makeAutoObservable } from "mobx";
import { taskApi } from "../api/tasks-api";
import type { TaskType } from "../types/task";

class TasksStore {
    tasks: TaskType[] = []
    totalCount = 0
    loading = false
    page = 1
    limit = 3
    sortBy = 'name'
    order = 'asc'

    constructor() {
        makeAutoObservable(this);
        this.getTasks()
        this.getTotalCount()
    }

    async getTasks() {
        this.loading = true
        const tasks = await taskApi.getTasks(this.page, this.limit, this.sortBy, this.order);
        this.tasks = tasks.data
        this.loading = false
    }

    async getTotalCount() {
        this.loading = true
        const count = await taskApi.getTotalCount()
        this.totalCount = count.data
        this.loading = false
    }

    async createTask (name: string, email: string, text: string) {
        await taskApi.createTask(name, email, text);
        this.getTasks()
        this.getTotalCount()
    }

    async patchTask (token: string, id: number, name: string, email: string, text: string)  {
        await taskApi.patchTask(token, id, name, email, text);
        this.getTasks()
        this.getTotalCount()
    }

    async toggleTask  (token: string, id: number)  {
        await taskApi.toggleTask(token, id);
        this.getTasks()
        this.getTotalCount()
    }

    async deleteTask  (id: number)  {
        await taskApi.deleteTask(id);
        await this.getTasks()
        await this.getTotalCount()
        if (this.page > Math.ceil(tasksStore.totalCount / tasksStore.limit)) {
            this.setPage(this.page - 1)
        }
    }

    async setPage(page: number) {
        this.page = page
        this.getTasks()
        this.getTotalCount()
    }

    async setSort(sortBy: string) {
        this.sortBy = sortBy
        this.getTasks()
        this.getTotalCount()
    }

    async setOrder(order: string) {
        this.order = order
        this.getTasks()
        this.getTotalCount()
    }
}

const tasksStore = new TasksStore();
export {tasksStore};