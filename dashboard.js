console.log("CareVisit JavaScript is connected!");

let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
let medications = JSON.parse(localStorage.getItem("medications")) || [];
let milestones = JSON.parse(localStorage.getItem("milestones")) || [];
let vaccines = JSON.parse(localStorage.getItem("vaccines")) || [];

// PREGNANCY WEEK CALCULATOR

function calculateWeek() {
    let dueDate = document.getElementById("dueDate").value;

    if (dueDate === "") {
        document.getElementById("result").innerText =
            "Please enter your estimated due date.";
        return;
    }

    let due = new Date(dueDate + "T00:00:00");
    localStorage.setItem("dueDate", dueDate);

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let difference = due.getTime() - today.getTime();

    let daysLeft = Math.ceil(
        difference / (1000 * 60 * 60 * 24)
    );

    if (daysLeft < 0 || daysLeft > 280) {
        document.getElementById("result").innerText =
            "Please enter a valid future due date within 280 days.";
        return;
    }

    let pregnancyDays = 280 - daysLeft;

    let weeks = Math.floor(pregnancyDays / 7);
    let remainingDays = pregnancyDays % 7;

    document.getElementById("result").innerText =
        "Estimated pregnancy stage: Week " + weeks +
        " and " + remainingDays + " days.";
}

// APPOINTMENTS

function addAppointment() {
    let name = document.getElementById("appointmentName").value;
    let date = document.getElementById("appointmentDate").value;

    if (name === "" || date === "") {
        alert("Please enter an appointment name and date.");
        return;
    }

    appointments.push({ name: name, date: date });

    localStorage.setItem("appointments", JSON.stringify(appointments));

    renderAppointments();

    document.getElementById("appointmentName").value = "";
    document.getElementById("appointmentDate").value = "";
}

function renderAppointments() {
    let list = document.getElementById("appointmentList");
    list.innerHTML = "";

    appointments.forEach(function(appointment, index) {
        let li = document.createElement("li");

        li.textContent = appointment.name + " - " + appointment.date + " ";

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            appointments.splice(index, 1);
            localStorage.setItem("appointments", JSON.stringify(appointments));
            renderAppointments();
        };

        li.appendChild(deleteButton);
        list.appendChild(li);
    });

    renderUpcoming();
}

// MEDICATIONS

function addMedication() {
    let name = document.getElementById("medicationName").value;
    let time = document.getElementById("medicationTime").value;

    if (name === "" || time === "") {
        alert("Please enter the medication name and time.");
        return;
    }

    medications.push({ name: name, time: time });

    localStorage.setItem("medications", JSON.stringify(medications));

    renderMedications();

    document.getElementById("medicationName").value = "";
    document.getElementById("medicationTime").value = "";
}

function renderMedications() {
    let list = document.getElementById("medicationList");
    list.innerHTML = "";

    medications.forEach(function(medication, index) {
        let li = document.createElement("li");

        li.textContent = medication.name + " - " + medication.time + " ";

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            medications.splice(index, 1);
            localStorage.setItem("medications", JSON.stringify(medications));
            renderMedications();
        };

        li.appendChild(deleteButton);
        list.appendChild(li);
    });

    renderUpcoming();
}

// BABY MILESTONES

function addMilestone() {
    let name = document.getElementById("milestoneName").value;
    let date = document.getElementById("milestoneDate").value;

    if (name === "" || date === "") {
        alert("Please enter a milestone name and date.");
        return;
    }

    milestones.push({ name: name, date: date });

    localStorage.setItem("milestones", JSON.stringify(milestones));

    renderMilestones();

    document.getElementById("milestoneName").value = "";
    document.getElementById("milestoneDate").value = "";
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

// VACCINATIONS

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

    renderUpcoming();
}

// COMING UP OVERVIEW

function renderUpcoming() {
    let appointmentList = document.getElementById("upcomingAppointments");
    let vaccineList = document.getElementById("upcomingVaccines");
    let medicationList = document.getElementById("medicationSchedule");

    appointmentList.innerHTML = "";
    vaccineList.innerHTML = "";
    medicationList.innerHTML = "";

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    appointments.forEach(function(appointment) {
        let appointmentDate = new Date(appointment.date + "T00:00:00");

        if (appointmentDate >= today) {
            let li = document.createElement("li");
            li.textContent = appointment.name + " - " + appointment.date;
            appointmentList.appendChild(li);
        }
    });

    vaccines.forEach(function(vaccine) {
        if (vaccine.nextDate !== "") {
            let nextDate = new Date(vaccine.nextDate + "T00:00:00");

            if (nextDate >= today) {
                let li = document.createElement("li");
                li.textContent = vaccine.name + " - " + vaccine.nextDate;
                vaccineList.appendChild(li);
            }
        }
    });

    medications.forEach(function(medication) {
        let li = document.createElement("li");
        li.textContent = medication.name + " - " + medication.time;
        medicationList.appendChild(li);
    });
}

// INITIAL DISPLAY

renderAppointments();
renderMedications();
renderMilestones();
renderVaccines();

let savedDueDate = localStorage.getItem("dueDate");

if (savedDueDate !== null) {
    document.getElementById("dueDate").value = savedDueDate;
    calculateWeek();
}
