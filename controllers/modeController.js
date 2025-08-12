// controllers/modeController.js
const { getMode, setMode } = require('../models/modeModel');

const fetchMode = async (req, res) => {
  try {
    const mode = await getMode();
    if (!mode) {
      return res.status(404).json({ status: 'error', message: 'Mode not found' });
    }
    res.json({ status: 'success', mode });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const postMode = async (req, res) => {
  try {
    const { mode } = req.body;
    if (!mode) {
      return res.status(400).json({ status: 'error', message: 'Mode is required' });
    }

    const updated = await setMode(mode.toLowerCase());
    if (!updated) {
      return res.status(400).json({ status: 'error', message: 'Invalid mode. Use "manual" or "otomatis".' });
    }

    res.json({ status: 'success', message: `Mode updated to ${mode}` });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

module.exports = { fetchMode, postMode };
