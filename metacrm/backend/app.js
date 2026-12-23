import express from "express";
import objectRoutes from "./routes/objectRoutes.js";

const app = express();
app.use(express.json());
app.use("/api/objects", objectRoutes);
export default app;
