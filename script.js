// Aguarda todo o HTML carregar antes de executar o script
document.addEventListener('DOMContentLoaded', () => {
    
    // --- FUNCIONALIDADE 1: ALTERNAR TEMA (CLARO/ESCURO) ---
    const themeButton = document.getElementById('theme-toggle');
    const body = document.body;

    themeButton.addEventListener('click', () => {
        // A função toggle adiciona a classe se não existir, e remove se existir
        body.classList.toggle('dark-theme');

        // Muda o texto do botão dependendo do tema atual
        if (body.classList.contains('dark-theme')) {
            themeButton.textContent = 'Modo Claro';
        } else {
            themeButton.textContent = 'Modo Escuro';
        }
    });

    // --- FUNCIONALIDADE 2: VALIDAÇÃO DO FORMULÁRIO ---
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', (event) => {
        // Previne o comportamento padrão (que é recarregar a página ao enviar)
        event.preventDefault();

        // Pega os valores dos campos
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // 1. Validação de campos vazios
        if (nome === '' || email === '' || mensagem === '') {
            alert('Erro: Por favor, preencha todos os campos!');
            return; // Para a execução do código aqui
        }

        // 2. Validação de formato de E-mail (Regex)
        // Verifica se tem texto + @ + texto + . + texto
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            alert('Erro: Insira um e-mail válido (exemplo: nome@dominio.com)');
            return;
        }

        // 3. Simulação de sucesso
        // Se passou por todas as validações acima:
        alert(`Sucesso! Obrigado pelo contato, ${nome}. Mensagem enviada.`);
        
        // Limpa os campos do formulário
        form.reset();
    });

});