import React, { useState } from 'react';
import { useData } from '../services/dataContext';
import { Search, Plus, Filter, ArrowUpCircle, ArrowDownCircle, Trash2 } from 'lucide-react';
import { TransactionType } from '../types';

const Extratos: React.FC = () => {
  const { transactions, addTransaction, deleteTransaction } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'todos' | TransactionType>('todos');
  
  // New Transaction State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newDesc, setNewDesc] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newType, setNewType] = useState<TransactionType>('receita');
  const [newCategory, setNewCategory] = useState('');

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'todos' || t.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDesc || !newAmount) return;

    addTransaction({
      date: new Date().toISOString().split('T')[0],
      description: newDesc,
      amount: parseFloat(newAmount),
      type: newType,
      category: newCategory || 'Geral'
    });

    // Reset Form
    setNewDesc('');
    setNewAmount('');
    setNewCategory('');
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Extratos</h2>
          <p className="text-slate-500">Gerencie todas as suas movimentações financeiras.</p>
        </div>
        <button 
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 shadow-sm transition-all"
        >
          <Plus size={18} />
          Nova Transação
        </button>
      </div>

      {/* Add Transaction Form */}
      {isFormOpen && (
        <div className="bg-white p-6 rounded-2xl border border-brand-100 shadow-md animate-fade-in-down">
          <h3 className="font-bold text-slate-800 mb-4">Adicionar Movimentação</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <input 
              type="text" 
              placeholder="Descrição" 
              className="px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={newDesc}
              onChange={e => setNewDesc(e.target.value)}
              required
            />
            <input 
              type="number" 
              placeholder="Valor (R$)" 
              className="px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={newAmount}
              onChange={e => setNewAmount(e.target.value)}
              required
            />
            <select 
              className="px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 bg-white"
              value={newType}
              onChange={e => setNewType(e.target.value as TransactionType)}
            >
              <option value="receita">Receita</option>
              <option value="despesa">Despesa</option>
            </select>
             <input 
              type="text" 
              placeholder="Categoria (ex: Vendas)" 
              className="px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={newCategory}
              onChange={e => setNewCategory(e.target.value)}
            />
            <button type="submit" className="bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors">
              Salvar
            </button>
          </form>
        </div>
      )}

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Buscar por descrição..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-100 transition-all"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-3 text-slate-400" size={18} />
          <select 
            className="pl-10 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-100 appearance-none cursor-pointer"
            value={filterType}
            onChange={e => setFilterType(e.target.value as any)}
          >
            <option value="todos">Todos os Tipos</option>
            <option value="receita">Apenas Receitas</option>
            <option value="despesa">Apenas Despesas</option>
          </select>
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <ul className="divide-y divide-slate-100">
          {filteredTransactions.length === 0 ? (
             <li className="p-8 text-center text-slate-500">Nenhuma transação encontrada.</li>
          ) : (
            filteredTransactions.map(t => (
              <li key={t.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between hover:bg-slate-50 transition-colors group">
                <div className="flex items-center gap-4 mb-2 md:mb-0">
                  <div className={`p-3 rounded-full ${t.type === 'receita' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                    {t.type === 'receita' ? <ArrowUpCircle size={24} /> : <ArrowDownCircle size={24} />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800">{t.description}</h4>
                    <p className="text-sm text-slate-500">{new Date(t.date).toLocaleDateString('pt-BR')} • {t.category}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
                  <span className={`text-lg font-bold ${t.type === 'receita' ? 'text-green-600' : 'text-red-500'}`}>
                    {t.type === 'despesa' ? '-' : '+'} R$ {t.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                  <button 
                    onClick={() => deleteTransaction(t.id)}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    title="Remover"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default Extratos;