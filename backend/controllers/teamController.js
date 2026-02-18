const Team = require('../models/User'); // Error in prompt, User model should handle currentTeamId
const User = require('../models/User');
const TeamModel = require('../models/Team');

// @desc    Get team details
// @route   GET /api/teams/:id
// @access  Private
exports.getTeam = async (req, res) => {
    try {
        const team = await TeamModel.findById(req.params.id).populate('members', 'name email skills isOnline');
        if (!team) return res.status(404).json({ message: 'Team not found' });
        res.json(team);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a team (Internal use usually after match)
exports.createTeam = async (user1Id, user2Id, contestName) => {
    const teamCode = Math.random().toString(36).substring(2, 8).toUpperCase();

    const team = await TeamModel.create({
        members: [user1Id, user2Id],
        contestName,
        teamCode
    });

    await User.updateMany(
        { _id: { $in: [user1Id, user2Id] } },
        { currentTeamId: team._id }
    );

    return team;
};
