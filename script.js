// Complaint Management System JavaScript

// Generate Complaint ID
function generateComplaintID() {
    return "CMP" + Math.floor(10000 + Math.random() * 90000);
}

// User Registration Validation
function registerUser() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (name === "" || email === "" || password === "") {
        alert("Please fill all the fields!");
    } else {
        alert("Registration Successful!");
    }
}

// User Login Validation
function loginUser() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please enter email and password!");
    } else {
        alert("Login Successful!");
    }
}

// Submit Complaint
function submitComplaint() {
    let title = document.getElementById("title").value;
    let description = document.getElementById("description").value;
    let category = document.getElementById("category").value;

    if (title === "" || description === "" || category === "") {
        alert("Please fill all complaint details!");
        return;
    }

    let complaintID = generateComplaintID();

    let complaint = {
        id: complaintID,
        title: title,
        description: description,
        category: category,
        status: "Pending"
    };

    localStorage.setItem(complaintID, JSON.stringify(complaint));

    alert("Complaint Submitted Successfully!\nYour Complaint ID: " + complaintID);

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("category").value = "";
}

// Track Complaint Status
function trackComplaint() {
    let complaintID = document.getElementById("complaintID").value;

    let complaint = localStorage.getItem(complaintID);

    if (complaint) {
        let data = JSON.parse(complaint);

        document.getElementById("result").innerHTML =
            "<h3>Complaint Details</h3>" +
            "<p>Complaint ID: " + data.id + "</p>" +
            "<p>Title: " + data.title + "</p>" +
            "<p>Category: " + data.category + "</p>" +
            "<p>Status: " + data.status + "</p>";
    } else {
        document.getElementById("result").innerHTML =
            "<p>Complaint ID not found!</p>";
    }
}
