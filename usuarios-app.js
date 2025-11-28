class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <div className="p-6">Error al cargar la página</div>;
    }
    return this.props.children;
  }
}

function UsuariosApp() {
  try {
    const [currentUser, setCurrentUser] = React.useState(null);
    const [sidebarOpen, setSidebarOpen] = React.useState(true);

    React.useEffect(() => {
      const user = localStorage.getItem('currentUser');
      if (!user) {
        window.location.href = 'index.html';
      } else {
        setCurrentUser(JSON.parse(user));
      }
    }, []);

    if (!currentUser) return null;

    return (
      <div className="min-h-screen bg-gray-50">
        <Topbar user={currentUser} />
        <div className="flex">
          <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} userRole={currentUser.role} />
          <main className={`flex-1 p-6 transition-all duration-300 ${sidebarOpen ? 'ml-[280px]' : 'ml-0'}`}>
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900">Gestión de Usuarios</h1>
              <p className="text-gray-600">Administra los usuarios del sistema</p>
            </div>
            <UserTable userRole={currentUser.role} />
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('UsuariosApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <UsuariosApp />
  </ErrorBoundary>
);
