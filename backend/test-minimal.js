const express = require('express');
const app = express();
const PORT = 5001;

// Test basic route
app.get('/test', (req, res) => {
  res.json({ message: 'Test route working!' });
});

// Test parameterized route
app.get('/user/:id', (req, res) => {
  res.json({ userId: req.params.id });
});

app.listen(PORT, () => {
  console.log(`✅ Minimal test server running on port ${PORT}`);
  console.log(`🔗 Test URL: http://localhost:${PORT}/test`);
  console.log(`🔗 Parameter test: http://localhost:${PORT}/user/123`);
});
