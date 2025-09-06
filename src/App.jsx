import { useEffect, useMemo, useRef } from 'react';
import useFetch from './hooks/useFetch';
import { CurrencyProvider, useCurrency } from './context/CurrencyContext';
import CurrencySelector from './components/CurrencySelector';
import PriceCard from './components/PriceCard';

const COINS = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
  { id: 'dogecoin', name: 'Dogecoin', symbol: 'DOGE' },
];

function buildUrl(currency) {
  const ids = COINS.map(c => c.id).join(',');
  return `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=${currency}&include_24hr_change=true`;
}

function Dashboard() {
  const { currency } = useCurrency();
  const { data, loading, error, fetchData } = useFetch();
  const lastUpdatedRef = useRef(null);

  const url = useMemo(() => buildUrl(currency), [currency]);

  // Fetch on mount
  useEffect(() => {
    fetchData(url).then(() => (lastUpdatedRef.current = Date.now()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto refresh + fetch when currency changes
  useEffect(() => {
    fetchData(url).then(() => (lastUpdatedRef.current = Date.now()));
    const id = setInterval(() => {
      fetchData(url).then(() => (lastUpdatedRef.current = Date.now()));
    }, 10000);
    return () => clearInterval(id);
  }, [currency, url, fetchData]);

  const lastUpdated = lastUpdatedRef.current
    ? new Date(lastUpdatedRef.current).toLocaleTimeString()
    : '—';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="p-4 border-b dark:border-gray-700 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Crypto Tracker</h1>
        <CurrencySelector />
      </header>

      <main className="max-w-4xl mx-auto p-4 grid sm:grid-cols-3 gap-4">
        {loading && !data && <div className="col-span-full text-center">Loading...</div>}
        {error && (
          <div className="col-span-full text-red-600 dark:text-red-400 text-center">
            Error: {error.message}
          </div>
        )}
        {COINS.map(c => (
          <PriceCard key={c.id} {...c} coinData={data ?? {}} currency={currency} />
        ))}
      </main>

      <footer className="p-4 text-center text-sm text-gray-600 dark:text-gray-400">
        Last updated: {lastUpdated} — Auto refresh every 10s
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <CurrencyProvider>
      <Dashboard />
    </CurrencyProvider>
  );
}
