let inputName = document.getElementById("student-name");
let track = document.getElementById("track");

let hour = document.querySelector("#hours");
console.log (typeof hour.value);
hour = Number(hour.value);

console.log(typeof hour);

let moodRadios = document.querySelectorAll('[name="mood"]');
let mood ="";
let problems = validateCheckIn(
    inputName.value,
    track.value,
    hour,
    mood

);

// create a loop to find checked radio 
for (let radio of moodRadios) {
    if (radio.checked) {
        mood = radio.value;
    }
}





// create a function for validation
function validateCheckIn(name, track, hours, mood) {
    let problems = [];

    if (track === "") {
        problems.push("Please choose a track.");
    }

    if (name.trim() === "") {
        problems.push("Name cannot be empty.");
    }

    if (Number.isNaN(hours)) {
        problems.push("Hours must be a number.");
    } else if (hours < 0 || hours > 16) {
        problems.push("Hours must be between 0 and 16.");
    }

    if (mood === "") {
        problems.push("Please select a mood.");
    }

    return problems;
}
 // an alert ()
 if (problems.length > 0) {
     alert(problems.join("\n"));
    return;
 }

// writing getStudyRating using the if elseif statement
function getStudyRating(hours) {
    if (hours === 0) {
        return "Rest day";
    }
    else if (hours <= 2) {
        return "Warm-up";
    }
    else if (hours <= 4) {
        return "Solid session";
    }
    else {
        return "Beast mode";
    }
}

//switch case statement for mood messages
function getMoodMessage (mood) {
 switch(mood) {
    case "motivated":
        return "keep your positive energy";

        case "okay":
        return "have a break you can do this";

        case "tired":
            return "take it slowly one step a time";

            case "stuck":
             return"check for hints "
        
             default:
                return "keep it up. every steps counts";

 }
}

function buildSummary(name, track,hours, mood) {
// declare or add a local scoop variable inside a {}
 let rating = getStudyRating(hours);
    let message = getMoodMessage(mood);
   let progressBar = "";

// add a for loop # per hour up to 8
for (let i = 0; i < hours && i <8; i++) {
 progressBar += "#";


 
}
//until the progress bar has 8 characters
for (let i = Math.min(hours, 8); i < 8; i++) {
        progressBar += "-";
    }

}
//



