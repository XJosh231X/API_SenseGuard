// server.js
import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const DATA_FILE = "data.json";

// Si ya existe un archivo, cargar los últimos datos
let ultimaLectura = {};
if (fs.existsSync(DATA_FILE)) {
  try {
    ultimaLectura = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch (err) {
    console.error("⚠️ Error al leer data.json:", err);
  }
}

// ---------- POST: el ESP32 envía los datos ----------
app.post("/api/data", (req, res) => {
  const body = req.body || {};
  ultimaLectura = { ...body, timestamp: new Date().toISOString() };

  fs.writeFile(DATA_FILE, JSON.stringify(ultimaLectura, null, 2), (err) => {
    if (err) {
      console.error("❌ Error guardando data.json:", err);
      return res.status(500).json({ ok: false, error: err.message });
    }
    console.log("📡 Nuevo dato recibido:", ultimaLectura);
    res.status(200).json({ ok: true, recibido: ultimaLectura });
  });
});

// ---------- GET: el dashboard web pide los datos ----------
app.get("/api/data", (req, res) => {
  res.json(ultimaLectura);
});

// ---------- Servidor online ----------
app.listen(PORT, () => {
  console.log(`🚀 API SenseGuard corriendo en puerto ${PORT}`);
});
