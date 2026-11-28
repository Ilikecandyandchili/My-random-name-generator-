const generateBtn = document.getElementById("generateBtn");

const namesInput = document.getElementById("namesInput");

const amountInput = document.getElementById("amountInput");

const results = document.getElementById("results");

const message = document.getElementById("message");


generateBtn.addEventListener("click", async function () {

    // Get names entered by the visitor
    const names = namesInput.value
        .split("\n")
        .map(name => name.trim())
        .filter(name => name !== "");

    // Get the requested amount
    const amount = Number(amountInput.value);

    // Clear previous messages
    message.textContent = "";

    if (names.length === 0) {
        message.textContent = "Please enter some names.";
        return;
    }

    if (!Number.isInteger(amount) || amount < 1) {
        message.textContent = "Please enter a valid amount.";
        return;
    }

    if (amount > names.length) {
        message.textContent = "You entered fewer names than requested.";
        return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = "GENERATING...";

    try {

        // Send names and amount to Python
        const response = await fetch("/generate", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                names: names,
                amount: amount
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        // Remove previous results
        results.innerHTML = "";

        // Display each selected name
        data.names.forEach((name, index) => {

            const item = document.createElement("div");
            item.className = "result-item";

            const number = document.createElement("span");
            number.className = "result-number";
            number.textContent = String(index + 1).padStart(2, "0");

            const nameText = document.createElement("span");
            nameText.className = "result-name";
            nameText.textContent = name;

            item.appendChild(number);
            item.appendChild(nameText);

            results.appendChild(item);

        });

    } catch (error) {

        message.textContent = error.message;

    } finally {

        generateBtn.disabled = false;
        generateBtn.innerHTML = 'GENERATE NAMES <span>↗</span>';

    }

});
