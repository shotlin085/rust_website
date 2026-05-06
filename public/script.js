document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-popup');
    const closeBtn = document.getElementById('close-popup');
    const overlay = document.getElementById('popup-overlay');
    const form = document.getElementById('subscribe-form');
    const successMsg = document.getElementById('success-message');

    // Open popup
    openBtn.addEventListener('click', () => {
        overlay.classList.remove('hidden');
    });

    // Close popup
    closeBtn.addEventListener('click', () => {
        overlay.classList.add('hidden');
        resetForm();
    });

    // Close on outside click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.add('hidden');
            resetForm();
        }
    });

    // Handle form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate API call
        const submitBtn = form.querySelector('.submit-btn');
        submitBtn.textContent = 'Subscribing...';
        submitBtn.disabled = true;

        setTimeout(() => {
            form.style.display = 'none';
            successMsg.classList.remove('hidden');
            
            setTimeout(() => {
                overlay.classList.add('hidden');
                resetForm();
            }, 2000);
        }, 1000);
    });

    function resetForm() {
        setTimeout(() => {
            form.reset();
            form.style.display = 'flex';
            successMsg.classList.add('hidden');
            const submitBtn = form.querySelector('.submit-btn');
            submitBtn.textContent = 'Subscribe';
            submitBtn.disabled = false;
        }, 400); // Wait for transition to finish
    }
});
