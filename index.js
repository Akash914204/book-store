const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Import users routes
const userRoutes = require('./routes/users');
app.use('/users', userRoutes); // <-- /users prefix

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
