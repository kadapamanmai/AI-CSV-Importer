import express from "express";
import cors from "cors";
import uploadRoutes from "./routes/uploadRoutes";

const app = express();

app.use(cors());
app.use(express.json());

// Register Routes
app.use("/api", uploadRoutes);

// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI CSV Importer Backend Running 🚀",
  });
});

export default app;