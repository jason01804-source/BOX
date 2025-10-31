function SignupForm({ onSignup, onSwitchToLogin }) {
  try {
    const [formData, setFormData] = React.useState({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      userType: 'patient'
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      onSignup(formData);
    };

    const handleChange = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
      <div className="bg-white rounded-2xl shadow-xl p-8" data-name="signup-form" data-file="components/SignupForm.js">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Créer un compte</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-2 text-sm font-medium">Prénom</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2 text-sm font-medium">Nom</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                required
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 text-sm font-medium">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 text-sm font-medium">Téléphone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 text-sm font-medium">Mot de passe</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2 text-sm font-medium">Type de compte</label>
            <select
              value={formData.userType}
              onChange={(e) => handleChange('userType', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
            >
              <option value="patient">Patient</option>
              <option value="provider">Personnel soignant</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-[var(--primary-color)] text-white py-3 rounded-lg font-semibold hover:bg-[var(--accent-color)] transition-colors"
          >
            Créer mon compte
          </button>
        </form>
        <p className="text-center text-gray-600 mt-6">
          Déjà un compte?{' '}
          <button onClick={onSwitchToLogin} className="text-[var(--primary-color)] font-semibold hover:underline">
            Se connecter
          </button>
        </p>
      </div>
    );
  } catch (error) {
    console.error('SignupForm component error:', error);
    return null;
  }
}