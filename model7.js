
const app = document.getElementById("app");



let exercises = JSON.parse(localStorage.getItem("exercises")) || [];
let editIndex = -1;