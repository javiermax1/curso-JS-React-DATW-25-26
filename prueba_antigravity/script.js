document.getElementById('fetchBtn').addEventListener('click', fetchUsers);

async function fetchUsers() {
    const btn = document.getElementById('fetchBtn');
    const text = document.getElementById('btnText');
    const loader = document.getElementById('btnLoader');
    const container = document.getElementById('results');

    // UI Feedback: Loading state
    btn.disabled = true;
    text.textContent = 'Cargando...';
    loader.classList.remove('d-none');
    container.innerHTML = ''; // Clear previous results

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Error en la petición');
        
        const users = await response.json();
        
        // Render users
        displayUsers(users);
        
        // UI Feedback: Success state
        text.textContent = 'Recargar Usuarios';
    } catch (error) {
        console.error('Fetch error:', error);
        container.innerHTML = `
            <div class="col-12 text-center">
                <div class="alert alert-danger shadow-lg rounded-pill" role="alert">
                    ⚠️ No se pudieron cargar los datos. Inténtelo de nuevo.
                </div>
            </div>
        `;
        text.textContent = 'Reintentar';
    } finally {
        btn.disabled = false;
        loader.classList.add('d-none');
    }
}

function displayUsers(users) {
    const container = document.getElementById('results');
    
    users.forEach((user, index) => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        
        // Add cumulative delay for staggered animation
        const delay = index * 0.1;
        
        col.innerHTML = `
            <div class="user-card" style="animation-delay: ${delay}s">
                <div class="avatar-placeholder">${user.name.charAt(0)}</div>
                <h3 class="h5 fw-bold mb-1">${user.name}</h3>
                <p class="text-secondary small mb-3">@${user.username}</p>
                
                <div class="d-flex align-items-center mb-2">
                    <span class="me-2">📧</span>
                    <span class="text-info small text-truncate">${user.email}</span>
                </div>
                
                <div class="d-flex align-items-center">
                    <span class="me-2">📍</span>
                    <span class="text-secondary small text-truncate">${user.address.city}</span>
                </div>
                
                <hr class="my-3 opacity-10">
                
                <button class="btn btn-outline-light btn-sm w-100 rounded-pill" onclick="window.open('https://${user.website}', '_blank')">
                    Visitar Website
                </button>
            </div>
        `;
        
        container.appendChild(col);
    });
}
