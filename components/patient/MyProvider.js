function MyProvider({ userId }) {
  try {
    const [providers, setProviders] = React.useState([]);
    const [showForm, setShowForm] = React.useState(false);

    React.useEffect(() => {
      loadProviders();
    }, [userId]);

    const loadProviders = async () => {
      try {
        const result = await trickleListObjects(`patient-provider:${userId}`, 100);
        setProviders(result.items);
      } catch (error) {
        console.error('Error loading providers:', error);
      }
    };

    const addProvider = async (data) => {
      try {
        await trickleCreateObject(`patient-provider:${userId}`, data);
        loadProviders();
        setShowForm(false);
      } catch (error) {
        console.error('Error adding provider:', error);
      }
    };

    const rateProvider = async (providerId, rating) => {
      try {
        await trickleUpdateObject(`patient-provider:${userId}`, providerId, { rating });
        loadProviders();
      } catch (error) {
        console.error('Error rating provider:', error);
      }
    };

    return (
      <div data-name="my-provider" data-file="components/patient/MyProvider.js">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Mon Personnel soignant</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg"
          >
            {showForm ? 'Annuler' : 'Ajouter'}
          </button>
        </div>

        {showForm && <ProviderForm onSave={addProvider} />}

        <div className="grid gap-4 mt-6">
          {providers.map(provider => (
            <div key={provider.objectId} className="p-4 border rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">{provider.objectData.name}</h3>
                  <p className="text-gray-600">{provider.objectData.function}</p>
                  <p className="text-sm text-gray-500">{provider.objectData.service}</p>
                  <p className="text-sm text-gray-500">Contact: {provider.objectData.contact}</p>
                </div>
                <div className="flex gap-1">
                  {[1,2,3,4,5,6,7,8,9,10].map(n => (
                    <button
                      key={n}
                      onClick={() => rateProvider(provider.objectId, n)}
                      className={`w-8 h-8 rounded ${provider.objectData.rating === n ? 'bg-[var(--primary-color)] text-white' : 'bg-gray-200'}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              {provider.objectData.recommendation && (
                <p className="mt-2 text-sm text-gray-700">Recommandation: {provider.objectData.recommendation}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('MyProvider error:', error);
    return null;
  }
}

function ProviderForm({ onSave }) {
  const [formData, setFormData] = React.useState({
    name: '',
    function: '',
    service: '',
    contact: '',
    recommendation: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
      <div className="grid grid-cols-2 gap-4 mb-4">
        <input
          type="text"
          placeholder="Nom et Prénoms"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="px-4 py-2 border rounded-lg"
          required
        />
        <input
          type="text"
          placeholder="Fonction"
          value={formData.function}
          onChange={(e) => setFormData({...formData, function: e.target.value})}
          className="px-4 py-2 border rounded-lg"
          required
        />
        <input
          type="text"
          placeholder="Service"
          value={formData.service}
          onChange={(e) => setFormData({...formData, service: e.target.value})}
          className="px-4 py-2 border rounded-lg"
          required
        />
        <input
          type="text"
          placeholder="Contact"
          value={formData.contact}
          onChange={(e) => setFormData({...formData, contact: e.target.value})}
          className="px-4 py-2 border rounded-lg"
          required
        />
      </div>
      <textarea
        placeholder="Recommandation pour amélioration du service"
        value={formData.recommendation}
        onChange={(e) => setFormData({...formData, recommendation: e.target.value})}
        className="w-full px-4 py-2 border rounded-lg mb-4"
        rows="2"
      ></textarea>
      <button type="submit" className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg">
        Ajouter
      </button>
    </form>
  );
}
