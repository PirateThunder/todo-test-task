import { Router } from 'express';
import { taskService } from '../services/task-service.js';
const taskController = Router();
taskController.get('/', async (req, res) => {
    const page = req.query.page || 1;
    const limit = req.query.limit || 3;
    const sortBy = (req.query.sortBy || 'name');
    const order = (req.query.order || 'asc');
    const tasks = await taskService.getTasks(Number(page), Number(limit), sortBy, order);
    res.json(tasks);
});
taskController.post('/', async (req, res) => {
    const name = req.body.name || '';
    const email = req.body.email || '';
    const text = req.body.text || '';
    if (name && email && text) {
        const createdTask = await taskService.createTask(name, email, text);
        res.json(createdTask);
    }
    else {
        res.status(422).json({ error: 'Некорректные входные данные' });
    }
});
taskController.patch('/:id', async (req, res) => {
    const id = +req.params.id;
    const name = req.body.name || '';
    const email = req.body.email || '';
    const text = req.body.text || '';
    const token = req.headers.authorization || '';
    if (token !== process.env.ADMIN_TOKEN) {
        res.status(403).json({ error: 'Доступ запрещён' });
        return;
    }
    if (id && name && email && text) {
        const createdTask = await taskService.patchTask(id, name, email, text);
        res.json(createdTask);
    }
    else {
        res.status(422).json({ error: 'Некорректные входные данные' });
    }
});
taskController.get('/toggle/:id', async (req, res) => {
    const id = +req.params.id;
    const token = req.headers.authorization || '';
    if (token !== process.env.ADMIN_TOKEN) {
        res.status(403).json({ error: 'Доступ запрещён' });
        return;
    }
    if (id) {
        const toggledTask = await taskService.toggleTask(id);
        res.json(toggledTask);
    }
});
taskController.delete('/:id', async (req, res) => {
    const id = +req.params.id;
    if (id) {
        const createdTask = await taskService.deleteTask(id);
        res.json(createdTask);
    }
    else {
        res.status(422).json({ error: 'Некорректные входные данные' });
    }
});
taskController.get('/total_count', async (req, res) => {
    const total = await taskService.getTotalCount();
    res.json(total);
});
export { taskController };
//# sourceMappingURL=task-controller.js.map