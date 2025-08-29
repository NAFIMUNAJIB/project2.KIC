"use client";
import { useSelector } from "react-redux";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, ResponsiveContainer } from "recharts";
import { useState } from "react";

const COLORS = ["#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#84cc16", "#f97316", "#ec4899"];

export default function Charts() {
  const { items } = useSelector((state) => state.transactions);
  const [activeChart, setActiveChart] = useState("category");

  // Process data for category pie chart
  const getCategoryData = () => {
    const categoryTotals = {};
    items
      .filter((item) => item.type === "expense")
      .forEach((item) => {
        categoryTotals[item.category] = (categoryTotals[item.category] || 0) + item.amount;
      });

    return Object.entries(categoryTotals).map(([category, amount]) => ({
      name: category,
      value: amount,
    }));
  };

  // Process data for monthly trend
  const getMonthlyData = () => {
    const monthlyData = {};

    items.forEach((item) => {
      const month = new Date(item.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      });

      if (!monthlyData[month]) {
        monthlyData[month] = { month, income: 0, expense: 0 };
      }

      if (item.type === "income") {
        monthlyData[month].income += item.amount;
      } else {
        monthlyData[month].expense += item.amount;
      }
    });

    return Object.values(monthlyData).sort((a, b) => new Date(a.month) - new Date(b.month));
  };

  // Process data for income vs expense comparison
  const getComparisonData = () => {
    const totalIncome = items.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
    const totalExpense = items.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);

    return [
      { name: "Income", amount: totalIncome, fill: "#10b981" },
      { name: "Expense", amount: totalExpense, fill: "#ef4444" },
    ];
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const chartTabs = [
    { id: "category", label: "Expenses by Category", icon: "🥧" },
    { id: "trend", label: "Monthly Trend", icon: "📈" },
    { id: "comparison", label: "Income vs Expense", icon: "📊" },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex flex-wrap gap-2 mb-6">
        {chartTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveChart(tab.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${activeChart === tab.id ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      <div className="h-80">
        {activeChart === "category" && (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={getCategoryData()} cx="50%" cy="50%" labelLine={false} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} outerRadius={80} fill="#8884d8" dataKey="value">
                {getCategoryData().map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
        )}

        {activeChart === "trend" && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={getMonthlyData()}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} name="Income" />
              <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={3} name="Expense" />
            </LineChart>
          </ResponsiveContainer>
        )}

        {activeChart === "comparison" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={getComparisonData()}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="amount" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {items.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-90">
          <div className="text-center">
            <div className="text-gray-400 text-6xl mb-4">📊</div>
            <p className="text-gray-500">No data available for charts</p>
            <p className="text-gray-400 text-sm">Add some transactions to see visualizations</p>
          </div>
        </div>
      )}
    </div>
  );
}
