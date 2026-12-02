const formLog = document.querySelector("#area-login")
const lembrarSenha = document.querySelector("#lembrar")
const keyBanco = "bancoUsuarios"
const BD_USUARIOS = JSON.parse(localStorage.getItem(keyBanco)) || []
const keySessao ="lembraUser"

const emailUsuario = document.querySelector("#email-usuario")
const senha = document.querySelector("#senha")

window.addEventListener("DOMContentLoaded", () => {
    const usuarioLogado = JSON.parse(localStorage.getItem(keySessao))
    if (usuarioLogado){
        emailUsuario.value = usuarioLogado.usuario
        senha.value = usuarioLogado.senha
        lembrarSenha.checked = true
    }
})


formLog.addEventListener("submit", (e) => {
    e.preventDefault()
    const avisoLog = document.querySelector("#aviso-log")

    const validaUserMail = BD_USUARIOS.some( (u) => u.email === emailUsuario.value.trim().toLowerCase() || u.usuario === emailUsuario.value.trim().toLowerCase() && u.senha === senha.value.trim()  ) 

    

    if (!validaUserMail){
        avisoLog.textContent = "Senha, email ou usuario incorretos!!!"
        avisoLog.style.color = "red"
        return
    }
    
    //Para guardar a senha para a proxima sessao
    if (lembrarSenha.checked) {
        const usuarioSalvo = {
            usuario:emailUsuario.value.trim().toLowerCase(),
            senha:senha.value.trim()            
        }
        localStorage.setItem(keySessao, JSON.stringify(usuarioSalvo))
    }else{
        localStorage.removeItem(keySessao)
    }

    formLog.reset()
    avisoLog.textContent = "Login realizado!! Redirecionando"
    avisoLog.style.color = "green"
    let contador = 1
    let tempoRed = setInterval(() => {
        if (contador == 3) {
            clearInterval(tempoRed)
            window.location.href = "index.html"
        }
            avisoLog.textContent += "."
            contador ++
    }, 500);
    
})