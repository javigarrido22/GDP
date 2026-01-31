import axios from 'axios';

const API_BASE_URL = 'https://your-api-url.com/api'; // Replace with your actual API URL

export const fetchExpenses = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/expenses`);
        return response.data;
    } catch (error) {
        console.error('Error fetching expenses:', error);
        throw error;
    }
};

export const addExpense = async (expense) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/expenses`, expense);
        return response.data;
    } catch (error) {
        console.error('Error adding expense:', error);
        throw error;
    }
};

export const fetchIncome = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/income`);
        return response.data;
    } catch (error) {
        console.error('Error fetching income:', error);
        throw error;
    }
};

export const addIncome = async (income) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/income`, income);
        return response.data;
    } catch (error) {
        console.error('Error adding income:', error);
        throw error;
    }
};

export const setSpendingGoals = async (goal) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/goals`, goal);
        return response.data;
    } catch (error) {
        console.error('Error setting spending goals:', error);
        throw error;
    }
};