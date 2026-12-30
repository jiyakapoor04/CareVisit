console.log("CareVisit JavaScript is connected!");
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
let medications = JSON.parse(localStorage.getItem("medications")) || [];
let milestones = JSON.parse(localStorage.getItem("milestones")) || [];
let vaccines = JSON.parse(localStorage.getItem("vaccines")) || [];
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
    localStorage.setItem("dueDate", dueDate);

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
    function addMedication() {

    // Get medication details
    let name = document.getElementById("medicationName").value;
    let time = document.getElementById("medicationTime").value;

    // Check whether fields are empty
    if (name === "" || time === "") {
        alert("Please enter the medication name and time.");
        return;
    }

    // Add medication to the array
    medications.push({
        name: name,
        time: time
    });

    // Save medications in browser storage
    localStorage.setItem("medications", JSON.stringify(medications));

    // Display updated medication list
    renderMedications();

    // Clear input fields
    document.getElementById("medicationName").value = "";
    document.getElementById("medicationTime").value = "";
}
function renderMedications() {

    // Find the medication list
    let list = document.getElementById("medicationList");

    // Clear the existing list
    list.innerHTML = "";

    // Go through every saved medication
    medications.forEach(function(medication, index) {

        let li = document.createElement("li");

        li.textContent = medication.name + " - " + medication.time + " ";

        // Create delete button
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {

            // Remove medication from array
            medications.splice(index, 1);

            // Update browser storage
            localStorage.setItem("medications", JSON.stringify(medications));

            // Refresh the displayed list
            renderMedications();
        };

        li.appendChild(deleteButton);

        list.appendChild(li);
    });
}
function addMilestone() {
    let name = document.getElementById("milestoneName").value;
    let date = document.getElementById("milestoneDate").value;

    if (name === "" || date === "") {
        alert("Please enter a milestone name and date.");
        return;
    }

    milestones.push({
        name: name,
        date: date
    });

    localStorage.setItem("milestones", JSON.stringify(milestones));

    renderMilestones();

    document.getElementById("milestoneName").value = "";
    document.getElementById("milestoneDate").value = "";
}
function addVaccine() {
    let name = document.getElementById("vaccineName").value;
    let date = document.getElementById("vaccineDate").value;
    let nextDate = document.getElementById("nextVaccineDate").value;

    if (name === "" || date === "") {
        alert("Please enter the vaccine name and date.");
        return;
    }

    vaccines.push({
        name: name,
        date: date,
        nextDate: nextDate
    });

    localStorage.setItem("vaccines", JSON.stringify(vaccines));

    renderVaccines();

    document.getElementById("vaccineName").value = "";
    document.getElementById("vaccineDate").value = "";
    document.getElementById("nextVaccineDate").value = "";
}
function renderVaccines() {
    let list = document.getElementById("vaccineList");
    list.innerHTML = "";

    vaccines.forEach(function(vaccine, index) {
        let li = document.createElement("li");

        li.textContent = vaccine.name + " - " + vaccine.date;

        if (vaccine.nextDate !== "") {
            li.textContent += " - Next appointment: " + vaccine.nextDate;
        }

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            vaccines.splice(index, 1);

            localStorage.setItem("vaccines", JSON.stringify(vaccines));

            renderVaccines();
        };

        li.appendChild(deleteButton);
        list.appendChild(li);
    });
}
function renderMilestones() {
    let list = document.getElementById("milestoneList");
    list.innerHTML = "";

    milestones.forEach(function(milestone, index) {
        let li = document.createElement("li");

        li.textContent = milestone.name + " - " + milestone.date + " ";

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            milestones.splice(index, 1);

            localStorage.setItem("milestones", JSON.stringify(milestones));

            renderMilestones();
        };

        li.appendChild(deleteButton);
        list.appendChild(li);
    });
}
renderAppointments();
renderMedications();
renderMilestones();
renderVaccines();
let savedDueDate = localStorage.getItem("dueDate");

if (savedDueDate !== null) {
    document.getElementById("dueDate").value = savedDueDate;
    calculateWeek();
}