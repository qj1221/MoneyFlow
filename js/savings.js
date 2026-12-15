
const savingsForm = document.querySelector("#savings-form");
const savingsGoalList = document.querySelector("#savings-goal-list");
const savingsEmptyMessage = document.querySelector("#savings-empty-message");

const totalSavedDisplay = document.querySelector("#total-saved");
const monthlyTargetDisplay = document.querySelector("#monthly-target");
const remainingDisplay = document.querySelector("#remaining-to-save");
const completedDisplay = document.querySelector("#completed-goals");

const savingsCurrency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
});

let savingsGoals = JSON.parse(localStorage.getItem("moneyFlowGoals")) || [];

function saveGoals() {
    localStorage.setItem("moneyFlowGoals", JSON.stringify(savingsGoals));
}

function updateSavingsSummary() {
    const totalSaved = savingsGoals.reduce((total, goal) => total + goal.saved, 0);
    const totalTarget = savingsGoals.reduce((total, goal) => total + goal.target, 0);
    const remaining = Math.max(0, totalTarget - totalSaved);
    const completed = savingsGoals.filter(goal => goal.saved >= goal.target).length;

    totalSavedDisplay.textContent = savingsCurrency.format(totalSaved);
    monthlyTargetDisplay.textContent = savingsCurrency.format(totalTarget);
    remainingDisplay.textContent = savingsCurrency.format(remaining);
    completedDisplay.textContent = completed;
}

function displaySavingsGoals() {
    savingsGoalList.replaceChildren();

    savingsEmptyMessage.style.display = savingsGoals.length === 0 ? "block" : "none";

    savingsGoals.forEach(goal => {
        const percentage = Math.min(100, (goal.saved / goal.target) * 100);

        const card = document.createElement("article");
        card.className = "goal-card";

        const heading = document.createElement("div");
        heading.className = "goal-heading";

        const name = document.createElement("h3");
        name.textContent = goal.name;

        const progressText = document.createElement("p");
        progressText.textContent = Math.round(percentage) + "% complete";

        heading.append(name, progressText);

        const progressBar = document.createElement("div");
        progressBar.className = "progress-bar";

        const progressFill = document.createElement("div");
        progressFill.className = "progress-fill";
        progressFill.style.width = percentage + "%";

        progressBar.append(progressFill);

        const amounts = document.createElement("p");
        amounts.className = "goal-amounts";
        amounts.textContent = savingsCurrency.format(goal.saved) + " saved of " + savingsCurrency.format(goal.target);

        const addButton = document.createElement("button");
        addButton.className = "submit-button";
        addButton.textContent = "Add $25";

        addButton.addEventListener("click", function() {
            goal.saved = Math.min(goal.target, goal.saved + 25);
            saveGoals();
            displaySavingsGoals();
            updateSavingsSummary();
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            savingsGoals = savingsGoals.filter(item => item.id !== goal.id);
            saveGoals();
            displaySavingsGoals();
            updateSavingsSummary();
        });

        const actions = document.createElement("div");
        actions.className = "transaction-actions";
        actions.append(addButton, deleteButton);

        card.append(heading, progressBar, amounts, actions);
        savingsGoalList.append(card);
    });
}

savingsForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.querySelector("#goal-name").value.trim();
    const target = Number(document.querySelector("#goal-target").value);
    const saved = Number(document.querySelector("#goal-saved").value);

    if (!name || !Number.isFinite(target) || !Number.isFinite(saved) ||
        target <= 0 || saved < 0) {
        return;
    }

    const newGoal = {
        id: Date.now() + Math.random(),
        name: name,
        target: target,
        saved: saved
    };

    savingsGoals.push(newGoal);

    saveGoals();
    displaySavingsGoals();
    updateSavingsSummary();

    savingsForm.reset();
});

displaySavingsGoals();
updateSavingsSummary();
