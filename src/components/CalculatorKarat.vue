<template>
  <div class="calculator">
    <div class="header">
      <h2>{{ karat ? karat.label + ' Calculator' : 'Gold Calculator' }}</h2>
      <button @click="logout" class="logout-btn">🚪 Logout</button>
    </div>
    <div class="nav">
      <router-link
        v-for="k in karats"
        :key="k.key"
        :to="'/calculator/' + k.key"
        class="nav-link"
        :class="{ active: $route.params.karat === k.key }"
      >
        {{ k.label }}
      </router-link>
    </div>
    <div v-if="karat" class="karat-calculator">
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
      <div class="result">
        <div class="display">
          <div class="result-item">Gold Value: ₱{{ karatCalculations.goldValue.toFixed(2) }}</div>
          <div class="result-item">Additional Charge: ₱{{ karatData.charge.toFixed(2) }}</div>
          <div class="result-item">Tax (12%): ₱{{ karatCalculations.taxAmount.toFixed(2) }}</div>
          <div class="result-item total">Total: ₱{{ karatCalculations.total.toFixed(2) }}</div>
        </div>
      </div>
    </div>
    <div v-else>
      <p>Invalid karat selected. Please choose a valid karat.</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CalculatorKarat',
  data() {
    return {
      karats: [
        { key: '24k', label: '24K (₱9958/g)', purity: 99.9, pricePerGram: 9957.72 },
        { key: '22k', label: '22K (₱9128/g)', purity: 91.6, pricePerGram: 9127.91 },
        { key: '21k', label: '21K (₱8713/g)', purity: 87.5, pricePerGram: 8713.01 },
        { key: '18k', label: '18K (₱7468/g)', purity: 75, pricePerGram: 7468.29 },
        { key: '14k', label: '14K (₱5809/g)', purity: 58.5, pricePerGram: 5808.67 }
      ],
      karat: null,
      karatData: { weight: 0, charge: 0 }
    }
  },
  watch: {
    '$route.params.karat': {
      handler(newKarat) {
        this.setKarat(newKarat)
      },
      immediate: true
    }
  },
  computed: {
    karatCalculations() {
      if (!this.karat) return { goldValue: 0, taxAmount: 0, total: 0 }
      const data = this.karatData
      const goldValue = data.weight * (this.karat.purity / 100) * this.karat.pricePerGram
      const taxAmount = (goldValue + data.charge) * 0.12
      const total = goldValue + data.charge + taxAmount
      return {
        goldValue,
        taxAmount,
        total
      }
    }
  },
  methods: {
    setKarat(karatKey) {
      this.karat = this.karats.find(k => k.key === karatKey)
      if (!this.karat) {
        this.$router.push('/calculator/24k')
      }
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
</style>
