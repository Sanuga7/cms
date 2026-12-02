import express from "express";
import dotenv from "dotenv";
import { corsOptions } from "./middleware/cors";
import cors from "cors";
import homeRoutes from "./routes/home";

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

app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`);
});