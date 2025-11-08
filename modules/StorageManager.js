export class StorageManager {
  constructor() {
    this.storageKey = 'expenseTrackerData';
  }

  getExpenses() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveExpenses(expenses) {
    localStorage.setItem(this.storageKey, JSON.stringify(expenses));
  }

  addExpense(expense) {
    const expenses = this.getExpenses();
    expenses.push(expense);
    this.saveExpenses(expenses);
    return expenses;
  }

  deleteExpense(id) {
    const expenses = this.getExpenses();
    const filtered = expenses.filter(expense => expense.id !== id);
    this.saveExpenses(filtered);
    return filtered;
  }

  updateExpense(id, updatedData) {
    const expenses = this.getExpenses();
    const index = expenses.findIndex(expense => expense.id === id);
    if (index !== -1) {
      expenses[index] = { ...expenses[index], ...updatedData };
      this.saveExpenses(expenses);
    }
    return expenses;
  }

  clearAllExpenses() {
    this.saveExpenses([]);
    return [];
  }
}
