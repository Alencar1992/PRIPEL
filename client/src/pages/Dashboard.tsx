import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button3D } from '@/components/Button3D';
import { Button } from '@/components/ui/button';
import { 
  ShoppingCart, 
  Package, 
  DollarSign, 
  BarChart3, 
  Headphones, 
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink
} from 'lucide-react';
import Precificacao from './Precificacao';
import Estoque from './Estoque';
import Financeiro from './Financeiro';
import Relatorios from './Relatorios';
import Suporte from './Suporte';
import Configuracoes from './Configuracoes';

type Pagina = 'dashboard' | 'precificacao' | 'estoque' | 'financeiro' | 'relatorios' | 'suporte' | 'configuracoes';

export default function Dashboard() {
  const { usuario, logout } = useAuth();
  const [paginaAtual, setPaginaAtual] = useState<Pagina>('dashboard');
  const [menuAberto, setMenuAberto] = useState(false);

  const irParaPagina = (pagina: Pagina) => {
    setPaginaAtual(pagina);
    setMenuAberto(false);
  };

  const abrirShopee = () => {
    window.open('https://shopee.com.br/papelariaepresentescriativos?entryPoint=ShopBySearch&searchKeyword=pripel', '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className={`
        fixed md:relative z-40 inset-y-0 left-0 w-64 bg-gradient-to-b from-gray-900 to-gray-800 
        transform transition-transform duration-300 md:translate-x-0
        ${menuAberto ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header da Sidebar */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">P</span>
            </div>
            <div>
              <h1 className="text-white font-bold">PRIPEL</h1>
              <p className="text-gray-400 text-xs">Gestão</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm">Olá, {usuario?.login}</p>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-2">
          <button
            onClick={() => irParaPagina('dashboard')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
              paginaAtual === 'dashboard'
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <span className="font-medium">Dashboard</span>
          </button>

          <button
            onClick={() => irParaPagina('precificacao')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
              paginaAtual === 'precificacao'
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <span className="font-medium">Precificação</span>
          </button>

          <button
            onClick={() => irParaPagina('estoque')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
              paginaAtual === 'estoque'
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <span className="font-medium">Estoque</span>
          </button>

          <button
            onClick={() => irParaPagina('financeiro')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
              paginaAtual === 'financeiro'
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <span className="font-medium">Financeiro</span>
          </button>

          <button
            onClick={() => irParaPagina('relatorios')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
              paginaAtual === 'relatorios'
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <span className="font-medium">Relatórios</span>
          </button>
        </nav>

        {/* Divider */}
        <div className="border-t border-gray-700 my-4" />

        {/* Menu Inferior */}
        <nav className="p-4 space-y-2">
          <button
            onClick={() => irParaPagina('suporte')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
              paginaAtual === 'suporte'
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <span className="font-medium">Suporte Técnico</span>
          </button>

          <button
            onClick={abrirShopee}
            className="w-full text-left px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors flex items-center justify-between"
          >
            <span className="font-medium">Loja - Shopee</span>
            <ExternalLink className="w-4 h-4" />
          </button>

          <button
            onClick={() => irParaPagina('configuracoes')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
              paginaAtual === 'configuracoes'
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <span className="font-medium">Configurações</span>
          </button>

          <button
            onClick={logout}
            className="w-full text-left px-4 py-3 rounded-lg text-red-400 hover:bg-red-900/20 transition-colors flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-medium">Sair</span>
          </button>
        </nav>
      </div>

      {/* Overlay para mobile */}
      {menuAberto && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-30"
          onClick={() => setMenuAberto(false)}
        />
      )}

      {/* Conteúdo Principal */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between md:hidden">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <h1 className="font-bold text-gray-900">PRIPEL</h1>
          </div>
          <button
            onClick={() => setMenuAberto(!menuAberto)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            {menuAberto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          {paginaAtual === 'dashboard' && <PaginaDashboard />}
          {paginaAtual === 'precificacao' && <Precificacao />}
          {paginaAtual === 'estoque' && <Estoque />}
          {paginaAtual === 'financeiro' && <Financeiro />}
          {paginaAtual === 'relatorios' && <Relatorios />}
          {paginaAtual === 'suporte' && <Suporte />}
          {paginaAtual === 'configuracoes' && <Configuracoes />}
        </div>
      </div>
    </div>
  );
}

function PaginaDashboard() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      {/* Grid de Botões 3D */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Button3D
          label="Precificação"
          icon={ShoppingCart}
          color="pink"
          onClick={() => window.location.hash = '#/precificacao'}
        />

        <Button3D
          label="Estoque"
          icon={Package}
          color="green"
          onClick={() => window.location.hash = '#/estoque'}
        />

        <Button3D
          label="Financeiro"
          icon={DollarSign}
          color="blue"
          onClick={() => window.location.hash = '#/financeiro'}
        />

        <Button3D
          label="Relatórios"
          icon={BarChart3}
          color="purple"
          onClick={() => window.location.hash = '#/relatorios'}
        />

        <Button3D
          label="Suporte"
          icon={Headphones}
          color="orange"
          onClick={() => window.location.hash = '#/suporte'}
        />

        <Button3D
          label="Configurações"
          icon={Settings}
          color="yellow"
          onClick={() => window.location.hash = '#/configuracoes'}
        />
      </div>

      {/* Cards de Informações */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Produtos</h3>
          <p className="text-3xl font-bold text-gray-900">0</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Estoque Total</h3>
          <p className="text-3xl font-bold text-gray-900">0</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Saldo Financeiro</h3>
          <p className="text-3xl font-bold text-green-600">R$ 0,00</p>
        </div>
      </div>
    </div>
  );
}
