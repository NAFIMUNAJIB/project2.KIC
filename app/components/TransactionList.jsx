"use client";
import { useSelector, useDispatch } from "react-redux";
import { deleteTransaction, toggleStar, setFilter } from "../features/transactions/transactionSlice";
import { useState } from "react";

export default function TransactionList({ onEditTransaction }) {
  const dispatch = useDispatch();
  const { items, filter, loading } = useSelector((state) => state.transactions);
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      dispatch(deleteTransaction(id));
    }
  };

  const handleStar = (id) => {
    dispatch(toggleStar(id));
  };

  const filteredAndSortedTransactions = () => {
    let filtered = [...items];

    // Apply filters
    if (filter.category !== "all") {
      filtered = filtered.filter((item) => item.category === filter.category);
    }

    if (filter.type !== "all") {
      filtered = filtered.filter((item) => item.type === filter.type);
    }

    // Sort transactions
    filtered.sort((a, b) => {
      // Starred items always on top
      if (a.starred && !b.starred) return -1;
      if (!a.starred && b.starred) return 1;

      let aValue, bValue;

      switch (sortBy) {
        case "amount":
          aValue = a.amount;
          bValue = b.amount;
          break;
        case "title":
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        default: // date
          aValue = new Date(a.date);
          bValue = new Date(b.date);
      }

      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Food: "🍽️",
      Transportation: "🚗",
      Entertainment: "🎬",
      Shopping: "🛍️",
      Bills: "📄",
      Healthcare: "🏥",
      Education: "📚",
      Salary: "💼",
      Freelance: "💻",
      Investment: "📈",
      Business: "🏢",
      "Other Income": "💰",
      "Other Expense": "💸",
    };
    return icons[category] || "📝";
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 space-y-4 md:space-y-0">
        <h3 className="text-xl font-bold text-gray-900">Recent Transactions</h3>

        <div className="flex flex-wrap gap-2">
          <select value={filter.type} onChange={(e) => dispatch(setFilter({ type: e.target.value }))} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent">
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent">
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
            <option value="title">Sort by Title</option>
          </select>

          <button onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors duration-200">
            {sortOrder === "asc" ? "↑" : "↓"}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {filteredAndSortedTransactions().length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-400 text-6xl mb-4">📊</div>
            <p className="text-gray-500">No transactions found</p>
          </div>
        ) : (
          filteredAndSortedTransactions().map((transaction) => (
            <div key={transaction.id} className={`p-4 border rounded-lg hover:shadow-md transition-shadow duration-200 ${transaction.starred ? "border-yellow-400 bg-yellow-50" : "border-gray-200"}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="text-2xl">{getCategoryIcon(transaction.category)}</div>

                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-semibold text-gray-900">{transaction.title}</h4>
                      {transaction.starred && <span className="text-yellow-500">⭐</span>}
                    </div>
                    <p className="text-sm text-gray-600">
                      {transaction.category} • {formatDate(transaction.date)}
                    </p>
                    {transaction.description && <p className="text-sm text-gray-500 mt-1">{transaction.description}</p>}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className={`font-bold ${transaction.type === "income" ? "text-green-600" : "text-red-600"}`}>
                      {transaction.type === "income" ? "+" : "-"}
                      {formatAmount(transaction.amount)}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">{transaction.type}</p>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleStar(transaction.id)}
                      className={`p-2 rounded-lg transition-colors duration-200 ${transaction.starred ? "text-yellow-500 hover:bg-yellow-100" : "text-gray-400 hover:bg-gray-100"}`}
                      title={transaction.starred ? "Remove from favorites" : "Add to favorites"}
                    >
                      ⭐
                    </button>

                    <button onClick={() => onEditTransaction(transaction)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors duration-200" title="Edit transaction">
                      ✏️
                    </button>

                    <button onClick={() => handleDelete(transaction.id)} className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors duration-200" title="Delete transaction">
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
