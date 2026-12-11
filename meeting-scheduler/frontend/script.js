
const API = "http://localhost:5000/api";

let token = "";
let currentUser = null;

async function register() {
    try {
        const response = await fetch(`${API}/users/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: document.getElementById("name").value,
                email: document.getElementById("email").value,
                password: document.getElementById("password").value,
                role: document.getElementById("role").value
            })
        });

        const data = await response.json();
        document.getElementById("message").innerText = data.message;
    } catch {
        document.getElementById("message").innerText = "Server connection failed";
    }
}

async function login() {
    try {
        const response = await fetch(`${API}/users/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: document.getElementById("email").value,
                password: document.getElementById("password").value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            document.getElementById("message").innerText = data.message;
            return;
        }

        token = data.token;
        currentUser = data.user;

        document.getElementById("auth").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
        document.getElementById("welcome").innerText =
            "Welcome " + currentUser.name + " (" + currentUser.role + ")";

        document.getElementById("createMeeting").style.display =
            currentUser.role === "ORGANIZER" ? "block" : "none";

        loadMeetings();
    } catch {
        document.getElementById("message").innerText = "Server connection failed";
    }
}

async function createMeeting() {
    try {
        const response = await fetch(`${API}/meetings`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                title: document.getElementById("title").value,
                description: document.getElementById("description").value,
                startTime: document.getElementById("startTime").value,
                endTime: document.getElementById("endTime").value
            })
        });

        const data = await response.json();
        alert(data.message);

        if (response.ok) loadMeetings();
    } catch {
        alert("Server connection failed");
    }
}

async function loadMeetings() {
    try {
        const response = await fetch(`${API}/meetings`, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const data = await response.json();
        const container = document.getElementById("meetings");
        container.innerHTML = "";

        data.meetings.forEach(meeting => {
            const div = document.createElement("div");
            div.className = "meeting";

            div.innerHTML = `
                <h3>${meeting.title}</h3>
                <p>${meeting.description || ""}</p>
                <p>Start: ${new Date(meeting.startTime).toLocaleString()}</p>
                <p>End: ${new Date(meeting.endTime).toLocaleString()}</p>
            `;

            container.appendChild(div);
        });
    } catch {
        alert("Could not load meetings");
    }
}

function logout() {
    token = "";
    currentUser = null;
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("auth").style.display = "block";
}

async function assignParticipant() {
    try {
        const meetingId = document.getElementById("meetingId").value;
        const participantId = document.getElementById("participantId").value;

        const response = await fetch(`${API}/meetings/${meetingId}/participants`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                participantId: participantId
            })
        });

        const data = await response.json();

        document.getElementById("assignMessage").innerText = data.message;

        if (response.ok) {
            loadMeetings();
        }
    } catch {
        document.getElementById("assignMessage").innerText =
            "Server connection failed";
    }
}