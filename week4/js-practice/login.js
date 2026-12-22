// =====================================
// LOGIN
// =====================================

const form = document.querySelector("#login");

const message = document.querySelector("#message");


// REGISTRATION SUCCESS MESSAGE

const params = new URLSearchParams(
    location.search
);

if (params.get("registered")) {

    message.className = "ok";

    message.textContent =
        "Account created. Please log in.";

}


// LOGIN FORM

form.addEventListener("submit", (event) => {

    event.preventDefault();


    const email = form.elements.email.value
        .trim()
        .toLowerCase();


    const password =
        form.elements.password.value;


    const users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );


    const user = users.find(
        (u) => u.email === email
    );


    // DEMONSTRATION LOGIN ONLY

    if (!user || password.length < 8) {

        message.className = "error";

        message.textContent =
            "The email or password is not right.";

        return;

    }


    sessionStorage.setItem(
        "user",
        JSON.stringify(user)
    );


    location.href = "index.html";

});