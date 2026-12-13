let studentName = getCookie("name");
let track = getCookie("track");
let hours = Number(getCookie ("hours"));
let mood = getCookie("mood");
let checkInCount = getCookie("checkInCount");


//Add page redirection to index.html and check the user name cookie if it exists
 if(!studentName ) {
    window.location.replace("index.html")
 } else{

   alert(`welcome back, ${studentName} ! check-in #${checkInCount}.`);

    // Rebuild the study summary
    const summary = buildSummary(studentName, track, hours, mood);

    console.log(summary);

        // Access the dashboard heading
    const dashboardTitle = document.getElementById("dashboard-title");

    console.log(dashboardTitle.textContent);

   // Access all list items
    const tips = document.querySelectorAll("#tips li");

     // Loop through the list items
    tips.forEach(function(tip) {
        console.log(tip.textContent);
    });
   }

   // Log out button
const logoutButton = document.getElementById("logout-btn");

logoutButton.addEventListener("click", function() {

    deleteCookie("name");
    deleteCookie("track");
    deleteCookie("hours");
    deleteCookie("mood");
    deleteCookie("checkInCount");

    window.location.href = "index.html";
});

 
 

