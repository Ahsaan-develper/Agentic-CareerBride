from fastapi import WebSocket

class ConnectionManager:
    def __init__(self):
        # Store active user connections like:
        # { 1: [ws1, ws2], 2: [ws3] }
        self.active_connections = {}

    async def connect(self, user_id: int, websocket: WebSocket):
        """Add user to active connections"""
        await websocket.accept()

        # If user has no connections yet, create empty list
        if user_id not in self.active_connections:
            self.active_connections[user_id] = []

        # Add websocket to that user's list
        self.active_connections[user_id].append(websocket)

    def disconnect(self, user_id: int, websocket: WebSocket):
        """Remove websocket connection of the user"""
        if user_id in self.active_connections:
            self.active_connections[user_id].remove(websocket)

            # Clean up if no connection left
            if len(self.active_connections[user_id]) == 0:
                del self.active_connections[user_id]

    async def send_to_user(self, user_id: int, message: dict):
        """Send message to all active connections of a user"""
        if user_id in self.active_connections:
            for ws in self.active_connections[user_id]:
                await ws.send_json(message)

# Create one global manager object
manager = ConnectionManager()
