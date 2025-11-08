export class ChartManager {
  constructor() {
    this.chart = null;
    this.canvas = document.getElementById('expenses-chart');
  }

  updateChart(expenses) {
    const categoryTotals = this.calculateCategoryTotals(expenses);

    const data = {
      labels: categoryTotals.map(item => item.label),
      datasets: [{
        label: 'Expenses by Category',
        data: categoryTotals.map(item => item.total),
        backgroundColor: [
          '#fbbf24',
          '#60a5fa',
          '#f472b6',
          '#818cf8',
          '#f87171',
          '#34d399',
          '#9ca3af'
        ],
        borderColor: '#ffffff',
        borderWidth: 2
      }]
    };

    const config = {
      type: 'doughnut',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              font: {
                size: 14
              }
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed || 0;
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = ((value / total) * 100).toFixed(1);
                return `${label}: $${value.toFixed(2)} (${percentage}%)`;
              }
            }
          }
        }
      }
    };

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart(this.canvas, config);
  }

  calculateCategoryTotals(expenses) {
    const categories = {
      food: 'Food & Dining',
      transport: 'Transportation',
      shopping: 'Shopping',
      entertainment: 'Entertainment',
      bills: 'Bills & Utilities',
      health: 'Healthcare',
      other: 'Other'
    };

    const totals = {};

    expenses.forEach(expense => {
      const category = expense.category;
      if (!totals[category]) {
        totals[category] = 0;
      }
      totals[category] += parseFloat(expense.amount);
    });

    return Object.entries(totals)
      .map(([category, total]) => ({
        label: categories[category] || category,
        total: total
      }))
      .filter(item => item.total > 0)
      .sort((a, b) => b.total - a.total);
  }
}
