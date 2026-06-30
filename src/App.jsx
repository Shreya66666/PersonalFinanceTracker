import React, { useState, useEffect } from 'react';
import './App.css'; // Assuming standard CSS file

const App = () => {
  // 1. State Management (React Hooks)
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');

  // 2. LocalStorage Integration (Load data on startup)
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem('financeTrackerData'));
    if (savedData && savedData.length > 0) {
      setTransactions(savedData);
    }
  }, []);

  // 3. LocalStorage Integration (Save data whenever transactions change)
  useEffect(() => {
    localStorage.setItem('financeTrackerData', JSON.stringify(transactions));
  }, [transactions]);

  // 4. Financial Calculations
  const amounts = transactions.map(transaction => transaction.amount);
  const balance = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
  const income = amounts.filter(item => item > 0).reduce((acc, item) => (acc += item), 0).toFixed(2);
  const expense = (amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1).toFixed(2);

  // 5. Event Handlers
  const addTransaction = (e) => {
    e.preventDefault();
    if (!text || !amount) return alert('Please enter both text and amount');

    const newTransaction = {
      id: Math.floor(Math.random() * 100000000), // Generate unique ID
      text,
      amount: +amount // Convert string to number
    };

    setTransactions([...transactions, newTransaction]);
    setText('');
    setAmount('');
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  // 6. UI Rendering
  return (
    <div className="container" style={{ fontFamily: 'Arial', maxWidth: '400px', margin: '40px auto' }}>
      <h2>Personal Finance Tracker</h2>
      
      {/* Dashboard Section */}
      <div className="dashboard" style={{ padding: '20px', background: '#f4f4f4', borderRadius: '8px' }}>
        <h4>YOUR BALANCE</h4>
        <h1 style={{ color: balance < 0 ? '#c0392b' : '#2c3e50' }}>₹{balance}</h1>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
          <div>
            <h4>INCOME</h4>
            <p style={{ color: '#2ecc71', fontSize: '20px', margin: '0' }}>+₹{income}</p>
          </div>
          <div>
            <h4>EXPENSE</h4>
            <p style={{ color: '#c0392b', fontSize: '20px', margin: '0' }}>-₹{expense}</p>
          </div>
        </div>
      </div>

      {/* History Section */}
      <h3>Transaction History</h3>
      <ul style={{ listStyleType: 'none', padding: '0' }}>
        {transactions.length === 0 ? <p>No transactions yet.</p> : null}
        {transactions.map(t => (
          <li key={t.id} style={{ 
            background: '#fff', 
            boxShadow: '0 1px 3px rgba(0,0,0,0.2)', 
            padding: '10px', 
            marginBottom: '10px', 
            display: 'flex', 
            justifyContent: 'space-between',
            borderRight: `5px solid ${t.amount < 0 ? '#c0392b' : '#2ecc71'}`
          }}>
            <span>{t.text}</span>
            <span>{t.amount < 0 ? '-' : '+'}₹{Math.abs(t.amount)}</span>
            <button onClick={() => deleteTransaction(t.id)} style={{ background: '#e74c3c', color: '#fff', border: 'none', cursor: 'pointer' }}>X</button>
          </li>
        ))}
      </ul>

      {/* Add New Transaction Section */}
      <h3>Add New Transaction</h3>
      <form onSubmit={addTransaction}>
        <div style={{ marginBottom: '10px' }}>
          <label>Description</label>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Salary, Rent, Groceries" style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Amount (Negative for Expense, Positive for Income)</label>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="-500" style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', background: '#3498db', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '16px' }}>
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default App;