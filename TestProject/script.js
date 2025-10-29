const form = document.getElementById("expense-form");
const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const expenseList = document.getElementById("expense-list");
const totalDisplay = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function updateTotal() {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  totalDisplay.textContent = total.toFixed(2);
}

function saveToLocalStorage() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function renderExpenses() {
  expenseList.innerHTML = "";
  
  // Show recent expenses (latest first)
  const sorted = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

  sorted.forEach((expense) => {
    const li = document.createElement("li");
    li.classList.add("expense-item");

    li.innerHTML = `
      <div class="expense-details">
        <strong>${expense.name}</strong>
        <span>₹${expense.amount.toFixed(2)} • ${expense.category}</span>
        <span>${expense.date}</span>
      </div>
      <button class="delete-btn" onclick="deleteExpense(${expense.id})">Delete</button>
    `;

    expenseList.appendChild(li);
  });
}

function deleteExpense(id) {
  expenses = expenses.filter((expense) => expense.id !== id);
  saveToLocalStorage();
  renderExpenses();
  updateTotal();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const expense = {
    id: Date.now(),
    name: nameInput.value.trim(),
    amount: parseFloat(amountInput.value),
    category: categoryInput.value,
    date: dateInput.value
  };

  if (!expense.name || isNaN(expense.amount) || !expense.category || !expense.date) {
    alert("Please fill all fields correctly!");
    return;
  }

  expenses.push(expense);
  saveToLocalStorage();
  renderExpenses();
  updateTotal();

  form.reset();
});

function init() {
  renderExpenses();
  updateTotal();
}

init();



}

