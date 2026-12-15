
const transactionForm = document.querySelector("#transaction-form");
const transactionList = document.querySelector("#transaction-list");
const emptyMessage = document.querySelector("#empty-message");

const incomeDisplay = document.querySelector("#total-income");
const expensesDisplay = document.querySelector("#total-expenses");
const balanceDisplay = document.querySelector("#net-balance");

let transactions = JSON.parse(localStorage.getItem("moneyFlowTransactions")) || [];

const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
});

function saveTransactions() {
    localStorage.setItem("moneyFlowTransactions", JSON.stringify(transactions));
}

function updateSummary() {
    const income = transactions
        .filter(transaction => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const expenses = transactions
        .filter(transaction => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0);

    incomeDisplay.textContent = currency.format(income);
    expensesDisplay.textContent = currency.format(expenses);
    balanceDisplay.textContent = currency.format(income - expenses);
}

function displayTransactions() {
    transactionList.replaceChildren();

    emptyMessage.style.display = transactions.length === 0 ? "block" : "none";

    transactions.forEach(transaction => {
        const item = document.createElement("article");
        item.className = "transaction-item";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = transaction.name;

        const category = document.createElement("p");
        category.textContent = transaction.category + " • " + transaction.date;

        details.append(name, category);

        const amount = document.createElement("strong");
        const sign = transaction.type === "income" ? "+" : "-";
        amount.textContent = sign + currency.format(transaction.amount);
        amount.style.color = transaction.type === "income" ? "#55765B" : "#B66C5E";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            transactions = transactions.filter(t => t.id !== transaction.id);
            saveTransactions();
            displayTransactions();
            updateSummary();
        });

        const actions = document.createElement("div");
        actions.className = "transaction-actions";
        actions.append(amount, deleteButton);

        item.append(details, actions);
        transactionList.append(item);
    });
}

transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.querySelector("#transaction-name").value.trim();
    const amount = Number(document.querySelector("#transaction-amount").value);
    const type = document.querySelector("#transaction-type").value;
    const category = document.querySelector("#transaction-category").value;

    if (!name || !Number.isFinite(amount) || amount <= 0) {
        return;
    }

    const newTransaction = {
        id: Date.now() + Math.random(),
        name: name,
        amount: amount,
        type: type,
        category: category,
        date: new Date().toLocaleDateString()
    };

    transactions.unshift(newTransaction);

    saveTransactions();
    displayTransactions();
    updateSummary();

    transactionForm.reset();
});

displayTransactions();
updateSummary();
