function currencyFormat(value, currency) {
  const map = { usd: 'USD', inr: 'INR', gbp: 'GBP' };
  const locale = currency === 'inr' ? 'en-IN' : currency === 'gbp' ? 'en-GB' : 'en-US';
  return new Intl.NumberFormat(locale, { style: 'currency', currency: map[currency] }).format(value);
}

export default function PriceCard({ id, name, symbol, coinData, currency }) {
  const price = coinData?.[id]?.[currency];
  const change = coinData?.[id]?.[`${currency}_24h_change`];
  const isUp = typeof change === 'number' && change >= 0;

  return (
    <div className="p-4 rounded-xl border dark:border-gray-700 bg-white dark:bg-gray-800 shadow flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700">
            <span className="uppercase font-semibold text-sm">{symbol}</span>
          </div>
          <div>
            <div className="text-sm font-semibold">{name}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">#{id}</div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-lg font-semibold">
            {price !== undefined ? currencyFormat(price, currency) : '—'}
          </div>
          <div className={`text-sm ${isUp ? 'text-emerald-500' : 'text-red-500'}`}>
            {isUp ? '▲' : '▼'} {change?.toFixed(2)}% (24h)
          </div>
        </div>
      </div>
    </div>
  );
}
