//===============================
// BOTÃO "INSCREVA-SE"
//===============================

const botao = document.getElementById("btnSaibaMais");

if (botao) {

    botao.addEventListener("click", function () {

        document
            .getElementById("formulario")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

}

//========================
//BOTÃO PROFESSOR

function mostrarProfessor() {
    alert("Nossos cursos são ministrados por professores especializados, com experiência no mercado e na formação na área de atuação.");
}


//==========================
//MOSTRAR MATERIAL
//===============================
function mostrarMaterial() {
    alert("Todos os nossos alunos recebem material didático digital para acompanhar as aulas online, com conteúdos atualizados.");
}

//====================================
// MOSTRAR CERTIFICADOS
//=====================================
function mostrarCertificado(){
    alert("Todos nossos certificados são validados.")
}

//===============================
//MOSTRAR MERCADO DE TRABALHO
//===============================
function mostrarPreparacao(){
   alert("Todos os nossos cursos são voltados para a preparação para o Mercado de Trabalho.") 
}

//===============================
// BUSCA CEP - ViaCEP
//===============================

const campoCEP = document.getElementById("cep");

if (campoCEP) {

    campoCEP.addEventListener("blur", buscarCEP);

}

function buscarCEP() {

    const cep = document
        .getElementById("cep")
        .value
        .replace(/\D/g, '');

    if (cep.length != 8) {

        alert("CEP inválido!");

        return;
    }

    fetch(`https://viacep.com.br/ws/${cep}/json/`)

        .then(response => response.json())

        .then(dados => {

            if (dados.erro) {

                alert("CEP não encontrado.");

                return;
            }

            document.getElementById("logradouro").value = dados.logradouro;
            document.getElementById("cidade").value = dados.localidade;
            document.getElementById("estado").value = dados.uf;

        })

        .catch(() => {

            alert("Erro ao consultar o CEP.");

        });

}

//===============================
// ENVIO DO FORMULÁRIO
//===============================

const formulario = document.getElementById("formulario");

if (formulario) {

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;

        if (nome === "" || email === "") {

            alert("Preencha todos os campos obrigatórios.");

            return;
        }

        alert(
            "Inscrição realizada com sucesso!\n\nObrigado por se inscrever em nossos cursos."
        );

        formulario.reset();

    });

}

//===============================
// MÁSCARA CEP
//===============================

if (campoCEP) {

    campoCEP.addEventListener("input", function () {

        let cep = this.value.replace(/\D/g, "");

        if (cep.length > 5) {

            cep = cep.replace(/^(\d{5})(\d)/, "$1-$2");

        }

        this.value = cep;

    });

}
