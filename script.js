// Aguarda o HTML carregar completamente antes de executar o script
document.addEventListener('DOMContentLoaded', () => {


        /* ==========================================================================
       3. FUNCIONALIDADE: EFEITO DE DIGITAÇÃO NO TERMINAL
       ========================================================================== */
    const textoParaDigitar = "Sobre Mim_"; // O texto que será digitado
    const elementoTexto = document.getElementById('typing-text');
    let indexLetra = 0;

    function digitar() {
        if (indexLetra < textoParaDigitar.length) {
            // Se for o caractere "_", podemos trocar por algo mais tech ou apenas pular
            if (textoParaDigitar.charAt(indexLetra) === '_') {
                elementoTexto.innerHTML += ""; 
            } else {
                elementoTexto.innerHTML += textoParaDigitar.charAt(indexLetra);
            }
            indexLetra++;
            setTimeout(digitar, 150); // Velocidade da digitação (em milissegundos)
        }
    }
    
    // Inicia o efeito de digitação assim que a página carrega
    digitar();


    /* ==========================================================================
       1. FUNCIONALIDADE: ALTERNAR TEMA (CLARO / ESCURO)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    themeToggleBtn.addEventListener('click', () => {
        // Adiciona ou remove a classe .dark-theme do elemento <body>
        document.body.classList.toggle('dark-theme');
        
        // Altera o texto do botão para o usuário saber o que vai acontecer
        if (document.body.classList.contains('dark-theme')) {
            themeToggleBtn.textContent = 'Modo Claro';
        } else {
            themeToggleBtn.textContent = 'Alternar Tema';
        }
    });

    /* ==========================================================================
       2. FUNCIONALIDADE: VALIDAÇÃO DO FORMULÁRIO DE CONTATO
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (event) => {
        // Impede o formulário de recarregar a página ao clicar em enviar
        event.preventDefault();

        // Pega os valores digitados nos campos tirando espaços extras
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // Validação 1: Verificar se algum campo ficou vazio
        if (nome === '' || email === '' || mensagem === '') {
            alert('Por favor, preencha todos os campos antes de enviar.');
            return; // Interrompe a execução para não enviar
        }

        // Validação 2: Verificar se o e-mail tem um formato válido simples
        if (!email.includes('@') || !email.includes('.')) {
            alert('Por favor, insira um e-mail válido (exemplo@email.com).');
            return; // Interrompe a execução
        }

        // Se passar por todas as validações, simula o sucesso do envio
        alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi enviada com sucesso.`);
        
        // Limpa todos os campos do formulário para o usuário poder digitar outro
        contactForm.reset();
    });

});
