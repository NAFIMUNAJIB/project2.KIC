"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTransaction, setNewTransaction] = useState({
    type: "expense",
    amount: "",
    category: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/login");
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);

    // Load dummy transactions
    const dummyTransactions = [
      {
        id: 1,
        type: "income",
        amount: 5000,
        category: "Salary",
        description: "Monthly salary",
        date: "2024-01-15",
        starred: true,
      },
      {
        id: 2,
        type: "expense",
        amount: 1200,
        category: "Food",
        description: "Groceries and dining",
        date: "2024-01-14",
        starred: false,
      },
      {
        id: 3,
        type: "expense",
        amount: 800,
        category: "Transport",
        description: "Gas and public transport",
        date: "2024-01-13",
        starred: false,
      },
      {
        id: 4,
        type: "income",
        amount: 500,
        category: "Freelance",
        description: "Web design project",
        date: "2024-01-12",
        starred: true,
      },
      {
        id: 5,
        type: "expense",
        amount: 300,
        category: "Entertainment",
        description: "Movies and games",
        date: "2024-01-11",
        starred: false,
      },
    ];

    setTransactions(dummyTransactions);
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();

    if (!newTransaction.amount || !newTransaction.category) {
      alert("Please fill in all required fields");
      return;
    }

    const transaction = {
      id: Date.now(),
      ...newTransaction,
      amount: parseFloat(newTransaction.amount),
      starred: false,
    };

    setTransactions((prev) => [transaction, ...prev]);
    setNewTransaction({
      type: "expense",
      amount: "",
      category: "",
      description: "",
      date: new Date().toISOString().split("T")[0],
    });
    setShowAddForm(false);
  };

  const handleDeleteTransaction = (id) => {
    if (confirm("Are you sure you want to delete this transaction?")) {
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    }
  };

  const handleStarTransaction = (id) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, starred: !t.starred } : t)));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTransaction((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Calculate financial stats
  const totalIncome = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  // Get recent transactions (last 5)
  const recentTransactions = transactions.slice(0, 5);

  // Categories for dropdown
  const categories = ["Food", "Transport", "Entertainment", "Shopping", "Bills", "Healthcare", "Education", "Salary", "Freelance", "Investment", "Other"];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-xl">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">💰 Finance Tracker</h1>
              <div className="hidden md:block">
                <span className="text-sm text-gray-500">
                  Welcome back, <span className="font-medium text-gray-700">{user?.name}</span>
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button onClick={() => setShowAddForm(true)} className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors flex items-center space-x-2">
                <span>➕</span>
                <span className="hidden sm:inline">Add Transaction</span>
              </button>
              <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Income */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Income</p>
                <p className="text-3xl font-bold text-green-600">${totalIncome.toLocaleString()}</p>
                <p className="text-xs text-gray-500 mt-1">{transactions.filter((t) => t.type === "income").length} transactions</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <span className="text-2xl">📈</span>
              </div>
            </div>
          </div>

          {/* Total Expenses */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Expenses</p>
                <p className="text-3xl font-bold text-red-600">${totalExpense.toLocaleString()}</p>
                <p className="text-xs text-gray-500 mt-1">{transactions.filter((t) => t.type === "expense").length} transactions</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <span className="text-2xl">📉</span>
              </div>
            </div>
          </div>

          {/* Balance */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Current Balance</p>
                <p className={`text-3xl font-bold ${balance >= 0 ? "text-blue-600" : "text-red-600"}`}>${balance.toLocaleString()}</p>
                <p className="text-xs text-gray-500 mt-1">{balance >= 0 ? "Positive balance" : "Negative balance"}</p>
              </div>
              <div className={`p-3 rounded-full ${balance >= 0 ? "bg-blue-100" : "bg-red-100"}`}>
                <span className="text-2xl">{balance >= 0 ? "💰" : "⚠️"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-gray-200">
            <div className="text-2xl font-bold text-teal-600">{transactions.length}</div>
            <div className="text-sm text-gray-600">Total Transactions</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-gray-200">
            <div className="text-2xl font-bold text-yellow-600">{transactions.filter((t) => t.starred).length}</div>
            <div className="text-sm text-gray-600">Starred Items</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-gray-200">
            <div className="text-2xl font-bold text-purple-600">{[...new Set(transactions.map((t) => t.category))].length}</div>
            <div className="text-sm text-gray-600">Categories</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-gray-200">
            <div className="text-2xl font-bold text-indigo-600">${transactions.length > 0 ? Math.round(totalExpense / transactions.filter((t) => t.type === "expense").length || 0) : 0}</div>
            <div className="text-sm text-gray-600">Avg. Expense</div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
              <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">View All</button>
            </div>
          </div>
          <div className="p-6">
            {recentTransactions.length === 0 ? (
              <div className="text-center py-8">
                <span className="text-4xl mb-4 block">📝</span>
                <p className="text-gray-500">No transactions yet</p>
                <button onClick={() => setShowAddForm(true)} className="mt-4 text-teal-600 hover:text-teal-700 font-medium">
                  Add your first transaction
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-lg ${transaction.type === "income" ? "bg-green-100" : "bg-red-100"}`}>
                        <span className="text-xl">{transaction.type === "income" ? "💰" : "💸"}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{transaction.category}</p>
                        <p className="text-sm text-gray-500">{transaction.description}</p>
                        <p className="text-xs text-gray-400">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className={`text-lg font-bold ${transaction.type === "income" ? "text-green-600" : "text-red-600"}`}>
                        {transaction.type === "income" ? "+" : "-"}${transaction.amount.toLocaleString()}
                      </div>
                      <button onClick={() => handleStarTransaction(transaction.id)} className={`p-1 rounded ${transaction.starred ? "text-yellow-500" : "text-gray-400 hover:text-yellow-500"}`}>
                        {transaction.starred ? "⭐" : "☆"}
                      </button>
                      <button onClick={() => handleDeleteTransaction(transaction.id)} className="p-1 text-gray-400 hover:text-red-500 transition-colors">
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 flex flex-wrap gap-4">
          <button onClick={() => setShowAddForm(true)} className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors flex items-center space-x-2">
            <span>➕</span>
            <span>Add Transaction</span>
          </button>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <span>📊</span>
            <span>View Reports</span>
          </button>
          <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2">
            <span>📈</span>
            <span>Analytics</span>
          </button>
        </div>
      </main>

      {/* Add Transaction Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Add New Transaction</h3>
                <button onClick={() => setShowAddForm(false)} className="text-gray-400 hover:text-gray-600 text-2xl">
                  ×
                </button>
              </div>

              <form onSubmit={handleAddTransaction} className="space-y-4">
                {/* Transaction Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Type</label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input type="radio" name="type" value="income" checked={newTransaction.type === "income"} onChange={handleInputChange} className="mr-2" />
                      <span className="text-green-600">💰 Income</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="type" value="expense" checked={newTransaction.type === "expense"} onChange={handleInputChange} className="mr-2" />
                      <span className="text-red-600">💸 Expense</span>
                    </label>
                  </div>
                </div>

                {/* Amount */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Amount *</label>
                  <input
                    type="number"
                    name="amount"
                    value={newTransaction.amount}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select name="category" value={newTransaction.category} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" required>
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <input
                    type="text"
                    name="description"
                    value={newTransaction.description}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="Optional description"
                  />
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input type="date" name="date" value={newTransaction.date} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" required />
                </div>

                {/* Buttons */}
                <div className="flex space-x-4 pt-4">
                  <button type="button" onClick={() => setShowAddForm(false)} className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
                    Add Transaction
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
