function Converter() {
  try {
    const [amount, setAmount] = React.useState(1);
    const [fromCurrency, setFromCurrency] = React.useState('USD');
    const [toCurrency, setToCurrency] = React.useState('XOF');
    const [result, setResult] = React.useState(null);

    const currencies = [
      { code: 'USD', name: 'Dollar US', type: 'fiat' },
      { code: 'EUR', name: 'Euro', type: 'fiat' },
      { code: 'XOF', name: 'Franc CFA', type: 'fiat' },
      { code: 'BTC', name: 'Bitcoin', type: 'crypto' },
      { code: 'ETH', name: 'Ethereum', type: 'crypto' },
      { code: 'USDT', name: 'Tether', type: 'crypto' }
    ];

    const rates = {
      'USD-XOF': 600,
      'EUR-XOF': 655,
      'BTC-USD': 45000,
      'ETH-USD': 2500,
      'USDT-USD': 1
    };

    const convert = () => {
      let rate = 1;
      const key = `${fromCurrency}-${toCurrency}`;
      const reverseKey = `${toCurrency}-${fromCurrency}`;

      if (rates[key]) {
        rate = rates[key];
      } else if (rates[reverseKey]) {
        rate = 1 / rates[reverseKey];
      }

      setResult((amount * rate).toFixed(2));
    };

    return (
      <div className="bg-white rounded-2xl shadow-lg p-6" data-name="converter" data-file="components/Converter.js">
        <h2 className="text-2xl font-bold mb-6">Convertisseur</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Montant</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">De</label>
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg"
              >
                {currencies.map(c => (
                  <option key={c.code} value={c.code}>{c.name} ({c.code})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Vers</label>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg"
              >
                {currencies.map(c => (
                  <option key={c.code} value={c.code}>{c.name} ({c.code})</option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={convert}
            className="w-full py-3 bg-[var(--primary-color)] text-white rounded-lg font-semibold"
          >
            Convertir
          </button>

          {result && (
            <div className="p-4 bg-green-50 rounded-lg text-center">
              <p className="text-2xl font-bold text-green-700">
                {amount} {fromCurrency} = {result} {toCurrency}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Converter error:', error);
    return null;
  }
}