
// Get saved complaints
function getComplaints() {
    return JSON.parse(localStorage.getItem("complaints") || "[]");
}

// Complaint Submission
const complaintForm = document.getElementById("complaintForm");

if (complaintForm) {

    complaintForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let category = document.getElementById("category").value;
        let description = document.getElementById("description").value.trim();

        // Generate Complaint ID
        let complaintID = "CMP" + Date.now();

        // Complaint Object
        let complaint = {
            id: complaintID,
            name: name,
            email: email,
            category: category,
            description: description,
            status: "Pending",
            date: new Date().toLocaleDateString()
        };

        // Save Complaint
        let complaints = getComplaints();

        complaints.push(complaint);

        localStorage.setItem("complaints", JSON.stringify(complaints));

        // Display Message
        document.getElementById("message").innerHTML =
            "Complaint Submitted Successfully!<br>Your Complaint ID: " + complaintID;

        complaintForm.reset();

    });
}

// Track Complaint Status
const trackForm = document.getElementById("trackForm");

if (trackForm) {

    trackForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let id = document.getElementById("complaintID").value.trim();

        let complaints = getComplaints();

        let complaint = complaints.find(item => item.id === id);

        let result = document.getElementById("result");

        if (complaint) {

            result.innerHTML = `
                <h3>Complaint Details</h3>
                <p><b>Complaint ID:</b> ${complaint.id}</p>
                <p><b>Name:</b> ${complaint.name}</p>
                <p><b>Category:</b> ${complaint.category}</p>
                <p><b>Description:</b> ${complaint.description}</p>
                <p><b>Date:</b> ${complaint.date}</p>
                <p><b>Status:</b> ${complaint.status}</p>
            `;

        } else {

            result.textContent = "Complaint ID Not Found!";

        }

    });
}
