// Import data
import { compliments, victimCompliments, recommendations, zodiacSigns } from "./data.js";


const getIndex = (value, max) => {
    if (!Number.isFinite(value) || max <= 0) return 0;
    return Math.abs(Math.floor(value)) % max;
};

function getZodiacSign(day, month) {
    return zodiacSigns.find(([name, m1, d1, m2, d2]) =>
        (month === m1 && day >= d1) ||
        (month === m2 && day <= d2)
    )[0];
}

const isValidName = (str) => /^[A-Za-z ]{2,30}$/.test(str);

const isValidDate = (day, month, year) => {
    const date = new Date(year, month - 1, day);
    return (
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day
    );
};

// --------------------------------------
// MAIN FUNCTION
// --------------------------------------
const form = document.getElementById("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const day = parseInt(document.getElementById("day").value.trim());
    const month = parseInt(document.getElementById("month").value.trim());
    const year = parseInt(document.getElementById("year").value.trim());
    const name = document.getElementById("name").value.trim();
    const surname = document.getElementById("surname").value.trim();
    const output = document.getElementById("output");

    // ----------------------
    // Validation
    // ----------------------
    if (!name) return (output.textContent = "Please Enter Your Name");
    if (!surname) return (output.textContent = "Please Enter Your Surname");
    if (!isValidName(name)) return (output.textContent = "Please Enter a Valid Name.");
    if (!isValidName(surname)) return (output.textContent = "Please Enter a Valid Surname.");
    if (!day || !month || !year) return (output.textContent = "Please fill all date fields.");
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year))
        return (output.textContent = "Year, Month and Day should be numbers.");

    // ----------------------
    // MAIN OUTPUT
    // ----------------------
    if (isValidDate(day, month, year)) {
        const zodiacSign = getZodiacSign(day, month);

        const complimentIndex = getIndex(day * month * name.length * (surname.length + year), compliments.length);
        const victimIndex = getIndex((name.length + Math.floor(surname.length / 2) + month) * month, victimCompliments.length);
        const recoIndex = getIndex(year * surname.length + name.length / 2 - day, recommendations.length);

        const finalText = `Hey ${name}, your Zodiac Sign is: ${zodiacSign}.
${compliments[complimentIndex]}
${victimCompliments[victimIndex]}
${recommendations[recoIndex]}`;

        // Smooth fade animation
        output.style.opacity = 0;

        setTimeout(() => {
            output.textContent = finalText;
            output.style.opacity = 1;
        }, 200);

    } else {
        output.textContent = "Invalid date. Please enter a valid date.";
    }
});