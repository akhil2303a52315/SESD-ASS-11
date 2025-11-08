export class UIManager {
  constructor() {
    this.totalExpensesEl = document.getElementById('total-expenses');
    this.monthExpensesEl = document.getElementById('month-expenses');
    this.transactionCountEl = document.getElementById('transaction-count');
    this.transactionsListEl = document.getElementById('transactions-list');
  }

  updateSummary(expenses) {
    const total = this.calculateTotal(expenses);
    const monthTotal = this.calculateMonthTotal(expenses);
    const count = expenses.length;

    this.totalExpensesEl.textContent = `$${total.toFixed(2)}`;
    this.monthExpensesEl.textContent = `$${monthTotal.toFixed(2)}`;
    this.transactionCountEl.textContent = count;
  }

  calculateTotal(expenses) {
    return expenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0);
  }

  calculateMonthTotal(expenses) {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return expenses
      .filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate.getMonth() === currentMonth &&
               expenseDate.getFullYear() === currentYear;
      })
      .reduce((sum, expense) => sum + parseFloat(expense.amount), 0);
  }

  renderTransactions(expenses, filterCategory = 'all') {
    const filtered = filterCategory === 'all'
      ? expenses
      : expenses.filter(expense => expense.category === filterCategory);

    if (filtered.length === 0) {
      this.transactionsListEl.innerHTML = `
        <div class="empty-state">
          <p>No expenses found.</p>
        </div>
      `;
      return;
    }

    const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));

    this.transactionsListEl.innerHTML = sorted
      .map(expense => this.createTransactionHTML(expense))
      .join('');
  }

  createTransactionHTML(expense) {
    const categoryName = this.getCategoryName(expense.category);
    const formattedDate = this.formatDate(expense.date);

    return `
      <div class="transaction-item" data-id="${expense.id}">
        <div class="transaction-info">
          <div class="transaction-description">${this.escapeHtml(expense.description)}</div>
          <div class="transaction-meta">
            <span class="transaction-category category-${expense.category}">${categoryName}</span>
            <span class="transaction-date">${formattedDate}</span>
          </div>
        </div>
        <div class="transaction-amount">-$${parseFloat(expense.amount).toFixed(2)}</div>
        <div class="transaction-actions">
          <button class="btn-icon edit" data-id="${expense.id}">Edit</button>
          <button class="btn-icon delete" data-id="${expense.id}">Delete</button>
        </div>
      </div>
    `;
  }

  getCategoryName(category) {
    const categories = {
      food: 'Food & Dining',
      transport: 'Transportation',
      shopping: 'Shopping',
      entertainment: 'Entertainment',
      bills: 'Bills & Utilities',
      health: 'Healthcare',
      other: 'Other'
    };
    return categories[category] || category;
  }

  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  clearForm() {
    document.getElementById('expense-form').reset();
    document.getElementById('date').valueAsDate = new Date();
  }

  fillForm(expense) {
    document.getElementById('description').value = expense.description;
    document.getElementById('amount').value = expense.amount;
    document.getElementById('category').value = expense.category;
    document.getElementById('date').value = expense.date;
  }

  setSubmitButton(text) {
    document.getElementById('submit-btn').textContent = text;
  }
}
