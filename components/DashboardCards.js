function DashboardCards() {
  try {
    const cards = [
      { icon: 'file-text', label: 'Documentos Totales', value: '150', color: 'bg-blue-500', bgLight: 'bg-blue-100' },
      { icon: 'check-circle', label: 'Aprobados', value: '120', color: 'bg-green-500', bgLight: 'bg-green-100' },
      { icon: 'hourglass', label: 'Pendientes', value: '30', color: 'bg-yellow-500', bgLight: 'bg-yellow-100' },
      { icon: 'trending-up', label: 'Completado', value: '85%', color: 'bg-purple-500', bgLight: 'bg-purple-100' },
      { icon: 'sparkles', label: 'Nuevos Documentos', value: '200', color: 'bg-pink-500', bgLight: 'bg-pink-100' },
      { icon: 'sun', label: 'Revisados', value: '95', color: 'bg-orange-500', bgLight: 'bg-orange-100' },
      { icon: 'lightbulb', label: 'En Progreso', value: '25', color: 'bg-indigo-500', bgLight: 'bg-indigo-100' },
      { icon: 'flame', label: 'Eficiencia', value: '90%', color: 'bg-red-500', bgLight: 'bg-red-100' }
    ];

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-name="dashboard-cards" data-file="components/DashboardCards.js">
        {cards.map((card, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-1">{card.label}</p>
                <p className="text-3xl font-bold text-gray-900">{card.value}</p>
              </div>
              <div className={`w-14 h-14 ${card.bgLight} rounded-xl flex items-center justify-center`}>
                <div className={`icon-${card.icon} text-2xl ${card.color.replace('bg-', 'text-')}`}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  } catch (error) {
    console.error('DashboardCards component error:', error);
    return null;
  }
}