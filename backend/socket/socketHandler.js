const User = require('../models/User');
const Message = require('../models/Message');
const { createTeam } = require('../controllers/teamController');

const socketHandler = (io) => {
    io.on('connection', (socket) => {
        console.log('New client connected:', socket.id);

        socket.on('setup', async (userId) => {
            socket.join(userId);
            await User.findByIdAndUpdate(userId, { isOnline: true });
            socket.broadcast.emit('user_online', userId);
            console.log('User setup:', userId);
        });

        socket.on('join_chat', (room) => {
            socket.join(room);
            console.log('User joined room:', room);
        });

        socket.on('new_message', async (messageData) => {
            const { teamId, senderId, message } = messageData;

            const newMessage = await Message.create({
                teamId,
                senderId,
                message
            });

            const populatedMessage = await Message.findById(newMessage._id).populate('senderId', 'name');

            io.in(teamId).emit('message_received', populatedMessage);
        });

        socket.on('swipe_right', async ({ swiperId, targetId }) => {
            // Logic for checking mutual match and notifying
            // This is simplified; real logic would check DB
            // But we can trigger matching notification here if detected in controller
        });

        socket.on('disconnect', async () => {
            // Note: Finding user by socket ID would require a mapping or storing userId on socket
            console.log('Client disconnected');
        });
    });
};

module.exports = socketHandler;
