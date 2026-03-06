// Button Color Change
const btn = document.getElementById("colorBtn");

btn.addEventListener("click", function () {
    btn.style.backgroundColor = "blue";
    btn.style.color = "white";
});

// Time-based Greeting
function showGreeting() {
    const hour = new Date().getHours();
    let message;

    if (hour < 12) {
        message = "Good Morning Please Submit your email!";
    } else if (hour < 16) {
        message = "Good Afternoon Please submit your email!";
    } else {
        message = "Good Evening Please Submit your email!";
    }

    alert(message);
}

// Calculator
function addNumbers() {
    const number1 = parseFloat(document.getElementById("num1").value);
    const number2 = parseFloat(document.getElementById("num2").value);

    const sum = number1 + number2;

    document.getElementById("result").innerText = "Result: " + sum;
}
