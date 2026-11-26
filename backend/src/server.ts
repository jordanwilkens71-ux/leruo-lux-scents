import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";
import productRoutes from "./routes/products";
import paymentRoutes from "./routes/payments";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/payments", paymentRoutes);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "OK", service: "Leruo Lux Scents API" });
});

app.listen(PORT, () => {
  console.log(`Leruo Lux Scents API running on port ${PORT}`);
});
