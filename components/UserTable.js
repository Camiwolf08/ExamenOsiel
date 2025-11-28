function UserTable({ userRole }) {
  try {
    const [users, setUsers] = React.useState([
      { id: 1, name: 'Super Admin 1', email: 'super@admin.com', role: 'superusuario', status: 'activo' },
      { id: 2, name: 'Super Admin 2', email: 'super2@admin.com', role: 'superusuario', status: 'activo' },
      { id: 3, name: 'Admin User 1', email: 'admin@company.com', role: 'administrador', status: 'activo' },
      { id: 4, name: 'Admin User 2', email: 'admin2@company.com', role: 'administrador', status: 'activo' },
      { id: 5, name: 'Regular User 1', email: 'user@company.com', role: 'usuario', status: 'activo' },
      { id: 6, name: 'Regular User 2', email: 'user2@company.com', role: 'usuario', status: 'activo' }
    ]);

    const getRoleBadge = (role) => {
      const styles = {
        superusuario: 'bg-purple-100 text-purple-800',
        administrador: 'bg-blue-100 text-blue-800',
        usuario: 'bg-green-100 text-green-800'
      };
      return styles[role] || 'bg-gray-100 text-gray-800';
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200" data-name="user-table" data-file="components/UserTable.js">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Usuario</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Correo</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Rol</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Estado</th>
                {(userRole === 'superusuario' || userRole === 'administrador') && (
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Acciones</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={`https://ui-avatars.com/api/?name=${user.name}&background=10b981&color=fff`}
                        alt={user.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <span className="font-medium text-gray-900">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getRoleBadge(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 capitalize">
                      {user.status}
                    </span>
                  </td>
                  {(userRole === 'superusuario' || userRole === 'administrador') && (
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                          <div className="icon-edit text-lg"></div>
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                          <div className="icon-trash-2 text-lg"></div>
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  } catch (error) {
    console.error('UserTable component error:', error);
    return null;
  }
}