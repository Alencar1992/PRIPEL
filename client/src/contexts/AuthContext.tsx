import React, { createContext, useContext, useState, useEffect } from 'react';
import { autenticar, cadastrarUsuario } from '@/lib/api';

interface Usuario {
  login: string;
  autenticado: boolean;
}

interface AuthContextType {
  usuario: Usuario | null;
  autenticando: boolean;
  erro: string | null;
  login: (login: string, senha: string) => Promise<void>;
  cadastro: (login: string, senha: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [autenticando, setAutenticando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  // Restaurar sessão ao carregar
  useEffect(() => {
    const usuarioSalvo = localStorage.getItem('usuario');
    if (usuarioSalvo) {
      setUsuario(JSON.parse(usuarioSalvo));
    }
  }, []);

  const login = async (loginStr: string, senha: string) => {
    setAutenticando(true);
    setErro(null);

    try {
      const resultado = await autenticar(loginStr, senha);

      if (resultado.sucesso) {
        const novoUsuario = { login: loginStr, autenticado: true };
        setUsuario(novoUsuario);
        localStorage.setItem('usuario', JSON.stringify(novoUsuario));
      } else {
        setErro(resultado.mensagem || 'Erro ao fazer login');
      }
    } catch (erro) {
      setErro('Erro de conexão com o servidor');
      console.error(erro);
    } finally {
      setAutenticando(false);
    }
  };

  const cadastro = async (loginStr: string, senha: string) => {
    setAutenticando(true);
    setErro(null);

    try {
      const resultado = await cadastrarUsuario(loginStr, senha);

      if (resultado.sucesso) {
        // Após cadastro bem-sucedido, fazer login automaticamente
        await login(loginStr, senha);
      } else {
        setErro(resultado.mensagem || 'Erro ao cadastrar');
      }
    } catch (erro) {
      setErro('Erro de conexão com o servidor');
      console.error(erro);
    } finally {
      setAutenticando(false);
    }
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem('usuario');
  };

  return (
    <AuthContext.Provider value={{ usuario, autenticando, erro, login, cadastro, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return contexto;
}
