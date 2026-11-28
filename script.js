// ==========================================
// 1. DOM INTERACTION: PROJECT CATEGORY FILTER
// ==========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterButtons.length > 0) {
    filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Update active button look and screen reader state
            filterButtons.forEach(function(btn) {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');

            // Show or hide cards based on data-category
            const selectedCategory = button.getAttribute('data-filter');

            projectCards.forEach(function(card) {
                const cardCategory = card.getAttribute('data-category');
                if (selectedCategory === 'all' || cardCategory === selectedCategory) {
                    card.hidden = false;
                } else {
                    card.hidden = true;
                }
            });
        });
    });
}


// ==========================================
// 2. FORM VALIDATION (WITH LIVE ERROR CLEARING)
// ==========================================
const contactForm = document.querySelector('#contact-form');

if (contactForm) {
    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');
    const messageInput = document.querySelector('#message');

    const nameError = document.querySelector('#name-error');
    const emailError = document.querySelector('#email-error');
    const messageError = document.querySelector('#message-error');
    const formSuccess = document.querySelector('#form-success');

    // Clear errors right away as the user types to fix each field
    nameInput.addEventListener('input', function() {
        if (nameInput.value.trim() !== '') {
            nameError.hidden = true;
            nameInput.removeAttribute('aria-invalid');
        }
    });

    emailInput.addEventListener('input', function() {
        if (emailInput.value.trim() !== '' && emailInput.value.includes('@')) {
            emailError.hidden = true;
            emailInput.removeAttribute('aria-invalid');
        }
    });

    messageInput.addEventListener('input', function() {
        if (messageInput.value.trim() !== '') {
            messageError.hidden = true;
            messageInput.removeAttribute('aria-invalid');
        }
    });

    // Check all fields when the form is submitted
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        let isValid = true;
        formSuccess.hidden = true;

        if (nameInput.value.trim() === '') {
            nameError.hidden = false;
            nameInput.setAttribute('aria-invalid', 'true');
            isValid = false;
        }

        if (emailInput.value.trim() === '' || !emailInput.value.includes('@')) {
            emailError.hidden = false;
            emailInput.setAttribute('aria-invalid', 'true');
            isValid = false;
        }

        if (messageInput.value.trim() === '') {
            messageError.hidden = false;
            messageInput.setAttribute('aria-invalid', 'true');
            isValid = false;
        }

        if (isValid) {
            formSuccess.hidden = false;
            contactForm.reset();
        }
    });
}


// ==========================================
// 3. BONUS API FETCH: LIVE GITHUB PROFILE DATA
// ==========================================
const githubContainer = document.querySelector('#github-profile');

async function loadGitHubStats() {
    if (!githubContainer) return;

    try {
        const response = await fetch('https://api.github.com/users/tager112');
        
        if (!response.ok) {
            throw new Error('Could not reach GitHub API');
        }

        const data = await response.json();

        githubContainer.innerHTML = `
            <p><strong>GitHub Handle:</strong> ${data.login}</p>
            <p><strong>Public Repositories:</strong> ${data.public_repos}</p>
            <a class="button" href="${data.html_url}" target="_blank" rel="noopener">View My GitHub Profile</a>
        `;
    } catch (error) {
        githubContainer.innerHTML = `
            <p class="error-message" role="alert">Unable to load live GitHub stats right now. Please try again later.</p>
        `;
    }
}

loadGitHubStats();
