const formCad = document.querySelector("#area-cadastro")

const keyBanco = "bancoUsuarios"
const BD_USUARIOS = JSON.parse(localStorage.getItem(keyBanco)) || [] 


formCad.addEventListener("submit", (e) => {
    e.preventDefault()
    const nome = document.querySelector("#nome").value
    const usuario = document.querySelector("#usuario").value
    const email = document.querySelector("#email").value
    const senha = document.querySelector("#senha").value
    const confirmaSenha = document.querySelector("#confirma-senha").value

    const avisoCad = document.querySelector("#aviso-senha")


    console.log(nome)
    // Validação de senha
    if (senha != confirmaSenha){
        avisoCad.textContent = "As senhas não coincidem!!!"
        return
    }

    const usuarioExiste = BD_USUARIOS.some( (u) => {
        u.usuario.toLowerCase() === usuario.toLowerCase()
    }) 
    const emailExiste = BD_USUARIOS.some( (uganda) => {
        uganda.email === email.toLowerCase()
    }) 

    if (usuarioExiste){
        avisoCad.textContent = "Usuario já cadastrado!!!"
        return
    }

    if (emailExiste){
        avisoCad.textContent = "Email já cadastrado!!!"
        return
    }

    console.log(" O usuario existe? " + usuarioExiste)
    console.log(" O email existe? " + emailExiste)

    const novoUsuario = {   
        nome: nome.toLowerCase(),
        usuario: usuario.toLowerCase(),
        email: email.toLowerCase(),
        senha: senha
    }  //objeto = {}

    BD_USUARIOS.push(novoUsuario)

    localStorage.setItem(keyBanco, JSON.stringify(BD_USUARIOS))

})