export const formatDate = (date: Date): string => {
    return date.toLocaleDateString();
};

export const calculateTotalExpenses = (expenses: number[]): number => {
    return expenses.reduce((total, expense) => total + expense, 0);
};

export const calculateTotalIncome = (income: number[]): number => {
    return income.reduce((total, inc) => total + inc, 0);
};

export const formatCurrency = (amount: number): string => {
    return `$${amount.toFixed(2)}`;
};