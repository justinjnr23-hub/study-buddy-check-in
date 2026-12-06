let inputName = document.getElementById("student-name");
let track = document.getElementById("track");
let hour = document.querySelector("#hours");

let moodRadios = document.querySelectorAll('[name="mood"]');

// create a loop to checked radio 
for (let radio of moodRadios) {
    if (radio.checked) {
        console.log(radio.value);
    }
}

