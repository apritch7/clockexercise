// scriptclock.js - Realistic clock with metallic gold styling

(function () {
  'use strict';

  const hourHand = document.getElementById('hour-hand');
  const minuteHand = document.getElementById('minute-hand');
  const secondHand = document.getElementById('second-hand');
  const timeDisplay = document.getElementById('time-display');

  function setTime() {
    const now = new Date();
    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours() % 12;

    // Seconds: 0-60 -> 0-360 (6 deg per second)
    const secondDeg = seconds * 6;
    // Minutes: 0-60 -> 0-360, plus fractional from seconds
    const minuteDeg = minutes * 6 + seconds * 0.1;
    // Hours: 0-12 -> 0-360, plus fractional from minutes
    const hourDeg = hours * 30 + minutes * 0.5;

    if (secondHand) secondHand.style.transform = `rotate(${secondDeg}deg)`;
    if (minuteHand) minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
    if (hourHand) hourHand.style.transform = `rotate(${hourDeg}deg)`;

    if (timeDisplay) {
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      timeDisplay.textContent = `${h}:${m}:${s}`;
    }
  }

  setTime();
  setInterval(setTime, 1000);
})();
