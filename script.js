document.getElementById('validationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    let fullName = document.getElementById('fullName').value.trim();
    let email = document.getElementById('email').value.trim();
    let phone = document.getElementById('phone').value.trim();
    let password = document.getElementById('password').value.trim();
    let confirmPassword = document.getElementById('confirmPassword').value.trim();
  
    let isValid = true;
  
    document.getElementById('nameError').innerText = '';
    document.getElementById('emailError').innerText = '';
    document.getElementById('phoneError').innerText = '';
    document.getElementById('passwordError').innerText = '';
    document.getElementById('confirmPasswordError').innerText = '';
  
    if (fullName.length < 5) {
      document.getElementById('nameError').innerText = 'Name must be at least 5 characters';
      isValid = false;
    }
  
    if (!email.includes('@')) {
      document.getElementById('emailError').innerText = 'Enter a valid email';
      isValid = false;
    }
  
    if (!/^\d{10}$/.test(phone) || phone === '123456789') {
      document.getElementById('phoneError').innerText = 'Enter a valid 10-digit phone number';
      isValid = false;
    }
  
    if (
      password.toLowerCase() === 'password' ||
      password.toLowerCase() === fullName.toLowerCase() ||
      password.length < 8
    ) {
      document.getElementById('passwordError').innerText = 'Password is not strong';
      isValid = false;
    }
  
    if (password !== confirmPassword) {
      document.getElementById('confirmPasswordError').innerText = 'Passwords do not match';
      isValid = false;
    }
  
    if (isValid) {
      alert('Form submitted successfully!');
    }
  });