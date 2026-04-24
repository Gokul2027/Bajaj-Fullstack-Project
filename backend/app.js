const cors = require('cors');
const express = require('express');

const bfhlRouter = require('./routes/bfhl');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/bfhl', bfhlRouter);

app.use((err, _req, res, _next) => {
  const message = err instanceof Error ? err.message : 'Unexpected server error.';
  res.status(500).json({ error: message });
});

module.exports = app;

