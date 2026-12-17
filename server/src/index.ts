import express from "express";
import dotenv from "dotenv";
import { corsOptions } from "./middleware/cors";
import cors from "cors";
import homeRoutes from "./routes/home";
import aboutRoutes from "./routes/about";
import societiesRoutes from "./routes/societies";
import newsRoutes from "./routes/news";
import sportsRoutes from "./routes/sports";
import theaterRoutes from "./routes/theater";
import galleryRoutes from "./routes/gallery";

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
app.use("/api", newsRoutes);
app.use("/api", sportsRoutes);
app.use("/api", theaterRoutes);
app.use("/api", galleryRoutes);

app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`);
});