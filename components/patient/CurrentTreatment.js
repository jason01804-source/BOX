function CurrentTreatment({ userId }) {
  try {
    const [treatments, setTreatments] = React.useState([]);
    const [showForm, setShowForm] = React.useState(false);

    React.useEffect(() => {
      loadTreatments();
    }, [userId]);

    const loadTreatments = async () => {
      try {
        const result = await trickleListObjects(`patient-treatment:${userId}`, 100);
        setTreatments(result.items);
      } catch (error) {
        console.error('Error loading treatments:', error);
      }
    };

    const addTreatment = async (data) => {
      try {
        await trickleCreateObject(`patient-treatment:${userId}`, data);
        loadTreatments();
        setShowForm(false);
      } catch (error) {
        console.error('Error adding treatment:', error);
      }
    };

    const deleteTreatment = async (treatmentId) => {
      try {
        await trickleDeleteObject(`patient-treatment:${userId}`, treatmentId);
        loadTreatments();
      } catch (error) {
        console.error('Error deleting treatment:', error);
      }
    };

    return (
      <div data-name="current-treatment" data-file="components/patient/CurrentTreatment.js">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Traitement en cours</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg"
          >
            {showForm ? 'Annuler' : 'Ajouter'}
          </button>
        </div>

        {showForm && <TreatmentForm onSave={addTreatment} />}

        <div className="grid gap-4 mt-6">
          {treatments.map(treatment => (
            <div key={treatment.objectId} className="p-4 border rounded-lg flex justify-between">
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-2">{treatment.objectData.medication}</h3>
                <p className="text-gray-600">Posologie: {treatment.objectData.dosage}</p>
                <p className="text-gray-600">Durée: {treatment.objectData.duration}</p>
              </div>
              <button
                onClick={() => deleteTreatment(treatment.objectId)}
                className="text-red-500 hover:text-red-700"
              >
                <div className="icon-trash-2 text-xl"></div>
              </button>
            </div>
          ))}
          {treatments.length === 0 && !showForm && (
            <p className="text-gray-600 text-center py-8">Aucun traitement en cours</p>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('CurrentTreatment error:', error);
    return null;
  }
}

function TreatmentForm({ onSave }) {
  const [formData, setFormData] = React.useState({
    medication: '',
    dosage: '',
    duration: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
      <input
        type="text"
        placeholder="Nom du médicament"
        value={formData.medication}
        onChange={(e) => setFormData({...formData, medication: e.target.value})}
        className="w-full px-4 py-2 border rounded-lg mb-3"
        required
      />
      <input
        type="text"
        placeholder="Posologie (ex: 2 comprimés 3 fois par jour)"
        value={formData.dosage}
        onChange={(e) => setFormData({...formData, dosage: e.target.value})}
        className="w-full px-4 py-2 border rounded-lg mb-3"
        required
      />
      <input
        type="text"
        placeholder="Durée du traitement (ex: 7 jours)"
        value={formData.duration}
        onChange={(e) => setFormData({...formData, duration: e.target.value})}
        className="w-full px-4 py-2 border rounded-lg mb-3"
        required
      />
      <button type="submit" className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg">
        Ajouter
      </button>
    </form>
  );
}