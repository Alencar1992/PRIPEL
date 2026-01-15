import { useState, useEffect } from 'react';
import { obterConfiguracoes, atualizarConfiguracao, realizarBackup, obterFornecedores, adicionarFornecedor, obterClientes, adicionarCliente } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Loader2, Download, Save, LogOut } from 'lucide-react';

interface Fornecedor {
  id: number;
  nome: string;
  contato: string;
  email: string;
  telefone: string;
  endereco: string;
}

interface Cliente {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  endereco: string;
  dataCadastro: string;
}

export default function Configuracoes() {
  const { logout } = useAuth();
  const [configuracoes, setConfiguracoes] = useState<Record<string, any>>({});
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [realizandoBackup, setRealizandoBackup] = useState(false);
  const [fornecedores, setFornecedores] = useState<Fornecedor[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [mostrarFormFornecedor, setMostrarFormFornecedor] = useState(false);
  const [mostrarFormCliente, setMostrarFormCliente] = useState(false);
  const [formFornecedor, setFormFornecedor] = useState({
    nome: '',
    contato: '',
    email: '',
    telefone: '',
    endereco: ''
  });
  const [formCliente, setFormCliente] = useState({
    nome: '',
    email: '',
    telefone: '',
    endereco: ''
  });

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    setCarregando(true);
    try {
      const [configResult, fornecedoresResult, clientesResult] = await Promise.all([
        obterConfiguracoes(),
        obterFornecedores(),
        obterClientes()
      ]);

      setConfiguracoes(configResult);
      if (Array.isArray(fornecedoresResult)) setFornecedores(fornecedoresResult);
      if (Array.isArray(clientesResult)) setClientes(clientesResult);
    } catch (erro) {
      console.error('Erro ao carregar dados:', erro);
    } finally {
      setCarregando(false);
    }
  };

  const handleSalvarConfiguracao = async (chave: string, valor: string) => {
    setSalvando(true);
    try {
      const resultado = await atualizarConfiguracao(chave, valor);
      if (resultado.sucesso) {
        setConfiguracoes({ ...configuracoes, [chave]: valor });
      }
    } catch (erro) {
      console.error('Erro ao salvar configuração:', erro);
    } finally {
      setSalvando(false);
    }
  };

  const handleBackup = async () => {
    setRealizandoBackup(true);
    try {
      const resultado = await realizarBackup();
      if (resultado.sucesso) {
        alert('Backup realizado com sucesso!');
      }
    } catch (erro) {
      console.error('Erro ao realizar backup:', erro);
      alert('Erro ao realizar backup');
    } finally {
      setRealizandoBackup(false);
    }
  };

  const handleAdicionarFornecedor = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const resultado = await adicionarFornecedor(
        formFornecedor.nome,
        formFornecedor.contato,
        formFornecedor.email,
        formFornecedor.telefone,
        formFornecedor.endereco
      );

      if (resultado.sucesso) {
        setFormFornecedor({
          nome: '',
          contato: '',
          email: '',
          telefone: '',
          endereco: ''
        });
        setMostrarFormFornecedor(false);
        await carregarDados();
      }
    } catch (erro) {
      console.error('Erro ao adicionar fornecedor:', erro);
    }
  };

  const handleAdicionarCliente = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const resultado = await adicionarCliente(
        formCliente.nome,
        formCliente.email,
        formCliente.telefone,
        formCliente.endereco
      );

      if (resultado.sucesso) {
        setFormCliente({
          nome: '',
          email: '',
          telefone: '',
          endereco: ''
        });
        setMostrarFormCliente(false);
        await carregarDados();
      }
    } catch (erro) {
      console.error('Erro ao adicionar cliente:', erro);
    }
  };

  if (carregando) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Configurações</h1>

      <Tabs defaultValue="geral" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="geral">Geral</TabsTrigger>
          <TabsTrigger value="fornecedores">Fornecedores</TabsTrigger>
          <TabsTrigger value="clientes">Clientes</TabsTrigger>
          <TabsTrigger value="backup">Backup</TabsTrigger>
        </TabsList>

        {/* Aba Geral */}
        <TabsContent value="geral" className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Configurações Gerais</h2>

            <div className="space-y-6">
              {/* Tema */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tema
                </label>
                <select
                  value={configuracoes.tema || 'claro'}
                  onChange={(e) => handleSalvarConfiguracao('tema', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="claro">Claro</option>
                  <option value="escuro">Escuro</option>
                </select>
              </div>

              {/* Logo */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL da Logo
                </label>
                <Input
                  type="url"
                  value={configuracoes.logoUrl || ''}
                  onChange={(e) => handleSalvarConfiguracao('logoUrl', e.target.value)}
                  placeholder="https://exemplo.com/logo.png"
                />
                <p className="text-xs text-gray-500 mt-2">
                  Cole a URL da sua logo aqui. Ela será exibida no canto superior esquerdo do aplicativo.
                </p>
              </div>

              {/* Cor Primária */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cor Primária
                </label>
                <div className="flex gap-2">
                  <Input
                    type="color"
                    value={configuracoes.corPrimaria || '#3b82f6'}
                    onChange={(e) => handleSalvarConfiguracao('corPrimaria', e.target.value)}
                    className="w-20 h-10"
                  />
                  <Input
                    type="text"
                    value={configuracoes.corPrimaria || '#3b82f6'}
                    onChange={(e) => handleSalvarConfiguracao('corPrimaria', e.target.value)}
                    placeholder="#3b82f6"
                    className="flex-1"
                  />
                </div>
              </div>

              {/* Senha */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alterar Senha
                </label>
                <Button variant="outline" className="w-full">
                  Alterar Senha
                </Button>
                <p className="text-xs text-gray-500 mt-2">
                  Clique para alterar sua senha de acesso ao aplicativo.
                </p>
              </div>

              {/* Sair */}
              <div className="pt-6 border-t border-gray-200">
                <Button
                  onClick={logout}
                  variant="destructive"
                  className="w-full flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sair do Aplicativo
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Aba Fornecedores */}
        <TabsContent value="fornecedores" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Cadastro de Fornecedores</h2>
            <Button
              onClick={() => setMostrarFormFornecedor(!mostrarFormFornecedor)}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Novo Fornecedor
            </Button>
          </div>

          {mostrarFormFornecedor && (
            <Card className="p-6">
              <form onSubmit={handleAdicionarFornecedor} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Nome"
                    value={formFornecedor.nome}
                    onChange={(e) => setFormFornecedor({ ...formFornecedor, nome: e.target.value })}
                  />
                  <Input
                    placeholder="Contato"
                    value={formFornecedor.contato}
                    onChange={(e) => setFormFornecedor({ ...formFornecedor, contato: e.target.value })}
                  />
                  <Input
                    placeholder="Email"
                    type="email"
                    value={formFornecedor.email}
                    onChange={(e) => setFormFornecedor({ ...formFornecedor, email: e.target.value })}
                  />
                  <Input
                    placeholder="Telefone"
                    value={formFornecedor.telefone}
                    onChange={(e) => setFormFornecedor({ ...formFornecedor, telefone: e.target.value })}
                  />
                  <Input
                    placeholder="Endereço"
                    value={formFornecedor.endereco}
                    onChange={(e) => setFormFornecedor({ ...formFornecedor, endereco: e.target.value })}
                    className="md:col-span-2"
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit">Salvar</Button>
                  <Button type="button" variant="outline" onClick={() => setMostrarFormFornecedor(false)}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </Card>
          )}

          <Card className="p-6">
            {fornecedores.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Nenhum fornecedor cadastrado</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-2 text-left font-semibold">Nome</th>
                      <th className="px-4 py-2 text-left font-semibold">Email</th>
                      <th className="px-4 py-2 text-left font-semibold">Telefone</th>
                      <th className="px-4 py-2 text-left font-semibold">Endereço</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {fornecedores.map((f) => (
                      <tr key={f.id} className="hover:bg-gray-50">
                        <td className="px-4 py-2">{f.nome}</td>
                        <td className="px-4 py-2">{f.email}</td>
                        <td className="px-4 py-2">{f.telefone}</td>
                        <td className="px-4 py-2">{f.endereco}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Aba Clientes */}
        <TabsContent value="clientes" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Cadastro de Clientes</h2>
            <Button
              onClick={() => setMostrarFormCliente(!mostrarFormCliente)}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Novo Cliente
            </Button>
          </div>

          {mostrarFormCliente && (
            <Card className="p-6">
              <form onSubmit={handleAdicionarCliente} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Nome"
                    value={formCliente.nome}
                    onChange={(e) => setFormCliente({ ...formCliente, nome: e.target.value })}
                  />
                  <Input
                    placeholder="Email"
                    type="email"
                    value={formCliente.email}
                    onChange={(e) => setFormCliente({ ...formCliente, email: e.target.value })}
                  />
                  <Input
                    placeholder="Telefone"
                    value={formCliente.telefone}
                    onChange={(e) => setFormCliente({ ...formCliente, telefone: e.target.value })}
                  />
                  <Input
                    placeholder="Endereço"
                    value={formCliente.endereco}
                    onChange={(e) => setFormCliente({ ...formCliente, endereco: e.target.value })}
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit">Salvar</Button>
                  <Button type="button" variant="outline" onClick={() => setMostrarFormCliente(false)}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </Card>
          )}

          <Card className="p-6">
            {clientes.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Nenhum cliente cadastrado</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-2 text-left font-semibold">Nome</th>
                      <th className="px-4 py-2 text-left font-semibold">Email</th>
                      <th className="px-4 py-2 text-left font-semibold">Telefone</th>
                      <th className="px-4 py-2 text-left font-semibold">Data Cadastro</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {clientes.map((c) => (
                      <tr key={c.id} className="hover:bg-gray-50">
                        <td className="px-4 py-2">{c.nome}</td>
                        <td className="px-4 py-2">{c.email}</td>
                        <td className="px-4 py-2">{c.telefone}</td>
                        <td className="px-4 py-2">{c.dataCadastro}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Aba Backup */}
        <TabsContent value="backup" className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Gerenciar Backups</h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Backup Manual</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Clique no botão abaixo para criar um backup imediato de todos os seus dados.
                </p>
                <Button
                  onClick={handleBackup}
                  disabled={realizandoBackup}
                  className="flex items-center gap-2"
                >
                  {realizandoBackup ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Realizando Backup...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      Fazer Backup Agora
                    </>
                  )}
                </Button>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-semibold text-gray-900 mb-2">Backup Automático</h3>
                <p className="text-sm text-gray-600">
                  O sistema realiza um backup automático toda segunda-feira à meia-noite. 
                  Seus dados estão sempre protegidos.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
