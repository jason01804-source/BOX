function LoginForm({ onLogin, onSwitchToSignup }) {
  try {
    const [identifier, setIdentifier] = React.useState('');
    const [password, setPassword] = React.useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      if (identifier && password) {
        onLogin({ identifier, password });
      }
    };

    return (
      <div className="bg-white rounded-2xl shadow-xl p-8" data-name="login-form" data-file="components/LoginForm.js">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Connexion</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 font-medium">Email ou Téléphone</label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              placeholder="email@exemple.com ou +225..."
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2 font-medium">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[var(--primary-color)] text-white py-3 rounded-lg font-semibold hover:bg-[var(--accent-color)] transition-colors"
          >
            Se connecter
          </button>
        </form>
        <p className="text-center text-gray-600 mt-6">
          Pas de compte?{' '}
          <button onClick={onSwitchToSignup} className="text-[var(--primary-color)] font-semibold hover:underline">
            Créer un compte
          </button>
        </p>
      </div>
    );
  } catch (error) {
    console.error('LoginForm component error:', error);
    return null;
  }
}