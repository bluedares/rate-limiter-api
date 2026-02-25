/**
 * Client route for the Rate Limiter API service.
 * This module defines the routes for client-related operations, including registering clients and checking their request limits.
 * It uses the Express router to handle HTTP requests and interacts with the client controller for business logic.
 * 
 * Author: Vinod. BC
 * Date: 2024-06-01
 */

const express = require('express');
const router = express.Router();
const {registerClient, checkAllow} = require('../controllers/clientController');

// Route to register a new client with a specified rate limit
router.post('/clients', registerClient);

// Route to check if a client is allowed to make a request based on their rate limit
router.get('/allow/:clientId', checkAllow);

module.exports = router;