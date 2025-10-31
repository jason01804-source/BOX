function MySpace({ userId }) {
  try {
    const [profile, setProfile] = React.useState(null);
    const [editing, setEditing] = React.useState(false);

    React.useEffect(() => {
      loadProfile();
    }, [userId]);

    const loadProfile = async () => {
      try {
        const profiles = await trickleListObjects(`patient-profile:${userId}`, 1);
        if (profiles.items.length > 0) {
          setProfile(profiles.items[0]);
        }
      } catch (error) {
        console.error('Error loading profile:', error);
      }
    };

    const saveProfile = async (data) => {
      try {
        if (profile) {
          await trickleUpdateObject(`patient-profile:${userId}`, profile.objectId, data);
        } else {
          await trickleCreateObject(`patient-profile:${userId}`, data);
        }
        loadProfile();
        setEditing(false);
      } catch (error) {
        console.error('Error saving profile:', error);
      }
    };

    return (
      <div data-name="my-space" data-file="components/patient/MySpace.js">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Mon espace</h2>
          <button
            onClick={() => setEditing(!editing)}
            className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg hover:bg-[var(--accent-color)]"
          >
            {editing ? 'Annuler' : 'Modifier'}
          </button>
        </div>

        {editing ? (
          <ProfileForm profile={profile} onSave={saveProfile} />
        ) : (
          <ProfileView profile={profile} />
        )}
      </div>
    );
  } catch (error) {
    console.error('MySpace error:', error);
    return null;
  }
}

function ProfileView({ profile }) {
  if (!profile) {
    return <p className="text-gray-600">Aucune information disponible. Cliquez sur Modifier pour ajouter vos informations.</p>;
  }

  const data = profile.objectData;
  const bmi = data.weight && data.height ? (data.weight / ((data.height / 100) ** 2)).toFixed(1) : 'N/A';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <InfoCard label="Nom et Prénoms" value={`${data.firstName || ''} ${data.lastName || ''}`} icon="user" />
      <InfoCard label="Âge" value={data.age || 'N/A'} icon="calendar" />
      <InfoCard label="Poids" value={data.weight ? `${data.weight} kg` : 'N/A'} icon="weight" />
      <InfoCard label="Taille" value={data.height ? `${data.height} cm` : 'N/A'} icon="ruler" />
      <InfoCard label="IMC" value={bmi} icon="activity" />
      <InfoCard label="Antécédents médicaux" value={data.medicalHistory || 'Aucun'} icon="file-text" />
      <InfoCard label="Vaccins reçus" value={data.vaccines || 'Aucun'} icon="syringe" />
      <InfoCard label="Raison du suivi" value={data.followUpReason || 'N/A'} icon="clipboard" />
    </div>
  );
}

function InfoCard({ label, value, icon }) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg">
      <div className="flex items-center gap-2 mb-2">
        <div className={`icon-${icon} text-[var(--primary-color)]`}></div>
        <span className="text-sm font-medium text-gray-600">{label}</span>
      </div>
      <p className="text-gray-900 font-semibold">{value}</p>
    </div>
  );
}

function ProfileForm({ profile, onSave }) {
  const [formData, setFormData] = React.useState(profile?.objectData || {});

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <input type="text" placeholder="Prénom" value={formData.firstName || ''} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className="px-4 py-2 border rounded-lg" />
        <input type="text" placeholder="Nom" value={formData.lastName || ''} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className="px-4 py-2 border rounded-lg" />
        <input type="number" placeholder="Âge" value={formData.age || ''} onChange={(e) => setFormData({...formData, age: e.target.value})} className="px-4 py-2 border rounded-lg" />
        <input type="number" placeholder="Poids (kg)" value={formData.weight || ''} onChange={(e) => setFormData({...formData, weight: e.target.value})} className="px-4 py-2 border rounded-lg" />
        <input type="number" placeholder="Taille (cm)" value={formData.height || ''} onChange={(e) => setFormData({...formData, height: e.target.value})} className="px-4 py-2 border rounded-lg" />
      </div>
      <textarea placeholder="Antécédents médicaux" value={formData.medicalHistory || ''} onChange={(e) => setFormData({...formData, medicalHistory: e.target.value})} className="w-full px-4 py-2 border rounded-lg" rows="3"></textarea>
      <textarea placeholder="Vaccins reçus" value={formData.vaccines || ''} onChange={(e) => setFormData({...formData, vaccines: e.target.value})} className="w-full px-4 py-2 border rounded-lg" rows="2"></textarea>
      <textarea placeholder="Raison du suivi" value={formData.followUpReason || ''} onChange={(e) => setFormData({...formData, followUpReason: e.target.value})} className="w-full px-4 py-2 border rounded-lg" rows="2"></textarea>
      <button type="submit" className="w-full px-4 py-3 bg-[var(--primary-color)] text-white rounded-lg font-semibold">Enregistrer</button>
    </form>
  );
}