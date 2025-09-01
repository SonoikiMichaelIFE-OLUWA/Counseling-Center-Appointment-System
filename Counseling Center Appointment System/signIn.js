let password = document.getElementById("password");
let email = document.getElementById("email");
let signIn = document.getElementById("signIn");
let invalidPair = document.getElementById("invalidPair")
let signInCheck = false;

function Sign_In() {
    if (email.value == "" || email.value == null) {
        email.nextElementSibling.innerHTML = "Email is required";
        signInCheck = false;
    } else {
        email.nextElementSibling.innerHTML = "";
        signInCheck = true;
    }
    if (password.value == "" || password.value == null) {
        password.nextElementSibling.innerHTML = "Password is required";
        signInCheck = false;
    } else {
        if (password.value.length < 8) {
            password.nextElementSibling.innerHTML = "Password must contain at least 8 characters";
            signInCheck = false;
        } else {
            password.nextElementSibling.innerHTML = "";
            signInCheck = true;
        }
    }
    let signedInClients = localStorage.getItem("Clarity_clients");
    if (signedInClients == null) {
        alert("Client Not Found!");
        return;
    }
    let allClients = JSON.parse(signedInClients);
    let clientsObj = {};
    for (let i = 0; i < allClients.length; i++) {
        if (allClients[i].clientEmail == email.value && allClients[i].clientPassword == password.value) {
            clientsObj = allClients[i];
            break;
        } else {
            clientsObj = {};
        }
        
    }

    if (signInCheck == true && clientsObj.clientEmail) {
        invalidPair.nextElementSibling.innerHTML = "";
        localStorage.setItem("Clarity_signedin_client", JSON.stringify(clientsObj));
        window.location.href = "homePage.html";
    } else if (signInCheck == false){
        invalidPair.nextElementSibling.innerHTML = "";
    } else {
        invalidPair.nextElementSibling.innerHTML = "Invalid Email & Password combination";
    }
}

signIn.addEventListener("click", Sign_In);