/**
 * In Memory Store for Rate Limiter API
 * This module provides a simple in-memory store to keep track of request counts for different clients.
 * It uses a JavaScript object to store the counts and timestamps for each client.
 * 
 * Author: Vinod. BC
 * Date: 2024-06-01
 */

const clients = {};


function registerClient(clientId, limitPerMinute) {
    if (!clients[clientId]) {
        clients[clientId] = {
            limitPerMinute: limitPerMinute,
            requests: []
        };
    }
}

function getClient(clientId) {
    return clients[clientId] || null;
}

function recordRequest(clientId) {
    clients[clientId].requests.push(Date.now());
}

function pruneOldRequests(clientId) {
    const oneMinuteAgo = Date.now() - 60000;
    clients[clientId].requests = clients[clientId].requests.filter(timestamp => timestamp > oneMinuteAgo);
}


module.exports = {
    registerClient,
    getClient,
    recordRequest,
    pruneOldRequests
};

