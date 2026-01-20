const monthName = document.getElementById("month-name");
const dayName = document.getElementById("day-name");
const dayNumber = document.getElementById("day-number");
const year = document.getElementById("year");

const date = new Date(); // Gets the current date

// Updating the Month
monthName.innerText = date.toLocaleString("en", {
    month: "long"
});

// Updating the Day Name (e.g., Tuesday)
dayName.innerText = date.toLocaleString("en", {
    weekday: "long"
});

// Updating the Date (e.g., 20)
dayNumber.innerText = date.getDate();

// Updating the Year
year.innerText = date.getFullYear();