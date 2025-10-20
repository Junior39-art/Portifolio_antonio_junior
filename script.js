// Alternar tema claro/escuro
const botaoTema = document.getElementById("temaBtn");
botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  botaoTema.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// Validação do formulário
const form = document.getElementById("formContato");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !email || !mensagem) {
    alert("Por favor, preencha todos os campos!");
    return;
  }

  const emailValido = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!emailValido.test(email)) {
    alert("Digite um e-mail válido!");
    return;
  }

  alert("Mensagem enviada com sucesso!");
  form.reset();
});
// ===== CALCULADORA INTERATIVA =====
const btnAbrir = document.getElementById("abrirCalculadora");
const calcContainer = document.getElementById("calculadora-container");
const btnFechar = document.getElementById("fecharCalculadora");
const display = document.getElementById("display");
const botoes = document.querySelectorAll(".btn-calc");

btnAbrir.addEventListener("click", () => {
  calcContainer.style.display = "flex";
  window.scrollTo({ top: calcContainer.offsetTop - 100, behavior: "smooth" });
});

btnFechar.addEventListener("click", () => {
  calcContainer.style.display = "none";
  display.value = "";
});

// Função da calculadora
botoes.forEach(btn => {
  btn.addEventListener("click", () => {
    const valor = btn.textContent;

    if (valor === "C") {
      display.value = "";
    } else if (valor === "=") {
      try {
        display.value = eval(display.value) || "";
      } catch {
        display.value = "Erro";
      }
    } else {
      display.value += valor;
    }
  });
});
