// Character sets used to build the password
var upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var lowerChars = "abcdefghijklmnopqrstuvwxyz";
var numberChars = "0123456789";
var symbolChars = "!@#$%^&*()_+";

// Get all the elements we need
var lengthRange = document.getElementById("lengthRange");
var lengthLabel = document.getElementById("lengthLabel");

var upperCheck = document.getElementById("upperCheck");
var lowerCheck = document.getElementById("lowerCheck");
var numberCheck = document.getElementById("numberCheck");
var symbolCheck = document.getElementById("symbolCheck");

var passwordBox = document.getElementById("passwordBox");
var generateBtn = document.getElementById("generateBtn");
var copyBtn = document.getElementById("copyBtn");
var errorMsg = document.getElementById("errorMsg");
var copyMsg = document.getElementById("copyMsg");

// Update the length number on screen when slider moves
lengthRange.addEventListener("input", function () {
  lengthLabel.textContent = lengthRange.value;
});

// When Generate button is clicked
generateBtn.addEventListener("click", function () {
  generatePassword();
});

function generatePassword() {
  var length = lengthRange.value;
  var charPool = "";

  // Build the pool of allowed characters based on checkboxes
  if (upperCheck.checked) {
    charPool += upperChars;
  }
  if (lowerCheck.checked) {
    charPool += lowerChars;
  }
  if (numberCheck.checked) {
    charPool += numberChars;
  }
  if (symbolCheck.checked) {
    charPool += symbolChars;
  }

  // Validation - check if at least one option is selected
  if (charPool === "") {
    errorMsg.style.display = "block";
    passwordBox.value = "";
    return;
  } else {
    errorMsg.style.display = "none";
  }

  // Build the password
  var password = "";
  for (var i = 0; i < length; i++) {
    var randomIndex = Math.floor(Math.random() * charPool.length);
    password += charPool[randomIndex];
  }

  passwordBox.value = password;
  copyMsg.style.display = "none"; // hide old copy message when new password is made
}

// Copy button functionality
copyBtn.addEventListener("click", function () {
  if (passwordBox.value === "") {
    return;
  }
  navigator.clipboard.writeText(passwordBox.value);
  copyMsg.style.display = "block";
});

// Generate a password automatically when page loads
generatePassword();
