import express from "express";
import cors from "cors";
import { taskController } from "./controllers/task-controller.js";
import { authController } from "./controllers/auth-controller.js";
import 'dotenv/config';
import cookieParser from "cookie-parser";
const app = express();
const port = process.env.PORT || 8000;
app.use(express.json());
app.use(cors());
app.use(cookieParser());
app.use("/tasks", taskController);
app.use("/auth", authController);
app.get("/healthcheck", (_, res) => {
    res.json("OK");
});
app.listen(port, () => {
    console.log(`Сервер запущен, порт - ${port}`);
});
//# sourceMappingURL=index.js.map