import React, { useState } from 'react';

const SpendingGoals = () => {
    const [goal, setGoal] = useState(0);
    const [currentSpending, setCurrentSpending] = useState(0);
    const [progress, setProgress] = useState(0);

    const handleGoalChange = (e) => {
        setGoal(e.target.value);
    };

    const handleSpendingChange = (e) => {
        setCurrentSpending(e.target.value);
        calculateProgress(e.target.value);
    };

    const calculateProgress = (spending) => {
        const progressPercentage = (spending / goal) * 100;
        setProgress(progressPercentage > 100 ? 100 : progressPercentage);
    };

    return (
        <div>
            <h2>Set Your Spending Goal</h2>
            <input
                type="number"
                value={goal}
                onChange={handleGoalChange}
                placeholder="Enter your spending goal"
            />
            <h3>Current Spending: ${currentSpending}</h3>
            <input
                type="number"
                value={currentSpending}
                onChange={handleSpendingChange}
                placeholder="Enter current spending"
            />
            <div>
                <h4>Progress towards goal: {progress.toFixed(2)}%</h4>
                <div style={{ width: '100%', backgroundColor: '#e0e0e0' }}>
                    <div
                        style={{
                            width: `${progress}%`,
                            backgroundColor: progress < 100 ? '#76c7c0' : '#ff4c4c',
                            height: '20px',
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default SpendingGoals;