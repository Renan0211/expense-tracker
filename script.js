// GETTING ELEMENTS
const balanceEl = document.getElementById('balance');
const incomeAmountEl = document.getElementById('income-amount');
const expenseAmountEl = document.getElementById('expense-amount');
const transactionListEl = document.getElementById('transaction-list');
const transactionFormEl = document.getElementById('transaction-form');
const descriptionEl = document.getElementById('description');
const amountEl = document.getElementById('amount');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// AUXILIARY FUNCTIONS

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: "currency",
    currency: 'USD'
  }).format(value);
}

function removeTransaction(id) {
  const newTransactionList = transactions.filter(t => t.id !== id);
  transactions = newTransactionList;
  
  localStorage.setItem('transactions', JSON.stringify(newTransactionList));
  updateTransactionList();
  updateSummary();
}

function createTransactionEl(transaction) {
  const {id, description, amount} = transaction;

  const li = document.createElement('li');
  li.classList.add('transaction');
  li.classList.add(amount > 0 ? 'income' : 'expense');

  li.innerHTML = `
    <span>${description}</span>
    <span>${formatCurrency(amount)}
      <button class="delete-btn" onclick=removeTransaction(${id})>x</button>
    </span>
  `

  return li;
}

function updateTransactionList() {
  transactionListEl.innerHTML = '';

  const sortedTransactions = [...transactions].reverse();

  sortedTransactions.forEach(transaction => {
    const transactionEl = createTransactionEl(transaction);
    transactionListEl.appendChild(transactionEl);
  });
}

function updateSummary() {
  const balance = transactions.reduce((acc, curr) => acc + curr.amount, 0);
  const income = transactions.filter(t => t.amount > 0).reduce((acc, curr) => acc + curr.amount, 0);
  const expenses = transactions.filter(t => t.amount < 0).reduce((acc, curr) => acc + curr.amount, 0);

  balanceEl.textContent = formatCurrency(balance);
  incomeAmountEl.textContent = formatCurrency(income);
  expenseAmountEl.textContent = formatCurrency(expenses);
}

function addTransaction(e) {
  e.preventDefault();

  const description = descriptionEl.value.trim();
  const amount = +amountEl.value;

  transactions.push({
    id: Date.now(),
    description,
    amount,
  });

  localStorage.setItem('transactions', JSON.stringify(transactions));

  updateTransactionList();
  updateSummary();

  transactionFormEl.reset();
}

// EVENT LISTENERS
transactionFormEl.addEventListener('submit', addTransaction);

// RENDERING TRANSACTIONS SAVED ON LOAD
updateTransactionList();
updateSummary();