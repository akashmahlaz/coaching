import { NextRequest } from 'next/server';
import { Server } from 'socket.io';
import { createServer } from 'http';

let io: Server;

// Initialize Socket.IO server
function initSocket() {
  if (!io) {
    const httpServer = createServer();
    io = new Server(httpServer, {
      cors: {
        origin: "*",
        methods: ["GET", "POST"]
      }
    });

    // Store room participants
    const rooms = new Map();

    io.on('connection', (socket) => {
      console.log('User connected:', socket.id);

      // Join room
      socket.on('join-room', (roomId, userId, userName) => {
        socket.join(roomId);
        
        // Add user to room
        if (!rooms.has(roomId)) {
          rooms.set(roomId, new Map());
        }
        rooms.get(roomId).set(userId, { socketId: socket.id, userName });

        // Notify others in room
        socket.to(roomId).emit('user-joined', userId, userName);
        
        // Send current participants to new user
        const roomEntries = Array.from(rooms.get(roomId).entries()) as [string, any][];
        const participants = roomEntries
          .filter(([id]) => id !== userId)
          .map(([id, data]) => ({ id, userName: data.userName }));
        
        socket.emit('room-participants', participants);
      });

      // WebRTC signaling
      socket.on('offer', (offer, targetUserId, roomId) => {
        const roomData = rooms.get(roomId);
        const targetUser = roomData ? Array.from(roomData.values()).find((user: any) => user.socketId === targetUserId) as any : null;
        
        if (targetUser && targetUser.socketId) {
          socket.to(targetUser.socketId).emit('offer', offer, socket.id);
        }
      });

      socket.on('answer', (answer, targetUserId) => {
        socket.to(targetUserId).emit('answer', answer, socket.id);
      });

      socket.on('ice-candidate', (candidate, targetUserId) => {
        socket.to(targetUserId).emit('ice-candidate', candidate, socket.id);
      });

      // Leave room
      socket.on('leave-room', (roomId, userId) => {
        socket.leave(roomId);
        
        if (rooms.has(roomId)) {
          rooms.get(roomId).delete(userId);
          if (rooms.get(roomId).size === 0) {
            rooms.delete(roomId);
          }
        }
        
        socket.to(roomId).emit('user-left', userId);
      });

      socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        
        // Remove from all rooms
        for (const [roomId, participants] of rooms.entries()) {
          for (const [userId, userData] of participants.entries()) {
            if (userData.socketId === socket.id) {
              participants.delete(userId);
              socket.to(roomId).emit('user-left', userId);
              
              if (participants.size === 0) {
                rooms.delete(roomId);
              }
              break;
            }
          }
        }
      });
    });

    httpServer.listen(3002, () => {
      console.log('Socket.IO server running on port 3002');
    });
  }
  
  return io;
}

export async function GET() {
  initSocket();
  return new Response('Socket.IO server initialized', { status: 200 });
}
