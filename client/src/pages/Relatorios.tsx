import { useState, useEffect } from 'react';
import { obterFinanceiro } from '@/lib/api';
import { Card } from '@/components/ui/card';
import { Loader2, BarChart3 } from 'lucide-react';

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

export default function Relatorios() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [filtroMes, setFiltroMes] = useState(new Date().toISOString().slice(0, 7));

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
      console.error('Erro ao carregar transações:', erro);
    } finally {
      setCarregando(false);
    }
  };

  const transacoesFiltradas = transacoes.filter(t => {
    const dataMes = t.data.slice(0, 7);
    return dataMes === filtroMes;
  });

  const totalEntradas = transacoesFiltradas
    .filter(t => t.tipo === 'Entrada')
    .reduce((sum, t) => sum + t.valor, 0);

  const totalSaidas = transacoesFiltradas
    .filter(t => t.tipo === 'Saída')
    .reduce((sum, t) => sum + t.valor, 0);

  const lucro = totalEntradas - totalSaidas;
  const margem = totalEntradas > 0 ? ((lucro / totalEntradas) * 100).toFixed(2) : '0.00';

  // Agrupar por categoria
  const porCategoria = transacoesFiltradas.reduce((acc, t) => {
    if (!acc[t.categoria]) {
      acc[t.categoria] = { entrada: 0, saida: 0 };
    }
    if (t.tipo === 'Entrada') {
      acc[t.categoria].entrada += t.valor;
    } else {
      acc[t.categoria].saida += t.valor;
    }
    return acc;
  }, {} as Record<string, { entrada: number; saida: number }>);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Relatórios Financeiros</h1>
        <input
          type="month"
          value={filtroMes}
          onChange={(e) => setFiltroMes(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {carregando ? (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
        </div>
      ) : (
        <>
          {/* Cards de Resumo */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
              <p className="text-green-600 text-sm font-medium mb-2">Receitas</p>
              <p className="text-2xl font-bold text-green-900">R$ {totalEntradas.toFixed(2)}</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-red-50 to-red-100 border-red-200">
              <p className="text-red-600 text-sm font-medium mb-2">Despesas</p>
              <p className="text-2xl font-bold text-red-900">R$ {totalSaidas.toFixed(2)}</p>
            </Card>

            <Card className={`p-6 bg-gradient-to-br ${lucro >= 0 ? 'from-blue-50 to-blue-100 border-blue-200' : 'from-orange-50 to-orange-100 border-orange-200'}`}>
              <p className={`${lucro >= 0 ? 'text-blue-600' : 'text-orange-600'} text-sm font-medium mb-2`}>Lucro</p>
              <p className={`text-2xl font-bold ${lucro >= 0 ? 'text-blue-900' : 'text-orange-900'}`}>
                R$ {lucro.toFixed(2)}
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
              <p className="text-purple-600 text-sm font-medium mb-2">Margem</p>
              <p className="text-2xl font-bold text-purple-900">{margem}%</p>
            </Card>
          </div>

          {/* Análise por Categoria */}
          <Card className="p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Análise por Categoria
            </h2>

            {Object.keys(porCategoria).length === 0 ? (
              <p className="text-gray-500 text-center py-8">Nenhuma transação neste período</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Categoria</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Entradas</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Saídas</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Saldo</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">% do Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {Object.entries(porCategoria).map(([categoria, valores]) => {
                      const saldo = valores.entrada - valores.saida;
                      const percentual = totalEntradas > 0 ? ((valores.entrada / totalEntradas) * 100).toFixed(1) : '0.0';
                      return (
                        <tr key={categoria} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{categoria}</td>
                          <td className="px-6 py-4 text-sm text-green-600">R$ {valores.entrada.toFixed(2)}</td>
                          <td className="px-6 py-4 text-sm text-red-600">R$ {valores.saida.toFixed(2)}</td>
                          <td className={`px-6 py-4 text-sm font-semibold ${saldo >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            R$ {saldo.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">{percentual}%</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          {/* Gráfico Simples */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Comparativo Mensal</h2>
            <div className="flex items-end gap-4 h-64">
              <div className="flex-1 flex flex-col items-center">
                <div className="w-full bg-green-100 rounded-t-lg" style={{ height: `${(totalEntradas / Math.max(totalEntradas, totalSaidas)) * 100}%` }}>
                  <div className="h-full bg-green-500 rounded-t-lg flex items-end justify-center pb-2">
                    <span className="text-white text-xs font-bold">R$ {totalEntradas.toFixed(0)}</span>
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-600 mt-2">Entradas</p>
              </div>

              <div className="flex-1 flex flex-col items-center">
                <div className="w-full bg-red-100 rounded-t-lg" style={{ height: `${(totalSaidas / Math.max(totalEntradas, totalSaidas)) * 100}%` }}>
                  <div className="h-full bg-red-500 rounded-t-lg flex items-end justify-center pb-2">
                    <span className="text-white text-xs font-bold">R$ {totalSaidas.toFixed(0)}</span>
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-600 mt-2">Saídas</p>
              </div>

              <div className="flex-1 flex flex-col items-center">
                <div className="w-full bg-blue-100 rounded-t-lg" style={{ height: `${(Math.abs(lucro) / Math.max(totalEntradas, totalSaidas)) * 100}%` }}>
                  <div className={`h-full ${lucro >= 0 ? 'bg-blue-500' : 'bg-orange-500'} rounded-t-lg flex items-end justify-center pb-2`}>
                    <span className="text-white text-xs font-bold">R$ {lucro.toFixed(0)}</span>
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-600 mt-2">Lucro</p>
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
