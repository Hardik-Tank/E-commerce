import express from "express";
import "dotenv/config";
import morgan from "morgan";
import connectDb from "./database/db.js";
import authroutes from "./routes/authroutes.js";
import categoryRoutes from "./routes/categoryRoutes.js"
import cors from "cors";

const app = express();
app.use(cors());

const PORT = process.env.PORT || 8000;
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// create routes
app.use("/api/v1/auth", authroutes);
app.use("/api/v1/category", categoryRoutes)
// create api
app.get("/", (req, res) => {
  res.send("<h1>welcome to E-commerce site</h1>");
});
app.listen(PORT, () => {
  connectDb();
  console.log(`server running at ${PORT}`);
});
