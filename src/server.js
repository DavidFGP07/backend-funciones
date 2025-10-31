const express = require("express");
const cors = require("cors");

const taller1Routes = require("./routes/taller1.routes");
const taller2Routes = require("./routes/taller2.routes");
const taller3Routes = require("./routes/taller3.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    ok: true,
    message: "API de Talleres activa",
    docs: {
      taller1: ["/taller1/convertir-temperatura", "/taller1/resolvedor", "/taller1/paridad/:n", "/taller1/peorparidad/:n"],
      taller2: ["/taller2/find-max", "/taller2/includes", "/taller2/sum", "/taller2/missing-numbers"],
      taller3: ["/taller3/desglosar-string", "/taller3/two-sum", "/taller3/romano/:str", "/taller3/descomposicion"]
    }
  });
});

app.use("/taller1", taller1Routes);
app.use("/taller2", taller2Routes);
app.use("/taller3", taller3Routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor listo en http://localhost:${PORT}`));