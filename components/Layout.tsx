import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useData } from '../services/dataContext';
import { 
  LayoutDashboard, 
  FileText, 
  List, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Menu,
  User as UserIcon
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const { userProfile } = useData();
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ path, icon: Icon, label }: { path: string; icon: any; label: string }) => (
    <Link
      to={path}
      onClick={() => setIsMobileMenuOpen(false)}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        isActive(path) 
          ? 'bg-brand-50 text-brand-600 font-semibold' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
      }`}
    >
      <Icon size={20} />
      <span>{label}</span>
    </Link>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:block
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-slate-100">
            <h1 className="text-xl font-bold text-brand-900 leading-tight">
              Dashboard <br/>
              <span className="text-brand-600">
                {userProfile.companyName || "Separe Seu Dinheiro"}
              </span>
            </h1>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1">
            <NavItem path="/" icon={LayoutDashboard} label="Dashboard" />
            <NavItem path="/relatorios" icon={FileText} label="Relatórios" />
            <NavItem path="/extratos" icon={List} label="Extratos" />
            <NavItem path="/configuracoes" icon={Settings} label="Configurações" />
          </nav>

          <div className="p-4 border-t border-slate-100">
            <button
              onClick={() => setIsLogoutOpen(true)}
              className="flex items-center gap-3 px-4 py-3 w-full text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut size={20} />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full w-full">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-md"
          >
            <Menu size={24} />
          </button>

          <div className="hidden md:flex items-center gap-3 bg-slate-100 px-3 py-2 rounded-lg w-96">
            <Search size={18} className="text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar..." 
              className="bg-transparent border-none outline-none text-sm w-full placeholder-slate-400"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="h-9 w-9 rounded-full overflow-hidden bg-brand-100 flex items-center justify-center border border-slate-200">
               {userProfile.photo ? (
                 <img src={userProfile.photo} alt="Profile" className="h-full w-full object-cover" />
               ) : (
                 <UserIcon size={20} className="text-brand-600" />
               )}
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-semibold text-slate-700">{userProfile.name}</p>
              <p className="text-xs text-slate-500">{userProfile.companyName || 'Administrador'}</p>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </main>
      </div>

      {/* Logout Modal */}
      {isLogoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 transform transition-all scale-100">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-500">
                <LogOut size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Deseja realmente sair?</h3>
              <p className="text-slate-500 mb-6">Você precisará fazer login novamente para acessar sua conta.</p>
              
              <div className="flex gap-3 w-full">
                <button 
                  onClick={() => setIsLogoutOpen(false)}
                  className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-colors"
                >
                  Não
                </button>
                <button 
                  onClick={() => {
                    setIsLogoutOpen(false);
                    // Mock logout functionality
                    alert('Usuário desconectado com sucesso!');
                  }}
                  className="flex-1 px-4 py-2.5 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition-colors shadow-sm shadow-red-200"
                >
                  Sim
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;