document.addEventListener('DOMContentLoaded', () => {
    const showApologyBtn = document.getElementById('show-apology-btn');
    const introCard = document.getElementById('intro-card');
    const apologyCard = document.getElementById('apology-card');
    const confirmationCard = document.getElementById('confirmation-card');

    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    
    showApologyBtn.addEventListener('click', () => {
        introCard.classList.add('hidden');
        apologyCard.classList.remove('hidden');
    });

    yesBtn.addEventListener('click', () => {
        apologyCard.classList.add('hidden');
        confirmationCard.classList.remove('hidden');
    });

    const MOVE_RANGE = 80;

    noBtn.addEventListener('mouseover', () => {
        const randomX = Math.random() * MOVE_RANGE - (MOVE_RANGE / 2);
        const randomY = Math.random() * MOVE_RANGE - (MOVE_RANGE / 2); 

        noBtn.style.position = 'relative'; 
        noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;

        noBtn.textContent = 'Ops! Tente o "Sim" 😉';
        noBtn.style.backgroundColor = '#ffcdd2'; 
    });

    noBtn.addEventListener('mouseout', () => {
        noBtn.textContent = 'Não, ainda estou bravo!';
        noBtn.style.backgroundColor = '#ff6e87';
    });

    noBtn.addEventListener('click', (e) => {
        e.preventDefault(); 
        alert('Essa opção não é válida! Por favor, me desculpa... 🥺');
    });
});