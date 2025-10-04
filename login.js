const API_BASE = 'http://localhost:8000';

document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const response = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const result = await response.json();
    if (response.ok) {
      localStorage.setItem('user', JSON.stringify(result.user));
      alert('Login successful!');
      window.location.href = 'home.html';
    } else {
      const errorMsg = result.detail ? result.detail.map(d => d.msg).join(', ') : result.error || 'Login failed';
      alert(errorMsg);
    }
  } catch (error) {
    console.error('Error logging in:', error);
    alert('Network error. Please try again.');
  }
});