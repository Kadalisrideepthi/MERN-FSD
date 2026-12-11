
const Meeting = require("../models/meetingSchema");

exports.createMeeting = async (data, userId) => {
    if (new Date(data.startTime) >= new Date(data.endTime)) {
        throw new Error("End time must be after start time");
    }

    const meeting = await Meeting.create({
        title: data.title,
        description: data.description,
        startTime: data.startTime,
        endTime: data.endTime,
        organizer: userId,
        participants: []
    });

    return meeting;
};

exports.getMeetings = async (user) => {
    if (user.role === "ORGANIZER") {
        return Meeting.find({ organizer: user.id })
            .populate("participants", "name email");
    }

    return Meeting.find({ participants: user.id })
        .populate("organizer", "name email");
};
