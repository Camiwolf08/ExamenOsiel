function Sidebar({ isOpen, setIsOpen, userRole }) {
  try {
    const currentPath = window.location.pathname;
    const isActive = (path) => currentPath.includes(path);

    const handleLogout = () => {
      localStorage.removeItem('currentUser');
      window.location.href = 'index.html';
    };

    const menuItems = [
      { icon: 'home', label: 'Inicio', href: 'dashboard.html' },
      { icon: 'users', label: 'Usuarios', href: 'usuarios.html', roles: ['superusuario', 'administrador'] },
      { icon: 'user', label: 'Perfil', href: 'dashboard.html' },
      { icon: 'settings', label: 'Configuración', href: 'configuracion.html' },
      { icon: 'log-out', label: 'Cerrar sesión', action: 'logout' }
    ];

    return (
      <div className={`fixed left-0 top-0 h-full bg-[#1e293b] shadow-lg transition-all duration-300 ${isOpen ? 'w-[280px]' : 'w-0'} overflow-hidden z-40`} data-name="sidebar" data-file="components/Sidebar.js">
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-cyan-400 rounded-full flex items-center justify-center">
                <div className="icon-zap text-xl text-gray-900"></div>
              </div>
              <h2 className="text-xl font-bold text-white">Lobil</h2>
            </div>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-gray-700 rounded-lg">
              <div className="icon-x text-white"></div>
            </button>
          </div>
        </div>

        <nav className="p-4">
          {menuItems.map((item, index) => {
            if (item.roles && !item.roles.includes(userRole)) return null;
            
            if (item.action === 'logout') {
              return (
                <button 
                  key={index} 
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg mb-2 transition"
                >
                  <div className={`icon-${item.icon} text-xl`}></div>
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            }
            
            return (
              <a 
                key={index} 
                href={item.href} 
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition ${
                  isActive(item.href) 
                    ? 'bg-gray-700 text-cyan-400' 
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <div className={`icon-${item.icon} text-xl`}></div>
                <span className="font-medium">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <button onClick={() => setIsOpen(!isOpen)} className={`absolute top-1/2 -right-4 bg-cyan-400 text-gray-900 p-2 rounded-full shadow-lg ${!isOpen && 'hidden'}`}>
          <div className="icon-chevron-left text-sm"></div>
        </button>
      </div>
    );
  } catch (error) {
    console.error('Sidebar component error:', error);
    return null;
  }
}
