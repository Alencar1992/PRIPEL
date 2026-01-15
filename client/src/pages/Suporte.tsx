import { useState, useEffect } from 'react';
import { criarOS, encerrarOS, obterHistoricoSuporte, enviarWhatsAppSuporte } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Plus, Loader2, MessageCircle, CheckCircle, Clock } from 'lucide-react';

interface OS {
  os: string;
  data: string;
  tipo: string;
  descricao: string;
  status: string;
  dataConclusao: string;
  usuario: string;
}

export default function Suporte() {
  const { usuario } = useAuth();
  const [historico, setHistorico] = useState<OS[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [criando, setCriando] = useState(false);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [formData, setFormData] = useState({
    tipo: 'Suporte',
    descricao: ''
  });

  useEffect(() => {
    carregarHistorico();
  }, []);

  const carregarHistorico = async () => {
    setCarregando(true);
    try {
      const resultado = await obterHistoricoSuporte();
      if (Array.isArray(resultado)) {
        setHistorico(resultado);
      }
    } catch (erro) {
      console.error('Erro ao carregar histórico:', erro);
    } finally {
      setCarregando(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.descricao) {
      return;
    }

    setCriando(true);
    try {
      const resultado = await criarOS(
        formData.tipo,
        formData.descricao,
        usuario?.login || 'Usuário'
      );

      if (resultado.sucesso) {
        const os = resultado.os;
        
        // Enviar WhatsApp
        enviarWhatsAppSuporte(os, formData.tipo, formData.descricao);
        
        setFormData({
          tipo: 'Suporte',
          descricao: ''
        });
        setMostrarForm(false);
        await carregarHistorico();
      }
    } catch (erro) {
      console.error('Erro ao criar OS:', erro);
    } finally {
      setCriando(false);
    }
  };

  const handleEncerrar = async (os: string) => {
    if (confirm('Tem certeza que deseja encerrar esta OS?')) {
      try {
        const resultado = await encerrarOS(os);
        if (resultado.sucesso) {
          await carregarHistorico();
        }
      } catch (erro) {
        console.error('Erro ao encerrar OS:', erro);
      }
    }
  };

  const osAberta = historico.filter(o => o.status === 'Aberta').length;
  const osConcluida = historico.filter(o => o.status === 'Concluída').length;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Suporte Técnico</h1>
        <Button
          onClick={() => setMostrarForm(!mostrarForm)}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Abrir OS
        </Button>
      </div>

      {/* Cards de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <p className="text-blue-600 text-sm font-medium mb-2">Total de OS</p>
          <p className="text-3xl font-bold text-blue-900">{historico.length}</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-600 text-sm font-medium mb-2">Abertas</p>
              <p className="text-3xl font-bold text-yellow-900">{osAberta}</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium mb-2">Concluídas</p>
              <p className="text-3xl font-bold text-green-900">{osConcluida}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </Card>
      </div>

      {/* Formulário */}
      {mostrarForm && (
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Abrir Nova Ordem de Serviço</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Solicitação
              </label>
              <select
                value={formData.tipo}
                onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Suporte</option>
                <option>Manutenção</option>
                <option>Melhorias</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descrição do Problema / Solicitação
              </label>
              <textarea
                value={formData.descricao}
                onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                placeholder="Descreva detalhadamente o que você está enfrentando ou o que precisa"
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit" disabled={criando}>
                {criando ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Criando...
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Abrir OS e Enviar WhatsApp
                  </>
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

      {/* Histórico */}
      <Card className="p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Histórico de OS</h2>

        {carregando ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
          </div>
        ) : historico.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Nenhuma OS aberta</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">OS</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Data</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Tipo</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Descrição</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {historico.map((os) => (
                  <tr key={os.os} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-bold text-blue-600">#{os.os}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{os.data}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        os.tipo === 'Suporte'
                          ? 'bg-blue-100 text-blue-800'
                          : os.tipo === 'Manutenção'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}>
                        {os.tipo}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{os.descricao.substring(0, 50)}...</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        os.status === 'Aberta'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {os.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {os.status === 'Aberta' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEncerrar(os.os)}
                        >
                          Encerrar
                        </Button>
                      )}
                      {os.status === 'Concluída' && (
                        <span className="text-green-600 font-semibold">✓ Concluída em {os.dataConclusao}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Informações */}
      <Card className="p-6 mt-8 bg-blue-50 border-blue-200">
        <h3 className="font-bold text-blue-900 mb-2">ℹ️ Informações Importantes</h3>
        <p className="text-blue-800 text-sm">
          Ao abrir uma OS, uma mensagem será automaticamente enviada para o WhatsApp do suporte técnico (11 98107-1822). 
          Você receberá um retorno em breve. Todas as OS são numeradas de 001 a 10.000 para melhor controle.
        </p>
      </Card>
    </div>
  );
}
