document.addEventListener('DOMContentLoaded', function() {
    // Verificar autenticación
    if (!localStorage.getItem('authToken') || localStorage.getItem('userRole') !== 'admin') {
      window.location.href = 'login.html';
      return;
    }
    
    // Productos de ejemplo
    let products = [
      { id: 1, name: 'Composta Premium', price: 150, stock: 50, description: 'Composta de alta calidad para todo tipo de plantas', image: 'https://images.unsplash.com/photo-1583947215259-38e31be87504' },
      { id: 2, name: 'Composta para Jardín', price: 90, stock: 30, description: 'Ideal para jardines domésticos', image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32' },
      { id: 3, name: 'Humus de lombriz', price: 120, stock: 25, description: 'Fertilizante natural producido por lombrices', image: 'https://images.unsplash.com/photo-1574169208507-84376144848b' }
    ];
    
    // Elementos del DOM
    const productTable = document.querySelector('.product-table tbody');
    const addProductBtn = document.getElementById('addProductBtn');
    const productModal = document.getElementById('productModal');
    const closeModal = document.querySelector('.close-modal');
    const productForm = document.getElementById('productForm');
    const modalTitle = document.getElementById('modalTitle');
    const imagePreview = document.getElementById('imagePreview');
    const productImageInput = document.getElementById('productImage');
    
    // Mostrar productos en la tabla
    function renderProducts() {
      productTable.innerHTML = '';
      products.forEach(product => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><img src="${product.image}" alt="${product.name}" class="admin-product-img"></td>
          <td>${product.name}</td>
          <td>$${product.price} MXN</td>
          <td>${product.stock}</td>
          <td>
            <button class="btn-edit" data-id="${product.id}"><i class="fas fa-edit"></i></button>
            <button class="btn-delete" data-id="${product.id}"><i class="fas fa-trash"></i></button>
          </td>
        `;
        productTable.appendChild(tr);
      });
      
      // Agregar event listeners a los botones
      document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', editProduct);
      });
      
      document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', deleteProduct);
      });
    }
    
    // Editar producto
    function editProduct(e) {
      const id = parseInt(e.currentTarget.getAttribute('data-id'));
      const product = products.find(p => p.id === id);
      
      if (product) {
        modalTitle.textContent = 'Editar Producto';
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stock;
        document.getElementById('productDescription').value = product.description;
        
        imagePreview.innerHTML = `<img src="${product.image}" alt="${product.name}" style="max-width: 100px; margin-top: 10px;">`;
        
        productModal.classList.remove('hidden');
      }
    }
    
    // Eliminar producto
    function deleteProduct(e) {
      if (confirm('¿Estás seguro de eliminar este producto?')) {
        const id = parseInt(e.currentTarget.getAttribute('data-id'));
        products = products.filter(p => p.id !== id);
        renderProducts();
      }
    }
    
    // Mostrar modal para agregar producto
    addProductBtn.addEventListener('click', function() {
      modalTitle.textContent = 'Agregar Nuevo Producto';
      productForm.reset();
      imagePreview.innerHTML = '';
      productModal.classList.remove('hidden');
    });
    
    // Cerrar modal
    closeModal.addEventListener('click', function() {
      productModal.classList.add('hidden');
    });
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', function(e) {
      if (e.target === productModal) {
        productModal.classList.add('hidden');
      }
    });
    
    // Vista previa de imagen
    productImageInput.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
          imagePreview.innerHTML = `<img src="${event.target.result}" alt="Preview" style="max-width: 100px; margin-top: 10px;">`;
        };
        reader.readAsDataURL(file);
      }
    });
    
    // Manejar envío del formulario
    productForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const id = document.getElementById('productId').value;
      const name = document.getElementById('productName').value;
      const price = parseFloat(document.getElementById('productPrice').value);
      const stock = parseInt(document.getElementById('productStock').value);
      const description = document.getElementById('productDescription').value;
      
      // Obtener imagen (simplificado para el ejemplo)
      let image = 'https://via.placeholder.com/150';
      if (imagePreview.querySelector('img')) {
        image = imagePreview.querySelector('img').src;
      }
      
      if (id) {
        // Editar producto existente
        const index = products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
          products[index] = { ...products[index], name, price, stock, description, image };
        }
      } else {
        // Agregar nuevo producto
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, name, price, stock, description, image });
      }
      
      renderProducts();
      productModal.classList.add('hidden');
    });
    
    // Navegación entre secciones
    document.querySelectorAll('.admin-sidebar a').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const sectionId = this.getAttribute('href').substring(1);
        
        // Ocultar todas las secciones
        document.querySelectorAll('.admin-section').forEach(section => {
          section.classList.add('hidden');
        });
        
        // Mostrar la sección seleccionada
        document.getElementById(sectionId).classList.remove('hidden');
        
        // Actualizar el menú activo
        document.querySelectorAll('.admin-sidebar li').forEach(li => {
          li.classList.remove('active');
        });
        
        this.parentElement.classList.add('active');
      });
    });
    
    // Inicializar
    renderProducts();
  });