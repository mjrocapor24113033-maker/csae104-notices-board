import { notices } from "./notices.js";

// =====================================
// WEEK 4: ARROW FUNCTIONS
// =====================================

const double = (n) => n * 2;

const greet = (name) => `Hello, ${name}`;

const isLong = (text) => text.length > 20;


// =====================================
// WEEK 4: ARRAY METHODS
// =====================================

const items = [
    { name: "Coffee sachet", price: 8 },
    { name: "Biscuit", price: 12 },
    { name: "Softdrink", price: 25 },
    { name: "Candy", price: 2 }
];

const names = items.map((item) => item.name);

const cheap = items.filter((item) => item.price < 20);

const total = items.reduce(
    (sum, item) => sum + item.price,
    0
);


// =====================================
// WEEK 4: DESTRUCTURING AND SPREAD
// =====================================

const exampleNotice = {
    id: 1,
    title: "Library hours",
    pinned: false
};

const { title } = exampleNotice;

const pinnedNotice = {
    ...exampleNotice,
    pinned: true
};


// Make exercises available for testing
// in the browser Console.

window.lab4Exercises = {
    double,
    greet,
    isLong,
    names,
    cheap,
    total,
    title,
    exampleNotice,
    pinnedNotice
};


// =====================================
// CHECK LOGIN
// =====================================

const user = JSON.parse(
    sessionStorage.getItem("user") || "null"
);

if (!user) {

    window.location.replace("splash.html");

} else {

    document.querySelector("#welcome").textContent =
        `Hello, ${user.name}`;

    document.querySelector("#logout")
        .addEventListener("click", () => {

            sessionStorage.removeItem("user");

            window.location.href = "splash.html";

        });

}


// =====================================
// SELECT HTML ELEMENTS
// =====================================

const list = document.querySelector("#list");

const search = document.querySelector("#search");

const category = document.querySelector("#category");

const searchButton =
    document.querySelector("#searchButton");


// =====================================
// LOAD SAVED NOTICES
// =====================================

let customNotices = JSON.parse(
    localStorage.getItem("rosarioCustomNotices") || "[]"
);

let allNotices = [
    ...notices,
    ...customNotices
];


// =====================================
// DISPLAY NOTICES
// =====================================

function render(items) {

    list.innerHTML = "";

    if (items.length === 0) {

        const li = document.createElement("li");

        li.textContent = "No notices found.";

        list.appendChild(li);

        return;
    }

    items.forEach((notice) => {

        const li = document.createElement("li");

        li.className = "notice-card";

        const heading = document.createElement("h3");

        heading.textContent = notice.title;

        const info = document.createElement("small");

        info.textContent =
            notice.category +
            (notice.date ? ` | ${notice.date}` : "");

        const message = document.createElement("p");

        message.textContent = notice.message;

        const link = document.createElement("a");

        link.href =
            `announcement.html?id=${encodeURIComponent(notice.id)}`;

        link.textContent = "See more →";

        li.appendChild(heading);

        li.appendChild(info);

        li.appendChild(message);

        li.appendChild(link);

        list.appendChild(li);

    });

}


// =====================================
// SEARCH AND FILTER
// =====================================

function filterNotices() {

    const text = search.value
        .trim()
        .toLowerCase();

    const selectedCategory = category.value;

    const matches = allNotices.filter((notice) => {

        const matchesText =
            notice.title.toLowerCase().includes(text) ||
            notice.message.toLowerCase().includes(text);

        const matchesCategory =
            selectedCategory === "All" ||
            notice.category === selectedCategory;

        return matchesText && matchesCategory;

    });

    render(matches);

}


// Search while typing
search.addEventListener("input", filterNotices);

// Filter when category changes
category.addEventListener("change", filterNotices);

// Search button
searchButton.addEventListener("click", filterNotices);


// =====================================
// POST A NOTICE
// =====================================

const postForm = document.querySelector("#postForm");

const postStatus = document.querySelector("#postStatus");

postForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const data = Object.fromEntries(
        new FormData(postForm)
    );

    const newNotice = {

        id: "custom-" + Date.now(),

        title: data.title.trim(),

        category: data.category,

        date: data.date,

        message: data.message.trim(),

        details: data.message.trim()

    };

    if (!newNotice.title || !newNotice.message) {
        postStatus.textContent =
            "Please complete the title and message.";
        return;
    }

    customNotices.unshift(newNotice);

    localStorage.setItem(
        "rosarioCustomNotices",
        JSON.stringify(customNotices)
    );

    allNotices = [
        ...notices,
        ...customNotices
    ];

    postForm.reset();

    search.value = "";

    category.value = "All";

    filterNotices();

    postStatus.textContent =
        "Your demo notice was successfully added!";

});


// =====================================
// INITIAL DISPLAY
// =====================================

render(allNotices);


// SEARCH AND FILTER NOTICES

function filterNotices() {

    const searchText = document
        .querySelector("#search")
        .value
        .trim()
        .toLowerCase();

    const selectedCategory = document
        .querySelector("#category")
        .value;

    const filteredNotices = allNotices.filter((notice) => {

        const matchesSearch =
            notice.title.toLowerCase().includes(searchText) ||
            notice.message.toLowerCase().includes(searchText) ||
            notice.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            notice.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    render(filteredNotices);
}


// Search automatically while typing
document.querySelector("#search")
    .addEventListener("input", filterNotices);


// Filter when category changes
document.querySelector("#category")
    .addEventListener("change", filterNotices);


// Search when button is clicked
document.querySelector("#searchButton")
    .addEventListener("click", filterNotices);