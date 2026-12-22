// ======================================
// SPLASH PAGE JAVASCRIPT
// ======================================


// CHECK CURRENT USER

const user = JSON.parse(
    sessionStorage.getItem("user") || "null"
);


// IF ALREADY LOGGED IN

if (user) {

    location.href = "index.html";

} else {

    // SHOW BUTTONS AFTER 2 SECONDS

    setTimeout(() => {

        document.querySelector(
            "#loading"
        ).hidden = true;

        document.querySelector(
            "#choices"
        ).hidden = false;

    }, 2000);

}
