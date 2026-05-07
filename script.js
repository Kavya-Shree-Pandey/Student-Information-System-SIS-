// Login form



function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let savedEmail = localStorage.getItem("email");
  let savedPassword = localStorage.getItem("password");

 
  if (email === savedEmail && password === savedPassword) {
    alert("Login Successful");
    window.location.href = "Dashboard.html";
  } else {
    alert("Invalid Email or Password");
  }
}

// Registration Form

function register() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let confirmpassword = document.getElementById("confirm-password").value;

  if (password != confirmpassword) {
    alert("Password does not match");
    return;
  }

  localStorage.setItem("email", email);
  localStorage.setItem("password", password);
  localStorage.setItem("name", name);

  alert("Registration Successful");

  window.location.href = "login.html";
}

// Dashborad

function logout() {
  window.location.href = "login.html";
}

window.onload = function () {
  let name = localStorage.getItem("name");
  if (name) {
    document.getElementById("welcome").innerText = "Welcome," + name;
  }
};

// console.log(localStorage.getItem("name"))
document.getElementById("welcome").style.color = "navy";

if (window.innerWidth < 780) {
  document.getElementById("welcome").style.fontSize = "30px";
  document.getElementById("welcome").style.marginTop = "50px";
  document.getElementById("welcome").style.marginBottom = "0";
} else {
  document.getElementById("welcome").style.fontSize = "100px";
}

function addStudent() {
  window.location.href = "add-student.html";
}

function viewStudent() {
  window.location.href = "view-student.html";
}


