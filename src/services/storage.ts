import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY_EXPENSES = '@expenses';
const STORAGE_KEY_INCOME = '@income';

export const saveExpenses = async (expenses) => {
    try {
        const jsonValue = JSON.stringify(expenses);
        await AsyncStorage.setItem(STORAGE_KEY_EXPENSES, jsonValue);
    } catch (e) {
        console.error('Failed to save expenses:', e);
    }
};

export const getExpenses = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY_EXPENSES);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Failed to fetch expenses:', e);
        return [];
    }
};

export const saveIncome = async (income) => {
    try {
        const jsonValue = JSON.stringify(income);
        await AsyncStorage.setItem(STORAGE_KEY_INCOME, jsonValue);
    } catch (e) {
        console.error('Failed to save income:', e);
    }
};

export const getIncome = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY_INCOME);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Failed to fetch income:', e);
        return [];
    }
};