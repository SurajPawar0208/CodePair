const User = require('../models/User');
const Match = require('../models/Match');

// Calculate Match Score between two users
const calculateMatchScore = (user1, user2) => {
    let score = 0;

    // 1. Skill overlap = 50%
    const skills1 = user1.skills || [];
    const skills2 = user2.skills || [];
    const commonSkills = skills1.filter(skill => skills2.includes(skill));
    const totalUniqueSkills = new Set([...skills1, ...skills2]).size;

    const skillScore = totalUniqueSkills > 0 ? (commonSkills.length / totalUniqueSkills) * 50 : 0;
    score += skillScore;

    // 2. Same contest = 30%
    if (user1.preferredContest === user2.preferredContest) {
        score += 30;
    }

    // 3. Both online = 20%
    if (user1.isOnline && user2.isOnline) {
        score += 20;
    }

    return Math.round(score);
};

// @desc    Get potential matches for current user
// @route   GET /api/matches/explore
// @access  Private
exports.exploreMatches = async (req, res) => {
    try {
        const currentUser = await User.findById(req.user._id);

        // Find all users who are not the current user and not already in a team
        const users = await User.find({
            _id: { $ne: currentUser._id },
            currentTeamId: null
        });

        const matches = users.map(user => {
            const score = calculateMatchScore(currentUser, user);
            return {
                _id: user._id,
                name: user.name,
                skills: user.skills,
                preferredContest: user.preferredContest,
                isOnline: user.isOnline,
                matchScore: score
            };
        }).sort((a, b) => b.matchScore - a.matchScore);

        res.json(matches);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Swipe right/left on a user
// @route   POST /api/matches/swipe
// @access  Private
exports.swipe = async (req, res) => {
    const { targetUserId, direction } = req.body; // direction: 'right' or 'left'

    try {
        if (direction === 'left') {
            return res.json({ message: 'Passed' });
        }

        // Check if target user already swiped right on current user
        const existingMatch = await Match.findOne({
            user1: targetUserId,
            user2: req.user._id,
            status: 'pending'
        });

        if (existingMatch) {
            // It's a match!
            existingMatch.status = 'accepted';
            await existingMatch.save();

            // Create team
            const { createTeam } = require('./teamController');
            const team = await createTeam(targetUserId, req.user._id, req.user.preferredContest);

            return res.json({ message: 'MATCH!', isMatch: true, match: existingMatch, teamId: team._id });
        }

        // Create a new pending match
        const targetUser = await User.findById(targetUserId);
        const score = calculateMatchScore(req.user, targetUser);

        const match = await Match.create({
            user1: req.user._id,
            user2: targetUserId,
            matchScore: score,
            contest: req.user.preferredContest,
            status: 'pending'
        });

        res.json({ message: 'Swiped right', isMatch: false, match });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
