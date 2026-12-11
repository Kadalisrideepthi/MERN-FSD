
const Meeting = require("../models/meetingSchema");
const User = require("../models/userSchema");

exports.createMeeting = async (data, userId) => {
    if (new Date(data.startTime) >= new Date(data.endTime)) {
        throw new Error("End time must be after start time");
    }

    return await Meeting.create({
        title: data.title,
        description: data.description,
        startTime: data.startTime,
        endTime: data.endTime,
        organizer: userId,
        participants: []
    });
};

exports.getMeetings = async (user) => {
    if (user.role === "ORGANIZER") {
        return Meeting.find({ organizer: user.id })
            .populate("participants", "name email");
    }

    return Meeting.find({ participants: user.id })
        .populate("organizer", "name email");
};

exports.assignParticipant = async (meetingId, participantId) => {
    const meeting = await Meeting.findById(meetingId);

    if (!meeting) throw new Error("Meeting not found");

    const participant = await User.findById(participantId);

    if (!participant || participant.role !== "PARTICIPANT") {
        throw new Error("Invalid participant");
    }

    const conflict = await Meeting.findOne({
        participants: participantId,
        startTime: { $lt: meeting.endTime },
        endTime: { $gt: meeting.startTime }
    });

    if (conflict) {
        throw new Error("Participant has an overlapping meeting");
    }

    if (meeting.participants.includes(participantId)) {
        throw new Error("Participant already assigned");
    }

    meeting.participants.push(participantId);
    await meeting.save();

    return meeting;
};
