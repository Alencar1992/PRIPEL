import { useState, useEffect } from 'react';
import { obterEstoque, adicionarEstoque } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Plus, Loader2, AlertCircle } from 'lucide-react';

interface EstoqueItem {
  id: number;
  produto: string;
  quantidade: number;
  minimo: number;
  maximo: number;
  localizacao: string;
  dataAtualizacao: string;
}

export default function Estoque() {
  const [itens, setItens] = useState<EstoqueItem[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [adicionando, setAdicionando] = useState(false);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [formData, setFormData] = useState({
    produto: '',
    quantidade: '',
    minimo: '',
    maximo: '',
    localizacao: ''
  });

  useEffect(() => {
    carregarEstoque();
  }, []);

  const carregarEstoque = async () => {
    setCarregando(true);
    try {
      const resultado = await obterEstoque();
      if (Array.isArray(resultado)) {
        setItens(resultado);
      }
    } catch (erro) {
      console.error('Erro ao carregar estoque:', erro);
    } finally {
      setCarregando(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.produto || !formData.quantidade || !formData.minimo || !formData.maximo) {
      return;
    }

    setAdicionando(true);
    try {
      const resultado = await adicionarEstoque(
        formData.produto,
        parseInt(formData.quantidade),
        parseInt(formData.minimo),
        parseInt(formData.maximo),
        formData.localizacao
      );

      if (resultado.sucesso) {
        setFormData({
          produto: '',
          quantidade: '',
          minimo: '',
          maximo: '',
          localizacao: ''
        });
        setMostrarForm(false);
        await carregarEstoque();
      }
    } catch (erro) {
      console.error('Erro ao adicionar estoque:', erro);
    } finally {
      setAdicionando(false);
    }
  };

  const verificarAlerta = (item: EstoqueItem) => {
    if (item.quantidade < item.minimo) return 'danger';
    if (item.quantidade > item.maximo) return 'warning';
    return 'ok';
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Controle de Estoque</h1>
        <Button
          onClick={() => setMostrarForm(!mostrarForm)}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Novo Item
        </Button>
      </div>

      {/* Formulário */}
      {mostrarForm && (
        <Card className="p-6 mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Produto
                </label>
                <Input
                  type="text"
                  value={formData.produto}
                  onChange={(e) => setFormData({ ...formData, produto: e.target.value })}
                  placeholder="Nome do produto"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Localização
                </label>
                <Input
                  type="text"
                  value={formData.localizacao}
                  onChange={(e) => setFormData({ ...formData, localizacao: e.target.value })}
                  placeholder="Prateleira, Caixa, etc"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantidade
                </label>
                <Input
                  type="number"
                  value={formData.quantidade}
                  onChange={(e) => setFormData({ ...formData, quantidade: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mínimo
                </label>
                <Input
                  type="number"
                  value={formData.minimo}
                  onChange={(e) => setFormData({ ...formData, minimo: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Máximo
                </label>
                <Input
                  type="number"
                  value={formData.maximo}
                  onChange={(e) => setFormData({ ...formData, maximo: e.target.value })}
                  placeholder="0"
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
      ) : itens.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-gray-500">Nenhum item no estoque</p>
        </Card>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Produto</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Quantidade</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Mín/Máx</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Localização</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {itens.map((item) => {
                const alerta = verificarAlerta(item);
                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{item.produto}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{item.quantidade}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {item.minimo} / {item.maximo}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.localizacao}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        {alerta === 'danger' && (
                          <>
                            <AlertCircle className="w-4 h-4 text-red-600" />
                            <span className="text-red-600 font-semibold">Crítico</span>
                          </>
                        )}
                        {alerta === 'warning' && (
                          <>
                            <AlertCircle className="w-4 h-4 text-yellow-600" />
                            <span className="text-yellow-600 font-semibold">Acima</span>
                          </>
                        )}
                        {alerta === 'ok' && (
                          <span className="text-green-600 font-semibold">✓ OK</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
