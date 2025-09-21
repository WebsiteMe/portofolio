const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Route untuk homepage
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API Routes (opsional untuk form kontak)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API endpoint untuk form kontak
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    console.log('Pesan kontak diterima:', { name, email, message });
    
    res.json({
        success: true,
        message: 'Pesan Anda telah diterima! Terima kasih.'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).send(`
        <html>
            <head>
                <title>404 - Halaman Tidak Ditemukan</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        text-align: center;
                        padding: 50px;
                        background: #0d1117;
                        color: #e6edf3;
                    }
                    a {
                        color: #dc143c;
                        text-decoration: none;
                    }
                </style>
            </head>
            <body>
                <h1>404 - Halaman Tidak Ditemukan</h1>
                <p>Halaman yang Anda cari tidak ada.</p>
                <a href="/">← Kembali ke Portfolio</a>
            </body>
        </html>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Portfolio server berjalan di http://localhost:${PORT}`);
    console.log(`📁 Serving files dari direktori: ${path.join(__dirname, 'public')}`);
    console.log(`🌟 Tekan Ctrl+C untuk menghentikan server`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('👋 Server dihentikan');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('\n👋 Server dihentikan');
    process.exit(0);
});
