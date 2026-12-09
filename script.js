// ===== Pocket Money Tracker =====
let entries = [];
let nextId = 1;

const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const typeSelect = document.getElementById("type");
const categorySelect = document.getElementById("category");
const entryList = document.getElementById("entryList");

function money(n) {
  return "Rs " + n.toLocaleString();
}

function updateTotals() {
  let income = 0;
  let expense = 0;
  for (const e of entries) {
    if (e.type === "income") income += e.amount;
    else expense += e.amount;
  }
  document.getElementById("incomeTotal").textContent = money(income);
  document.getElementById("expenseTotal").textContent = money(expense);
  document.getElementById("balanceTotal").textContent = money(income - expense);
}

function render() {
  entryList.innerHTML = "";
  const visible = entries;
  if (visible.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No entries yet.";
    entryList.appendChild(empty);
  }
  for (const e of visible.slice().reverse()) {
    const li = document.createElement("li");
    li.className = e.type;

    const info = document.createElement("div");
    info.className = "info";
    info.textContent = e.desc;
    const small = document.createElement("small");
    small.textContent = e.category;
    info.appendChild(small);

    const amount = document.createElement("span");
    amount.className = "amount";
    amount.textContent = (e.type === "income" ? "+" : "-") + money(e.amount);

    li.appendChild(info);
    li.appendChild(amount);
    entryList.appendChild(li);
  }
  updateTotals();
}

function addEntry() {
  const desc = descInput.value.trim();
  const amount = Number(amountInput.value);
  if (desc === "" || !(amount > 0)) return;
  const type = typeSelect.value;
  entries.push({
    id: nextId++,
    desc: desc,
    amount: amount,
    type: type,
    category: type === "income" ? "Income" : categorySelect.value
  });
  descInput.value = "";
  amountInput.value = "";
  descInput.focus();
  render();
}

document.getElementById("addButton").addEventListener("click", addEntry);

// Categories only matter for expenses
typeSelect.addEventListener("change", function () {
  categorySelect.disabled = typeSelect.value === "income";
});

render();
