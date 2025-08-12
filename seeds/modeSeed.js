const pool = require('../config/db');

async function seed() {
  try {
    // Buat tabel kalau belum ada
    await pool.query(`
      CREATE TABLE IF NOT EXISTS mode_setting (
        id INT PRIMARY KEY AUTO_INCREMENT,
        mode VARCHAR(20) NOT NULL
      )
    `);

    // Cek data sudah ada belum
    const [rows] = await pool.query('SELECT COUNT(*) AS count FROM mode_setting');
    if (rows[0].count === 0) {
      // Insert data default
      await pool.query('INSERT INTO mode_setting (mode) VALUES (?)', ['manual']);
      console.log('Seed data berhasil dimasukkan');
    } else {
      console.log('Data sudah ada, tidak perlu seed');
    }
  } catch (error) {
    console.error('Seed error:', error);
  } finally {
    await pool.end();
  }
}

seed();
