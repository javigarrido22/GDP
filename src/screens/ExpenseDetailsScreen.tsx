import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ExpenseDetailsScreen = ({ route, navigation }) => {
    const { expense } = route.params;

    const handleEdit = () => {
        navigation.navigate('EditExpense', { expense });
    };

    const handleDelete = () => {
        // Logic to delete the expense
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Expense Details</Text>
            <Text style={styles.label}>Amount: ${expense.amount}</Text>
            <Text style={styles.label}>Date: {expense.date}</Text>
            <Text style={styles.label}>Description: {expense.description}</Text>
            {expense.receipt && <Image source={{ uri: expense.receipt }} style={styles.receipt} />}
            <Button title="Edit" onPress={handleEdit} />
            <Button title="Delete" onPress={handleDelete} color="red" />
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
    label: {
        fontSize: 18,
        marginBottom: 10,
    },
    receipt: {
        width: '100%',
        height: 200,
        marginVertical: 20,
    },
});

export default ExpenseDetailsScreen;