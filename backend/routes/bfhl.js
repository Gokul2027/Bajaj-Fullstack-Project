const express = require('express');

const { processBfhlRequest } = require('../logic/processBfhl');

const router = express.Router();

router.post('/', (req, res) => {
  if (!req.body || !Array.isArray(req.body.data)) {
    return res.status(400).json({
      error: 'Request body must include a data array.'
    });
  }

  const payload = processBfhlRequest(req.body.data);
  return res.json(payload);
});

module.exports = router;

