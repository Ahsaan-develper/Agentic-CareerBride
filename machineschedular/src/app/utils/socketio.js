let websocket;
let queue = [];

export function connectWebSocket(userId, onMessage) {
  websocket = new WebSocket(`ws://127.0.0.1:8000/message/ws/${userId}`);

  websocket.onopen = () => {
    console.log("WS open");
    // send queued messages
    queue.forEach((msg) => websocket.send(JSON.stringify(msg)));
    queue = [];
  };

  websocket.onmessage = (event) => {
    onMessage(JSON.parse(event.data));
   

  };

  websocket.onclose = () => {
    console.log("WS closed");
  };

  websocket.onerror = (err) => {
    console.error("WS error:", err);
  };
}

export function sendWSMessage(senderId, receiverId, text, conversationId) {
  const msg = { senderId, receiverId, text, conversationId };

  if (!websocket || websocket.readyState !== WebSocket.OPEN) {
    console.log("WS not open yet, queuing message");
    queue.push(msg);
    return;
  }

  websocket.send(JSON.stringify(msg));
}

export function closeWS() {
  if (websocket) {
    websocket.close();
    websocket = null;
  }
  queue = [];
}
