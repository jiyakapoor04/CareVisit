
let journalEntries = JSON.parse(localStorage.getItem("journalEntries")) || [];

function saveEntry() {

    let date = document.getElementById("entryDate").value;
    let mood = document.getElementById("mood").value;
    let dayNotes = document.getElementById("dayNotes").value;
    let discomfort = document.getElementById("discomfort").value;
    let babyMoments = document.getElementById("babyMoments").value;
    let letter = document.getElementById("letter").value;

    if (date === "") {
        alert("Please select a date for your journal entry.");
        return;
    }

    let entry = {
        date: date,
        mood: mood,
        dayNotes: dayNotes,
        discomfort: discomfort,
        babyMoments: babyMoments,
        letter: letter
    };

    journalEntries.push(entry);

    localStorage.setItem("journalEntries", JSON.stringify(journalEntries));
    renderEntries();
    alert("Your memories have been saved! ♡");

}

function renderEntries() {

    let entriesList = document.getElementById("entriesList");

    entriesList.innerHTML = "";

    journalEntries.forEach(function(entry, index) {

        let card = document.createElement("div");
        card.className = "memory-card";

        let heading = document.createElement("h3");
        heading.textContent = "A day to remember ♡";

        let date = document.createElement("p");
        date.textContent = "Date: " + entry.date;

        let mood = document.createElement("p");
        mood.textContent = "Mood: " + (entry.mood || "Not recorded");

        let notes = document.createElement("p");
        notes.textContent = "My day: " + entry.dayNotes;

        let discomfort = document.createElement("p");
        discomfort.textContent = "My notes: " + entry.discomfort;

        let baby = document.createElement("p");
        baby.textContent = "Little moments: " + entry.babyMoments;

        let letter = document.createElement("p");
        letter.textContent = "A letter to my baby: " + entry.letter;

        card.appendChild(heading);
        card.appendChild(date);
        card.appendChild(mood);
        card.appendChild(notes);
        card.appendChild(discomfort);
        card.appendChild(baby);
        card.appendChild(letter);
        let deleteButton = document.createElement("button");

deleteButton.textContent = "Delete Entry";

deleteButton.onclick = function() {
    journalEntries.splice(index, 1);

    localStorage.setItem(
        "journalEntries",
        JSON.stringify(journalEntries)
    );

    renderEntries();
};

card.appendChild(deleteButton);
        entriesList.appendChild(card);

    });
}

renderEntries();

