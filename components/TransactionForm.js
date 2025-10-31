function TransactionForm({ user }) {
  try {
    const [formData, setFormData] = React.useState({
      amount: '',
      fromCurrency: 'XOF',
      toCurrency: 'BTC',
      operator: 'orange-money'
    });

    const operators = [
      { id: 'orange-money', name: 'Orange Money', account: '+2250595397264' },
      { id: 'mtn-money', name: 'MTN Money', account: '+2250595397264' },
      { id: 'moov-money', name: 'Moov Money', account: 'À venir' },
      { id: 'wave', name: 'Wave', account: '+2250595397264' },
      { id: 'bitget', name: 'Bitget', account: 'UID: 2294214966' }
    ];

    const handleSubmit = async (e) => {
      e.preventDefault();
      
      const transaction = {
        userId: user.email,
        ...formData,
        operator: operators.find(o => o.id === formData.operator),
        date: new Date().toISOString(),
        status: 'pending'
      };

      try {
        await trickleCreateObject('transaction', transaction);
        alert('Transaction enregistrée! Vous serez contacté pour finaliser.');
        setFormData({ amount: '', fromCurrency: 'XOF', toCurrency: 'BTC', operator: 'orange-money' });
      } catch (error) {
        alert('Erreur lors de l\'enregistrement');
      }
    };

    return (
      <div className="mt-6 bg-white rounded-2xl shadow-lg p-6" data-name="transaction-form" data-file="components/TransactionForm.js">
        <h2 className="text-2xl font-bold mb-6">Nouvelle transaction</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Montant</label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              className="w-full px-4 py-3 border rounded-lg"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Depuis</label>
              <select
                value={formData.fromCurrency}
                onChange={(e) => setFormData({...formData, fromCurrency: e.target.value})}
                className="w-full px-4 py-3 border rounded-lg"
              >
                <option value="XOF">Franc CFA</option>
                <option value="USD">Dollar US</option>
                <option value="EUR">Euro</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Vers</label>
              <select
                value={formData.toCurrency}
                onChange={(e) => setFormData({...formData, toCurrency: e.target.value})}
                className="w-full px-4 py-3 border rounded-lg"
              >
                <option value="BTC">Bitcoin</option>
                <option value="ETH">Ethereum</option>
                <option value="USDT">Tether</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Opérateur</label>
            <select
              value={formData.operator}
              onChange={(e) => setFormData({...formData, operator: e.target.value})}
              className="w-full px-4 py-3 border rounded-lg"
            >
              {operators.map(op => (
                <option key={op.id} value={op.id}>
                  {op.name} - {op.account}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[var(--secondary-color)] text-white rounded-lg font-semibold"
          >
            Envoyer la demande
          </button>
        </form>
      </div>
    );
  } catch (error) {
    console.error('TransactionForm error:', error);
    return null;
  }
}