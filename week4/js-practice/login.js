// ======================================
// LOGIN PAGE
// ======================================


const form = document.querySelector("#login");

const message = document.querySelector("#message");


// ======================================
// REGISTRATION SUCCESS MESSAGE
// ======================================

const params = new URLSearchParams(
    location.search
);

if (params.get("registered")) {

    message.className = "ok";

    message.textContent =
        "Account created. Please log in.";

}


// ======================================
// LOGIN EVENT
// ======================================

form.addEventListener("submit", (event) => {

    event.preventDefault();


    // GET EMAIL

    const email = form.elements.email.value
        .trim()
        .toLowerCase();


    // GET PASSWORD

    const password =
        form.elements.password.value;


    // GET REGISTERED USERS

    const users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );


    // FIND USER

    const user = users.find(
        (u) => u.email === email
    );


    // DEMO LOGIN VALIDATION

    if (!user || password.length < 8) {

        message.className = "error";

        message.textContent =
            "The email or password is not right.";

        return;

    }


    // SAVE CURRENT SESSION

    sessionStorage.setItem(
        "user",
        JSON.stringify(user)
    );


    // REDIRECT TO NOTICES

    location.href = "index.html";

});