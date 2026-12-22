// ======================================
// WEEK 4 LABORATORY
// JAVASCRIPT AND DOM
// ======================================


// IMPORT NOTICES

import { notices } from "./notices.js";


// ======================================
// USER SESSION
// ======================================

const user = JSON.parse(
    sessionStorage.getItem("user") || "null"
);

if (!user) {

    location.href = "splash.html";

} else {

    document.querySelector("#welcome").textContent =
        `Hello, ${user.name}!`;

}


// ======================================
// LOG OUT
// ======================================

const logout = document.querySelector("#logout");

logout.addEventListener("click", () => {

    sessionStorage.removeItem("user");

    location.href = "splash.html";

});


// ======================================
// ARROW FUNCTION EXERCISES
// ======================================

const double = (n) => n * 2;

const greet = (name) => `Hello, ${name}`;

const isLong = (text) => text.length > 20;


// Expected results:
// double(4) = 8
// greet("Ana") = "Hello, Ana"
// isLong("short") = false


// ======================================
// ARRAY METHODS
// ======================================

const items = [

    {
        name: "Coffee sachet",
        price: 8
    },

    {
        name: "Biscuit",
        price: 12
    },

    {
        name: "Softdrink",
        price: 25
    },

    {
        name: "Candy",
        price: 2
    }

];


// MAP

const names = items.map(
    (item) => item.name
);


// FILTER

const cheap = items.filter(
    (item) => item.price < 20
);


// REDUCE

const total = items.reduce(
    (sum, item) => sum + item.price,
    0
);


// Expected:
// names = 4 product names
// cheap = 3 products
// total = 47


// ======================================
// DESTRUCTURING AND SPREAD
// ======================================

const notice = {

    id: 1,

    title: "Library hours",

    pinned: false

};


// DESTRUCTURING

const { title } = notice;


// SPREAD OPERATOR

const pinnedNotice = {

    ...notice,

    pinned: true

};


// Original:
// notice.pinned = false

// Updated:
// pinnedNotice.pinned = true


// ======================================
// DOM ELEMENTS
// ======================================

const list = document.querySelector("#list");

const search = document.querySelector("#search");

const resultCount =
    document.querySelector("#result-count");


// ======================================
// RENDER NOTICES
// ======================================

function render(items) {

    // Remove previous notices

    list.innerHTML = "";


    // Display matching notices

    items.forEach((n) => {

        const li = document.createElement("li");

        const heading = document.createElement("strong");

        heading.textContent = n.title;

        const description = document.createElement("p");

        description.textContent = n.message;

        const category = document.createElement("small");

        category.textContent =
            `Category: ${n.category}`;

        li.appendChild(heading);

        li.appendChild(description);

        li.appendChild(category);

        list.appendChild(li);

    });


    // Display number of results

    resultCount.textContent =
        `${items.length} notice(s) found.`;

}


// DISPLAY ALL NOTICES

render(notices);


// ======================================
// SEARCH EVENT
// ======================================

search.addEventListener("input", () => {

    const text = search.value
        .trim()
        .toLowerCase();


    // FILTER MATCHING NOTICES

    const matches = notices.filter((n) => {

        return n.title
            .toLowerCase()
            .includes(text);

    });


    // DISPLAY FILTERED RESULTS

    render(matches);

});