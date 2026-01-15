import { useState, useEffect } from 'react';
import { obterPrecificacao, adicionarPrecificacao } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Plus, Loader2 } from 'lucide-react';

interface Preco {
  id: number;
  produto: string;
  custo: number;
  margem: number;
  precoFinal: number;
  dataAtualizacao: string;
}

export default function Precificacao() {
  const [precos, setPrecos] = useState<Preco[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [adicionando, setAdicionando] = useState(false);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [formData, setFormData] = useState({
    produto: '',
    custo: '',
    margem: ''
  });

  useEffect(() => {
    carregarPrecos();
  }, []);

  const carregarPrecos = async () => {
    setCarregando(true);
    try {
      const resultado = await obterPrecificacao();
      if (Array.isArray(resultado)) {
        setPrecos(resultado);
      }
    } catch (erro) {
      console.error('Erro ao carregar precificação:', erro);
    } finally {
      setCarregando(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.produto || !formData.custo || !formData.margem) {
      return;
    }

    setAdicionando(true);
    try {
      const resultado = await adicionarPrecificacao(
        formData.produto,
        parseFloat(formData.custo),
        parseFloat(formData.margem)
      );

      if (resultado.sucesso) {
        setFormData({ produto: '', custo: '', margem: '' });
        setMostrarForm(false);
        await carregarPrecos();
      }
    } catch (erro) {
      console.error('Erro ao adicionar precificação:', erro);
    } finally {
      setAdicionando(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Precificação</h1>
        <Button
          onClick={() => setMostrarForm(!mostrarForm)}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Novo Produto
        </Button>
      </div>

      {/* Formulário */}
      {mostrarForm && (
        <Card className="p-6 mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                  Custo (R$)
                </label>
                <Input
                  type="number"
                  step="0.01"
                  value={formData.custo}
                  onChange={(e) => setFormData({ ...formData, custo: e.target.value })}
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Margem (%)
                </label>
                <Input
                  type="number"
                  step="0.01"
                  value={formData.margem}
                  onChange={(e) => setFormData({ ...formData, margem: e.target.value })}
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
      ) : precos.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-gray-500">Nenhum produto cadastrado</p>
        </Card>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Produto</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Custo</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Margem</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Preço Final</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Atualizado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {precos.map((preco) => (
                <tr key={preco.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{preco.produto}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">R$ {preco.custo.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{preco.margem.toFixed(1)}%</td>
                  <td className="px-6 py-4 text-sm font-semibold text-green-600">
                    R$ {preco.precoFinal.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{preco.dataAtualizacao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
