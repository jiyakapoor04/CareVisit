console.log("CareVisit JavaScript is connected!");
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

    // Get the values entered by the user
    let name = document.getElementById("appointmentName").value;
    let date = document.getElementById("appointmentDate").value;

    // Check whether both fields are filled
    if (name === "" || date === "") {
        alert("Please enter an appointment name and date.");
        return;
    }

    // Create a new list item
    let li = document.createElement("li");

    // Add appointment details
    li.textContent = name + " - " + date + " ";

    // Create a delete button
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    // Delete the appointment when clicked
    deleteButton.onclick = function() {
        li.remove();
    };

    // Add the button to the list item
    li.appendChild(deleteButton);

    // Display the appointment on the page
    document.getElementById("appointmentList").appendChild(li);

    // Clear the input fields
    document.getElementById("appointmentName").value = "";
    document.getElementById("appointmentDate").value = "";
}