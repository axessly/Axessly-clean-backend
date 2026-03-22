const express = require('express');
const healthRouter = require('./routes/health');
const usersRouter = require('./routes/users');
const backofficeRouter = require('./routes/backoffice');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/health', healthRouter);
app.use('/api/users', usersRouter);
app.use('/api/backoffice', backofficeRouter);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Axessly API server running on port ${PORT}`);
});
