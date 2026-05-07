import { Router } from "express";
import { query } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// GET /api/messages/conversations  – one row per conversation partner
router.get("/conversations", requireAuth, async (req, res) => {
  const { rows } = await query(
    `SELECT DISTINCT ON (partner_id)
       CASE WHEN m.from_id = $1 THEN m.to_id ELSE m.from_id END AS partner_id,
       u.name AS partner_name,
       m.body AS last_message,
       m.created_at,
       m.read
     FROM messages m
     JOIN users u ON u.id = CASE WHEN m.from_id=$1 THEN m.to_id ELSE m.from_id END
     WHERE m.from_id = $1 OR m.to_id = $1
     ORDER BY partner_id, m.created_at DESC`,
    [req.user.id]
  );
  res.json(rows);
});

// GET /api/messages/:partnerId
router.get("/:partnerId", requireAuth, async (req, res) => {
  await query(
    "UPDATE messages SET read=TRUE WHERE to_id=$1 AND from_id=$2 AND read=FALSE",
    [req.user.id, req.params.partnerId]
  );
  const { rows } = await query(
    `SELECT m.*, u.name AS from_name FROM messages m
     JOIN users u ON u.id = m.from_id
     WHERE (m.from_id=$1 AND m.to_id=$2) OR (m.from_id=$2 AND m.to_id=$1)
     ORDER BY m.created_at ASC`,
    [req.user.id, req.params.partnerId]
  );
  res.json(rows);
});

// POST /api/messages
router.post("/", requireAuth, async (req, res) => {
  const { to_id, body, booking_id } = req.body;
  if (!to_id || !body?.trim()) return res.status(400).json({ error: "Mangler mottaker eller melding" });
  if (to_id === req.user.id) return res.status(400).json({ error: "Kan ikke sende melding til deg selv" });

  const { rows } = await query(
    "INSERT INTO messages (from_id, to_id, body, booking_id) VALUES ($1,$2,$3,$4) RETURNING *",
    [req.user.id, to_id, body.trim(), booking_id ?? null]
  );
  res.status(201).json(rows[0]);
});

export default router;
