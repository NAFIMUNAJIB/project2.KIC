'use client';

export default function FinanceCard({ title, amount, type, icon, trend }) {
  const getCardColor = () => {
    switch (type) {
      case 'income':
        return 'bg-green-500';
      case 'expense':
        return 'bg-red-500';
      case 'balance':
        return amount >= 0 ? 'bg-primary' : 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {formatAmount(amount)}
          </p>
          {trend && (
            <p className={`text-sm mt-2 flex items-center ${
              trend.isPositive ? 'text-green-600' : 'text-red-600'
            }`}>
              <span className="mr-1">
                {trend.isPositive ? '↗️' : '↘️'}
              </span>
              {trend.percentage}% from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${getCardColor()}`}>
          <span className="text-white text-2xl">{icon}</span>
        </div>
      </div>
    </div>
  );
}
