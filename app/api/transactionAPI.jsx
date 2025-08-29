// MockAPI integration untuk transactions
const API_BASE_URL = process.env.NEXT_PUBLIC_MOCKAPI_URL;

class TransactionAPI {
  // Get all transactions untuk user tertentu
  static async getTransactions(userId) {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions?userId=${userId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch transactions");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching transactions:", error);
      throw error;
    }
  }

  // Create new transaction
  static async createTransaction(transactionData) {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...transactionData,
          id: Date.now().toString(), // Generate ID
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create transaction");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error creating transaction:", error);
      throw error;
    }
  }

  // Update transaction
  static async updateTransaction(id, transactionData) {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...transactionData,
          updatedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update transaction");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error updating transaction:", error);
      throw error;
    }
  }

  // Delete transaction
  static async deleteTransaction(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete transaction");
      }

      return { success: true, id };
    } catch (error) {
      console.error("Error deleting transaction:", error);
      throw error;
    }
  }

  // Get transaction by ID
  static async getTransactionById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/${id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch transaction");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching transaction:", error);
      throw error;
    }
  }

  // Star/Unstar transaction
  static async toggleStarTransaction(id, starred) {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          starred: starred,
          updatedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update transaction");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error toggling star:", error);
      throw error;
    }
  }

  // Get transactions by category
  static async getTransactionsByCategory(userId, category) {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions?userId=${userId}&category=${category}`);
      if (!response.ok) {
        throw new Error("Failed to fetch transactions");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching transactions by category:", error);
      throw error;
    }
  }

  // Get transactions by date range
  static async getTransactionsByDateRange(userId, startDate, endDate) {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions?userId=${userId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch transactions");
      }
      const data = await response.json();

      // Filter by date range di client side
      const filtered = data.filter((transaction) => {
        const transactionDate = new Date(transaction.date);
        return transactionDate >= new Date(startDate) && transactionDate <= new Date(endDate);
      });

      return filtered;
    } catch (error) {
      console.error("Error fetching transactions by date range:", error);
      throw error;
    }
  }
}

export default TransactionAPI;
