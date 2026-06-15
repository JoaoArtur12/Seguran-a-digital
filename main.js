let length = 12;

function increase() {
  if (length < 64) {
    length++;
    document.getElementById("length").innerText = length;
    updateStrength();
  }
}

function decrease() {
  if (length > 4) {
    length--;
    document.getElementById("length").innerText = length;
    updateStrength();
  }
}

function generatePassword() {
  const upper = document.getElementById("upper").checked;
  const lower = document.getElementById("lower").checked;
  const numbers = document.getElementById("numbers").checked;
  const symbols = document.getElementById("symbols").checked;

  let chars = "";

  if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
  if (numbers) chars += "0123456789";
  if (symbols) chars += "!@#$%^&*()_+[]{}<>?";

  if (chars === "") {
    alert("Selecione pelo menos uma opção!");
    return;
  }

  let password = "";

  for (let i = 0; i < length; i++) {
    const rand = Math.floor(Math.random() * chars.length);
    password += chars[rand];
  }

  document.getElementById("output").innerText = password;
}

function updateStrength() {
  const bar = document.getElementById("bar");
  const text = document.getElementById("strength-text");

  let strength = "fraca";
  let width = "30%";
  let color = "red";

  if (length >= 8 && length < 16) {
    strength = "média";
    width = "60%";
    color = "orange";
  } else if (length >= 16) {
    strength = "forte";
    width = "100%";
    color = "green";
  }

  bar.style.width = width;
  bar.style.background = color;
  text.innerText = strength.charAt(0).toUpperCase() + strength.slice(1);
}

updateStrength();