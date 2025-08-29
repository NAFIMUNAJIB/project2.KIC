"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { addTransaction, updateTransaction } from "../features/transactions/transactionSlice";
import { useState } from "react";

const validationSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  amount: Yup.number().positive("Amount must be positive").required("Amount is required"),
  category: Yup.string().required("Category is required"),
  type: Yup.string().oneOf(["income", "expense"]).required("Type is required"),
  date: Yup.date().required("Date is required"),
  description: Yup.string(),
});

const categories = {
  income: ["Salary", "Freelance", "Investment", "Business", "Other Income"],
  expense: ["Food", "Transportation", "Entertainment", "Shopping", "Bills", "Healthcare", "Education", "Other Expense"],
};

export default function TransactionForm({ transaction, onClose, userId }) {
  const dispatch = useDispatch();
  const [selectedType, setSelectedType] = useState(transaction?.type || "expense");

  const initialValues = {
    title: transaction?.title || "",
    amount: transaction?.amount || "",
    category: transaction?.category || "",
    type: transaction?.type || "expense",
    date: transaction?.date || new Date().toISOString().split("T")[0],
    description: transaction?.description || "",
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const transactionData = {
        ...values,
        userId,
        amount: parseFloat(values.amount),
      };

      if (transaction) {
        await dispatch(updateTransaction({ id: transaction.id, data: transactionData }));
      } else {
        await dispatch(addTransaction(transactionData));
      }

      resetForm();
      onClose && onClose();
    } catch (error) {
      console.error("Error saving transaction:", error);
    }
    setSubmitting(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6">{transaction ? "Edit Transaction" : "Add New Transaction"}</h3>

      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit} enableReinitialize>
        {({ isSubmitting, values, setFieldValue }) => (
          <Form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Type</label>
                <Field
                  as="select"
                  name="type"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  onChange={(e) => {
                    setFieldValue("type", e.target.value);
                    setSelectedType(e.target.value);
                    setFieldValue("category", ""); // Reset category when type changes
                  }}
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </Field>
                <ErrorMessage name="type" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <Field as="select" name="category" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                  <option value="">Select Category</option>
                  {categories[selectedType]?.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="category" component="div" className="text-red-500 text-sm mt-1" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <Field type="text" name="title" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Enter transaction title" />
              <ErrorMessage name="title" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount (IDR)</label>
                <Field type="number" name="amount" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="0" />
                <ErrorMessage name="amount" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <Field type="date" name="date" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
                <ErrorMessage name="date" component="div" className="text-red-500 text-sm mt-1" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
              <Field as="textarea" name="description" rows="3" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Add description..." />
              <ErrorMessage name="description" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            <div className="flex space-x-4 pt-4">
              <button type="submit" disabled={isSubmitting} className="flex-1 bg-primary hover:bg-secondary text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50">
                {isSubmitting ? "Saving..." : transaction ? "Update Transaction" : "Add Transaction"}
              </button>

              {onClose && (
                <button type="button" onClick={onClose} className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200">
                  Cancel
                </button>
              )}
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
