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
    document.cookie =
        encodeURIComponent(name) +
        "=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/";
}