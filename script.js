const hoursElement = document.querySelector(".hour");
const minuteElamant = document.querySelector(".minute");
const secondElamant = document.querySelector(".second");
const dateElement = document.querySelector(".date");
console.log(dateElement);

let myInterval = setInterval(() => {
  let date = new Date();
  let hours = date.getHours();
  let minutes = date.getMinutes();
  let second = date.getSeconds();

  let day = date.getDate();
  let month = date.getMonth() + 1;
  let year = date.getFullYear();

  hoursElement.textContent = hours < 10 ? `0${hours}` : hours;
  minuteElamant.textContent = minutes < 10 ? `0${minutes}` : minutes;
  secondElamant.textContent = second < 10 ? `0${second}` : second;

  dateElement.textContent =
    (day < 10 ? "0" + day : day) +
    "." +
    (month < 10 ? "0" + month : month) +
    "." +
    year;
    
}, 1000);
