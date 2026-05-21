export const setupWebSocket = (wss) => {
  const clients = new Map();

  wss.on('connection', (ws, req) => {
    const token = req.headers['sec-websocket-protocol'];
    
    if (!token) {
      ws.close(1008, 'Token required');
      return;
    }

    // Store client connection
    clients.set(ws, { token });

    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message);
        // Handle incoming messages if needed
      } catch (error) {
        console.error('WebSocket message error:', error);
      }
    });

    ws.on('close', () => {
      clients.delete(ws);
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
      clients.delete(ws);
    });
  });

  // Function to broadcast notifications
  wss.broadcast = (notification) => {
    const data = JSON.stringify({
      type: 'notification',
      payload: notification,
    });

    wss.clients.forEach((client) => {
      if (client.readyState === 1) { // WebSocket.OPEN
        client.send(data);
      }
    });
  };

  return wss;
};
