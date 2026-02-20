import express from "express";
import "dotenv/config";
import userRoute from "./routes/users.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();
const PORT = process.env.PORT || 5500;

app.use(express.json());
app.use("/api/users", userRoute);
app.get("/", (req, res) => {
  res.send("API Running...");
});
app.use(errorMiddleware);

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);
