import { useState, useEffect } from 'react';
import { obterFinanceiro, adicionarTransacao } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Plus, Loader2, TrendingUp, TrendingDown } from 'lucide-react';

interface Transacao {
  id: number;
  data: string;
  tipo: string;
  descricao: string;
  valor: number;
  categoria: string;
  status: string;
  observacoes: string;
}

export default function Financeiro() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [adicionando, setAdicionando] = useState(false);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [formData, setFormData] = useState({
    data: new Date().toISOString().split('T')[0],
    tipo: 'Entrada',
    descricao: '',
    valor: '',
    categoria: ''
  });

  useEffect(() => {
    carregarTransacoes();
  }, []);

  const carregarTransacoes = async () => {
    setCarregando(true);
    try {
      const resultado = await obterFinanceiro();
      if (Array.isArray(resultado)) {
        setTransacoes(resultado);
      }
    } catch (erro) {
      console.error('Erro ao carregar financeiro:', erro);
    } finally {
      setCarregando(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.descricao || !formData.valor || !formData.categoria) {
      return;
    }

    setAdicionando(true);
    try {
      const resultado = await adicionarTransacao(
        formData.data,
        formData.tipo,
        formData.descricao,
        parseFloat(formData.valor),
        formData.categoria
      );

      if (resultado.sucesso) {
        setFormData({
          data: new Date().toISOString().split('T')[0],
          tipo: 'Entrada',
          descricao: '',
          valor: '',
          categoria: ''
        });
        setMostrarForm(false);
        await carregarTransacoes();
      }
    } catch (erro) {
      console.error('Erro ao adicionar transação:', erro);
    } finally {
      setAdicionando(false);
    }
  };

  const totalEntradas = transacoes
    .filter(t => t.tipo === 'Entrada')
    .reduce((sum, t) => sum + t.valor, 0);

  const totalSaidas = transacoes
    .filter(t => t.tipo === 'Saída')
    .reduce((sum, t) => sum + t.valor, 0);

  const saldo = totalEntradas - totalSaidas;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Controle Financeiro</h1>
        <Button
          onClick={() => setMostrarForm(!mostrarForm)}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Nova Transação
        </Button>
      </div>

      {/* Cards de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium">Entradas</p>
              <p className="text-2xl font-bold text-green-900">R$ {totalEntradas.toFixed(2)}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-600 text-sm font-medium">Saídas</p>
              <p className="text-2xl font-bold text-red-900">R$ {totalSaidas.toFixed(2)}</p>
            </div>
            <TrendingDown className="w-8 h-8 text-red-600" />
          </div>
        </Card>

        <Card className={`p-6 bg-gradient-to-br ${saldo >= 0 ? 'from-blue-50 to-blue-100 border-blue-200' : 'from-orange-50 to-orange-100 border-orange-200'}`}>
          <div>
            <p className={`${saldo >= 0 ? 'text-blue-600' : 'text-orange-600'} text-sm font-medium`}>Saldo</p>
            <p className={`text-2xl font-bold ${saldo >= 0 ? 'text-blue-900' : 'text-orange-900'}`}>
              R$ {saldo.toFixed(2)}
            </p>
          </div>
        </Card>
      </div>

      {/* Formulário */}
      {mostrarForm && (
        <Card className="p-6 mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data
                </label>
                <Input
                  type="date"
                  value={formData.data}
                  onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo
                </label>
                <select
                  value={formData.tipo}
                  onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Entrada</option>
                  <option>Saída</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição
                </label>
                <Input
                  type="text"
                  value={formData.descricao}
                  onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                  placeholder="Descrição da transação"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Categoria
                </label>
                <Input
                  type="text"
                  value={formData.categoria}
                  onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                  placeholder="Vendas, Despesas, etc"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor (R$)
                </label>
                <Input
                  type="number"
                  step="0.01"
                  value={formData.valor}
                  onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                  placeholder="0.00"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={adicionando}>
                {adicionando ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Salvando...
                  </>
                ) : (
                  'Salvar'
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setMostrarForm(false)}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Tabela */}
      {carregando ? (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
        </div>
      ) : transacoes.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-gray-500">Nenhuma transação registrada</p>
        </Card>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Data</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Descrição</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Categoria</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Tipo</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {transacoes.map((transacao) => (
                <tr key={transacao.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{transacao.data}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{transacao.descricao}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{transacao.categoria}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      transacao.tipo === 'Entrada'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {transacao.tipo}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-sm font-semibold ${
                    transacao.tipo === 'Entrada' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transacao.tipo === 'Entrada' ? '+' : '-'} R$ {transacao.valor.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
