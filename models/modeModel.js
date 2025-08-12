const pool = require('../config/db');

async function getMode() {
    const [rows] = await pool.query('SELECT mode FROM mode_setting WHERE id = 1');
    if (rows.length > 0) {
      return rows[0].mode;
    }
    return null;
  }
  async function setMode(newMode) {
    if (newMode !== 'manual' && newMode !== 'otomatis') {
      return false;
    }
  
    const [result] = await pool.query('UPDATE mode_setting SET mode = ? WHERE id = 1', [newMode]);
    return result.affectedRows > 0;
  }
  
  module.exports = { getMode, setMode };