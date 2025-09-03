let nome = prompt("Digite seu nome:");

if (nome && nome.trim() !== "") {
  document.getElementById("saudacao").innerText = "Olá, " + nome + "!";
} else {
  document.getElementById("saudacao").innerText = "Olá, visitante!";
}
