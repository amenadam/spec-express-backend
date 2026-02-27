import type { Application, Request, Response } from "express";
import express from "express";
import "dotenv/config";
import userRoute from "./routes/users.routes.ts";
import { errorMiddleware } from "./middlewares/error.middleware.ts";

const app: Application = express();
const PORT: Number = Number(process.env.PORT) || 5500;

app.use(express.json());
app.use("/api/users", userRoute);
app.get("/", (req: Request, res: Response) => {
  res.send("API Running...");
});
app.use(errorMiddleware);

app.listen(PORT, (): void =>
  console.log(`Server running on http://localhost:${PORT}`),
);
