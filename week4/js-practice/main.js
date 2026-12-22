// =====================================
// WEEK 3 + WEEK 4
// JAVASCRIPT AND DOM
// =====================================


// IMPORT NOTICES

import { notices } from "./notices.js";


// =====================================
// USER SESSION
// =====================================

const user = JSON.parse(
    sessionStorage.getItem("user") || "null"
);

if (!user) {

    location.replace("splash.html");

} else {

    document.querySelector("#welcome").textContent =
        `Hello, ${user.name}!`;

}


// =====================================
// LOG OUT
// =====================================

const logout = document.querySelector("#logout");

logout.addEventListener("click", () => {

    sessionStorage.removeItem("user");

    location.href = "splash.html";

});


// =====================================
// ARROW FUNCTIONS
// =====================================

const double = (n) => n * 2;

const greet = (name) => `Hello, ${name}`;

const isLong = (text) => text.length > 20;


// =====================================
// ARRAY METHODS
// =====================================

const items = [

    { name: "Coffee sachet", price: 8 },

    { name: "Biscuit", price: 12 },

    { name: "Softdrink", price: 25 },

    { name: "Candy", price: 2 }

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


// =====================================
// DESTRUCTURING AND SPREAD
// =====================================

const notice = {

    id: 1,
    title: "Library hours",
    pinned: false

};


// DESTRUCTURING

const { title } = notice;


// SPREAD

const pinnedNotice = {

    ...notice,
    pinned: true

};


// =====================================
// JAVASCRIPT EXERCISE CHECKS
// =====================================

// These checks run without cluttering the Console.

console.assert(double(4) === 8);

console.assert(greet("Ana") === "Hello, Ana");

console.assert(isLong("short") === false);

console.assert(names.length === 4);

console.assert(cheap.length === 3);

console.assert(total === 47);

console.assert(title === "Library hours");

console.assert(notice.pinned === false);

console.assert(pinnedNotice.pinned === true);


// =====================================
// DOM ELEMENTS
// =====================================

const list = document.querySelector("#list");

const search = document.querySelector("#search");

const resultCount =
    document.querySelector("#result-count");


// =====================================
// RENDER NOTICES
// =====================================

function render(items) {

    // CLEAR EXISTING NOTICES

    list.replaceChildren();


    // DISPLAY NOTICES

    items.forEach((n) => {

        const article =
            document.createElement("article");

        article.className = "notice";


        // PINNED NOTICE

        if (n.pinned) {

            article.classList.add("pinned");

        }


        // NOTICE TITLE

        const heading =
            document.createElement("h3");

        heading.textContent = n.title;


        // CATEGORY

        const category =
            document.createElement("span");

        category.className = "tag";

        category.textContent = n.category;


        // DESCRIPTION

        const description =
            document.createElement("p");

        description.textContent = n.message;


        // ADD CONTENT

        article.appendChild(heading);

        article.appendChild(category);

        article.appendChild(description);


        // PINNED LABEL

        if (n.pinned) {

            const pinnedLabel =
                document.createElement("p");

            pinnedLabel.className =
                "pinned-label";

            pinnedLabel.textContent =
                "📌 Pinned Notice";

            article.appendChild(pinnedLabel);

        }


        // ADD ARTICLE TO GRID

        list.appendChild(article);

    });


    // UPDATE RESULT COUNT

    resultCount.textContent =
        `${items.length} notice(s) found.`;

}


// =====================================
// DISPLAY ALL NOTICES
// =====================================

render(notices);


// =====================================
// SEARCH EVENT
// =====================================

search.addEventListener("input", () => {

    const text = search.value
        .trim()
        .toLowerCase();


    const matches = notices.filter((n) => {

        return (
            n.title.toLowerCase().includes(text) ||

            n.message.toLowerCase().includes(text) ||

            n.category.toLowerCase().includes(text)
        );

    });


    render(matches);

});