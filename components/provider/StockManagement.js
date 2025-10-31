function StockManagement({ userId }) {
  try {
    const [stocks, setStocks] = React.useState([]);
    const [showForm, setShowForm] = React.useState(false);

    React.useEffect(() => {
      loadStocks();
    }, [userId]);

    const loadStocks = async () => {
      try {
        const result = await trickleListObjects(`provider-stock:${userId}`, 100);
        setStocks(result.items);
      } catch (error) {
        console.error('Error loading stocks:', error);
      }
    };

    const addStock = async (data) => {
      try {
        await trickleCreateObject(`provider-stock:${userId}`, data);
        loadStocks();
        setShowForm(false);
      } catch (error) {
        console.error('Error adding stock:', error);
      }
    };

    const updateStock = async (id, data) => {
      try {
        await trickleUpdateObject(`provider-stock:${userId}`, id, data);
        loadStocks();
      } catch (error) {
        console.error('Error updating stock:', error);
      }
    };

    return (
      <div data-name="stock-management" data-file="components/provider/StockManagement.js">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Gestion des stocks</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg"
          >
            {showForm ? 'Annuler' : 'Ajouter'}
          </button>
        </div>

        {showForm && <StockForm onSave={addStock} />}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {stocks.map(stock => (
            <div key={stock.objectId} className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-lg">{stock.objectData.name}</h3>
                <div className={`icon-${stock.objectData.type === 'medication' ? 'pill' : 'syringe'} text-xl text-[var(--primary-color)]`}></div>
              </div>
              <p className="text-gray-600">Quantité: {stock.objectData.quantity}</p>
              <p className="text-sm text-gray-500">Entrées: {stock.objectData.entries || 0}</p>
              <p className="text-sm text-gray-500">Sorties: {stock.objectData.exits || 0}</p>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => updateStock(stock.objectId, {
                    ...stock.objectData,
                    entries: (stock.objectData.entries || 0) + 1
                  })}
                  className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs"
                >
                  + Entrée
                </button>
                <button
                  onClick={() => updateStock(stock.objectId, {
                    ...stock.objectData,
                    exits: (stock.objectData.exits || 0) + 1
                  })}
                  className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs"
                >
                  + Sortie
                </button>
              </div>
            </div>
          ))}
          {stocks.length === 0 && !showForm && (
            <p className="text-gray-600 text-center py-8">Aucun stock enregistré</p>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('StockManagement error:', error);
    return null;
  }
}

function StockForm({ onSave }) {
  const [formData, setFormData] = React.useState({
    name: '',
    type: 'medication',
    quantity: 0,
    entries: 0,
    exits: 0
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
      <div className="grid grid-cols-2 gap-3 mb-3">
        <input
          type="text"
          placeholder="Nom de l'article"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="px-4 py-2 border rounded-lg"
          required
        />
        <select
          value={formData.type}
          onChange={(e) => setFormData({...formData, type: e.target.value})}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="medication">Médicament</option>
          <option value="vaccine">Vaccin</option>
          <option value="safety-box">Boîte de sécurité</option>
          <option value="syringe">Seringue</option>
          <option value="dilution-syringe">Seringue à dilution</option>
        </select>
        <input
          type="number"
          placeholder="Quantité initiale"
          value={formData.quantity}
          onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value) || 0})}
          className="px-4 py-2 border rounded-lg"
          required
        />
      </div>
      <button type="submit" className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg">
        Ajouter
      </button>
    </form>
  );
}
