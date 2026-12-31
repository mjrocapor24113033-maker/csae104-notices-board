const form = document.querySelector("#register");

const message = document.querySelector("#message");


// Validate registration

function validate(data) {

    if (data.name.trim() === "") {
        return "Enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        return "Enter a valid email address.";
    }

    if (data.password.length < 8) {
        return "The password needs at least 8 characters.";
    }

    if (data.password !== data.confirm) {
        return "The two passwords do not match.";
    }

    return null;
}


// Registration event

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const data = Object.fromEntries(
        new FormData(form)
    );

    const problem = validate(data);

    if (problem) {

        message.textContent = problem;

        return;
    }

    const email = data.email.trim().toLowerCase();

    const users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );

    const existingUser = users.some(
        (user) => user.email === email
    );

    if (existingUser) {

        message.textContent =
            "That email is already registered.";

        return;
    }

    // Store only name and email.
    // Passwords are not stored in this classroom demo.

    users.push({
        name: data.name.trim(),
        email: email
    });

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    window.location.href = "login.html?registered=1";

});