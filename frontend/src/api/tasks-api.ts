import axios from "axios"

class TaskApi {
    BACKEND_URL = import.meta.env.BACKEND_URL || "http://localhost:8000";
    
    async getTasks(page: number, limit: number, sortBy: string, order: string) {
        const tasks = await axios.get(`${this.BACKEND_URL}/tasks`, {
            params: { page, limit, sortBy, order }
        });
        return tasks;
    }

    async createTask(name: string, email: string, text: string) {
        const createdTask = await axios.post(`${this.BACKEND_URL}/tasks`, { name, email, text });
        return createdTask;
    }

    async patchTask(token: string, id: number, name: string, email: string, text: string, ) {
        const patchedTask = await axios.patch(`${this.BACKEND_URL}/tasks/${id}`, { name, email, text }, {
            headers: { Authorization: token }
        });
        return patchedTask;
    }

    async toggleTask(token: string, id: number) {
        const toggledTask = await axios.get(`${this.BACKEND_URL}/tasks/toggle/${id}`, {
            headers: { Authorization: token }
        });
        return toggledTask;
    }

    async deleteTask(id: number) {
        const deletedTask = await axios.delete(`${this.BACKEND_URL}/tasks/${id}`)
        return deletedTask;
    }

    async getTotalCount() {
        const totalCount = await axios.get(`${this.BACKEND_URL}/tasks/total_count`)
        return totalCount;
    }
}

const taskApi = new TaskApi();
export { taskApi }