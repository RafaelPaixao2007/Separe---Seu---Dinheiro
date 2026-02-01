import React, { useState } from 'react';
import { useData } from '../services/dataContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, AlertCircle, Info, Plus } from 'lucide-react';
import { TransactionType } from '../types';

const Dashboard: React.FC = () => {
  const { getSummary, targets, addTransaction, transactions } = useData();
  const summary = getSummary();
  const [quickAmount, setQuickAmount] = useState('');
  const [quickType, setQuickType] = useState<TransactionType>('receita');

  // Helpers for Status Colors
  const getStatusColor = (current: number, target: number) => {
    if (current >= target) return 'bg-green-100 text-green-700 border-green-200';
    if (current > 0) return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    return 'bg-red-100 text-red-700 border-red-200';
  };

  const getStatusIconColor = (current: number, target: number) => {
    if (current >= target) return 'text-green-500';
    if (current > 0) return 'text-yellow-500';
    return 'text-red-500';
  };

  // Quick Add Handler
  const handleQuickAdd = () => {
    if (!quickAmount) return;
    addTransaction({
      date: new Date().toISOString().split('T')[0],
      description: `Lançamento Rápido (${quickType === 'receita' ? 'Entrada' : 'Saída'})`,
      amount: parseFloat(quickAmount),
      type: quickType,
      category: 'Outros'
    });
    setQuickAmount('');
  };

  // Charts Data Preparation
  const barData = [
    { name: 'Receita', valor: summary.revenue },
    { name: 'Despesa', valor: summary.expense },
  ];

  // Group transactions by date for line chart
  const lineData = [...transactions]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(t => ({
      date: new Date(t.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
      valor: t.amount
    }))
    .slice(-7); // Last 7 transactions/days

  const pieData = [
    { name: 'Lucro Líquido', value: Math.max(0, summary.profit) },
    { name: 'Custos', value: summary.expense },
  ];
  const PIE_COLORS = ['#0ea5e9', '#ef4444'];

  const KPICard = ({ title, value, target, prefix = "R$" }: any) => (
    <div className={`p-6 rounded-2xl border ${getStatusColor(value, target)} transition-all duration-300 shadow-sm`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm font-medium opacity-80 uppercase tracking-wider">{title}</p>
          <h3 className="text-2xl font-bold mt-1">{prefix} {value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
        </div>
        <div className={`p-2 bg-white/50 rounded-lg ${getStatusIconColor(value, target)}`}>
          {value >= target ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs font-medium opacity-75">
        <AlertCircle size={14} />
        <span>Meta: {prefix} {target.toLocaleString('pt-BR')}</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Visão Geral</h2>
          <p className="text-slate-500">Acompanhe a saúde financeira do seu negócio em tempo real.</p>
        </div>
        
        {/* Quick Add Section */}
        <div className="flex items-center gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
           <select 
             value={quickType}
             onChange={(e) => setQuickType(e.target.value as TransactionType)}
             className="px-2 py-2 bg-slate-50 rounded-lg text-sm outline-none focus:ring-2 focus:ring-brand-200 border-none cursor-pointer"
           >
             <option value="receita">Receita (+)</option>
             <option value="despesa">Despesa (-)</option>
           </select>
          <input 
            type="number" 
            value={quickAmount}
            onChange={(e) => setQuickAmount(e.target.value)}
            placeholder="Valor..." 
            className="px-3 py-2 bg-slate-50 rounded-lg text-sm outline-none w-28 focus:ring-2 focus:ring-brand-200"
          />
          <button 
            onClick={handleQuickAdd}
            className={`${quickType === 'receita' ? 'bg-brand-600 hover:bg-brand-700' : 'bg-red-500 hover:bg-red-600'} text-white p-2 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium pr-3`}
          >
            <Plus size={16} /> Add
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Lucro Diário (Est.)" value={summary.dailyProfit} target={targets.daily} />
        <KPICard title="Lucro Semanal (Est.)" value={summary.weeklyProfit} target={targets.weekly} />
        <KPICard title="Lucro Mensal (Est.)" value={summary.monthlyProfit} target={targets.monthly} />
        
        {/* Receita Total - Different styling as it's not a profit target metric directly */}
        <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Receita Total</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">R$ {summary.revenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
            </div>
            <div className="p-2 bg-brand-50 text-brand-600 rounded-lg">
              <DollarSign size={24} />
            </div>
          </div>
          <div className="text-xs text-slate-400">Acumulado total de entradas</div>
        </div>
      </div>

      {/* Dynamic Messages/Tips */}
      <div className="bg-brand-50 border border-brand-100 rounded-xl p-4 flex items-start gap-3">
        <Info className="text-brand-600 mt-0.5 flex-shrink-0" size={20} />
        <div>
          <h4 className="font-semibold text-brand-800 text-sm">Dica Financeira</h4>
          <p className="text-brand-700 text-sm mt-1">
            {summary.profit < 0 
              ? "Atenção: Suas despesas estão superando as receitas. Considere revisar seus custos fixos."
              : "Ótimo trabalho! Mantenha o fluxo de caixa positivo para investir em crescimento."}
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-80">
          <h3 className="font-bold text-slate-800 mb-6">Comparativo: Receita x Despesa</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} tickFormatter={(value) => `R$${value/1000}k`} />
              <Tooltip 
                cursor={{fill: '#f1f5f9'}}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="valor" fill="#0ea5e9" radius={[6, 6, 0, 0]} barSize={60} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-80">
          <h3 className="font-bold text-slate-800 mb-6">Composição Financeira</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-80 lg:col-span-2">
          <h3 className="font-bold text-slate-800 mb-6">Histórico de Transações Recentes</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Line 
                type="monotone" 
                dataKey="valor" 
                stroke="#0ea5e9" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#0ea5e9', strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;