document.addEventListener('DOMContentLoaded', () => {
    // Select elements
    const expenseNameInput = document.getElementById('expense-name');
    const expenseAmountInput = document.getElementById('expense-amount');
    const expenseCategorySelect = document.getElementById('expense-category');
    const addExpenseBtn = document.getElementById('add-expense');
    const expenseList = document.getElementById('expense-list');
    const totalAmountSpan = document.getElementById('total-amount');

    // Array to store expenses
    let expenses = [];

    // Function to update the list and total
    function updateExpenses() {
        // Clear current list
        expenseList.innerHTML = '';

        // Display each expense
        expenses.forEach((expense, index) => {
            const li = document.createElement('li');
            li.className = 'expense-item';
            li.innerHTML = `
                <span><strong>${expense.name}</strong> (${expense.category})</span>
                <span>₹${expense.amount.toFixed(2)}</span>
                <button class="delete-btn" data-index="${index}">Delete</button>
            `;
            expenseList.appendChild(li);
        });

        // Update total
        const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
        totalAmountSpan.textContent = `₹${total.toFixed(2)}`;

        // Add event listeners to delete buttons
        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = e.target.getAttribute('data-index');
                deleteExpense(index);
            });
        });
    }

    // Function to add a new expense
    function addExpense() {
        const name = expenseNameInput.value.trim();
        const amount = parseFloat(expenseAmountInput.value);
        const category = expenseCategorySelect.value;

        if (!name || isNaN(amount) || !category) {
            alert('Please fill in all fields correctly.');
            return;
        }

        const expense = { name, amount, category };
        expenses.push(expense);

        // Clear inputs
        expenseNameInput.value = '';
        expenseAmountInput.value = '';
        expenseCategorySelect.value = '';

        updateExpenses();
    }

    // Function to delete an expense
    function deleteExpense(index) {
        expenses.splice(index, 1);
        updateExpenses();
    }

    // Event listener
    addExpenseBtn.addEventListener('click', addExpense);
});
