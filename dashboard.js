console.log("CareVisit JavaScript is connected!");
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
function calculateWeek() {

    let dueDate = document.getElementById("dueDate").value;

    console.log(dueDate);

}

console.log("CareVisit JavaScript is connected!");

function calculateWeek() {

    // Get the date entered by the user
    let dueDate = document.getElementById("dueDate").value;

    // Check whether a date was entered
    if (dueDate === "") {
        document.getElementById("result").innerText =
            "Please enter your estimated due date.";
        return;
    }

    // Convert the entered date into a Date object
    let due = new Date(dueDate + "T00:00:00");

    // Get today's date without the time
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    // Calculate the difference in days
    let difference = due.getTime() - today.getTime();

    let daysLeft = Math.ceil(
        difference / (1000 * 60 * 60 * 24)
    );

    // Validate the date
    if (daysLeft < 0 || daysLeft > 280) {
        document.getElementById("result").innerText =
            "Please enter a valid future due date within 280 days.";
        return;
    }

    // Estimate completed pregnancy weeks
    let pregnancyDays = 280 - daysLeft;

    let weeks = Math.floor(pregnancyDays / 7);
    let remainingDays = pregnancyDays % 7;

    // Display the result
    document.getElementById("result").innerText =
        "Estimated pregnancy stage: Week " + weeks +
        " and " + remainingDays + " days.";

}
function addAppointment() {

    let name = document.getElementById("appointmentName").value;
    let date = document.getElementById("appointmentDate").value;

    if (name === "" || date === "") {
        alert("Please enter an appointment name and date.");
        return;
    }

    // Add the appointment to our array
    appointments.push({
        name: name,
        date: date
    });

    // Save appointments in browser storage
    localStorage.setItem("appointments", JSON.stringify(appointments));

    // Display the updated list
    renderAppointments();

    // Clear input fields
    document.getElementById("appointmentName").value = "";
    document.getElementById("appointmentDate").value = "";
}
function renderAppointments() {

    // Find the appointment list
    let list = document.getElementById("appointmentList");

    // Clear the existing list
    list.innerHTML = "";

    // Display every saved appointment
    appointments.forEach(function(appointment, index) {

        let li = document.createElement("li");

        li.textContent = appointment.name + " - " + appointment.date + " ";

        // Create delete button
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {

            // Remove appointment from array
            appointments.splice(index, 1);

            // Update browser storage
            localStorage.setItem("appointments", JSON.stringify(appointments));

            // Refresh displayed list
            renderAppointments();
        };

        li.appendChild(deleteButton);

        list.appendChild(li);
    });
}
    
renderAppointments();