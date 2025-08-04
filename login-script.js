// Dados de usuários para demonstração
const users = [
  { username: "admin", password: "admin123", role: "Administrador" },
  { username: "operador", password: "op123", role: "Operador" },
  { username: "supervisor", password: "sup123", role: "Supervisor" },
  { username: "manutencao", password: "man123", role: "Manutenção" },
]

// Função para atualizar horário
function updateTime() {
  const now = new Date()
  const timeString = now.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  })

  const lastUpdateElement = document.getElementById("lastUpdate")
  if (lastUpdateElement) {
    lastUpdateElement.textContent = timeString
  }
}

// Função para mostrar alertas
function showAlert(type, title, message, duration = 5000) {
  const alertContainer = document.getElementById("alertContainer")
  const alertId = "alert-" + Date.now()

  const alertElement = document.createElement("div")
  alertElement.className = `alert ${type}`
  alertElement.id = alertId

  let icon = "fas fa-info-circle"
  if (type === "success") icon = "fas fa-check-circle"
  if (type === "error") icon = "fas fa-exclamation-circle"
  if (type === "warning") icon = "fas fa-exclamation-triangle"

  alertElement.innerHTML = `
        <i class="${icon}"></i>
        <div class="alert-content">
            <div class="alert-title">${title}</div>
            <div class="alert-message">${message}</div>
        </div>
    `

  alertContainer.appendChild(alertElement)

  // Remove o alerta após o tempo especificado
  setTimeout(() => {
    alertElement.style.animation = "slideInAlert 0.3s ease-out reverse"
    setTimeout(() => {
      if (alertElement.parentNode) {
        alertElement.parentNode.removeChild(alertElement)
      }
    }, 300)
  }, duration)
}

// Função para toggle da senha
function initializePasswordToggle() {
  const passwordToggle = document.getElementById("passwordToggle")
  const passwordInput = document.getElementById("password")

  passwordToggle.addEventListener("click", () => {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password"
    passwordInput.setAttribute("type", type)

    const icon = passwordToggle.querySelector("i")
    icon.className = type === "password" ? "fas fa-eye" : "fas fa-eye-slash"
  })
}

// Função para validar login
function validateLogin(username, password) {
  const user = users.find((u) => u.username === username && u.password === password)
  return user
}

// Função para simular loading
function showLoading(show) {
  const loginBtn = document.getElementById("loginBtn")
  const loadingSpinner = document.getElementById("loadingSpinner")

  if (show) {
    loginBtn.classList.add("loading")
    loginBtn.disabled = true
  } else {
    loginBtn.classList.remove("loading")
    loginBtn.disabled = false
  }
}

// Função para processar login
async function processLogin(username, password) {
  showLoading(true)

  // Simula delay de autenticação
  await new Promise((resolve) => setTimeout(resolve, 2000))

  const user = validateLogin(username, password)

  if (user) {
    // Login bem-sucedido
    showAlert("success", "Login Realizado", `Bem-vindo, ${user.role}!`)

    // Salva dados do usuário no localStorage
    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        username: user.username,
        role: user.role,
        loginTime: new Date().toISOString(),
      }),
    )

    // Redireciona para o dashboard após 1.5 segundos
    setTimeout(() => {
      window.location.href = "index.html"
    }, 1500)
  } else {
    // Login falhou
    showAlert("error", "Erro de Autenticação", "Usuário ou senha incorretos")
    showLoading(false)

    // Limpa o campo de senha
    document.getElementById("password").value = ""
    document.getElementById("password").focus()
  }
}

// Função para inicializar o formulário
function initializeLoginForm() {
  const loginForm = document.getElementById("loginForm")

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const username = document.getElementById("username").value.trim()
    const password = document.getElementById("password").value

    if (!username || !password) {
      showAlert("warning", "Campos Obrigatórios", "Por favor, preencha todos os campos")
      return
    }

    await processLogin(username, password)
  })
}

// Função para verificar se já está logado
function checkExistingLogin() {
  const currentUser = localStorage.getItem("currentUser")
  if (currentUser) {
    const userData = JSON.parse(currentUser)
    const loginTime = new Date(userData.loginTime)
    const now = new Date()
    const hoursDiff = (now - loginTime) / (1000 * 60 * 60)

    // Se o login foi há menos de 8 horas, redireciona automaticamente
    if (hoursDiff < 8) {
      showAlert("success", "Sessão Ativa", "Redirecionando para o dashboard...")
      setTimeout(() => {
        window.location.href = "index.html"
      }, 1500)
      return true
    } else {
      // Remove sessão expirada
      localStorage.removeItem("currentUser")
    }
  }
  return false
}

// Função para adicionar efeitos visuais
function addVisualEffects() {
  // Efeito de digitação nos campos
  const inputs = document.querySelectorAll(".form-input")
  inputs.forEach((input) => {
    input.addEventListener("focus", () => {
      input.parentElement.style.transform = "scale(1.02)"
      input.parentElement.style.transition = "transform 0.2s ease"
    })

    input.addEventListener("blur", () => {
      input.parentElement.style.transform = "scale(1)"
    })
  })

  // Efeito hover no botão de login
  const loginBtn = document.getElementById("loginBtn")
  loginBtn.addEventListener("mouseenter", () => {
    if (!loginBtn.classList.contains("loading")) {
      loginBtn.style.transform = "translateY(-2px)"
    }
  })

  loginBtn.addEventListener("mouseleave", () => {
    if (!loginBtn.classList.contains("loading")) {
      loginBtn.style.transform = "translateY(0)"
    }
  })
}

// Função para mostrar dicas de usuários (apenas para demonstração)
function showUserHints() {
  setTimeout(() => {
    showAlert(
      "info",
      "Usuários de Demonstração",
      "admin/admin123 | operador/op123 | supervisor/sup123 | manutencao/man123",
      10000,
    )
  }, 3000)
}

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  // Verifica se já existe uma sessão ativa
  if (checkExistingLogin()) {
    return
  }

  // Inicializa componentes
  updateTime()
  setInterval(updateTime, 1000)

  initializePasswordToggle()
  initializeLoginForm()
  addVisualEffects()

  // Mostra dicas de usuários para demonstração
  showUserHints()

  // Foco inicial no campo de usuário
  document.getElementById("username").focus()

  // Mensagem de boas-vindas
  setTimeout(() => {
    showAlert("info", "Sistema I-PAIN", "Bem-vindo ao sistema de monitoramento industrial")
  }, 1000)
})

// Função para logout (será usada no dashboard)
function logout() {
  localStorage.removeItem("currentUser")
  showAlert("success", "Logout Realizado", "Sessão encerrada com sucesso")
  setTimeout(() => {
    window.location.href = "login.html"
  }, 1500)
}

// Exporta função de logout para uso global
window.logout = logout
