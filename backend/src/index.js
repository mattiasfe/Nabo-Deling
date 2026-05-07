import express from "express";
import cors from "cors";
import authRoutes from "../routes/auth.js";
import listingsRoutes from "../routes/listings.js";
import bookingsRoutes from "../routes/bookings.js";
import messagesRoutes from "../routes/messages.js";

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));
app.use(express.json());

// Health check
app.get("/health", (_, res) => res.json({ ok: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/listings", listingsRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/api/messages", messagesRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Noe gikk galt på serveren" });
});

const PORT = process.env.PORT ?? 4000;
app.listen(PORT, () => console.log(`🌿 Nabodeling API kjører på port ${PORT}`));
