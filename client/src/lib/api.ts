/**
 * Utilitário para comunicação com Google Apps Script
 * 
 * Instruções:
 * 1. Defina a variável APPS_SCRIPT_URL com a URL de implantação do Apps Script
 * 2. Todas as requisições são POST para o endpoint do Apps Script
 */

// URL do Apps Script - SUBSTITUIR COM A URL DE IMPLANTAÇÃO DO SEU APPS SCRIPT
const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || '';

/**
 * Função genérica para chamar o Apps Script
 */
export async function chamarAppsScript(acao: string, parametros: Record<string, any> = {}) {
  if (!APPS_SCRIPT_URL) {
    console.error('VITE_APPS_SCRIPT_URL não configurada');
    return { sucesso: false, mensagem: 'URL do Apps Script não configurada' };
  }

  try {
    const resposta = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify({
        acao,
        ...parametros
      })
    });

    const dados = await resposta.json();
    return dados;
  } catch (erro) {
    console.error('Erro ao chamar Apps Script:', erro);
    return { sucesso: false, mensagem: 'Erro de conexão com o servidor' };
  }
}

// ============================================================================
// AUTENTICAÇÃO
// ============================================================================

export async function autenticar(login: string, senha: string) {
  return chamarAppsScript('autenticar', { login, senha });
}

export async function cadastrarUsuario(login: string, senha: string) {
  return chamarAppsScript('cadastrarUsuario', { login, senha });
}

// ============================================================================
// PRECIFICAÇÃO
// ============================================================================

export async function obterPrecificacao() {
  return chamarAppsScript('obterPrecificacao');
}

export async function adicionarPrecificacao(produto: string, custo: number, margem: number) {
  return chamarAppsScript('adicionarPrecificacao', { produto, custo, margem });
}

// ============================================================================
// ESTOQUE
// ============================================================================

export async function obterEstoque() {
  return chamarAppsScript('obterEstoque');
}

export async function adicionarEstoque(produto: string, quantidade: number, minimo: number, maximo: number, localizacao: string) {
  return chamarAppsScript('adicionarEstoque', { produto, quantidade, minimo, maximo, localizacao });
}

// ============================================================================
// FINANCEIRO
// ============================================================================

export async function obterFinanceiro() {
  return chamarAppsScript('obterFinanceiro');
}

export async function adicionarTransacao(data: string, tipo: string, descricao: string, valor: number, categoria: string) {
  return chamarAppsScript('adicionarTransacao', { data, tipo, descricao, valor, categoria });
}

// ============================================================================
// SUPORTE TÉCNICO
// ============================================================================

export async function criarOS(tipo: string, descricao: string, usuario: string) {
  return chamarAppsScript('criarOS', { tipo, descricao, usuario });
}

export async function encerrarOS(os: string) {
  return chamarAppsScript('encerrarOS', { os });
}

export async function obterHistoricoSuporte() {
  return chamarAppsScript('obterHistoricoSuporte');
}

/**
 * Enviar mensagem WhatsApp para suporte
 * Formata a mensagem e abre o WhatsApp Web
 */
export function enviarWhatsAppSuporte(os: string, tipo: string, descricao: string) {
  const numeroWhatsApp = '5511981071822'; // Número do suporte
  const mensagem = `*PRIPEL - Gestão*\n\nOS: ${os}\nTipo: ${tipo}\n\nDescrição:\n${descricao}`;
  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
  
  window.open(urlWhatsApp, '_blank');
}

// ============================================================================
// BACKUP
// ============================================================================

export async function realizarBackup() {
  return chamarAppsScript('realizarBackup');
}

export async function agendarBackupSemanal() {
  return chamarAppsScript('agendarBackupSemanal');
}

// ============================================================================
// CONFIGURAÇÕES
// ============================================================================

export async function obterConfiguracoes() {
  return chamarAppsScript('obterConfiguracoes');
}

export async function atualizarConfiguracao(chave: string, valor: string) {
  return chamarAppsScript('atualizarConfiguracao', { chave, valor });
}

// ============================================================================
// FORNECEDORES
// ============================================================================

export async function obterFornecedores() {
  return chamarAppsScript('obterFornecedores');
}

export async function adicionarFornecedor(nome: string, contato: string, email: string, telefone: string, endereco: string) {
  return chamarAppsScript('adicionarFornecedor', { nome, contato, email, telefone, endereco });
}

// ============================================================================
// CLIENTES
// ============================================================================

export async function obterClientes() {
  return chamarAppsScript('obterClientes');
}

export async function adicionarCliente(nome: string, email: string, telefone: string, endereco: string) {
  return chamarAppsScript('adicionarCliente', { nome, email, telefone, endereco });
}
