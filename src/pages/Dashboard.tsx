// Datos de ejemplo para las estadísticas de anuncios
const adsData = {
  totalAds: 4,
  activeAds: 2,
  totalViews: 35800,
  totalClicks: 2636,
  totalBudget: 14000,
  totalSpent: 7100,
  averageCTR: 7.4,
  topPerformingAds: [
    { title: 'Nueva Ruta Urbana', views: 15100, clicks: 1200, ctr: 7.9 },
    { title: 'Promoción de Verano 2024', views: 12500, clicks: 980, ctr: 7.8 },
    { title: 'Descuento en Transporte', views: 8200, clicks: 456, ctr: 5.6 }
  ],
  recentActivity: [
    { action: 'Nuevo anuncio creado', ad: 'Promoción de Fin de Semana', time: 'Hace 2 horas' },
    { action: 'Anuncio pausado', ad: 'Descuento en Transporte', time: 'Hace 5 horas' },
    { action: 'Anuncio activado', ad: 'Nueva Ruta Urbana', time: 'Hace 1 día' },
    { action: 'Presupuesto actualizado', ad: 'Promoción de Verano 2024', time: 'Hace 2 días' }
  ]
};

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard de Anuncios</h1>
          <p className="mt-2 text-gray-600">
            Estadísticas y rendimiento de tus campañas publicitarias en TransiGO
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Anuncios</p>
                <p className="text-2xl font-semibold text-gray-900">{adsData.totalAds}</p>
                <p className="text-xs text-gray-500">{adsData.activeAds} activos</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Vistas</p>
                <p className="text-2xl font-semibold text-gray-900">{adsData.totalViews.toLocaleString()}</p>
                <p className="text-xs text-gray-500">+15% vs mes anterior</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Clics</p>
                <p className="text-2xl font-semibold text-gray-900">{adsData.totalClicks.toLocaleString()}</p>
                <p className="text-xs text-gray-500">CTR: {adsData.averageCTR}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Presupuesto</p>
                <p className="text-2xl font-semibold text-gray-900">${adsData.totalSpent.toLocaleString()}</p>
                <p className="text-xs text-gray-500">de ${adsData.totalBudget.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Actividad Reciente de Anuncios</h3>
            <div className="space-y-3">
              {adsData.recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-3 ${
                      activity.action.includes('creado') ? 'bg-green-400' :
                      activity.action.includes('pausado') ? 'bg-yellow-400' :
                      activity.action.includes('activado') ? 'bg-blue-400' :
                      'bg-purple-400'
                    }`}></div>
                    <div>
                      <span className="text-sm text-gray-900">{activity.action}</span>
                      <p className="text-xs text-gray-500">{activity.ad}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Anuncios con Mejor Rendimiento</h3>
            <div className="space-y-3">
              {adsData.topPerformingAds.map((ad, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div>
                    <span className="text-sm text-gray-900 font-medium">{ad.title}</span>
                    <div className="flex space-x-4 text-xs text-gray-500 mt-1">
                      <span>{ad.views.toLocaleString()} vistas</span>
                      <span>{ad.clicks.toLocaleString()} clics</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-gray-900">{ad.ctr}% CTR</span>
                    <div className="w-16 bg-gray-200 rounded-full h-2 mt-1">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${Math.min(ad.ctr * 10, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gráfico de rendimiento */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Rendimiento de Anuncios (Últimos 7 días)</h3>
          <div className="grid grid-cols-7 gap-4">
            {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day) => {
              const height = Math.random() * 100 + 20; // Datos simulados
              return (
                <div key={day} className="flex flex-col items-center">
                  <div className="w-full bg-gray-200 rounded-t-lg h-32 flex items-end">
                    <div 
                      className="w-full bg-blue-500 rounded-t-lg transition-all duration-300 hover:bg-blue-600"
                      style={{ height: `${height}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500 mt-2">{day}</span>
                  <span className="text-xs text-gray-700 font-medium">
                    {Math.floor(height * 50)} vistas
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}