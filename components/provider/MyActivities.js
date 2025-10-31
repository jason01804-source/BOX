function MyActivities({ userId }) {
  try {
    const [activeSection, setActiveSection] = React.useState('consultations');
    const [activities, setActivities] = React.useState([]);
    const [showForm, setShowForm] = React.useState(false);

    React.useEffect(() => {
      loadActivities();
    }, [userId, activeSection]);

    const loadActivities = async () => {
      try {
        const result = await trickleListObjects(`provider-activity:${userId}:${activeSection}`, 100);
        setActivities(result.items);
      } catch (error) {
        console.error('Error loading activities:', error);
      }
    };

    const addActivity = async (data) => {
      try {
        await trickleCreateObject(`provider-activity:${userId}:${activeSection}`, {...data, type: activeSection});
        loadActivities();
        setShowForm(false);
      } catch (error) {
        console.error('Error adding activity:', error);
      }
    };

    const sections = [
      { id: 'consultations', label: 'Consultations', icon: 'stethoscope' },
      { id: 'vaccinations', label: 'Vaccinations', icon: 'syringe' },
      { id: 'surgeries', label: 'Chirurgies', icon: 'scissors' },
      { id: 'dressings', label: 'Pansements', icon: 'bandage' },
      { id: 'deliveries', label: 'Accouchements', icon: 'baby' }
    ];

    return (
      <div data-name="my-activities" data-file="components/provider/MyActivities.js">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Mes Activités</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-6">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => {setActiveSection(section.id); setShowForm(false);}}
              className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                activeSection === section.id
                  ? 'bg-[var(--primary-color)] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <div className={`icon-${section.icon} text-lg mx-auto mb-1`}></div>
              {section.label}
            </button>
          ))}
        </div>

        <div className="flex justify-end mb-4">
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg"
          >
            {showForm ? 'Annuler' : 'Ajouter'}
          </button>
        </div>

        {showForm && <ActivityForm type={activeSection} onSave={addActivity} />}

        <div className="space-y-4 mt-6">
          {activities.map(activity => (
            <div key={activity.objectId} className="p-4 border rounded-lg">
              <div className="grid grid-cols-2 gap-2 text-sm">
                {Object.entries(activity.objectData).map(([key, value]) => (
                  key !== 'type' && <div key={key}><span className="font-medium">{key}:</span> {value}</div>
                ))}
              </div>
            </div>
          ))}
          {activities.length === 0 && !showForm && (
            <p className="text-gray-600 text-center py-8">Aucune activité enregistrée</p>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('MyActivities error:', error);
    return null;
  }
}

function ActivityForm({ type, onSave }) {
  const [formData, setFormData] = React.useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const fields = {
    consultations: ['Patient', 'Date', 'État de santé', 'Signes', 'Diagnostique', 'Ordonnance'],
    vaccinations: ['Nombre enfants', 'Vaccin', 'Date', 'Numéro de lot'],
    surgeries: ['Patient', 'Date', 'Type', 'Description'],
    dressings: ['Patient', 'Date', 'Type de pansement'],
    deliveries: ['Patiente', 'Date', 'Lieu', 'Type']
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
      <div className="grid grid-cols-2 gap-3">
        {fields[type]?.map(field => (
          <input
            key={field}
            type="text"
            placeholder={field}
            onChange={(e) => setFormData({...formData, [field]: e.target.value})}
            className="px-4 py-2 border rounded-lg"
            required
          />
        ))}
      </div>
      <button type="submit" className="mt-3 px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg">
        Ajouter
      </button>
    </form>
  );
}