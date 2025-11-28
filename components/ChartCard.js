const ChartJS = window.Chart;

function ChartCard({ title, type }) {
  try {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);

    React.useEffect(() => {
      if (chartRef.current) {
        const ctx = chartRef.current.getContext('2d');
        
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }

        const data = type === 'doughnut' 
          ? {
              labels: ['Superusuarios', 'Administradores', 'Usuarios'],
              datasets: [{
                data: [10, 20, 70],
                backgroundColor: ['#10b981', '#34d399', '#6ee7b7']
              }]
            }
          : {
              labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
              datasets: [{
                label: title,
                data: [12, 19, 15, 25, 22, 30],
                borderColor: '#10b981',
                backgroundColor: type === 'bar' ? '#10b981' : 'rgba(16, 185, 129, 0.1)',
                tension: 0.4
              }]
            };

        chartInstance.current = new ChartJS(ctx, {
          type: type,
          data: data,
          options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
              legend: {
                display: type === 'doughnut'
              }
            }
          }
        });
      }

      return () => {
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }
      };
    }, [type, title]);

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6" data-name="chart-card" data-file="components/ChartCard.js">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <canvas ref={chartRef}></canvas>
      </div>
    );
  } catch (error) {
    console.error('ChartCard component error:', error);
    return null;
  }
}