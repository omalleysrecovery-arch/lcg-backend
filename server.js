// Simple backend template
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pkg from "pg";

dotenv.config();
const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Home route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// Example certificate lookup route
app.get("/api/cert/:number", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM certificates WHERE cert_number = $1",
      [req.params.number]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ error: "Certificate not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
