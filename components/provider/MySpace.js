function MySpace({ userId }) {
  try {
    const [profile, setProfile] = React.useState(null);
    const [editing, setEditing] = React.useState(false);

    React.useEffect(() => {
      loadProfile();
    }, [userId]);

    const loadProfile = async () => {
      try {
        const profiles = await trickleListObjects(`provider-profile:${userId}`, 1);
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
          await trickleUpdateObject(`provider-profile:${userId}`, profile.objectId, data);
        } else {
          await trickleCreateObject(`provider-profile:${userId}`, data);
        }
        loadProfile();
        setEditing(false);
      } catch (error) {
        console.error('Error saving profile:', error);
      }
    };

    return (
      <div data-name="provider-my-space" data-file="components/provider/MySpace.js">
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
          <ProviderProfileForm profile={profile} onSave={saveProfile} />
        ) : (
          <ProviderProfileView profile={profile} />
        )}
      </div>
    );
  } catch (error) {
    console.error('MySpace error:', error);
    return null;
  }
}

function ProviderProfileView({ profile }) {
  if (!profile) {
    return <p className="text-gray-600">Cliquez sur Modifier pour ajouter vos informations.</p>;
  }

  const data = profile.objectData;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <InfoCard label="Nom et Prénoms" value={`${data.firstName || ''} ${data.lastName || ''}`} icon="user" />
      <InfoCard label="Profession" value={data.profession || 'N/A'} icon="briefcase" />
      <InfoCard label="Service" value={data.service || 'N/A'} icon="building" />
      <InfoCard label="Responsabilité" value={data.responsibility || 'N/A'} icon="shield" />
      <InfoCard label="Programme de travail" value={data.workSchedule || 'N/A'} icon="clock" />
      <InfoCard label="Membre du Personnel" value={data.teamMembers || 'N/A'} icon="users" />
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

function ProviderProfileForm({ profile, onSave }) {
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
        <input type="text" placeholder="Profession" value={formData.profession || ''} onChange={(e) => setFormData({...formData, profession: e.target.value})} className="px-4 py-2 border rounded-lg" />
        <input type="text" placeholder="Service" value={formData.service || ''} onChange={(e) => setFormData({...formData, service: e.target.value})} className="px-4 py-2 border rounded-lg" />
      </div>
      <input type="text" placeholder="Responsabilité dans le centre" value={formData.responsibility || ''} onChange={(e) => setFormData({...formData, responsibility: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
      <textarea placeholder="Programme de travail" value={formData.workSchedule || ''} onChange={(e) => setFormData({...formData, workSchedule: e.target.value})} className="w-full px-4 py-2 border rounded-lg" rows="2"></textarea>
      <textarea placeholder="Membre du Personnel" value={formData.teamMembers || ''} onChange={(e) => setFormData({...formData, teamMembers: e.target.value})} className="w-full px-4 py-2 border rounded-lg" rows="2"></textarea>
      <button type="submit" className="w-full px-4 py-3 bg-[var(--primary-color)] text-white rounded-lg font-semibold">Enregistrer</button>
    </form>
  );
}