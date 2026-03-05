# Modern Vanilla JavaScript Calculator

A sleek, responsive web-based calculator built with a focus on clean logic and modern CSS layouts. This project demonstrates state management, event delegation, and error handling in Vanilla JS.

## 🚀 Live Demo
You can try the calculator here: [https://mooraxx1.github.io/js-calculator./](https://mooraxx1.github.io/js-calculator./)

## ✨ Key Features
* **Math Operations:** Full support for addition, subtraction, multiplication, and division.
* **Safety Logic:** Intelligent division-by-zero detection that displays a clear "Error" message.
* **Dynamic UI:** Uses **CSS Grid** for a responsive button layout and **Flexbox** for perfect screen centering.
* **State Control:** Manages `previousNumber`, `currentNumber`, and `operator` states to allow for multi-step calculations.
* **Interactive Design:** Features button scaling effects (`:active`) and distinct hover states for digits versus operators.

## 🛠️ Built With
* **HTML5:** Semantic structure for accessibility and SEO.
* **CSS3:** Custom properties (variables), Grid layout, and transitions.
* **JavaScript (ES6+):** Arrow functions, `parseFloat` logic, and DOM manipulation.

## 🧠 Logic Flow
The application follows a structured event-driven flow to process user input:

1.  **Input:** Captures button clicks via `querySelectorAll` and `forEach`.
2.  **Validation:** Prevents invalid inputs like multiple decimal points in a single number.
3.  **Processing:** Converts string inputs into floating-point numbers for precise calculations.
4.  **Update:** Refreshes the display dynamically after every interaction.

## 📂 Project Structure
```text
├── index.html   # Markup structure
├── styles.css   # Layout and theme styling
└── index.js     # Calculation and UI logic
