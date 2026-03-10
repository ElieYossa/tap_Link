import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import apiRoutes from "./routes/index.js";
import { initDB } from "./models/database.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

initDB().then(() => console.log("🗄️ Base de données locale prête."));
app.use("/api", apiRoutes);

app.listen(PORT, () => {
    console.log(`Tap Link Backend actif sur http://localhost:${PORT}`);
});