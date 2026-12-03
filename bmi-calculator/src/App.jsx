
import { useState } from 'react'
import './App.css'

function App() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [bmi, setBmi] = useState(null)
  const [category, setCategory] = useState('')

  const calculateBMI = () => {
    const h = Number(height)
    const w = Number(weight)

    if (!height || !weight || h <= 0 || w <= 0) {
      alert('Please enter valid height and weight!')
      return
    }

    const heightInMeters = h / 100
    const bmiValue = w / (heightInMeters * heightInMeters)

    setBmi(bmiValue.toFixed(2))

    if (bmiValue < 18.5) {
      setCategory('Underweight')
    } else if (bmiValue < 25) {
      setCategory('Normal Weight')
    } else if (bmiValue < 30) {
      setCategory('Overweight')
    } else {
      setCategory('Obese')
    }
  }

  const resetCalculator = () => {
    setHeight('')
    setWeight('')
    setBmi(null)
    setCategory('')
  }

  return (
    <div className="page">
      <div className="calculator">
        <div className="icon">⚖️</div>

        <h1>BMI Calculator</h1>
        <p className="subtitle">
          Calculate your Body Mass Index
        </p>

        <div className="input-group">
          <label>Height (cm)</label>
          <input
            type="number"
            placeholder="Enter height in cm"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            placeholder="Enter weight in kg"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <button className="calculate-btn" onClick={calculateBMI}>
          Calculate BMI
        </button>

        <button className="reset-btn" onClick={resetCalculator}>
          Reset
        </button>

        {bmi !== null && (
          <div className="result">
            <p>Your BMI Result</p>
            <h2>{bmi}</h2>
            <h3>{category}</h3>
          </div>
        )}

        <div className="categories">
          <h3>BMI Categories</h3>
          <p>Below 18.5 – Underweight</p>
          <p>18.5 – 24.9 – Normal</p>
          <p>25 – 29.9 – Overweight</p>
          <p>30 and above – Obese</p>
        </div>
      </div>
    </div>
  )
}

export default App
