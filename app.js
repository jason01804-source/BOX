class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <div className="p-4 text-center">Une erreur s'est produite</div>;
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [user, setUser] = React.useState(null);
    const [showTransactionForm, setShowTransactionForm] = React.useState(false);

    React.useEffect(() => {
      const userData = localStorage.getItem('cryptoUser');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    }, []);

    const handleRegister = (userData) => {
      localStorage.setItem('cryptoUser', JSON.stringify(userData));
      setUser(userData);
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-green-50" data-name="app" data-file="app.js">
        <Header user={user} onRegister={handleRegister} />
        
        <main className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">CryptoExchange</h1>
            <p className="text-gray-600">Convertisseur fiable de crypto-monnaies et devises</p>
          </div>

          <Converter />

          <div className="mt-8 text-center">
            <button
              onClick={() => setShowTransactionForm(!showTransactionForm)}
              className="px-6 py-3 bg-[var(--primary-color)] text-white rounded-lg font-semibold hover:bg-[var(--accent-color)]"
            >
              {showTransactionForm ? 'Fermer' : 'Effectuer une transaction'}
            </button>
          </div>

          {showTransactionForm && user && <TransactionForm user={user} />}
          {showTransactionForm && !user && (
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
              <p className="text-yellow-800">Veuillez vous inscrire pour effectuer des transactions</p>
            </div>
          )}
        </main>

        <footer className="mt-16 py-6 bg-white border-t">
          <div className="max-w-6xl mx-auto px-4 text-center text-gray-600 text-sm">
            <p>© 2025 CryptoExchange. Service fiable de conversion de devises.</p>
          </div>
        </footer>
      </div>
    );
  } catch (error) {
    console.error('App error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><App /></ErrorBoundary>);