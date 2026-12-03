# Ex06 BMI Calculator
## Date: 03-12-2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
App.css
~~~

.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 25px;
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.calculator {
  width: 100%;
  max-width: 420px;
  background: white;
  padding: 35px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}

.icon {
  font-size: 45px;
  margin-bottom: 10px;
}

h1 {
  color: #333;
  font-size: 30px;
  margin-bottom: 8px;
}

.subtitle {
  color: #777;
  margin-bottom: 30px;
}

.input-group {
  text-align: left;
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  font-weight: bold;
  color: #444;
  margin-bottom: 8px;
}

.input-group input {
  width: 100%;
  padding: 13px;
  border: 1px solid #ddd;
  border-radius: 9px;
  font-size: 16px;
  outline: none;
  box-sizing: border-box;
}

.input-group input:focus {
  border-color: #764ba2;
  box-shadow: 0 0 5px rgba(118, 75, 162, 0.3);
}

button {
  width: 100%;
  padding: 13px;
  border: none;
  border-radius: 9px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.calculate-btn {
  background: #764ba2;
  color: white;
}

.calculate-btn:hover {
  background: #5e3789;
}

.reset-btn {
  background: #eee;
  color: #333;
  margin-top: 12px;
}

.reset-btn:hover {
  background: #ddd;
}

.result {
  margin-top: 25px;
  padding: 20px;
  background: #f2edfa;
  border-radius: 12px;
}

.result p {
  color: #666;
}

.result h2 {
  font-size: 36px;
  color: #764ba2;
  margin: 10px;
}

.result h3 {
  color: #333;
}

.categories {
  margin-top: 25px;
  padding-top: 15px;
  border-top: 1px solid #eee;
  text-align: left;
}

.categories h3 {
  text-align: center;
  color: #444;
}

.categories p {
  color: #666;
  font-size: 14px;
}

@media (max-width: 480px) {
  .calculator {
    padding: 25px 20px;
  }

  h1 {
    font-size: 25px;
  }
}

~~~
App.jsx
~~~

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
~~~

index.css
~~~

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  min-width: 320px;
}

~~~

## OUTPUT

<img width="1917" height="1015" alt="Screenshot 2026-12-03 194807" src="https://github.com/user-attachments/assets/519bea72-7032-4265-a452-4019299f5f50" />


## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
