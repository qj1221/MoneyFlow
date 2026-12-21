
const dashboardDateButton = document.querySelector("#date-button");

if (dashboardDateButton) {
    dashboardDateButton.addEventListener("click", function() {
        const today = new Date();

        dashboardDateButton.textContent = today.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        });
    });
}

// Dashboard greeting

const dashboardWelcome = document.querySelector("#welcome-message");

if (dashboardWelcome) {
    const hour = new Date().getHours();

    if (hour < 12) {
        dashboardWelcome.textContent =
            "Good morning! Here's your financial summary.";
    } else if (hour < 18) {
        dashboardWelcome.textContent =
            "Good afternoon! Here's your financial summary.";
    } else {
        dashboardWelcome.textContent =
            "Good evening! Here's your financial summary.";
    }
}

// Currency formatting

const dashboardCurrency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
});

// Load transactions safely

function getDashboardTransactions() {
    try {
        const storedTransactions = JSON.parse(
            localStorage.getItem("moneyFlowTransactions")
        );

        if (!Array.isArray(storedTransactions)) {
            return [];
        }

        return storedTransactions.filter(transaction =>
            transaction &&
            typeof transaction.name === "string" &&
            typeof transaction.category === "string" &&
            (transaction.type === "income" ||
                transaction.type === "expense") &&
            Number.isFinite(transaction.amount) &&
            transaction.amount >= 0 &&
            !isNaN(new Date(transaction.date).getTime())
        );
    } catch (error) {
        return [];
    }
}

// Update dashboard

function updateDashboard() {
    const transactions = getDashboardTransactions();

    const currentDate = new Date();

    const monthlyTransactions = transactions.filter(transaction => {
        const date = new Date(transaction.date);

        return date.getMonth() === currentDate.getMonth() &&
            date.getFullYear() === currentDate.getFullYear();
    });

    const income = monthlyTransactions
        .filter(transaction => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const expenses = monthlyTransactions
        .filter(transaction => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const balance = income - expenses;

    const totalBalance = document.querySelector("#total-balance");
    const monthlyIncome = document.querySelector("#monthly-income");
    const monthlyExpenses = document.querySelector("#monthly-expenses");
    const remainingBudget = document.querySelector("#remaining-budget");

    if (totalBalance) {
        totalBalance.textContent = dashboardCurrency.format(balance);
    }

    if (monthlyIncome) {
        monthlyIncome.textContent = dashboardCurrency.format(income);
    }

    if (monthlyExpenses) {
        monthlyExpenses.textContent = dashboardCurrency.format(expenses);
    }

    if (remainingBudget) {
        remainingBudget.textContent =
            dashboardCurrency.format(Math.max(0, balance));
    }

    updateRecentTransactions(transactions);
    updateCategories(monthlyTransactions);
    updateWeeklyChart(transactions);
}

// Recent transactions

function updateRecentTransactions(transactions) {
    const container = document.querySelector("#dashboard-transactions");

    if (!container) {
        return;
    }

    container.replaceChildren();

    if (transactions.length === 0) {
        const message = document.createElement("p");
        message.textContent =
            "No transactions yet. Add one on the Expenses page!";

        container.append(message);
        return;
    }

    const sortedTransactions = [...transactions].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
    );

    sortedTransactions.slice(0, 5).forEach(transaction => {
        const item = document.createElement("div");
        item.className = "transaction-item";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = transaction.name;

        const category = document.createElement("p");
        category.textContent =
            transaction.category + " · " + transaction.date;

        details.append(name, category);

        const amount = document.createElement("strong");

        const sign = transaction.type === "income" ? "+" : "-";

        amount.textContent =
            sign + dashboardCurrency.format(transaction.amount);

        amount.className = transaction.type === "income"
            ? "income-amount"
            : "expense-amount";

        item.append(details, amount);
        container.append(item);
    });
}

// Spending categories

function updateCategories(transactions) {
    const container = document.querySelector("#dashboard-categories");

    if (!container) {
        return;
    }

    container.replaceChildren();

    const totals = {};

    transactions
        .filter(transaction => transaction.type === "expense")
        .forEach(transaction => {
            totals[transaction.category] =
                (totals[transaction.category] || 0) + transaction.amount;
        });

    const categories = Object.entries(totals)
        .sort((a, b) => b[1] - a[1]);

    if (categories.length === 0) {
        const message = document.createElement("p");
        message.textContent =
            "Your spending categories will appear here.";

        container.append(message);
        return;
    }

    categories.forEach(([category, amount]) => {
        const item = document.createElement("div");
        item.className = "category-item";

        const name = document.createElement("span");
        name.textContent = category;

        const value = document.createElement("strong");
        value.textContent = dashboardCurrency.format(amount);

        item.append(name, value);
        container.append(item);
    });
}

// Weekly spending chart

function updateWeeklyChart(transactions) {
    const chart = document.querySelector("#weekly-chart");

    if (!chart) {
        return;
    }

    chart.replaceChildren();

    const today = new Date();
    const startOfWeek = new Date(today);

    startOfWeek.setHours(0, 0, 0, 0);
    startOfWeek.setDate(today.getDate() - today.getDay());

    const weeklyTotals = [0, 0, 0, 0, 0, 0, 0];

    const labels = [
        "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"
    ];

    transactions
        .filter(transaction => transaction.type === "expense")
        .forEach(transaction => {
            const date = new Date(transaction.date);

            if (
                !isNaN(date.getTime()) &&
                date >= startOfWeek &&
                date <= today
            ) {
                weeklyTotals[date.getDay()] += transaction.amount;
            }
        });

    const maxAmount = Math.max(...weeklyTotals, 1);

    weeklyTotals.forEach((amount, index) => {
        const bar = document.createElement("div");
        bar.className = "chart-bar";

        bar.style.height =
            Math.max(5, (amount / maxAmount) * 100) + "%";

        const label = document.createElement("span");
        label.textContent = labels[index];

        bar.append(label);
        chart.append(bar);
    });
}

// Initial dashboard display

updateDashboard();
