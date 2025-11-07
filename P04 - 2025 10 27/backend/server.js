// 1. Impor semua library yang dibutuhkan
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

// 2. Inisialisasi aplikasi express
const app = express();

// 3. Gunakan middleware
app.use(cors());
app.use(bodyParser.json());

// 4. Konfigurasi koneksi ke Database MySQL
const db = mysql.createConnection({
    host: 'localhost',
    port: 3306, // Port default MySQL, sesuaikan jika beda
    user: "root",
    password: "", // Isi dengan password database kamu jika ada
    database: "praktikum_web",
});

// 5. Lakukan koneksi ke database
db.connect((err) => {
    if (err) {
        console.error('Error saat menyambung ke MySQL:', err);
        return;
    }
    console.log("Berhasil terhubung ke database MySQL!");
});

// --- ROUTES API ---

// GET: Mengambil semua data students
app.get("/students", (req, res) => {
    const sql = "SELECT * FROM students";
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

// POST: Menambah data student baru
app.post("/students", (req, res) => {
    const { nim, name } = req.body;

    if (!nim || !name) {
        return res.status(400).json({ error: "NIM dan Nama wajib diisi" });
    }

    const sql = "INSERT INTO students (nim, name) VALUES (?, ?)";
    db.query(sql, [nim, name], (err, results) => {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({ error: "Database error", details: err.message });
        }
        res.status(201).json({ id: results.insertId, nim, name });
    });
});

// PUT: Mengupdate data student berdasarkan ID
app.put("/students/:id", (req, res) => {
    const { id } = req.params;
    const { nim, name } = req.body;

    if (!nim || !name) {
        return res.status(400).json({ error: "NIM dan Nama wajib diisi" });
    }

    const sql = "UPDATE students SET nim = ?, name = ? WHERE id = ?";
    db.query(sql, [nim, name, id], (err) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: "Data berhasil diupdate", id, nim, name });
    });
});

// DELETE: Menghapus data student berdasarkan ID
app.delete("/students/:id", (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [id], (err) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json({ message: "Data berhasil dihapus" });
    });
});


// 6. Jalankan server
const PORT = 5003;
app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});