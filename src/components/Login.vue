<template>
  <div class="login-container">
    <div class="login">
      <h2>🔐   Login</h2>
      <form @submit.prevent="login">
        <div>
          <label for="username">👤 Username:</label>
          <input type="text" id="username" v-model="username" required placeholder="Enter username">
        </div>
        <div>
          <label for="password">🔒 Password:</label>
          <input type="password" id="password" v-model="password" required placeholder="Enter password">
        </div>
        <button type="submit">🚀 Login to Calculator</button>
      </form>
      <div class="login-note">
        <strong>Demo Credentials:</strong> admin / password
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginForm',
  data() {
    return {
      username: '',
      password: ''
    }
  },
  methods: {
    login() {
      // Simple authentication (in real app, use proper auth)
      if (this.username === 'admin' && this.password === 'password') {
        localStorage.setItem('isLoggedIn', 'true')
        this.$router.push('/calculator')
      } else {
        alert('Invalid credentials')
      }
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #e6e7ee;
  padding: 20px;
}

.login {
  max-width: 400px;
  width: 100%;
  padding: 30px;
  border-radius: 20px;
  background: #e6e7ee;
  box-shadow:
    20px 20px 40px #bebebe,
    -20px -20px 40px #ffffff;
  position: relative;
}

.login h2 {
  text-align: center;
  margin-bottom: 25px;
  color: #555;
  font-size: 24px;
  font-weight: 600;
  padding-bottom: 20px;
  border-bottom: 2px solid #ffd700;
}

form div {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #666;
  font-size: 14px;
}

input {
  width: 100%;
  padding: 12px 16px;
  border: none;
  border-radius: 15px;
  background: #e6e7ee;
  box-shadow:
    inset 5px 5px 10px #bebebe,
    inset -5px -5px 10px #ffffff;
  box-sizing: border-box;
  font-size: 16px;
  color: #555;
  outline: none;
}

input:focus {
  box-shadow:
    inset 7px 7px 15px #bebebe,
    inset -7px -7px 15px #ffffff;
}

button {
  width: 100%;
  padding: 12px 16px;
  background: #e6e7ee;
  color: #555;
  border: none;
  border-radius: 15px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  box-shadow:
    5px 5px 10px #bebebe,
    -5px -5px 10px #ffffff;
  transition: all 0.3s ease;
}

button:hover {
  box-shadow:
    7px 7px 15px #bebebe,
    -7px -7px 15px #ffffff;
}

button:active {
  box-shadow:
    inset 5px 5px 10px #bebebe,
    inset -5px -5px 10px #ffffff;
}

.login-note {
  margin-top: 24px;
  padding: 16px;
  background: #e6e7ee;
  border-radius: 15px;
  box-shadow:
    inset 5px 5px 10px #bebebe,
    inset -5px -5px 10px #ffffff;
  text-align: center;
  color: #7f8c8d;
  font-size: 14px;
  font-weight: 500;
}
</style>
