import { useState } from 'react';
import { ShoppingCart, Truck, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../types';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(email, password, selectedRole, phone);
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const roles = [
    {
      id: 'customer' as UserRole,
      label: 'Client',
      icon: ShoppingCart,
      description: 'Commander des produits',
    },
    {
      id: 'delivery' as UserRole,
      label: 'Livreur',
      icon: Truck,
      description: 'Gérer les livraisons',
    },
    {
      id: 'admin' as UserRole,
      label: 'Administrateur',
      icon: Shield,
      description: 'Gérer la plateforme',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-lg overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-yellow-400 to-red-600"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500 via-yellow-300 to-red-500 opacity-80"></div>
            <ShoppingCart className="w-10 h-10 text-white relative z-10" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">GlokMart</h1>
          <p className="text-gray-600">Livraison ultra-rapide de produits frais</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Connexion</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sélectionnez votre rôle
              </label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map((role) => {
                  const Icon = role.icon;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        selectedRole === role.id
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 mx-auto mb-1 ${
                          selectedRole === role.id ? 'text-green-600' : 'text-gray-600'
                        }`}
                      />
                      <p
                        className={`text-xs font-medium ${
                          selectedRole === role.id ? 'text-green-700' : 'text-gray-700'
                        }`}
                      >
                        {role.label}
                      </p>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-gray-600 mt-2">
                {roles.find((r) => r.id === selectedRole)?.description}
              </p>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.com"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                Numéro de téléphone
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+33 6 12 34 56 78"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-sky-600 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow"
            >
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t">
            <p className="text-xs text-gray-600 text-center">
              Démo - Utilisez n'importe quelle adresse email et mot de passe pour vous connecter
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Livraison en 10-20 minutes • Produits frais • Disponible 24/7
          </p>
        </div>
      </div>
    </div>
  );
}
