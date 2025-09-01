let firstName = document.getElementById("firstName");
let lastName = document.getElementById("lastName");
let age = document.getElementById("age");
let phoneNumber = document.getElementById("phoneNumber");
let email = document.getElementById("email");
let password = document.getElementById("password");
let signUp = document.getElementById("signUp");
let signUpCheck = false;
let statusType = "";
let clientArr = [];
let id = crypto.randomUUID();

function Sign_Up() {
    if (firstName.value == "" || firstName.value == null) {
        firstName.nextElementSibling.innerHTML = "First name is required";
        signUpCheck = false;
    } else {
        firstName.nextElementSibling.innerHTML = "";
        signUpCheck = true;
    }
    if (lastName.value == "" || lastName.value == null) {
        lastName.nextElementSibling.innerHTML = "Last name is required";
        signUpCheck = false;
    } else {
        lastName.nextElementSibling.innerHTML = "";
        signUpCheck = true;
    }
    if (age.value == "" || age.value == null) {
        age.nextElementSibling.innerHTML = "Age is required";
        signUpCheck = false;
    } else {
        if (age.value < 18) {
            statusType = "minor";
            age.nextElementSibling.innerHTML = "Minor are not allowed to open an account";
            signUpCheck = false;
        } else {
            statusType = "adult";
            age.nextElementSibling.innerHTML = "";
            signUpCheck = true;
        }
    }
    if (phoneNumber.value == "" || phoneNumber.value == null) {
        phoneNumber.nextElementSibling.innerHTML = "Phone Number is required";
        signUpCheck = false;
    } else {
        if (phoneNumber.value.length < 11) {
            phoneNumber.nextElementSibling.innerHTML = "Phone Number must contain at least 11 numbers";
            signUpCheck = false;
        } else if (phoneNumber.value.length == 11) {
            phoneNumber.nextElementSibling.innerHTML = "";
            signUpCheck = true;
        } else {
            phoneNumber.nextElementSibling.innerHTML = "Phone Number cannot contain more than 11 numbers"
            signUpCheck = false;
        }
    }
    if (email.value == "" || email.value == null) {
        email.nextElementSibling.innerHTML = "Email is required";
        signUpCheck = false;
    } else {
        email.nextElementSibling.innerHTML = "";
        signUpCheck = true;
    }
    if (password.value == "" || password.value == null) {
        password.nextElementSibling.innerHTML = "Password is required";
        signUpCheck = false;
    } else {
        if (password.value.length < 8) {
            password.nextElementSibling.innerHTML = "Password must contain at least 8 characters";
            signUpCheck = false;
        } else {
            password.nextElementSibling.innerHTML = "";
            signUpCheck = true;
        }
    }
    if (signUpCheck == true) {
        let clientInfo = {
            clientId: id,
            clientFirstName: firstName.value,
            clientLastName: lastName.value,
            clientAge: age.value,
            clientStatusType: statusType,
            clientPhoneNumber: phoneNumber.value,
            clientEmail: email.value,
            clientPassword: password.value
        }
        let pushToLocalStorage = localStorage.getItem("Clarity_clients");
        if (pushToLocalStorage != null) {
            clientArr = JSON.parse(pushToLocalStorage);
        }
        clientArr.push(clientInfo);
        localStorage.setItem("Clarity_clients", JSON.stringify(clientArr));

        window.location.href = "homePage.html"
    }
}
signUp.addEventListener("click", Sign_Up)