const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk parsing JSON dan URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files dari folder public
app.use(express.static(path.join(__dirname, '../public')));

// Route GET "/" - Menampilkan halaman index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/index.html'));
});

// Route GET "/about" - Contoh route tambahan
app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/about.html'));
});

// Route API contoh - GET /api/hello
app.get('/api/hello', (req, res) => {
  res.json({
    success: true,
    message: 'Hello from Express API!',
    timestamp: new Date().toISOString()
  });
});

// Route API contoh - POST /api/data
app.post('/api/data', (req, res) => {
  const { name, email } = req.body;
  res.json({
    success: true,
    message: 'Data received successfully!',
    data: { name, email }
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '../views/404.html'));
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error'
  });
});

// Untuk development lokal
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
}

// Export app untuk Vercel serverless
module.exports = app;
