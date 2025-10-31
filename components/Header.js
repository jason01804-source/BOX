function Header({ user, onRegister }) {
  try {
    const [showForm, setShowForm] = React.useState(false);
    const [formData, setFormData] = React.useState({
      firstName: '',
      lastName: '',
      email: '',
      country: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      onRegister(formData);
      setShowForm(false);
    };

    return (
      <header className="bg-white shadow-sm" data-name="header" data-file="components/Header.js">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-green-500 rounded-lg flex items-center justify-center">
              <div className="icon-coins text-xl text-white"></div>
            </div>
            <span className="text-xl font-bold text-gray-900">CryptoExchange</span>
          </div>

          {user ? (
            <div className="flex items-center gap-2">
              <div className="icon-user text-[var(--primary-color)]"></div>
              <span className="font-medium">{user.firstName} {user.lastName}</span>
            </div>
          ) : (
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg"
            >
              S'inscrire
            </button>
          )}
        </div>

        {showForm && (
          <div className="border-t bg-gray-50 p-4">
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <h3 className="font-bold mb-3">Inscription</h3>
              <input
                type="text"
                placeholder="Prénom"
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg mb-2"
                required
              />
              <input
                type="text"
                placeholder="Nom"
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg mb-2"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg mb-2"
                required
              />
              <input
                type="text"
                placeholder="Pays de résidence"
                value={formData.country}
                onChange={(e) => setFormData({...formData, country: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg mb-3"
                required
              />
              <button type="submit" className="w-full px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg">
                S'inscrire
              </button>
            </form>
          </div>
        )}
      </header>
    );
  } catch (error) {
    console.error('Header error:', error);
    return null;
  }
}