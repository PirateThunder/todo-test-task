import 'dotenv/config';
import { Router } from "express";
const authController = Router();
authController.post('/login', (req, res) => {
    const login = req.body.login || '';
    const password = req.body.password || '';
    if (login === 'admin' && password === '123') {
        res.json({ token: process.env.ADMIN_TOKEN });
    }
    else {
        res.status(401).json({ error: 'Ошибка авторизации' });
    }
});
export { authController };
//# sourceMappingURL=auth-controller.js.map