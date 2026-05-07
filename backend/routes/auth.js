import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { query } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  location: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

function makeToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: "30d" }
  );
}

// POST /api/auth/register
router.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

  const { name, email, password, location } = parsed.data;

  const existing = await query("SELECT id FROM users WHERE email = $1", [email]);
  if (existing.rows.length) return res.status(409).json({ error: "E-post allerede i bruk" });

  const hashed = await bcrypt.hash(password, 10);
  const { rows } = await query(
    "INSERT INTO users (name, email, password, location) VALUES ($1,$2,$3,$4) RETURNING id, name, email, location",
    [name, email, hashed, location ?? "Norge"]
  );

  res.status(201).json({ token: makeToken(rows[0]), user: rows[0] });
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

  const { email, password } = parsed.data;
  const { rows } = await query("SELECT * FROM users WHERE email = $1", [email]);
  if (!rows.length) return res.status(401).json({ error: "Feil e-post eller passord" });

  const valid = await bcrypt.compare(password, rows[0].password);
  if (!valid) return res.status(401).json({ error: "Feil e-post eller passord" });

  const { password: _, ...user } = rows[0];
  res.json({ token: makeToken(user), user });
});

// GET /api/auth/me
router.get("/me", requireAuth, async (req, res) => {
  const { rows } = await query(
    "SELECT id, name, email, location, created_at FROM users WHERE id = $1",
    [req.user.id]
  );
  if (!rows.length) return res.status(404).json({ error: "Bruker ikke funnet" });
  res.json(rows[0]);
});

export default router;
