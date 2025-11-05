// server.js
import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// 💾 Almacenamiento temporal en memoria (si querés persistirlo luego se puede usar JSON o base de datos)
let datos = [];

// ===========================
// POST /api/data
// (ESP32 -> API)
// ===========================
app.post("/api/data", (req, res) => {
  const body = req.body || {};

  // Validar que tenga los campos esperados
  if (
    typeof body.temperatura === "undefined" ||
    typeof body.humedad === "undefined" ||
    typeof body.gas === "undefined" ||
    typeof body.movimiento === "undefined"
  ) {
    return res.status(400).json({ error: "Faltan datos del sensor" });
  }

  const nuevoDato = {
    temperatura: body.temperatura,
    humedad: body.humedad,
    gas: body.gas,
    movimiento: body.movimiento,
    timestamp: new Date().toISOString(),
  };

  // Guardar hasta los últimos 50 registros
  datos.push(nuevoDato);
  if (datos.length > 50) datos.shift();

  console.log("📡 Nuevo dato recibido:", nuevoDato);

  return res.status(200).json({ ok: true, recibido: nuevoDato });
});

// ===========================
// GET /api/data
// (WEB -> API)
// ===========================
app.get("/api/data", (req, res) => {
  res.json(datos);
});

// ===========================
app.listen(PORT, () => {
  console.log(`🚀 API corriendo en http://localhost:${PORT}`);
});
