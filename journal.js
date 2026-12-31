
let journalEntries = JSON.parse(localStorage.getItem("journalEntries")) || [];
let journalPhotos = JSON.parse(localStorage.getItem("journalPhotos")) || [];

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
function savePhoto() {
    let title = document.getElementById("photoTitle").value;
    let date = document.getElementById("photoDate").value;
    let caption = document.getElementById("photoCaption").value;
    let file = document.getElementById("photoFile").files[0];

    if (title === "" || date === "" || !file) {
        alert("Please add a title, date and photo.");
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        return;
    }

    if (file.size > 500 * 1024) {
        alert("Please choose a photo under 500 KB for this prototype.");
        return;
    }

    let reader = new FileReader();

    reader.onload = function() {
        let photo = {
            title: title,
            date: date,
            caption: caption,
            image: reader.result
        };

        journalPhotos.push(photo);

        try {
            localStorage.setItem(
                "journalPhotos",
                JSON.stringify(journalPhotos)
            );

            renderPhotos();
            alert("Your memory has been added to the scrapbook! ♡");
        } catch (error) {
            journalPhotos.pop();
            alert("Browser storage is full. Please use a smaller photo.");
        }
    };

    reader.readAsDataURL(file);
}
function renderPhotos() {
    let gallery = document.getElementById("photoGallery");
    gallery.innerHTML = "";

    journalPhotos.forEach(function(photo, index) {
        let card = document.createElement("div");
        card.className = "photo-card";

        let image = document.createElement("img");
        image.src = photo.image;
        image.alt = photo.title;

        let heading = document.createElement("h3");
        heading.textContent = photo.title;

        let date = document.createElement("p");
        date.textContent = "Date: " + photo.date;

        let caption = document.createElement("p");
        caption.textContent = photo.caption;

        card.appendChild(image);
        card.appendChild(heading);
        card.appendChild(date);
        card.appendChild(caption);

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Remove Memory";

        deleteButton.onclick = function() {
            journalPhotos.splice(index, 1);
            localStorage.setItem(
                "journalPhotos",
                JSON.stringify(journalPhotos)
            );
            renderPhotos();
        };

        card.appendChild(deleteButton);
        gallery.appendChild(card);
    });
}

renderPhotos();
