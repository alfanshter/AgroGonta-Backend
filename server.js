const express = require('express');
const app = express();

const modeRoutes = require('./routes/modeRoutes');

app.use(express.json());  // untuk parsing JSON body

app.use('/api', modeRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});