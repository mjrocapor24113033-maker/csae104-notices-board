import { notices } from "./notices.js";

// Check if user is logged in

const user = JSON.parse(
    sessionStorage.getItem("user") || "null"
);

if (!user) {
    window.location.replace("splash.html");
}


// Get the selected announcement ID

const params = new URLSearchParams(
    window.location.search
);

const id = params.get("id");


// Load custom notices

const customNotices = JSON.parse(
    localStorage.getItem("rosarioCustomNotices") || "[]"
);


// Combine notices

const allNotices = [
    ...notices,
    ...customNotices
];


// Find selected announcement

const selectedNotice = allNotices.find(
    (notice) => String(notice.id) === id
);


// Display announcement

if (selectedNotice) {

    document.querySelector("#title").textContent =
        selectedNotice.title;

    document.querySelector("#meta").textContent =
        selectedNotice.category;

    document.querySelector("#summary").textContent =
        selectedNotice.message;

    document.querySelector("#details").textContent =
        selectedNotice.details;

} else {

    document.querySelector("#title").textContent =
        "Announcement Not Found";

    document.querySelector("#summary").textContent =
        "The requested announcement does not exist.";

}