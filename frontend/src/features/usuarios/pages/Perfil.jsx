import React, { useState, useEffect } from 'react';
import { useAuth } from '../../auth/context/AuthContext';
import { authService } from '../../auth/authService';
import { User, Mail, Calendar, Shield } from 'lucide-react';
import toast from 'react-hot-toast';

const Perfil = () => {
  const { usuario } = useAuth();
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPerfil = async () => {
      try {
        const data = await authService.getPerfil();
        setPerfil(data);
      } catch (error) {
        toast.error('Error al cargar perfil');
      } finally {
        setLoading(false);
      }
    };
    fetchPerfil();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-primary-100">
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-8">
          <div className="flex items-center">
            <div className="bg-white rounded-full p-3">
              <User className="h-12 w-12 text-primary-600" />
            </div>
            <div className="ml-4">
              <h1 className="text-2xl font-bold text-white">{perfil?.nombre}</h1>
              <p className="text-primary-100">Mi Perfil</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center space-x-3">
              <User className="h-5 w-5 text-primary-500" />
              <div>
                <p className="text-sm text-primary-700">Nombre</p>
                <p className="font-medium text-primary-900">{perfil?.nombre}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-primary-500" />
              <div>
                <p className="text-sm text-primary-700">Email</p>
                <p className="font-medium text-primary-900">{perfil?.email}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Shield className="h-5 w-5 text-primary-500" />
              <div>
                <p className="text-sm text-primary-700">Rol</p>
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  perfil?.rol === 'admin' 
                    ? 'bg-primary-100 text-primary-800' 
                    : 'bg-primary-50 text-primary-800'
                }`}>
                  {perfil?.rol === 'admin' ? 'Administrador' : 'Usuario'}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Calendar className="h-5 w-5 text-primary-500" />
              <div>
                <p className="text-sm text-primary-700">Miembro desde</p>
                <p className="font-medium">
                  {perfil?.created_at 
                    ? new Date(perfil.created_at).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })
                    : 'N/A'}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-100 pt-6">
            <h3 className="text-lg font-semibold text-primary-900 mb-4">Estadísticas</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-primary-50 p-4 rounded-lg border border-primary-100">
                <p className="text-sm text-primary-700">Rol</p>
                <p className="text-lg font-bold text-primary-900">
                  {perfil?.rol === 'admin' ? 'Administrador' : 'Usuario'}
                </p>
              </div>
              <div className="bg-farmacia-green/10 p-4 rounded-lg border border-farmacia-green/20">
                <p className="text-sm text-farmacia-green">ID de Usuario</p>
                <p className="text-lg font-bold text-primary-900">#{perfil?.id}</p>
              </div>
              <div className="bg-primary-100 p-4 rounded-lg border border-primary-200">
                <p className="text-sm text-primary-700">Estado</p>
                <p className="text-lg font-bold text-primary-900">Activo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Perfil;