//set up a cookie using function
function setCookie(name, value, days) {
    let date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));

    let expires = "expires=" + date.toUTCString();

    document.cookie =
        encodeURIComponent(name) + "=" +
        encodeURIComponent(value) + ";" +
        expires + ";path=/";
}

//get the cookie 
function getCookie(name) {
    let cookieName = encodeURIComponent(name) + "=";
    let cookies = document.cookie.split(";");

    for (let cookie of cookies) {
        cookie = cookie.trim();

        if (cookie.startsWith(cookieName)) {
            return decodeURIComponent(
                cookie.substring(cookieName.length)
            );
        }
    }

    return "";
}


//to delete the cookie 
function deleteCookie(name) {
    document.cookie =encodeURIComponent(name) + "=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/";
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
  let completedHours =  Math.min(Math.floor(hours), 8);
// add a for loop # per hour up to 8
for (let i = 0; i < completedHours; i++) {
 progressBar += "#";


 
}
//until the progress bar has 8 characters
for (let i = completedHours; i <8; i++) {
        progressBar += "-";
    }
 //summarry
  return `Name: ${name}
  track: ${track}
  Hours: ${hours}
  Rating: ${rating}
  Mood message: ${message}  
  Progress: [${progressBar}] ${hours}h`;
}

 