document.addEventListener('DOMContentLoaded', function() {
    // Menú móvil
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    
    burger.addEventListener('click', function() {
      navLinks.classList.toggle('active');
    });
    
    // Carrito de compras
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    
    function updateCartCount() {
      const cartCount = document.getElementById('cartCount');
      if (cartCount) {
        cartCount.textContent = cartItems.reduce((sum, item) => sum + item.quantity, 0);
      }
    }
    
    // Actualizar contador del carrito al cargar la página
    updateCartCount();
    
    // Verificar autenticación para mostrar elementos específicos
    const authToken = localStorage.getItem('authToken');
    const userRole = localStorage.getItem('userRole');
    
    if (authToken) {
      const userName = localStorage.getItem('userName');
      const loginLink = document.querySelector('.btn-login');
      
      if (loginLink) {
        loginLink.innerHTML = `<i class="fas fa-user"></i> ${userName || 'Mi Cuenta'}`;
        loginLink.href = userRole === 'admin' ? 'admin.html' : '#';
        
        // Agregar menú desplegable para usuario
        const userDropdown = document.createElement('div');
        userDropdown.className = 'user-dropdown hidden';
        userDropdown.innerHTML = `
          <a href="${userRole === 'admin' ? 'admin.html' : '#'}">Mi Cuenta</a>
          <a href="#" id="logoutLink">Cerrar Sesión</a>
        `;
        
        loginLink.parentNode.appendChild(userDropdown);
        
        loginLink.addEventListener('click', function(e) {
          e.preventDefault();
          userDropdown.classList.toggle('hidden');
        });
        
        document.getElementById('logoutLink').addEventListener('click', function(e) {
          e.preventDefault();
          localStorage.removeItem('authToken');
          localStorage.removeItem('userRole');
          localStorage.removeItem('userName');
          window.location.href = 'index.html';
        });
      }
    }
    
    // Animaciones al hacer scroll
    const animateOnScroll = function() {
      const elements = document.querySelectorAll('[data-aos]');
      elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementPosition < windowHeight - 100) {
          element.classList.add('aos-animate');
        }
      });
    };
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Ejecutar al cargar la página
    
    // Cargar productos destacados
    if (document.querySelector('.product-grid')) {
      fetchProducts();
    }
    
    async function fetchProducts() {
      try {
        // En una implementación real, esto sería una llamada a una API
        const products = [
          { id: 1, name: 'Composta 1kg', price: 15, image: 'img/compos.jpg' },
          { id: 2, name: 'Composta para Jardín 5kg', price: 70, image: 'img/abon.jpg' },
          { id: 3, name: 'Humus de lombriz 1kg', price: 36, image: 'img/humus.jpg' }
        ];
        
        renderProducts(products);
      } catch (error) {
        console.error('Error al cargar productos:', error);
      }
    }
    
    function renderProducts(products) {
      const productGrid = document.querySelector('.product-grid');
      productGrid.innerHTML = '';
      
      products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
          <img src="${product.image}" alt="${product.name}" class="product-image">
          <div class="product-info">
            <h3>${product.name}</h3>
            <p class="price">$${product.price} MXN</p>
            <button class="btn-primary add-to-cart" data-id="${product.id}">Agregar al carrito</button>
          </div>
        `;
        productGrid.appendChild(productCard);
      });
      
      // Agregar event listeners a los botones del carrito
      document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
      });
    }
    
    function addToCart(e) {
      const productId = parseInt(e.currentTarget.getAttribute('data-id'));
      // En una implementación real, obtendríamos el producto de una lista o API
      const product = {
        id: productId,
        name: e.currentTarget.parentNode.querySelector('h3').textContent,
        price: parseFloat(e.currentTarget.parentNode.querySelector('.price').textContent.replace('$', '').replace(' MXN', '')),
        quantity: 1
      };
      
      const existingItem = cartItems.find(item => item.id === productId);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cartItems.push(product);
      }
      
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
      updateCartCount();
      
      // Mostrar notificación
      const notification = document.createElement('div');
      notification.className = 'notification';
      notification.textContent = `${product.name} agregado al carrito`;
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 500);
      }, 2000);
    }
  });