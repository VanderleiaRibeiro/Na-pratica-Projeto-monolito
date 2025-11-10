const express = require("express");
require("dotenv").config();
const bodyParser = require("body-parser");
const requestId = require("./shared/requestId");
const logger = require("./shared/logger");
const metrics = require("./shared/metrics");
const productRoutes = require("./modules/catalogo/api/productRoutes");
const pool = require("./shared/db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(requestId);

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok" });
  } catch (err) {
    res.status(500).json({ status: "error" });
  }
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", metrics.register.contentType);
  res.end(await metrics.register.metrics());
});

app.use("/v1/catalogo/produtos", productRoutes);

app.use((err, req, res, next) => {
  logger.error({ err: err.message, requestId: req.requestId });
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => logger.info(`Server running on port ${PORT}`));
