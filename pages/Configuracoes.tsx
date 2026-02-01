import React, { useState, useEffect } from 'react';
import { useData } from '../services/dataContext';
import { Save, User, Lock, BellRing, Building, Camera, Upload } from 'lucide-react';

const Configuracoes: React.FC = () => {
  const { userProfile, updateUserProfile } = useData();
  
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [companyName, setCompanyName] = useState(userProfile.companyName);
  const [photo, setPhoto] = useState<string | null>(userProfile.photo);
  const [notifications, setNotifications] = useState(userProfile.notifications);
  
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Sync state if context changes (optional if one-way flow is preferred, but good for resets)
  useEffect(() => {
    setName(userProfile.name);
    setEmail(userProfile.email);
    setCompanyName(userProfile.companyName);
    setPhoto(userProfile.photo);
    setNotifications(userProfile.notifications);
  }, [userProfile]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (password && password !== confirmPassword) {
      alert('As senhas não coincidem!');
      return;
    }
    
    setLoading(true);
    // Simulate API call and update context
    setTimeout(() => {
      updateUserProfile({
        name,
        email,
        companyName,
        photo,
        notifications
      });
      setLoading(false);
      alert('Configurações salvas com sucesso!');
      setPassword('');
      setConfirmPassword('');
    }, 800);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Configurações da Conta</h2>
        <p className="text-slate-500">Gerencie suas preferências de acesso e perfil da empresa.</p>
      </div>

      <form onSubmit={handleSave} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
        
        {/* Profile Photo Section */}
        <div className="flex flex-col items-center justify-center pb-6 border-b border-slate-100">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full overflow-hidden bg-slate-100 border-2 border-slate-200 flex items-center justify-center">
              {photo ? (
                <img src={photo} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User size={40} className="text-slate-400" />
              )}
            </div>
            <label className="absolute bottom-0 right-0 p-2 bg-brand-600 text-white rounded-full cursor-pointer hover:bg-brand-700 transition-colors shadow-md">
              <Camera size={16} />
              <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
            </label>
          </div>
          <p className="text-sm text-slate-500 mt-2">Clique na câmera para alterar a foto</p>
        </div>

        <div className="space-y-4">
          <h3 className="flex items-center gap-2 font-semibold text-slate-700 border-b border-slate-100 pb-2">
            <User size={18} />
            Dados Pessoais & Empresa
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nome Completo</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nome da Empresa</label>
              <div className="relative">
                <Building className="absolute left-3 top-2.5 text-slate-400" size={16} />
                <input 
                  type="text" 
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Ex: Minha Empresa Ltda"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 transition-all"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nova Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 text-slate-400" size={16} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Confirmar Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 text-slate-400" size={16} />
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4">
          <h3 className="flex items-center gap-2 font-semibold text-slate-700 border-b border-slate-100 pb-2">
            <BellRing size={18} />
            Preferências
          </h3>
          
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
            <div>
              <h4 className="font-medium text-slate-800">Sons de Notificação</h4>
              <p className="text-sm text-slate-500">Emitir som ao adicionar novas transações ou alertas.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={notifications} 
                onChange={(e) => setNotifications(e.target.checked)} 
                className="sr-only peer" 
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
            </label>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex justify-end">
          <button 
            type="submit"
            disabled={loading}
            className={`
              flex items-center gap-2 bg-brand-600 text-white px-6 py-2.5 rounded-lg font-medium shadow-sm shadow-brand-200 hover:bg-brand-700 transition-all
              ${loading ? 'opacity-70 cursor-wait' : ''}
            `}
          >
            <Save size={18} />
            {loading ? 'Salvando...' : 'Salvar Alterações'}
          </button>
        </div>

      </form>
    </div>
  );
};

export default Configuracoes;