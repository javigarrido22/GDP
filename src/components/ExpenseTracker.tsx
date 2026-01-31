import React, { useState, useEffect } from 'react';
import IncomeInput from './IncomeInput';
import SpendingGoals from './SpendingGoals';
import ReceiptCapture from './ReceiptCapture';

const ExpenseTracker = () => {
    const [expenses, setExpenses] = useState([]);
    const [income, setIncome] = useState(0);
    const [goals, setGoals] = useState([]);

    useEffect(() => {
        // Load expenses and goals from storage or API
    }, []);

    const addExpense = (expense) => {
        setExpenses([...expenses, expense]);
        // Save expense to storage or API
    };

    const updateGoals = (newGoals) => {
        setGoals(newGoals);
        // Save goals to storage or API
    };

    return (
        <div>
            <h1>Expense Tracker</h1>
            <IncomeInput setIncome={setIncome} />
            <SpendingGoals goals={goals} updateGoals={updateGoals} />
            <ReceiptCapture addExpense={addExpense} />
            <div>
                <h2>Current Expenses</h2>
                {expenses.map((expense, index) => (
                    <div key={index}>
                        <p>{expense.description}: ${expense.amount}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ExpenseTracker;