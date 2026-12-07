let inputName = document.getElementById("student-name");
let track = document.getElementById("track");

let hour = document.querySelector("#hours");
typeof hour;
hour = Number(hour);
typeof hour;
console.log(hour);

let moodRadios = document.querySelectorAll('[name="mood"]');

// create a loop to checked radio 
for (let radio of moodRadios) {
    if (radio.checked) {
        console.log(radio.value);
    }
}


let problems = validateCheckIn(
    inputName.value,
    track.value,
    Number(hour.value),
    mood
)


// create a function for validation
function validateCheckIn(name, track, hours, mood) {
    let problems = [];

    if (track === "") {
        problems.push("Please choose a track.");
    }

    if (name.trim() === "") {
        problems.push("Name cannot be empty.");
    }

    if (isNaN(hours)) {
        problems.push("Hours must be a number.");
    } else if (hours < 0 || hours > 16) {
        problems.push("Hours must be between 0 and 16.");
    }

    if (mood === "") {
        problems.push("Please select a mood.");
    }

    return problems;
}




