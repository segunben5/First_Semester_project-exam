// Select the display area where numbers and results are shown
const display = document.querySelector(".display");

// Select all calculator buttons
const buttons = document.querySelectorAll("button");

// This will store the current math expression as a string
let expression = "";

// Loop through every button and attach a click event
buttons.forEach(button => {
  button.addEventListener("click", () => {

    // Get the text written on the button (e.g. "7", "+", "=")
    const value = button.textContent;

    // If the Clear button (C) is pressed 
    if (value === "C") {
      expression = "";            // Reset the expression
      display.textContent = "";   // Clear the display
      return;
    }

    // If the Backspace (⌫) button is pressed
    if (value === "⌫") {
      expression = expression.slice(0, -1); // Remove last character
      display.textContent = expression;     // Update display
      return;
    }

    // If the Equals (=) button is pressed
    if (value === "=") {
      try {
        // Convert calculator symbols so JavaScript can calculate them
        const result = eval(
          expression
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-")
            .replace(/\^/g, "**")
        );

        // Convert result to string and display it
        expression = result.toString();
        display.textContent = expression;

      } catch {
        // If the expression is invalid, show an error
        display.textContent = "Error";
        expression = "";
      }
      return;
    }

    // For all other buttons (numbers and operators),
    // add their value to the expression
    expression += value;

    // Update the calculator display
    display.textContent = expression;
  });
});
