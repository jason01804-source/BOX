function Appointments({ userId }) {
  try {
    const [appointments, setAppointments] = React.useState([]);
    const [showForm, setShowForm] = React.useState(false);

    React.useEffect(() => {
      loadAppointments();
    }, [userId]);

    const loadAppointments = async () => {
      try {
        const result = await trickleListObjects(`patient-appointment:${userId}`, 100);
        setAppointments(result.items);
      } catch (error) {
        console.error('Error loading appointments:', error);
      }
    };

    const addAppointment = async (data) => {
      try {
        await trickleCreateObject(`patient-appointment:${userId}`, data);
        loadAppointments();
        setShowForm(false);
      } catch (error) {
        console.error('Error adding appointment:', error);
      }
    };

    const deleteAppointment = async (appointmentId) => {
      try {
        await trickleDeleteObject(`patient-appointment:${userId}`, appointmentId);
        loadAppointments();
      } catch (error) {
        console.error('Error deleting appointment:', error);
      }
    };

    return (
      <div data-name="appointments" data-file="components/patient/Appointments.js">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Rendez-vous</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg"
          >
            {showForm ? 'Annuler' : 'Ajouter'}
          </button>
        </div>

        {showForm && <AppointmentForm onSave={addAppointment} />}

        <div className="grid gap-4 mt-6">
          {appointments.map(appointment => (
            <div key={appointment.objectId} className="p-4 border rounded-lg flex justify-between items-start">
              <div className="flex gap-4 flex-1">
                <div className="w-16 h-16 bg-blue-50 rounded-lg flex items-center justify-center">
                  <div className="icon-calendar text-2xl text-[var(--primary-color)]"></div>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{appointment.objectData.providerName}</h3>
                  <p className="text-gray-600">{appointment.objectData.date} à {appointment.objectData.time}</p>
                  <p className="text-sm text-gray-500">{appointment.objectData.reason}</p>
                </div>
              </div>
              <button
                onClick={() => deleteAppointment(appointment.objectId)}
                className="text-red-500 hover:text-red-700"
              >
                <div className="icon-trash-2 text-xl"></div>
              </button>
            </div>
          ))}
          {appointments.length === 0 && !showForm && (
            <p className="text-gray-600 text-center py-8">Aucun rendez-vous programmé</p>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Appointments error:', error);
    return null;
  }
}

function AppointmentForm({ onSave }) {
  const [formData, setFormData] = React.useState({
    providerName: '',
    date: '',
    time: '',
    reason: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
      <input
        type="text"
        placeholder="Nom du professionnel de santé"
        value={formData.providerName}
        onChange={(e) => setFormData({...formData, providerName: e.target.value})}
        className="w-full px-4 py-2 border rounded-lg mb-3"
        required
      />
      <div className="grid grid-cols-2 gap-3 mb-3">
        <input
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({...formData, date: e.target.value})}
          className="px-4 py-2 border rounded-lg"
          required
        />
        <input
          type="time"
          value={formData.time}
          onChange={(e) => setFormData({...formData, time: e.target.value})}
          className="px-4 py-2 border rounded-lg"
          required
        />
      </div>
      <textarea
        placeholder="Raison du rendez-vous"
        value={formData.reason}
        onChange={(e) => setFormData({...formData, reason: e.target.value})}
        className="w-full px-4 py-2 border rounded-lg mb-3"
        rows="2"
      ></textarea>
      <button type="submit" className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg">
        Ajouter
      </button>
    </form>
  );
}