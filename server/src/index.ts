import express from "express";
import dotenv from "dotenv";
import { corsOptions } from "./middleware/cors";
import cors from "cors";
import homeRoutes from "./routes/home";
import aboutRoutes from "./routes/about";
import societiesRoutes from "./routes/societies";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(
    cors(corsOptions)
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/api", homeRoutes);
app.use("/api", aboutRoutes)
app.use("/api", societiesRoutes);

app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`);
});