// Seleção de Elementos do DOM
const form = document.getElementById("checkoutForm");
const form2 = document.getElementById("antropometria");
const form3 = document.getElementById("form3");

const nomeInput = document.getElementById("nome");
const feedbackGlobal = document.getElementById("feedback-global");

const pesoInput = document.getElementById("peso");
const alturaInput = document.getElementById("altura");
const envergaduraInput = document.getElementById("envergadura");
const imcOutput = document.getElementById("imc");
const imcComment = document.getElementById("imc-comment");
const btnCalc = document.getElementById("btn-calc");

if (btnCalc) {
    btnCalc.addEventListener("click", calcularIMC);
}

function calcularIMC() {
    // clear previous errors/messages
    [pesoInput, alturaInput, envergaduraInput].forEach(el => el && el.classList.remove("erro"));
    document.getElementById("msg-peso").innerText = "";
    document.getElementById("msg-altura").innerText = "";
    document.getElementById("msg-envergadura").innerText = "";
    document.getElementById("msg-imc").innerText = "";

    const peso = parseFloat(pesoInput.value);
    const alturaCm = parseFloat(alturaInput.value);
    const enverg = parseFloat(envergaduraInput.value);

    let valid = true;
    if (!peso || peso <= 0) {
        pesoInput.classList.add("erro");
        document.getElementById("msg-peso").innerText = "Informe peso válido.";
        valid = false;
    }
    if (!alturaCm || alturaCm <= 0) {
        alturaInput.classList.add("erro");
        document.getElementById("msg-altura").innerText = "Informe altura válida.";
        valid = false;
    }
    if (!enverg || enverg <= 0) {
        envergaduraInput.classList.add("erro");
        document.getElementById("msg-envergadura").innerText = "Informe envergadura válida.";
        valid = false;
    }

    if (!valid) {
        mostrarFeedback("Preencha todos os campos antes de calcular o IMC.", "erro");
        return;
    }

    // convert cm -> m and compute BMI (kg / m^2)
    const alturaM = alturaCm / 100;
    const imc = peso / (alturaM * alturaM);
    const imcFixed = Math.round(imc * 10) / 10; // one decimal
    imcOutput.textContent = imcFixed.toFixed(1);

mostrarFeedback("IMC calculado.", "sucesso", true, 3000);

        imcOutput.classList.remove("imc-low", "imc-normal", "imc-overweight", "imc-obese");
    if (imcComment) imcComment.classList.remove("imc-low", "imc-normal", "imc-overweight", "imc-obese");


    if (imc < 18.5) {
        imcOutput.classList.add("imc-low");
        if (imcComment) { imcComment.classList.add("imc-low"); imcComment.textContent = "abaixo do peso"; }
    } else if (imc >= 18.5 && imc <= 24.9) {
        imcOutput.classList.add("imc-normal");
      if (imcComment) { imcComment.classList.add("imc-normal"); imcComment.textContent = "normal"; }
    } else if (imc >= 25 && imc <= 29.9) {
        imcOutput.classList.add("imc-overweight");
        if (imcComment) { imcComment.classList.add("imc-overweight"); imcComment.textContent = "sobrepeso"; }
    } else if (imc > 29.9) {
        imcOutput.classList.add("imc-obese");
       if (imcComment) { imcComment.classList.add("imc-obese"); imcComment.textContent = "obeso"; }
    } else {
        imcOutput.classList.add("imc-normal");
      if (imcComment) { imcComment.classList.add("imc-normal"); imcComment.textContent = ""; }
    }
}

form3.addEventListener("submit", function (event) {
    event.preventDefault();

    // Validate all required fields in form3
    const flex = document.getElementById("flex");
    const super_ = document.getElementById("super");
    const abs = document.getElementById("abs");
    const infer = document.getElementById("infer");
    const corrida = document.getElementById("corrida");
    const quadro = document.getElementById("quadro");
    const caminha = document.getElementById("caminha");

   const fields = [flex, abs, super_, infer, corrida, quadro, caminha];
    let allValid = true;

    // Clear previous errors first
    fields.forEach(field => {
        if (field) {
            field.classList.remove("erro");
            const msgId = "msg-" + field.id;
            const msgSpan = document.getElementById(msgId);
            if (msgSpan) msgSpan.innerText = "";
        }
    });

    // Validate each field
    fields.forEach(field => {
        if (!field || !field.value || parseFloat(field.value) <= 0) {
            if (field) {
                field.classList.add("erro");
                const msgId = "msg-" + field.id;
                const msgSpan = document.getElementById(msgId);
                if (msgSpan) msgSpan.innerText = "Campo obrigatório.";
            }
            allValid = false;
        }
    });

    if (!allValid) {
        mostrarFeedback("Preencha todos os campos antes de finalizar.", "erro");
        return;
    }

    mostrarFeedback("Avaliação finalizada com sucesso!", "sucesso");
    // Here you can send data to a server or process it
});

// IHM - PREVENÇÃO DE ERROS (Shneiderman):
// Validar assim que o usuário sai do campo (evento 'blur'),
// em vez de esperar ele clicar em enviar e se frustrar.
nomeInput.addEventListener("blur", function () {
    validarNome();
});

// Evento de Envio do Formulário
form.addEventListener("submit", function (event) {
    event.preventDefault(); // Impede o recarregamento da página
    const nascimentoInput = document.getElementById("nascimento");
    const escolaInput = document.getElementById("escola");
    const sexoInputs = Array.from(document.querySelectorAll('input[name="sexo"]'));
    const dorInputs = Array.from(document.querySelectorAll('input[name="dor"]'));
    const tontInputs = Array.from(document.querySelectorAll('input[name="tont"]'));

const msgNome = document.getElementById("msg-nome");
    const msgNascimento = document.getElementById("msg-nascimento");
    const msgEscola = document.getElementById("msg-escola");
    const msgSexo = document.getElementById("msg-sexo");
    const msgEscolha = document.getElementById("msg-escolha");

    [nomeInput, nascimentoInput, escolaInput].forEach(el => {
        if (el) el.classList.remove("erro");
    });
    sexoInputs.forEach(i => i.classList.remove("erro"));
    dorInputs.forEach(i => i.classList.remove("erro"));
    tontInputs.forEach(i => i.classList.remove("erro"));
[msgNome, msgNascimento, msgEscola, msgSexo, msgEscolha].forEach(s => {
        if (s) s.textContent = "";
    });

    let valid = true;

    if (!nomeInput || !nomeInput.value.trim()) {
        if (nomeInput) nomeInput.classList.add("erro");
        if (msgNome) msgNome.textContent = "Informe o nome.";
        valid = false;
    }

    if (!nascimentoInput || !nascimentoInput.value) {
        if (nascimentoInput) nascimentoInput.classList.add("erro");
        if (msgNascimento) msgNascimento.textContent = "Informe a data de nascimento.";
        valid = false;
    }

    if (!escolaInput || !escolaInput.value.trim()) {
        if (escolaInput) escolaInput.classList.add("erro");
        if (msgEscola) msgEscola.textContent = "Informe a escola/turma.";
        valid = false;
    }

    if (!document.querySelector('input[name="sexo"]:checked')) {
        sexoInputs.forEach(i => i.classList.add("erro"));
        if (msgSexo) msgSexo.textContent = "Selecione o sexo.";
        valid = false;
    }


  // Check if either dor or tont is "SIM" — block progression
   const dorSim = document.querySelector('input[name="dor"][value="SIM"]:checked');
   const tontSim = document.querySelector('input[name="tont"][value="SIM"]:checked');
   if (dorSim || tontSim) {
         if (dorSim) dorInputs.forEach(i => i.classList.add("erro"));
         if (tontSim) tontInputs.forEach(i => i.classList.add("erro"));
       if (msgEscolha) msgEscolha.textContent = "Você não pode prosseguir, os testes motores podem ser perigosos.";
       mostrarFeedback("Você não pode prosseguir, os testes motores podem ser perigosos.", "erro");
       return;
   }

       // ensure both radio groups (dor and tont) answered (only if SIM check passed)
    if (!document.querySelector('input[name="dor"]:checked') || !document.querySelector('input[name="tont"]:checked')) {
        dorInputs.forEach(i => i.classList.add("erro"));
        tontInputs.forEach(i => i.classList.add("erro"));
        if (msgEscolha) msgEscolha.textContent = "Responda as perguntas de triagem.";
        valid = false;
    }

    if (!valid) {
        mostrarFeedback("Corrija os campos em vermelho.", "erro");
        return;
    }

    // proceed: hide form1 and show form2 (same behavior as before)
    form.classList.add("hidden");
    if (form2) form2.classList.remove("hidden");
});
    // IHM - FEEDBACK INFORMATIVO:
    // Validar tudo antes de prosseguir
  /*  const nomeValido = validarNome();

if (nomeValido) {
        // Ir para formulário 2
        form.classList.add("hidden");
        form2.classList.remove("hidden");
    } else {
        mostrarFeedback("Verifique os campos em vermelho.", "erro");
    }
});
*/

function voltarForm2() {
    if (form3) form3.classList.add("hidden");
    if (form2) form2.classList.remove("hidden");
}
function voltarForm1() {
    form2.classList.add("hidden");
    form.classList.remove("hidden");
}

let __fbTimeout;
function mostrarFeedback(mensagem, tipo = 'info', autoHide = true, ms = 4000) {
    if (!feedbackGlobal) return;
    feedbackGlobal.innerText = mensagem;
    feedbackGlobal.classList.remove('hidden', 'sucesso', 'erro', 'info');
    feedbackGlobal.classList.add(tipo === 'erro' ? 'erro' : (tipo === 'sucesso' ? 'sucesso' : 'info'));

    // preserve the previous visual formatting
    if (tipo === "sucesso") {
        feedbackGlobal.style.backgroundColor = "#d4edda";
        feedbackGlobal.style.color = "#155724";
        feedbackGlobal.style.border = "1px solid #c3e6cb";
    } else if (tipo === "erro") {
        feedbackGlobal.style.backgroundColor = "#f8d7da";
        feedbackGlobal.style.color = "#721c24";
        feedbackGlobal.style.border = "1px solid #f5c6cb";
    } else {
        feedbackGlobal.style.backgroundColor = "";
        feedbackGlobal.style.color = "";
        feedbackGlobal.style.border = "";
    }

    feedbackGlobal.style.padding = "15px";
    feedbackGlobal.style.marginTop = "20px";
    feedbackGlobal.style.borderRadius = "5px";
    feedbackGlobal.style.textAlign = "center";

    clearTimeout(__fbTimeout);
    if (autoHide) __fbTimeout = setTimeout(() => feedbackGlobal.classList.add('hidden'), ms);
}
window.mostrarFeedback = mostrarFeedback;

// hide global feedback AND clear field-level error state as soon as user edits a control
document.querySelectorAll('input, textarea, select').forEach(el => {
   
 const clearField = (field) => {
        if (feedbackGlobal) feedbackGlobal.classList.add('hidden');
        if (!field) return;

        if (field.type === 'radio') {
            // only remove .erro from this specific radio's group
            document.querySelectorAll(`input[name="${field.name}"]`).forEach(r => r.classList.remove('erro'));
        // clear the corresponding message span
      if (field.name === 'sexo') {
           const msg = document.getElementById('msg-sexo'); 
           if (msg) msg.textContent = '';
       } else if (field.name === 'dor') {
           const msg = document.getElementById('msg-escolha'); 
           if (msg) msg.textContent = '';
       } else if (field.name === 'tont') {
           const msg = document.getElementById('msg-escolha'); 
           if (msg) msg.textContent = '';
       }
       
        } else {
            field.classList.remove('erro');
            const msg = document.getElementById('msg-' + field.id);
            if (msg) msg.textContent = '';
        }
    };

   if (el.type === 'radio') {
        el.addEventListener('change', () => clearField(el));
    } else {
        el.addEventListener('input', () => clearField(el));
        el.addEventListener('change', () => clearField(el));
    }
});


// Função de Validação
function validarNome() {
    const valor = nomeInput.value.trim();
    const msgSpan = document.getElementById("msg-nome");

    if (valor.length < 3) {
        // Feedback Visual de Erro
        nomeInput.classList.add("erro");
        msgSpan.innerText = "O nome deve ter pelo menos 3 letras.";
        return false;
    } else {
        // Feedback Visual de Sucesso/Limpeza
        nomeInput.classList.remove("erro");
        msgSpan.innerText = "";
        return true;
    }
}

const clearImc = () => {
    if (!imcOutput) return;
    imcOutput.textContent = "——";
    imcOutput.classList.remove("imc-low", "imc-normal", "imc-overweight", "imc-obese", "erro");
    if (imcComment) {
        imcComment.textContent = "";
        imcComment.classList.remove("imc-low", "imc-normal", "imc-overweight", "imc-obese");
    }
    const msgImc = document.getElementById("msg-imc");
    if (msgImc) msgImc.textContent = "";
};

// clear per-field error + mark IMC stale on edit
[pesoInput, alturaInput, envergaduraInput].forEach(el => {
    if (!el) return;
    const onEdit = () => {
        el.classList.remove("erro");
        const msg = document.getElementById("msg-" + el.id);
        if (msg) msg.textContent = "";
        if (feedbackGlobal) feedbackGlobal.classList.add("hidden");
        // changing any antropometry value invalidates the previously computed IMC
        clearImc();
    };
    el.addEventListener("input", onEdit);
    el.addEventListener("change", onEdit);
});

// helper to know whether IMC was actually calculated
function isImcCalculated() {
    if (!imcOutput) return false;
    const txt = (imcOutput.textContent || "").trim();
    if (!txt) return false;
    if (/^—+$/.test(txt)) return false; // default placeholder
    return !isNaN(parseFloat(txt));
}

// Validate form2 before progressing — require peso, altura, envergadura AND calculated IMC
if (form2) {
    form2.addEventListener("submit", function (event) {
        event.preventDefault();

        // clear previous states
        [pesoInput, alturaInput, envergaduraInput].forEach(el => {
            if (el) el.classList.remove("erro");
            const msg = document.getElementById("msg-" + (el && el.id));
            if (msg) msg.textContent = "";
        });
        const msgImc = document.getElementById("msg-imc");
        if (msgImc) msgImc.textContent = "";

        let valid = true;
        const peso = pesoInput ? parseFloat(pesoInput.value) : NaN;
        const altura = alturaInput ? parseFloat(alturaInput.value) : NaN;
        const enver = envergaduraInput ? parseFloat(envergaduraInput.value) : NaN;

        if (!peso || isNaN(peso) || peso <= 0) {
            if (pesoInput) pesoInput.classList.add("erro");
            const msg = document.getElementById("msg-peso"); if (msg) msg.textContent = "Informe peso válido.";
            valid = false;
        }
        if (!altura || isNaN(altura) || altura <= 0) {
            if (alturaInput) alturaInput.classList.add("erro");
            const msg = document.getElementById("msg-altura"); if (msg) msg.textContent = "Informe altura válida.";
            valid = false;
        }
        if (!enver || isNaN(enver) || enver <= 0) {
            if (envergaduraInput) envergaduraInput.classList.add("erro");
            const msg = document.getElementById("msg-envergadura"); if (msg) msg.textContent = "Informe envergadura válida.";
            valid = false;
        }

        if (!valid) {
            mostrarFeedback("Corrija os campos em vermelho antes de prosseguir.", "erro");
            return;
        }

        // require IMC calculation
        if (!isImcCalculated()) {
            if (msgImc) msgImc.textContent = "Calcule o IMC antes de prosseguir.";
            if (imcOutput) imcOutput.classList.add("erro");
            mostrarFeedback("Calcule o IMC antes de prosseguir.", "erro");
            return;
        }

        // all good — proceed to next form (same behavior used previously)
        form2.classList.add("hidden");
        if (form3) form3.classList.remove("hidden");

        // copy classification or imc value if needed
        const classificacao = document.getElementById("classificacao");
        if (classificacao && imcOutput) classificacao.value = imcOutput.textContent || "";
    });
}

/* Função Utilitária para Feedback Global
function mostrarFeedback(mensagem, tipo) {
    feedbackGlobal.innerText = mensagem;
    feedbackGlobal.classList.remove("hidden");

    // Cores baseadas em percepção (Verde = Bom, Vermelho = Ruim)
    if (tipo === "sucesso") {
        feedbackGlobal.style.backgroundColor = "#d4edda";
        feedbackGlobal.style.color = "#155724";
        feedbackGlobal.style.border = "1px solid #c3e6cb";
    } else {
        feedbackGlobal.style.backgroundColor = "#f8d7da";
        feedbackGlobal.style.color = "#721c24";
        feedbackGlobal.style.border = "1px solid #f5c6cb";
    }

    feedbackGlobal.style.padding = "15px";
    feedbackGlobal.style.marginTop = "20px";
    feedbackGlobal.style.borderRadius = "5px";
    feedbackGlobal.style.textAlign = "center";
}
*/