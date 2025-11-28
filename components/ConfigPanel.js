function ConfigPanel({ user }) {
  try {
    const [settings, setSettings] = React.useState({
      notifications: true,
      darkMode: false,
      emailUpdates: true,
      language: 'es'
    });

    const handleToggle = (key) => {
      setSettings(prev => ({
        ...prev,
        [key]: !prev[key]
      }));
    };

    return (
      <div className="space-y-6" data-name="config-panel" data-file="components/ConfigPanel.js">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Perfil de Usuario</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
              <input type="text" value={user.name} className="w-full px-4 py-2 border border-gray-300 rounded-lg" readOnly />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Correo</label>
              <input type="email" value={user.email} className="w-full px-4 py-2 border border-gray-300 rounded-lg" readOnly />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rol</label>
              <input type="text" value={user.role} className="w-full px-4 py-2 border border-gray-300 rounded-lg capitalize" readOnly />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Preferencias</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Notificaciones</span>
              <button onClick={() => handleToggle('notifications')} className={`w-12 h-6 rounded-full ${settings.notifications ? 'bg-[var(--primary-color)]' : 'bg-gray-300'}`}>
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.notifications ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Actualizaciones por correo</span>
              <button onClick={() => handleToggle('emailUpdates')} className={`w-12 h-6 rounded-full ${settings.emailUpdates ? 'bg-[var(--primary-color)]' : 'bg-gray-300'}`}>
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.emailUpdates ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ConfigPanel component error:', error);
    return null;
  }
}