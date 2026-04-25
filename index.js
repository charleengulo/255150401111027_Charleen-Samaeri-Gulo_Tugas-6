const express = require('express');
const app = express();
const db = require('./db');

app.use(express.json());

// GET untuk ambil data
app.get('/mahasiswa', (req, res) => {
  db.query('SELECT * FROM mahasiswa', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// POST untuk tambah data
app.post('/mahasiswa', (req, res) => {
  const { nama, nim } = req.body;

  const sql = 'INSERT INTO mahasiswa (NAMA, NIM) VALUES (?, ?)';  db.query(sql, [nama, nim], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Data berhasil ditambahkan' });
  });
});

app.listen(3000, () => {
  console.log('Server jalan di http://localhost:3000');
});