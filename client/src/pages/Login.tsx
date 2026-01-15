import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { AlertCircle, Loader2 } from 'lucide-react';

export default function Login() {
  const { login, cadastro, autenticando, erro } = useAuth();
  const [modoRegistro, setModoRegistro] = useState(false);
  const [loginInput, setLoginInput] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [erroLocal, setErroLocal] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErroLocal('');

    if (!loginInput || !senha) {
      setErroLocal('Preencha todos os campos');
      return;
    }

    if (modoRegistro) {
      if (senha !== confirmarSenha) {
        setErroLocal('As senhas não coincidem');
        return;
      }
      if (senha.length < 6) {
        setErroLocal('A senha deve ter pelo menos 6 caracteres');
        return;
      }
      await cadastro(loginInput, senha);
    } else {
      await login(loginInput, senha);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo e Título */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg mb-4 shadow-lg">
            <span className="text-2xl font-bold text-white">P</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">PRIPEL</h1>
          <p className="text-gray-600">Gestão Empresarial</p>
        </div>

        {/* Card de Login */}
        <Card className="p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {modoRegistro ? 'Criar Conta' : 'Entrar'}
          </h2>

          {/* Mensagens de Erro */}
          {(erro || erroLocal) && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{erro || erroLocal}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Login */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Login / Usuário
              </label>
              <Input
                type="text"
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
                placeholder="Digite seu login"
                disabled={autenticando}
                className="w-full"
              />
            </div>

            {/* Senha */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <Input
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Digite sua senha"
                disabled={autenticando}
                className="w-full"
              />
            </div>

            {/* Confirmar Senha (apenas no registro) */}
            {modoRegistro && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirmar Senha
                </label>
                <Input
                  type="password"
                  value={confirmarSenha}
                  onChange={(e) => setConfirmarSenha(e.target.value)}
                  placeholder="Confirme sua senha"
                  disabled={autenticando}
                  className="w-full"
                />
              </div>
            )}

            {/* Botão Enviar */}
            <Button
              type="submit"
              disabled={autenticando}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
            >
              {autenticando ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processando...
                </>
              ) : (
                modoRegistro ? 'Criar Conta' : 'Entrar'
              )}
            </Button>
          </form>

          {/* Alternar entre Login e Registro */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              {modoRegistro ? 'Já tem uma conta?' : 'Não tem uma conta?'}{' '}
              <button
                onClick={() => {
                  setModoRegistro(!modoRegistro);
                  setErroLocal('');
                }}
                disabled={autenticando}
                className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
              >
                {modoRegistro ? 'Entrar' : 'Cadastrar'}
              </button>
            </p>
          </div>
        </Card>

        {/* Rodapé */}
        <p className="text-center text-gray-600 text-xs mt-6">
          © 2024 PRIPEL - Gestão. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
}
