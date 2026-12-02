const formCad = document.querySelector("#area-cadastro")

const keyBanco = "bancoUsuarios"
const BD_USUARIOS = JSON.parse(localStorage.getItem(keyBanco)) || [] 


formCad.addEventListener("submit", (e) => {
    e.preventDefault()
    const nome = document.querySelector("#nome").value.trim()
    const usuario = document.querySelector("#usuario").value.trim()
    const email = document.querySelector("#email").value.trim()
    const senha = document.querySelector("#senha").value.trim()
    const confirmaSenha = document.querySelector("#confirma-senha").value.trim()

    const avisoCad = document.querySelector("#aviso-senha")

    // Validação de senha
    if (senha != confirmaSenha){
        avisoCad.textContent = "As senhas não coincidem!!!"
        avisoCad.style.color = "red"
        return
    }

    const usuarioExiste = BD_USUARIOS.some( (u) => u.usuario.toLowerCase() === usuario.toLowerCase()) 

    const emailExiste = BD_USUARIOS.some( (uganda) => uganda.email === email.toLowerCase()) 

    if (usuarioExiste){
        avisoCad.textContent = "Usuario já cadastrado!!!"
        avisoCad.style.color = "red"
        return
    }

    if (emailExiste){
        avisoCad.textContent = "Email já cadastrado!!!"
        avisoCad.style.color = "red"
        return
    }                   
    const novoUsuario = {   
        nome: nome.toLowerCase(),
        usuario: usuario.toLowerCase(),
        email: email.toLowerCase(),
        senha: senha
    }  //objeto = {}

    BD_USUARIOS.push(novoUsuario)

    localStorage.setItem(keyBanco, JSON.stringify(BD_USUARIOS))

    formCad.reset()
    avisoCad.textContent = "Cadastro realizado com sucesso!! Redirecionando"
    avisoCad.style.color = "green"
    let contador = 1
    let tempoRed = setInterval(() => {
        if (contador == 3) {
            clearInterval(tempoRed)
            window.location.href = "login.html"
        }
            avisoCad.textContent += "."
            contador ++
    }, 367);
    
})