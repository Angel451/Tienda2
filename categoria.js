document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', () => {
        // Cambiar estado activo de botones
        document.querySelector('.filter-btn.active').classList.remove('active');
        button.classList.add('active');

        const category = button.getAttribute('data-category');
        const items = document.querySelectorAll('.product-card');

        items.forEach(item => {
            if (category === 'all' || item.getAttribute('data-category') === category) {
                item.style.display = 'block';
                setTimeout(() => item.style.opacity = '1', 10);
            } else {
                item.style.opacity = '0';
                setTimeout(() => item.style.display = 'none', 300);
            }
        });
    });
});

// Buscador en tiempo real
document.getElementById('searchInput').addEventListener('keyup', (e) => {
    const term = e.target.value.toLowerCase();
    const items = document.querySelectorAll('.product-card');

    items.forEach(item => {
        const title = item.querySelector('h3').innerText.toLowerCase();
        item.style.display = title.includes(term) ? 'block' : 'none';
    });
});

// Base de datos de productos (Simulada)
const productDetails = {
    "iPhone 15 Pro": {
        img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80",
        price: "$999.00",
        specs: ["Pantalla Super Retina XDR", "Chip A17 Pro", "Sistema de cámaras Pro", "Titanio aeroespacial"]
    },
    "MacBook Air M3": {
        img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=80",
        price: "$1,299.00",
        specs: ["Memoria unificada hasta 24GB", "Batería de 18 horas", "Diseño ultra delgado", "Pantalla Liquid Retina"]
    },
    "Sony WH-1000XM5": {
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80",
        price: "$349.00",
        specs: ["Cancelación de ruido líder", "30 horas de batería", "Audio de alta resolución", "Sensor táctil inteligente"]
    }
};

const modal = document.getElementById("productModal");
const closeBtn = document.querySelector(".close-modal");

// Evento para abrir modal
document.querySelectorAll('.btn-buy').forEach(button => {
    button.addEventListener('click', (e) => {
        // Obtenemos el nombre del producto desde el título de la tarjeta
        const card = e.target.closest('.product-card');
        const productName = card.querySelector('h3').innerText;
        const info = productDetails[productName];

        if (info) {
            document.getElementById("modalTitle").innerText = productName;
            document.getElementById("modalPrice").innerText = info.price;
            document.getElementById("modalImg").src = info.img;
            
            // Limpiar y llenar lista de especificaciones
            const specsList = document.getElementById("modalSpecs");
            specsList.innerHTML = "";
            info.specs.forEach(spec => {
                const li = document.createElement("li");
                li.innerText = spec;
                specsList.appendChild(li);
            });

            modal.style.display = "block";
        }
    });
});

// Cerrar modal
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };