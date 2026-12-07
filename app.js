let inputName = document.getElementById("student-name");
let track = document.getElementById("track");
let checkInButton = document.getElementById('check-in-btn');
let forgetButton = document.getElementById('forget-btn');
let hour = document.querySelector("#hours");
console.log (typeof hour.value);


console.log(typeof Number(hour.value) );

let moodRadios = document.querySelectorAll('[name="mood"]');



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
 //summarry
  return `Name: ${name}track: ${track}Hours: ${hours}Rating: ${rating}Mood message: ${message}  Progress: [${progressBar}] ${hours}h`;
}

function handleCheckIn() {
 let name = inputName.value;
let selectedTrack = track.value;
//an if statement to check whether hours field is empty
   if (hour.value.trim() === "") {
        alert("Please enter your study hours.");
        return;
    }
    let hours = Number(hour.value);

    // to get and find selected mood
 let mood ="";

// create a loop to find checked radio 
for (let radio of moodRadios) {
    if (radio.checked) {
        mood = radio.value;
    }
}

let problems = validateCheckIn(
    name,
    selectedTrack,
    hours,
    mood

);

// an alert ()
 if (problems.length > 0) {
     alert(problems.join("\n"));
    return;
 }
 //save the information using set cookie

setCookie("name", name, 7);
setCookie("track", selectedTrack, 7);
setCookie("hours", hours, 7);
setCookie("mood", mood, 7);

let checkInCount = Number(getCookie("checkInCount")) || 0;

checkInCount++;

setCookie("checkInCount", checkInCount, 7);


// Build the summary
    let summary = buildSummary(
        name,
        selectedTrack,
        hours,
        mood
    );
 console.log(summary);
 
 let count = 3;

let countdown = setInterval(function() {
    console.log(count);
    count--;

    if (count === 0) {
        clearInterval(countdown);
        window.location.href = "dashboard.html";
    }
}, 1000);


}

// Add check in button 
checkInButton.addEventListener("click", handleCheckIn);



//input  add event listener 
inputName.addEventListener("keydown", function(event) {
// if statement

if (event.key === "Enter") {
    handleCheckIn();
}
});

// forget button event listener and clears cookie
 forgetButton.addEventListener("click", function() {
   deleteCookie("name");
   deleteCookie("track");
   deleteCookie("mood");
   deleteCookie("checkInCount");

    //alert is to confirm
    alert("Your saved information has been cleared.");
});
