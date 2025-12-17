

const dayEl = document.querySelector('.day');
const hourEl = document.querySelector('.hour');
const minuteEl = document.querySelector('.minute');
const secondEl = document.querySelector('.second');


const newYear = new Date("January 1, 2026 00:00:00");

function countdown() {
    const now = new Date();

    const timeLeft = newYear - now;

    const sec = 1000;
    const min = sec * 60;
    const h = min * 60;
    const d = h * 24;

    dayEl.innerText = Math.floor(timeLeft/d);
    hourEl.innerText = Math.floor(timeLeft % d / h);
    minuteEl.innerText = Math.floor(timeLeft % h / min);
    secondEl.innerText = Math.floor(timeLeft % min / sec);

    setTimeout(countdown, 1000);

}

countdown()