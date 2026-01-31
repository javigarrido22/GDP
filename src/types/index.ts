export interface Expense {
    id: string;
    amount: number;
    date: string;
    description: string;
    receiptImage?: string; // Optional field for receipt image
}

export interface Income {
    id: string;
    amount: number;
    date: string;
    description: string;
}

export interface Goal {
    id: string;
    targetAmount: number;
    currentAmount: number;
    startDate: string;
    endDate: string;
}