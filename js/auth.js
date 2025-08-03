document.addEventListener('DOMContentLoaded', function() {
    // Elementos del formulario
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    
    // Alternar entre login y registro
    showRegister.addEventListener('click', function(e) {
      e.preventDefault();
      loginForm.classList.add('hidden');
      registerForm.classList.remove('hidden');
    });
    
    showLogin.addEventListener('click', function(e) {
      e.preventDefault();
      registerForm.classList.add('hidden');
      loginForm.classList.remove('hidden');
    });
    
    // Manejar login
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      
      // Aquí iría la lógica de autenticación real
      // Por ahora simulamos un login exitoso
      if (email === 'admin@composting.com' && password === 'admin123') {
        localStorage.setItem('authToken', 'simulated-token');
        localStorage.setItem('userRole', 'admin');
        window.location.href = 'admin.html';
      } else if (email && password) {
        localStorage.setItem('authToken', 'simulated-token');
        localStorage.setItem('userRole', 'user');
        window.location.href = 'index.html';
      } else {
        alert('Por favor completa todos los campos');
      }
    });
    
    // Manejar registro
    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('regName').value;
      const email = document.getElementById('regEmail').value;
      const password = document.getElementById('regPassword').value;
      const confirm = document.getElementById('regConfirm').value;
      
      if (password !== confirm) {
        alert('Las contraseñas no coinciden');
        return;
      }
      
      // Aquí iría la lógica de registro real
      // Por ahora simulamos un registro exitoso
      localStorage.setItem('authToken', 'simulated-token');
      localStorage.setItem('userRole', 'user');
      localStorage.setItem('userName', name);
      alert('Registro exitoso! Ahora puedes iniciar sesión');
      registerForm.classList.add('hidden');
      loginForm.classList.remove('hidden');
      loginForm.email.value = email;
    });
    
    // Verificar si ya está autenticado
    if (localStorage.getItem('authToken') && window.location.pathname.includes('login.html')) {
      const role = localStorage.getItem('userRole');
      if (role === 'admin') {
        window.location.href = 'admin.html';
      } else {
        window.location.href = 'index.html';
      }
    }
    
    // Cerrar sesión
    const logoutBtn = document.getElementById('logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userRole');
        window.location.href = 'index.html';
      });
    }
  });