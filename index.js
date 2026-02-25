/**
 * Entry point for the Rate Limiter API application.
 * This file sets up the Express server and defines the main route.
 * It listens on port 3000 and responds with a message when the root URL is accessed.
 * 
 * Author: Vinod. BC
 * Date: 2024-06-01
 *
 */


const express = require('express');
const clientRoutes = require('./routes/clients');
const app = express();

app.use(express.json());

// Health Check
app.get('/', (req, res) => {
  res.send('Rate Limiter Api is Running !');
});

// Routes
app.use('/', clientRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server Running at port : ${PORT}`);
});

