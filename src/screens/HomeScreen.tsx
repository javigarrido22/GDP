import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ExpenseTracker from '../components/ExpenseTracker';
import IncomeInput from '../components/IncomeInput';
import SpendingGoals from '../components/SpendingGoals';

const HomeScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Expense Management</Text>
            <IncomeInput />
            <SpendingGoals />
            <ExpenseTracker />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
});

export default HomeScreen;