function Topbar({ user }) {
  try {
    const [showUserMenu, setShowUserMenu] = React.useState(false);
    const [showNotifications, setShowNotifications] = React.useState(false);

    const handleLogout = () => {
      localStorage.removeItem('currentUser');
      window.location.href = 'index.html';
    };

    const currentPath = window.location.pathname;
    const isActive = (path) => currentPath.includes(path);

    return (
      <div className="bg-[#1a2332] text-white sticky top-0 z-50" data-name="topbar" data-file="components/Topbar.js">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                <div className="icon-zap text-xl text-gray-900"></div>
              </div>
              <span className="text-xl font-bold">Lobil</span>
            </div>
            
            <nav className="flex items-center space-x-1">
              <a href="dashboard.html" className={`px-4 py-2 rounded-lg font-medium transition ${isActive('dashboard') ? 'bg-[#2a3544] text-white' : 'text-gray-300 hover:text-white hover:bg-[#2a3544]'}`}>
                Dashboard
              </a>
              <a href="usuarios.html" className={`px-4 py-2 rounded-lg font-medium transition ${isActive('usuarios') ? 'bg-[#2a3544] text-white' : 'text-gray-300 hover:text-white hover:bg-[#2a3544]'}`}>
                Perfiles
              </a>
              <a href="#" className="px-4 py-2 rounded-lg font-medium text-gray-300 hover:text-white hover:bg-[#2a3544] transition">
                Projects
              </a>
              <a href="#" className="px-4 py-2 rounded-lg font-medium text-gray-300 hover:text-white hover:bg-[#2a3544] transition">
                Calendar
              </a>
              <a href="#" className="px-4 py-2 rounded-lg font-medium text-gray-300 hover:text-white hover:bg-[#2a3544] transition">
                Reports
              </a>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 text-gray-300 hover:text-white hover:bg-[#2a3544] rounded-lg transition">
                <div className="icon-bell text-xl"></div>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 p-4 text-gray-900">
                  <h3 className="font-semibold mb-2">Notificaciones</h3>
                  <div className="space-y-2">
                    <div className="p-2 bg-gray-50 rounded text-sm">Nueva actualización disponible</div>
                    <div className="p-2 bg-gray-50 rounded text-sm">Recordatorio de reunión</div>
                  </div>
                </div>
              )}
            </div>

            <button onClick={handleLogout} className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-[#2a3544] rounded-lg transition font-medium">
              <div className="icon-log-out text-lg"></div>
              <span>Cerrar Sesión</span>
            </button>

            <div className="relative">
              <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center space-x-3 hover:bg-[#2a3544] rounded-lg p-2 transition">
                <img src={`https://ui-avatars.com/api/?name=${user.name}&background=10b981&color=fff`} alt="Usuario" className="w-10 h-10 rounded-full" />
              </button>
              
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 text-gray-900">
                  <div className="px-4 py-3 border-b border-gray-200">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                  </div>
                  <a href="configuracion.html" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                    <div className="flex items-center space-x-2">
                      <div className="icon-settings text-base"></div>
                      <span>Configuración</span>
                    </div>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Topbar component error:', error);
    return null;
  }
}
