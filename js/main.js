/**
 * Main JavaScript File
 * Nexus Startup Landing Page
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // ========================================================================
    // NAVBAR SCROLL EFFECT
    // ========================================================================
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ========================================================================
    // MOBILE MENU TOGGLE
    // ========================================================================
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeMenuBtn = document.querySelector('.close-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMenu = () => {
        mobileMenu.classList.toggle('open');
        // Previne scroll quando o menu estiver aberto
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : 'auto';
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);
    closeMenuBtn.addEventListener('click', toggleMenu);
    
    // Fechar menu ao clicar num link no mobile
    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // ========================================================================
    // SCROLL REVEAL ANIMATION (Intersection Observer)
    // ========================================================================
    const revealElements = document.querySelectorAll('.reveal');

    // Opções do Observer: disparar quando 15% do elemento estiver visível
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Opcional: Para animar apenas uma vez e melhorar performance, podemos remover a observação.
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ========================================================================
    // MODAL & FORM VALIDATION LOGIC
    // ========================================================================
    const modal = document.getElementById('contact-modal');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const closeSuccessBtn = document.querySelector('.close-modal-success-btn');
    
    const form = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    // Abre o Modal
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Caso seja clicado no botão dentro do mobile menu, facha o menu antes.
            if(mobileMenu.classList.contains('open')) toggleMenu();

            modal.showModal();
            // Reset do estado caso tenha aberto e preenchido antes
            form.reset();
            form.style.display = 'block';
            formSuccess.classList.add('hidden');
            document.querySelectorAll('.form-group').forEach(fg => fg.classList.remove('error'));
        });
    });

    // Fecha o Modal via Botões
    const closeModal = () => {
        modal.close();
    };

    closeModalBtn.addEventListener('click', closeModal);
    closeSuccessBtn.addEventListener('click', closeModal);

    // Fechar modal ao clicar fora da "caixa" do modal
    modal.addEventListener('click', (e) => {
        const dialogDimensions = modal.getBoundingClientRect();
        if (
            e.clientX < dialogDimensions.left ||
            e.clientX > dialogDimensions.right ||
            e.clientY < dialogDimensions.top ||
            e.clientY > dialogDimensions.bottom
        ) {
            closeModal();
        }
    });

    // Submissão do Formulário e Validação
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Dados
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const companyInput = document.getElementById('company');

        let isValid = true;

        // Limpa erros anteriores
        document.querySelectorAll('.form-group').forEach(fg => fg.classList.remove('error'));

        // Validação Nome
        if (!nameInput.value.trim()) {
            nameInput.closest('.form-group').classList.add('error');
            isValid = false;
        }

        // Validação E-mail simples
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
            emailInput.closest('.form-group').classList.add('error');
            isValid = false;
        }

        // Validação Empresa
        if (!companyInput.value.trim()) {
            companyInput.closest('.form-group').classList.add('error');
            isValid = false;
        }

        if (isValid) {
            // Simulação de requests assíncrono pro Backend
            const submitBtn = document.getElementById('submit-btn');
            const originalText = submitBtn.innerHTML;
            
            // Estado de "Loading"
            submitBtn.innerHTML = 'Enviando...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Sucesso
                form.style.display = 'none';
                formSuccess.classList.remove('hidden');
                
                // Restaura o botão original no caso de fechar e reabrir
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1200);
        }
    });
});
