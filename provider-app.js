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

function ProviderDashboard() {
  try {
    const [activeTab, setActiveTab] = React.useState('myspace');
    const [user, setUser] = React.useState(null);

    React.useEffect(() => {
      const userData = localStorage.getItem('currentUser');
      if (userData) {
        setUser(JSON.parse(userData));
      } else {
        window.location.href = 'index.html';
      }
    }, []);

    const handleLogout = () => {
      localStorage.removeItem('currentUser');
      window.location.href = 'index.html';
    };

    if (!user) return null;

    const tabs = [
      { id: 'myspace', label: 'Mon espace', icon: 'user' },
      { id: 'activities', label: 'Mes Activités', icon: 'activity' },
      { id: 'appointments', label: 'Mes Rendez-vous', icon: 'calendar' },
      { id: 'stock', label: 'Gestion des stocks', icon: 'package' },
      { id: 'dashboard', label: 'Tableau de bord', icon: 'chart-bar' }
    ];

    return (
      <div className="min-h-screen bg-gray-50" data-name="provider-dashboard" data-file="provider-app.js">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-[var(--primary-color)]">SantéLink</h1>
            <button onClick={handleLogout} className="px-4 py-2 text-gray-600 hover:text-gray-900">
              <div className="icon-log-out text-xl"></div>
            </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="bg-white rounded-lg shadow-sm mb-6">
            <div className="flex border-b overflow-x-auto">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-[var(--primary-color)] text-[var(--primary-color)]'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <div className={`icon-${tab.icon} text-lg`}></div>
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            {activeTab === 'myspace' && <MySpace userId={user.objectId} />}
            {activeTab === 'activities' && <MyActivities userId={user.objectId} />}
            {activeTab === 'appointments' && <MyAppointments userId={user.objectId} />}
            {activeTab === 'stock' && <StockManagement userId={user.objectId} />}
            {activeTab === 'dashboard' && <Dashboard userId={user.objectId} />}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProviderDashboard error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><ProviderDashboard /></ErrorBoundary>);