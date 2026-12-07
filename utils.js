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