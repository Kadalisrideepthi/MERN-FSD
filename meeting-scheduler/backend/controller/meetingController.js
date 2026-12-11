
const meetingServices = require("../service/meetingServices");

exports.createMeeting = async (req, res) => {
    try {
        const meeting = await meetingServices.createMeeting(
            req.body,
            req.user.id
        );

        res.status(201).json({
            message: "Meeting created successfully",
            meeting
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

exports.getMeetings = async (req, res) => {
    try {
        const meetings = await meetingServices.getMeetings(req.user);

        res.status(200).json({
            meetings
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


exports.assignParticipant = async (req, res) => {
    try {
        const meeting = await meetingServices.assignParticipant(
            req.params.id,
            req.body.participantId
        );

        res.status(200).json({
            message: "Participant assigned successfully",
            meeting
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};
