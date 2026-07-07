const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from my trivial app');
});

app.get('/health', (req, res) => {
  res.status(500).send('BROKEN');
});

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
