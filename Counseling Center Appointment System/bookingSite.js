let sessionDate = document.getElementById("sessionDate");
let sessionTime = document.getElementById("sessionTime");
// let sessionTime2 = document.getElementById("sessionTime2");
let sessionPeriod = document.getElementById("sessionPeriod");
let counselor = document.getElementById("counselor");
let counselingService = document.getElementById("counselingService");
let submit = document.getElementById("submit");
let validityCheck = false;
let details = document.getElementById("details");
let cost = 0;
// let sessionDate = document.getElementById("sessionDate");
// let sessionDate = document.getElementById("sessionDate");
// let sessionDate = document.getElementById("sessionDate");

function bookingSite() {
    let date = new Date(sessionDate.value);
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    if (date <= currentDate) {
        sessionDate.nextElementSibling.innerHTML = "Inappropriate date";
        validityCheck = false;

    } if (date > currentDate) {
        sessionDate.nextElementSibling.innerHTML = "";
        validityCheck = true;
    }

    if (sessionDate.value == "" || sessionDate.value == null) {
        sessionDate.nextElementSibling.innerHTML = "First name is required";
        validityCheck = false;
    } else {
        sessionDate.nextElementSibling.innerHTML = "";
        validityCheck = true;
    }
    if (sessionTime.value == "" || sessionTime.value == null) {
        sessionTime.nextElementSibling.innerHTML = "Session Time is required";
        validityCheck = false;
    } else {
        sessionTime.nextElementSibling.innerHTML = "";
        validityCheck = true;
    }
    // if (sessionTime2.value == "" || sessionTime2.value == null) {
    //     sessionTime2.nextElementSibling.innerHTML = "Session Time is required";
    //     validityCheck = false;
    // } else {
    //     sessionTime2.nextElementSibling.innerHTML = "";
    //     validityCheck = true;
    // }
    if (sessionPeriod.value == "" || sessionPeriod.value == null) {
        sessionPeriod.nextElementSibling.innerHTML = "A session Period is required";
        validityCheck = false;
    } else {
        sessionPeriod.nextElementSibling.innerHTML = "";
        validityCheck = true;
    }
    if (counselor.value == "" || counselor.value == null) {
        counselor.nextElementSibling.innerHTML = "A counselor is required";
        validityCheck = false;
    } else {
        counselor.nextElementSibling.innerHTML = "";
        validityCheck = true;
    }
    if (counselingService.value == "" || counselingService.value == null) {
        counselingService.nextElementSibling.innerHTML = "A counseling service is required";
        validityCheck = false;
    } else {
        counselingService.nextElementSibling.innerHTML = "";
        validityCheck = true;
    }
    if (sessionPeriod.value == "30") {
        cost += 5;
    }
    if (sessionPeriod.value == "60") {
        cost += 10;
    }
    if (sessionPeriod.value == "90") {
        cost += 15;
    }
    if (sessionPeriod.value == "120") {
        cost += 20;
    }
    if (counselingService.value == "Individual") {
        cost += 10;
    }
    if (counselingService.value == "Couples") {
        cost += 15;
    }
    if (counselingService.value == "Family") {
        cost += 20;
    }
    if (counselingService.value == "Group") {
        cost += 25;
    }
    if (cost > 45) {
        cost = 0;
    }
    if (validityCheck == true) {
        details.innerHTML = `Session Date: ${sessionDate.value} <br>Session Time: ${sessionTime.value}<br>Session Period: ${sessionPeriod.value} mins <br>Counselor: ${counselor.value} <br>Counseling Service: ${counselingService.value} <br>Cost: $${cost}`
    }
    console.log(sessionDate.value);
}
submit.addEventListener("click", bookingSite);