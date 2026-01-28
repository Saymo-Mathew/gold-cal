<template>
  <div class="calculator">
    <div class="header">
      <h2>Gold Calculator</h2>
      <button @click="logout" class="logout-btn">🚪 Logout</button>
    </div>
    <div class="tabs">
      <router-link
        v-for="karat in karats"
        :key="karat.key"
        :to="'/calculator/' + karat.key"
        class="tab-button"
        :class="{ active: activeTab === karat.key }"
      >
        {{ karat.label }}
      </router-link>
    </div>
    <div v-for="karat in karats" :key="karat.key" v-show="activeTab === karat.key" class="karat-calculator">
      <div class="inputs">
        <div class="input-group">
          <label :for="'weight-' + karat.key">Gold Weight (grams):</label>
          <input type="number" :id="'weight-' + karat.key" v-model.number="karatData[karat.key].weight" step="0.01" min="0">
        </div>
        <div class="input-group">
          <label :for="'charge-' + karat.key">Additional Charge (₱):</label>
          <input type="number" :id="'charge-' + karat.key" v-model.number="karatData[karat.key].charge" step="0.01" min="0">
        </div>
      </div>
      <div class="result">
        <div class="display">
          <div class="result-item">Gold Value: ₱{{ karatCalculations[karat.key].goldValue.toFixed(2) }}</div>
          <div class="result-item">Additional Charge: ₱{{ karatData[karat.key].charge.toFixed(2) }}</div>
          <div class="result-item">Tax (12%): ₱{{ karatCalculations[karat.key].taxAmount.toFixed(2) }}</div>
          <div class="result-item total">Total: ₱{{ karatCalculations[karat.key].total.toFixed(2) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GoldCalculator',
  data() {
    return {
      activeTab: '24k',
      karats: [
        { key: '24k', label: '24K (₱3500/g)', purity: 99.9, pricePerGram: 3500 },
        { key: '22k', label: '22K (₱3190/g)', purity: 91.6, pricePerGram: 3190 },
        { key: '18k', label: '18K (₱2625/g)', purity: 75, pricePerGram: 2625 },
        { key: '14k', label: '14K (₱2048/g)', purity: 58.5, pricePerGram: 2048 },
        { key: '10k', label: '10K (₱1460/g)', purity: 41.7, pricePerGram: 1460 }
      ],
      karatData: {
        '24k': { weight: 0, charge: 0 },
        '22k': { weight: 0, charge: 0 },
        '18k': { weight: 0, charge: 0 },
        '14k': { weight: 0, charge: 0 },
        '10k': { weight: 0, charge: 0 }
      }
    }
  },
  computed: {
    karatCalculations() {
      const calculations = {}
      this.karats.forEach(karat => {
        const data = this.karatData[karat.key]
        const goldValue = data.weight * (karat.purity / 100) * karat.pricePerGram
        const taxAmount = (goldValue + data.charge) * 0.12
        const total = goldValue + data.charge + taxAmount
        calculations[karat.key] = {
          goldValue,
          taxAmount,
          total
        }
      })
      return calculations
    }
  },
  methods: {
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

.tabs {
  display: flex;
  justify-content: space-around;
  margin-bottom: 25px;
}

.tab-button {
  background: #e6e7ee;
  color: #555;
  border: none;
  padding: 10px 20px;
  border-radius: 15px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  box-shadow:
    5px 5px 10px #bebebe,
    -5px -5px 10px #ffffff;
  transition: all 0.3s ease;
}

.tab-button:hover {
  box-shadow:
    7px 7px 15px #bebebe,
    -7px -7px 15px #ffffff;
}

.tab-button.active {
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

input, select {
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

input:focus, select:focus {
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
</style>
