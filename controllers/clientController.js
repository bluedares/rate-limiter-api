/**
 * Controller for handling client-related operations in the Rate Limiter API service.
 * This module defines functions to register clients and check their request limits.
 * It interacts with the in-memory store to manage client data and enforce rate limits.
 * 
 * Author: Vinod. BC
 * Date: 2024-06-01
 */

const store = require('../store/rateLimiterStore');

// POST /clients - Register a new client with a specified rate limit
function registerClient(req, res) {

    const { clientId, limitPerMinute } = req.body;

    if (!clientId || !limitPerMinute) {
        return res.status(400).json({ error: 'clientId and limitPerMinute are required' });
    }
    if (typeof limitPerMinute !== 'number' || limitPerMinute <= 0) {
        return res.status(400).json({ error: 'limitPerMinute must be a positive number' });
    }

    store.registerClient(clientId, limitPerMinute);

    return res.status(201).json({ message: 'Client registered successfully',
        clientId, 
        limitPerMinute
     });
}


// Function to check if a client is allowed to make a request based on their rate limit
function checkAllow(req, res) {
    const clientId = req.params.clientId;

    const client = store.getClient(clientId);
    if (!client) {
        return res.status(404).json({ error: 'Client not found. Please register the client first.' });
    }

    //Sliding Window Logic to Remove Old Requests
    store.pruneOldRequests(clientId);
    const currentCount = client.requests.length;

    if (currentCount >= client.limitPerMinute) {
        return res.status(429).json({ allowed: false, message: 'Rate limit exceeded. Try again later.' });
    }

    //Under Limit, Record the Request
    store.recordRequest(clientId);
    return res.status(200).json({ allowed: true, message: 'Request allowed' });
}

module.exports = {
    registerClient,
    checkAllow
};
