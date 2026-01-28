<template>
  <div class="calculator">
    <div class="header">
      <h2>22K Calculator</h2>
      <button @click="logout" class="logout-btn">🚪 Logout</button>
    </div>
    <div class="nav">
      <router-link to="/calculator/24k" class="nav-link" :class="{ active: $route.path === '/calculator/24k' }">24K (₱9958/g)</router-link>
      <router-link to="/calculator/22k" class="nav-link" :class="{ active: $route.path === '/calculator/22k' }">22K (₱9128/g)</router-link>
      <router-link to="/calculator/21k" class="nav-link" :class="{ active: $route.path === '/calculator/21k' }">21K (₱8713/g)</router-link>
      <router-link to="/calculator/18k" class="nav-link" :class="{ active: $route.path === '/calculator/18k' }">18K (₱7468/g)</router-link>
      <router-link to="/calculator/14k" class="nav-link" :class="{ active: $route.path === '/calculator/14k' }">14K (₱5809/g)</router-link>
    </div>
    <div class="karat-calculator">
      <div class="inputs">
        <div class="input-group">
          <label for="weight">Gold Weight (grams):</label>
          <input type="number" id="weight" v-model.number="karatData.weight" step="0.01" min="0">
        </div>
        <div class="input-group">
          <label for="charge">Additional Charge (₱):</label>
          <input type="number" id="charge" v-model.number="karatData.charge" step="0.01" min="0">
        </div>
      </div>
      <button @click="calculate" class="calculate-btn">Calculate</button>
      <div class="result" v-if="showResults">
        <div class="display">
          <div class="result-item">Gold Value: ₱{{ karatCalculations.goldValue.toFixed(2) }}</div>
          <div class="result-item">Additional Charge: ₱{{ karatData.charge.toFixed(2) }}</div>
          <div class="result-item">Tax (12%): ₱{{ karatCalculations.taxAmount.toFixed(2) }}</div>
          <div class="result-item total">Total: ₱{{ karatCalculations.total.toFixed(2) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'Calculator22k',
  data() {
    return {
      karat: { key: '22k', label: '22K (₱9128/g)', purity: 91.6, pricePerGram: 9127.91 },
      karatData: { weight: 0, charge: 0 },
      karatCalculations: { goldValue: 0, taxAmount: 0, total: 0 },
      showResults: false
    }
  },
  methods: {
    calculate() {
      const data = this.karatData
      const goldValue = data.weight * (this.karat.purity / 100) * this.karat.pricePerGram
      const taxAmount = (goldValue + data.charge) * 0.12
      const total = goldValue + data.charge + taxAmount
      this.karatCalculations = {
        goldValue,
        taxAmount,
        total
      }
      this.showResults = true
    },
    logout() {
      localStorage.removeItem('isLoggedIn')
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.calculator {
  max-width: 400px;
  margin: 0 auto;
  padding: 30px;
  border-radius: 20px;
  background: #e6e7ee;
  box-shadow:
    20px 20px 40px #bebebe,
    -20px -20px 40px #ffffff;
  position: relative;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  padding-bottom: 20px;
  border-bottom: 2px solid #ffd700;
}

.header h2 {
  margin: 0;
  color: #555;
  font-size: 24px;
  font-weight: 600;
}

.logout-btn {
  background: #e6e7ee;
  color: #555;
  border: none;
  padding: 10px 18px;
  border-radius: 15px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  box-shadow:
    5px 5px 10px #bebebe,
    -5px -5px 10px #ffffff;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  box-shadow:
    7px 7px 15px #bebebe,
    -7px -7px 15px #ffffff;
}

.logout-btn:active {
  box-shadow:
    inset 5px 5px 10px #bebebe,
    inset -5px -5px 10px #ffffff;
}

.nav {
  display: flex;
  justify-content: space-around;
  margin-bottom: 25px;
  flex-wrap: wrap;
}

.nav-link {
  background: #e6e7ee;
  color: #555;
  text-decoration: none;
  padding: 10px 15px;
  border-radius: 15px;
  font-size: 12px;
  font-weight: bold;
  box-shadow:
    5px 5px 10px #bebebe,
    -5px -5px 10px #ffffff;
  transition: all 0.3s ease;
  margin: 5px;
}

.nav-link:hover {
  box-shadow:
    7px 7px 15px #bebebe,
    -7px -7px 15px #ffffff;
}

.nav-link.active {
  background: #ffd700;
  color: #333;
  box-shadow:
    inset 5px 5px 10px #bebebe,
    inset -5px -5px 10px #ffffff;
}

.inputs {
  margin-bottom: 25px;
}

.input-group {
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

.display {
  background: #e6e7ee;
  padding: 20px;
  border-radius: 15px;
  box-shadow:
    inset 5px 5px 10px #bebebe,
    inset -5px -5px 10px #ffffff;
  text-align: left;
  margin-bottom: 20px;
}

.result-item {
  margin-bottom: 8px;
  font-size: 16px;
  color: #555;
  display: flex;
  justify-content: space-between;
}

.total {
  font-weight: bold;
  font-size: 18px;
  color: #333;
  border-top: 1px solid #ccc;
  padding-top: 12px;
  margin-top: 12px;
}

.calculate-btn {
  background: #ffd700;
  color: #333;
  border: none;
  padding: 15px 30px;
  border-radius: 15px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  box-shadow:
    5px 5px 10px #bebebe,
    -5px -5px 10px #ffffff;
  transition: all 0.3s ease;
  margin-top: 20px;
  width: 100%;
}

.calculate-btn:hover {
  box-shadow:
    7px 7px 15px #bebebe,
    -7px -7px 15px #ffffff;
}

.calculate-btn:active {
  box-shadow:
    inset 5px 5px 10px #bebebe,
    inset -5px -5px 10px #ffffff;
}
</style>
