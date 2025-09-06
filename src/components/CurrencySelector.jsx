import { useCurrency } from '../context/CurrencyContext';

const options = [
  { code: 'usd', label: 'USD' },
  { code: 'inr', label: 'INR' },
  { code: 'gbp', label: 'GBP' },
];

export default function CurrencySelector() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="flex gap-2">
      {options.map(o => (
        <button
          key={o.code}
          onClick={() => setCurrency(o.code)}
          className={`px-3 py-1 rounded-md border transition ${
            currency === o.code
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border-gray-200 dark:border-gray-700 hover:shadow-sm'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
