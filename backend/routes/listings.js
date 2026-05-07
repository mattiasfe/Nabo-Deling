import { Router } from "express";
import { z } from "zod";
import { query } from "../db.js";
import { requireAuth, optionalAuth } from "../middleware/auth.js";

const router = Router();

const listingSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  emoji: z.string().default("🔨"),
  category: z.enum(["Verktøy", "Hage", "Transport", "Sport", "Kjøkken", "Tjenester"]),
  price_per_day: z.number().int().min(0).default(0),
});

// GET /api/listings  ?category=&q=&limit=&offset=
router.get("/", optionalAuth, async (req, res) => {
  const { category, q, limit = 20, offset = 0 } = req.query;

  let sql = `
    SELECT l.*, u.name AS owner_name, u.location AS owner_location,
           COALESCE(
             (SELECT COUNT(*) FROM bookings b WHERE b.listing_id = l.id AND b.status = 'returned'), 0
           ) AS total_loans
    FROM listings l
    JOIN users u ON u.id = l.user_id
    WHERE l.available = TRUE
  `;
  const params = [];

  if (category) {
    params.push(category);
    sql += ` AND l.category = $${params.length}`;
  }
  if (q) {
    params.push(`%${q}%`);
    sql += ` AND (l.title ILIKE $${params.length} OR l.category ILIKE $${params.length})`;
  }

  sql += ` ORDER BY l.created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
  params.push(limit, offset);

  const { rows } = await query(sql, params);
  res.json(rows);
});

// GET /api/listings/mine  (auth)
router.get("/mine", requireAuth, async (req, res) => {
  const { rows } = await query(
    `SELECT l.*,
       COALESCE((SELECT COUNT(*) FROM bookings b WHERE b.listing_id = l.id AND b.status='returned'),0) AS total_loans,
       (SELECT b.borrower_id FROM bookings b WHERE b.listing_id = l.id AND b.status = 'approved' LIMIT 1) IS NOT NULL AS is_lent
     FROM listings l WHERE l.user_id = $1 ORDER BY l.created_at DESC`,
    [req.user.id]
  );
  res.json(rows);
});

// GET /api/listings/:id
router.get("/:id", async (req, res) => {
  const { rows } = await query(
    `SELECT l.*, u.name AS owner_name, u.location AS owner_location
     FROM listings l JOIN users u ON u.id = l.user_id WHERE l.id = $1`,
    [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ error: "Ikke funnet" });
  res.json(rows[0]);
});

// POST /api/listings
router.post("/", requireAuth, async (req, res) => {
  const parsed = listingSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

  const { title, description, emoji, category, price_per_day } = parsed.data;
  const { rows } = await query(
    `INSERT INTO listings (user_id, title, description, emoji, category, price_per_day)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
    [req.user.id, title, description, emoji, category, price_per_day]
  );
  res.status(201).json(rows[0]);
});

// PATCH /api/listings/:id
router.patch("/:id", requireAuth, async (req, res) => {
  const { rows: existing } = await query("SELECT * FROM listings WHERE id=$1", [req.params.id]);
  if (!existing.length) return res.status(404).json({ error: "Ikke funnet" });
  if (existing[0].user_id !== req.user.id) return res.status(403).json({ error: "Ikke din listing" });

  const allowed = ["title", "description", "emoji", "category", "price_per_day", "available"];
  const updates = Object.fromEntries(Object.entries(req.body).filter(([k]) => allowed.includes(k)));
  if (!Object.keys(updates).length) return res.status(400).json({ error: "Ingenting å oppdatere" });

  const keys = Object.keys(updates);
  const values = Object.values(updates);
  const set = keys.map((k, i) => `${k} = $${i + 2}`).join(", ");
  const { rows } = await query(`UPDATE listings SET ${set} WHERE id = $1 RETURNING *`, [req.params.id, ...values]);
  res.json(rows[0]);
});

// DELETE /api/listings/:id
router.delete("/:id", requireAuth, async (req, res) => {
  const { rows } = await query("SELECT user_id FROM listings WHERE id=$1", [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: "Ikke funnet" });
  if (rows[0].user_id !== req.user.id) return res.status(403).json({ error: "Ikke din listing" });
  await query("DELETE FROM listings WHERE id=$1", [req.params.id]);
  res.status(204).end();
});

export default router;
