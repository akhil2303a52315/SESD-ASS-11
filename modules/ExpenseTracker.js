export class ExpenseTracker {
  constructor(storage, ui, chart) {
    this.storage = storage;
    this.ui = ui;
    this.chart = chart;
    this.editingId = null;
    this.expenses = [];
  }

  init() {
    this.loadExpenses();
    this.setupEventListeners();
    this.setTodayDate();
  }

  loadExpenses() {
    this.expenses = this.storage.getExpenses();
    this.render();
  }

  render() {
    this.ui.updateSummary(this.expenses);
    this.ui.renderTransactions(this.expenses);
    this.chart.updateChart(this.expenses);
  }

  setupEventListeners() {
    document.getElementById('expense-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });

    document.getElementById('filter-category').addEventListener('change', (e) => {
      this.ui.renderTransactions(this.expenses, e.target.value);
    });

    document.getElementById('clear-all').addEventListener('click', () => {
      if (confirm('Are you sure you want to delete all expenses? This cannot be undone.')) {
        this.clearAll();
      }
    });

    document.getElementById('transactions-list').addEventListener('click', (e) => {
      if (e.target.classList.contains('delete')) {
        const id = e.target.dataset.id;
        this.deleteExpense(id);
      } else if (e.target.classList.contains('edit')) {
        const id = e.target.dataset.id;
        this.editExpense(id);
      }
    });
  }

  setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').value = today;
  }

  handleSubmit() {
    const description = document.getElementById('description').value.trim();
    const amount = document.getElementById('amount').value;
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;

    if (!this.validateInput(description, amount, category, date)) {
      return;
    }

    if (this.editingId) {
      this.updateExpense(this.editingId, { description, amount, category, date });
      this.editingId = null;
      this.ui.setSubmitButton('Add Expense');
    } else {
      this.addExpense({ description, amount, category, date });
    }

    this.ui.clearForm();
    this.setTodayDate();
  }

  validateInput(description, amount, category, date) {
    if (!description) {
      alert('Please enter a description');
      return false;
    }

    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount greater than 0');
      return false;
    }

    if (!category) {
      alert('Please select a category');
      return false;
    }

    if (!date) {
      alert('Please select a date');
      return false;
    }

    return true;
  }

  addExpense(expenseData) {
    const expense = {
      id: this.generateId(),
      ...expenseData,
      timestamp: new Date().toISOString()
    };

    this.expenses = this.storage.addExpense(expense);
    this.render();
  }

  deleteExpense(id) {
    if (confirm('Are you sure you want to delete this expense?')) {
      this.expenses = this.storage.deleteExpense(id);
      this.render();
    }
  }

  editExpense(id) {
    const expense = this.expenses.find(exp => exp.id === id);
    if (expense) {
      this.ui.fillForm(expense);
      this.editingId = id;
      this.ui.setSubmitButton('Update Expense');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  updateExpense(id, updatedData) {
    this.expenses = this.storage.updateExpense(id, updatedData);
    this.render();
  }

  clearAll() {
    this.expenses = this.storage.clearAllExpenses();
    this.render();
  }

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
