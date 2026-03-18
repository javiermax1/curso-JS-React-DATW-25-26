document.addEventListener('DOMContentLoaded', () => {
    const loadBtn = document.getElementById('load-btn');
    const userContainer = document.getElementById('user-container');
    const btnText = loadBtn.querySelector('.btn-text');
    const spinner = loadBtn.querySelector('.spinner-border');

    loadBtn.addEventListener('click', async () => {
        // UI Loading State
        toggleLoading(true);
        userContainer.innerHTML = '';

        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');

            if (!response.ok) {
                throw new Error('Error al cargar los usuarios');
            }

            const users = await response.json();

            // Render Users
            renderUsers(users);
        } catch (error) {
            console.error('Error:', error);
            userContainer.innerHTML = `
                <div class="col-12 text-center">
                    <div class="alert alert-danger d-inline-block px-4 py-3 rounded-4" role="alert">
                        Hubo un error al cargar los datos. Por favor, inténtalo de nuevo.
                    </div>
                </div>
            `;
        } finally {
            toggleLoading(false);
        }
    });

    function toggleLoading(isLoading) {
        loadBtn.disabled = isLoading;
        if (isLoading) {
            btnText.textContent = 'Cargando...';
            spinner.classList.remove('d-none');
        } else {
            btnText.textContent = 'Cargar Usuarios';
            spinner.classList.add('d-none');
        }
    }

    function renderUsers(users) {
        users.forEach((user, index) => {
            const card = document.createElement('div');
            card.className = 'col-md-6 col-lg-4';
            card.style.animationDelay = `${index * 0.1}s`;

            card.innerHTML = `
                <div class="user-card">
                    <div class="user-icon">
                        ${user.name.charAt(0)}
                    </div>
                    <h2 class="user-name">${user.name}</h2>
                    <div class="user-info">
                        <strong>@</strong> ${user.username}
                    </div>
                    <div class="user-info mt-2">
                        <span>📧</span> ${user.email}
                    </div>
                    <div class="user-info">
                        <span>📍</span> ${user.address.city}, ${user.address.street}
                    </div>
                    <div class="user-info mt-3">
                        <span class="badge bg-primary bg-opacity-25 text-primary border border-primary border-opacity-25 px-3 py-2 rounded-pill">
                            ${user.company.name}
                        </span>
                    </div>
                </div>
            `;
            userContainer.appendChild(card);
        });
    }
});
