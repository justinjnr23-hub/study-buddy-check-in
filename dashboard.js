let name = getCookie("name");
let track = getCookie("track");
let hours = Number(getCookie ("hours"));
let mood = getCookie("mood");
let checkInCount = getCookie("checkInCount");
// let summary = buildSummary(name, track, hours, mood);
// console.log(summary);

//Add page redirection to index.html and check the user name cookie if it exists
 if(!getCookie("name")) {
    window.location.replace("index.html")
 }
 alert(`welcome back, ${name} ! check-in #4 ${checkInCount}.`);

