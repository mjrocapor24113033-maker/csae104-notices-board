const form = document.querySelector("#login");

const message = document.querySelector("#message");


// Show successful registration message

const params = new URLSearchParams(
    window.location.search
);

if (params.get("registered")) {

    message.className = "ok";

    message.textContent =
        "Account created. Please log in.";

}


// Login event

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const email = form.elements.email.value
        .trim()
        .toLowerCase();

    const password = form.elements.password.value;

    const users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );

    const user = users.find(
        (user) => user.email === email
    );

    // Classroom demonstration:
    // Check registered email and password length only.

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

    window.location.href = "index.html";

});