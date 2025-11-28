function LoginForm({ onLogin }) {
  try {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const demoUsers = [
      { email: 'super@admin.com', password: 'super123', role: 'superusuario', name: 'Super Admin 1' },
      { email: 'super2@admin.com', password: 'super123', role: 'superusuario', name: 'Super Admin 2' },
      { email: 'admin@company.com', password: 'admin123', role: 'administrador', name: 'Admin User 1' },
      { email: 'admin2@company.com', password: 'admin123', role: 'administrador', name: 'Admin User 2' },
      { email: 'user@company.com', password: 'user123', role: 'usuario', name: 'Regular User 1' },
      { email: 'user2@company.com', password: 'user123', role: 'usuario', name: 'Regular User 2' }
    ];

    const handleSubmit = (e) => {
      e.preventDefault();
      setError('');
      setLoading(true);

      setTimeout(() => {
        const user = demoUsers.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        
        if (user) {
          onLogin(user);
        } else {
          setError('Credenciales incorrectas. Por favor verifica tu correo y contraseña.');
          setLoading(false);
        }
      }, 500);
    };

    return (
      <div className="min-h-screen flex items-center justify-center px-4" data-name="login-form" data-file="components/LoginForm.js">
        <div className="glass-effect rounded-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="icon-lock text-3xl text-white"></div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Sistema de Gestión</h1>
            <p className="text-green-200">Inicia sesión para continuar</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white text-sm font-medium mb-2">Correo Electrónico</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 text-white placeholder-green-200 focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="correo@ejemplo.com"
                required
              />
            </div>

            <div>
              <label className="block text-white text-sm font-medium mb-2">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 text-white placeholder-green-200 focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="bg-red-500 bg-opacity-20 border border-red-400 text-white px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Iniciando...' : 'Iniciar Sesión'}
            </button>
          </form>

          <div className="mt-6 text-center text-green-200 text-sm">
            <p className="mb-2">Usuarios de prueba:</p>
            <p>Superusuario: super@admin.com / super123</p>
            <p>Admin: admin@company.com / admin123</p>
            <p>Usuario: user@company.com / user123</p>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LoginForm component error:', error);
    return null;
  }
}