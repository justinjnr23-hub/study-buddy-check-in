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
 

function handleCheckIn() {
 let name = inputName.value.trim();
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
        break;
    }
}
 //to validate all information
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
// check in count
let checkInCount = Number(getCookie("checkInCount")) || 0;

checkInCount++;
 

setCookie("checkInCount", checkInCount, 7);

// save information through local storage
localStorage.setItem("name", name);
localStorage.setItem("track", selectedTrack);
localStorage.setItem("hours", hours);
localStorage.setItem("mood", mood);

localStorage.setItem("checkInCount",checkInCount);


// Build the summary
    let summary = buildSummary(
        name,
        selectedTrack,
        hours,
        mood
    );
 console.log(summary);
 // countdown and redirect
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
   deleteCookie("hours");
   deleteCookie("mood");
   deleteCookie("checkInCount");
   //local storage 
   localStorage.removeItem("name");
  localStorage.removeItem("track");
  localStorage.removeItem("hours");
  localStorage.removeItem("mood");
   localStorage.removeItem("checkInCount");

    //alert is to confirm
    alert("Your saved information has been cleared.");
});
