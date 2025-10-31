const ChartJS = window.Chart;

function Dashboard({ userId }) {
  try {
    const [stats, setStats] = React.useState(null);
    const [aiQuery, setAiQuery] = React.useState('');
    const [aiResponse, setAiResponse] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    React.useEffect(() => {
      loadStats();
      setTimeout(renderCharts, 100);
    }, [userId]);

    const loadStats = async () => {
      try {
        const activities = await trickleListObjects(`provider-activity:${userId}:consultations`, 100);
        const stocks = await trickleListObjects(`provider-stock:${userId}`, 100);
        
        setStats({
          totalConsultations: activities.items.length,
          totalStocks: stocks.items.length,
          medicationEntries: stocks.items.reduce((sum, s) => sum + (s.objectData.entries || 0), 0),
          medicationExits: stocks.items.reduce((sum, s) => sum + (s.objectData.exits || 0), 0)
        });
      } catch (error) {
        console.error('Error loading stats:', error);
      }
    };

    const renderCharts = () => {
      const ctx1 = document.getElementById('activitiesChart');
      const ctx2 = document.getElementById('stockChart');
      
      if (ctx1) {
        new ChartJS(ctx1, {
          type: 'bar',
          data: {
            labels: ['Consultations', 'Vaccinations', 'Chirurgies', 'Pansements', 'Accouchements'],
            datasets: [{
              label: 'Activités',
              data: [45, 32, 12, 28, 8],
              backgroundColor: '#0ea5e9'
            }]
          },
          options: { plugins: { legend: { display: false } } }
        });
      }

      if (ctx2) {
        new ChartJS(ctx2, {
          type: 'line',
          data: {
            labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
            datasets: [{
              label: 'Entrées',
              data: [120, 150, 180, 140, 200, 170],
              borderColor: '#10b981',
              tension: 0.4
            }, {
              label: 'Sorties',
              data: [80, 110, 150, 120, 160, 140],
              borderColor: '#ef4444',
              tension: 0.4
            }]
          },
          options: { plugins: { legend: { display: true } } }
        });
      }
    };

    const handleAiQuery = async () => {
      if (!aiQuery.trim()) return;
      
      setLoading(true);
      try {
        const systemPrompt = "Tu es un assistant IA médical. Aide à programmer des activités et gérer les stocks médicaux.";
        const response = await invokeAIAgent(systemPrompt, aiQuery);
        setAiResponse(response);
      } catch (error) {
        setAiResponse("Erreur lors de la consultation de l'IA");
      }
      setLoading(false);
    };

    return (
      <div data-name="dashboard" data-file="components/provider/Dashboard.js">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Tableau de bord</h2>
        
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <StatCard label="Consultations" value={stats.totalConsultations} icon="stethoscope" color="blue" />
            <StatCard label="Stocks" value={stats.totalStocks} icon="package" color="green" />
            <StatCard label="Entrées" value={stats.medicationEntries} icon="arrow-down" color="green" />
            <StatCard label="Sorties" value={stats.medicationExits} icon="arrow-up" color="red" />
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="p-4 border rounded-lg">
            <h3 className="font-bold mb-4">Activités menées</h3>
            <canvas id="activitiesChart"></canvas>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-bold mb-4">Stocks médicaments/vaccins</h3>
            <canvas id="stockChart"></canvas>
          </div>
        </div>

        <div className="p-4 border rounded-lg">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <div className="icon-bot text-xl text-[var(--primary-color)]"></div>
            Assistant IA
          </h3>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Demandez à l'IA..."
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              className="flex-1 px-4 py-2 border rounded-lg"
            />
            <button
              onClick={handleAiQuery}
              disabled={loading}
              className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg"
            >
              {loading ? 'Chargement...' : 'Envoyer'}
            </button>
          </div>
          {aiResponse && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-700">{aiResponse}</p>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Dashboard error:', error);
    return null;
  }
}

function StatCard({ label, value, icon, color }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600'
  };

  return (
    <div className="p-4 border rounded-lg">
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-2 ${colors[color]}`}>
        <div className={`icon-${icon} text-xl`}></div>
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  );
}