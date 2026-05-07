import { Router } from "express";
import { z } from "zod";
import { query } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

const bookingSchema = z.object({
  listing_id: z.string().uuid(),
  date_from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  date_to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  note: z.string().optional(),
});

// GET /api/bookings  – my bookings (as borrower or owner)
router.get("/", requireAuth, async (req, res) => {
  const { rows } = await query(
    `SELECT b.*, l.title, l.emoji, l.category,
            u.name AS borrower_name, o.name AS owner_name
     FROM bookings b
     JOIN listings l ON l.id = b.listing_id
     JOIN users u ON u.id = b.borrower_id
     JOIN users o ON o.id = l.user_id
     WHERE b.borrower_id = $1 OR l.user_id = $1
     ORDER BY b.created_at DESC`,
    [req.user.id]
  );
  res.json(rows);
});

// POST /api/bookings
router.post("/", requireAuth, async (req, res) => {
  const parsed = bookingSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

  const { listing_id, date_from, date_to, note } = parsed.data;
  if (date_to <= date_from) return res.status(400).json({ error: "Sluttdato må være etter startdato" });

  const { rows: listing } = await query("SELECT * FROM listings WHERE id=$1 AND available=TRUE", [listing_id]);
  if (!listing.length) return res.status(404).json({ error: "Listing ikke funnet eller ikke tilgjengelig" });
  if (listing[0].user_id === req.user.id) return res.status(400).json({ error: "Du kan ikke booke din egen ting" });

  const { rows: conflicts } = await query(
    `SELECT id FROM bookings WHERE listing_id=$1 AND status IN ('pending','approved')
     AND NOT (date_to < $2 OR date_from > $3)`,
    [listing_id, date_from, date_to]
  );
  if (conflicts.length) return res.status(409).json({ error: "Allerede booket i denne perioden" });

  const { rows } = await query(
    `INSERT INTO bookings (listing_id, borrower_id, date_from, date_to, note)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [listing_id, req.user.id, date_from, date_to, note]
  );
  res.status(201).json(rows[0]);
});

// PATCH /api/bookings/:id/status  { status: approved | rejected | returned }
router.patch("/:id/status", requireAuth, async (req, res) => {
  const { status } = req.body;
  const allowed = ["approved", "rejected", "returned"];
  if (!allowed.includes(status)) return res.status(400).json({ error: "Ugyldig status" });

  const { rows } = await query(
    `SELECT b.*, l.user_id AS owner_id FROM bookings b
     JOIN listings l ON l.id = b.listing_id WHERE b.id=$1`,
    [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ error: "Ikke funnet" });

  const booking = rows[0];
  const isOwner = booking.owner_id === req.user.id;
  const isBorrower = booking.borrower_id === req.user.id;

  if (["approved", "rejected"].includes(status) && !isOwner) return res.status(403).json({ error: "Kun eier kan godkjenne/avslå" });
  if (status === "returned" && !isBorrower && !isOwner) return res.status(403).json({ error: "Ingen tilgang" });

  const { rows: updated } = await query(
    "UPDATE bookings SET status=$1 WHERE id=$2 RETURNING *",
    [status, req.params.id]
  );
  res.json(updated[0]);
});

export default router;
