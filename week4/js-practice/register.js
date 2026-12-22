// ======================================
// REGISTRATION PAGE
// ======================================


const form = document.querySelector("#register");

const message = document.querySelector("#message");


// ======================================
// VALIDATION FUNCTION
// ======================================

function validate(data) {

    // CHECK NAME

    if (data.name.trim() === "") {

        return "Enter your name.";

    }


    // CHECK EMAIL

    if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
    ) {

        return "Enter a valid email address.";

    }


    // CHECK PASSWORD LENGTH

    if (data.password.length < 8) {

        return "The password needs at least 8 characters.";

    }


    // CHECK CONFIRM PASSWORD

    if (data.password !== data.confirm) {

        return "The two passwords do not match.";

    }


    return null;

}


// ======================================
// FORM SUBMISSION
// ======================================

form.addEventListener("submit", (event) => {

    event.preventDefault();


    // COLLECT FORM DATA

    const data = Object.fromEntries(
        new FormData(form)
    );


    // VALIDATE DATA

    const problem = validate(data);


    if (problem) {

        message.textContent = problem;

        return;

    }


    // NORMALIZE EMAIL

    const email = data.email
        .trim()
        .toLowerCase();


    // GET SAVED USERS

    const users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );


    // CHECK DUPLICATE EMAIL

    if (
        users.some((u) => u.email === email)
    ) {

        message.textContent =
            "That email is already registered.";

        return;

    }


    // SAVE USER WITHOUT PASSWORD

    users.push({

        name: data.name.trim(),

        email: email

    });


    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );


    // REDIRECT TO LOGIN

    location.href = "login.html?registered=1";

});