function generatePassword() {
  const length = document.getElementById("length").value;
  const useNumbers = document.getElementById("numbers").checked;
  const useSymbols = document.getElementById("symbols").checked;

  const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

  let chars = letters;

  if (useNumbers) chars += numbers;
  if (useSymbols) chars += symbols;

  let password = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  document.getElementById("output").innerText = password;
}

function copyPassword() {
  const text = document.getElementById("output").innerText;
  navigator.clipboard.writeText(text);
  alert("Senha copiada!");
}