/**
 * PRIPEL - Gestão
 * Google Apps Script - Backend para integração com Google Sheets
 * 
 * Instruções de instalação:
 * 1. Crie uma nova planilha no Google Drive
 * 2. Acesse Extensões > Apps Script
 * 3. Cole este código no editor
 * 4. Crie as sheets necessárias (credencial, precificacao, estoque, etc)
 * 5. Clique em Implantar > Novo Implantação > Aplicação Web
 * 6. Autorize o acesso
 * 7. Copie a URL de implantação
 * 8. Cole a URL no arquivo .env da aplicação React
 */

// ============================================================================
// CONFIGURAÇÕES GLOBAIS
// ============================================================================

const SPREADSHEET_ID = SpreadsheetApp.getActiveSpreadsheet().getId();
const SHEETS = {
  CREDENCIAL: 'credencial',
  PRECIFICACAO: 'precificacao',
  ESTOQUE: 'estoque',
  FINANCEIRO: 'financeiro',
  RELATORIO: 'relatorio_financeiro',
  SUPORTE: 'suporte',
  FORNECEDORES: 'fornecedores',
  CLIENTES: 'clientes',
  CONFIGURACOES: 'configuracoes'
};

// ============================================================================
// INICIALIZAÇÃO - Criar Sheets se não existirem
// ============================================================================

function inicializarPlanilha() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Criar sheets necessárias
  criarSheetSeNaoExistir(ss, SHEETS.CREDENCIAL, [
    ['ID', 'Login', 'Senha', 'Data Criação', 'Status']
  ]);
  
  criarSheetSeNaoExistir(ss, SHEETS.PRECIFICACAO, [
    ['ID', 'Produto', 'Custo', 'Margem (%)', 'Preço Final', 'Data Atualização']
  ]);
  
  criarSheetSeNaoExistir(ss, SHEETS.ESTOQUE, [
    ['ID', 'Produto', 'Quantidade', 'Mínimo', 'Máximo', 'Localização', 'Data Atualização']
  ]);
  
  criarSheetSeNaoExistir(ss, SHEETS.FINANCEIRO, [
    ['ID', 'Data', 'Tipo', 'Descrição', 'Valor', 'Categoria', 'Status', 'Observações']
  ]);
  
  criarSheetSeNaoExistir(ss, SHEETS.RELATORIO, [
    ['Período', 'Receita Total', 'Despesa Total', 'Lucro', 'Margem (%)']
  ]);
  
  criarSheetSeNaoExistir(ss, SHEETS.SUPORTE, [
    ['OS', 'Data', 'Tipo', 'Descrição', 'Status', 'Data Conclusão', 'Usuário']
  ]);
  
  criarSheetSeNaoExistir(ss, SHEETS.FORNECEDORES, [
    ['ID', 'Nome', 'Contato', 'Email', 'Telefone', 'Endereço']
  ]);
  
  criarSheetSeNaoExistir(ss, SHEETS.CLIENTES, [
    ['ID', 'Nome', 'Email', 'Telefone', 'Endereço', 'Data Cadastro']
  ]);
  
  criarSheetSeNaoExistir(ss, SHEETS.CONFIGURACOES, [
    ['Chave', 'Valor']
  ]);
}

function criarSheetSeNaoExistir(ss, nomeDaSheet, cabecalho) {
  try {
    ss.getSheetByName(nomeDaSheet);
  } catch (e) {
    const sheet = ss.insertSheet(nomeDaSheet);
    sheet.appendRow(cabecalho);
  }
}

// ============================================================================
// AUTENTICAÇÃO
// ============================================================================

function autenticar(login, senha) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.CREDENCIAL);
  const dados = sheet.getDataRange().getValues();
  
  for (let i = 1; i < dados.length; i++) {
    if (dados[i][1] === login && dados[i][2] === Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, senha)) {
      return {
        sucesso: true,
        mensagem: 'Login realizado com sucesso',
        usuario: login
      };
    }
  }
  
  return {
    sucesso: false,
    mensagem: 'Login ou senha incorretos'
  };
}

function cadastrarUsuario(login, senha) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.CREDENCIAL);
  const dados = sheet.getDataRange().getValues();
  
  // Verificar se login já existe
  for (let i = 1; i < dados.length; i++) {
    if (dados[i][1] === login) {
      return {
        sucesso: false,
        mensagem: 'Login já existe'
      };
    }
  }
  
  // Gerar ID
  const id = dados.length;
  const senhaHash = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, senha);
  const dataCriacao = new Date().toLocaleDateString('pt-BR');
  
  sheet.appendRow([id, login, senhaHash, dataCriacao, 'Ativo']);
  
  return {
    sucesso: true,
    mensagem: 'Usuário cadastrado com sucesso'
  };
}

// ============================================================================
// PRECIFICAÇÃO
// ============================================================================

function obterPrecificacao() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.PRECIFICACAO);
  const dados = sheet.getDataRange().getValues();
  const resultado = [];
  
  for (let i = 1; i < dados.length; i++) {
    resultado.push({
      id: dados[i][0],
      produto: dados[i][1],
      custo: dados[i][2],
      margem: dados[i][3],
      precoFinal: dados[i][4],
      dataAtualizacao: dados[i][5]
    });
  }
  
  return resultado;
}

function adicionarPrecificacao(produto, custo, margem) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.PRECIFICACAO);
  const dados = sheet.getDataRange().getValues();
  const id = dados.length;
  const precoFinal = custo * (1 + margem / 100);
  const dataAtualizacao = new Date().toLocaleDateString('pt-BR');
  
  sheet.appendRow([id, produto, custo, margem, precoFinal, dataAtualizacao]);
  
  return {
    sucesso: true,
    mensagem: 'Produto adicionado com sucesso'
  };
}

// ============================================================================
// ESTOQUE
// ============================================================================

function obterEstoque() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.ESTOQUE);
  const dados = sheet.getDataRange().getValues();
  const resultado = [];
  
  for (let i = 1; i < dados.length; i++) {
    resultado.push({
      id: dados[i][0],
      produto: dados[i][1],
      quantidade: dados[i][2],
      minimo: dados[i][3],
      maximo: dados[i][4],
      localizacao: dados[i][5],
      dataAtualizacao: dados[i][6]
    });
  }
  
  return resultado;
}

function adicionarEstoque(produto, quantidade, minimo, maximo, localizacao) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.ESTOQUE);
  const dados = sheet.getDataRange().getValues();
  const id = dados.length;
  const dataAtualizacao = new Date().toLocaleDateString('pt-BR');
  
  sheet.appendRow([id, produto, quantidade, minimo, maximo, localizacao, dataAtualizacao]);
  
  return {
    sucesso: true,
    mensagem: 'Produto adicionado ao estoque com sucesso'
  };
}

// ============================================================================
// FINANCEIRO
// ============================================================================

function obterFinanceiro() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.FINANCEIRO);
  const dados = sheet.getDataRange().getValues();
  const resultado = [];
  
  for (let i = 1; i < dados.length; i++) {
    resultado.push({
      id: dados[i][0],
      data: dados[i][1],
      tipo: dados[i][2],
      descricao: dados[i][3],
      valor: dados[i][4],
      categoria: dados[i][5],
      status: dados[i][6],
      observacoes: dados[i][7]
    });
  }
  
  return resultado;
}

function adicionarTransacao(data, tipo, descricao, valor, categoria) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.FINANCEIRO);
  const dados = sheet.getDataRange().getValues();
  const id = dados.length;
  
  sheet.appendRow([id, data, tipo, descricao, valor, categoria, 'Pendente', '']);
  
  return {
    sucesso: true,
    mensagem: 'Transação adicionada com sucesso'
  };
}

// ============================================================================
// SUPORTE TÉCNICO
// ============================================================================

function obterProximaOS() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.SUPORTE);
  const dados = sheet.getDataRange().getValues();
  const ultimaOS = dados.length - 1;
  const proximaOS = String(ultimaOS + 1).padStart(3, '0');
  return proximaOS;
}

function criarOS(tipo, descricao, usuario) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.SUPORTE);
  const os = obterProximaOS();
  const data = new Date().toLocaleDateString('pt-BR');
  
  sheet.appendRow([os, data, tipo, descricao, 'Aberta', '', usuario]);
  
  return {
    sucesso: true,
    os: os,
    mensagem: 'OS criada com sucesso'
  };
}

function encerrarOS(os) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.SUPORTE);
  const dados = sheet.getDataRange().getValues();
  
  for (let i = 1; i < dados.length; i++) {
    if (dados[i][0] === os) {
      const dataConclusao = new Date().toLocaleDateString('pt-BR');
      sheet.getRange(i + 1, 5).setValue('Concluída');
      sheet.getRange(i + 1, 6).setValue(dataConclusao);
      
      return {
        sucesso: true,
        mensagem: 'OS encerrada com sucesso'
      };
    }
  }
  
  return {
    sucesso: false,
    mensagem: 'OS não encontrada'
  };
}

function obterHistoricoSuporte() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.SUPORTE);
  const dados = sheet.getDataRange().getValues();
  const resultado = [];
  
  for (let i = 1; i < dados.length; i++) {
    resultado.push({
      os: dados[i][0],
      data: dados[i][1],
      tipo: dados[i][2],
      descricao: dados[i][3],
      status: dados[i][4],
      dataConclusao: dados[i][5],
      usuario: dados[i][6]
    });
  }
  
  return resultado;
}

// ============================================================================
// BACKUP
// ============================================================================

function realizarBackup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const nome = ss.getName();
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const novoNome = `${nome} - Backup ${timestamp}`;
  
  // Criar cópia da planilha
  const copia = ss.copy(novoNome);
  
  return {
    sucesso: true,
    mensagem: 'Backup realizado com sucesso',
    arquivoId: copia.getId()
  };
}

function agendarBackupSemanal() {
  // Usar Apps Script Triggers para agendar
  // Remover triggers anteriores
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(trigger => {
    if (trigger.getHandlerFunction() === 'realizarBackup') {
      ScriptApp.deleteTrigger(trigger);
    }
  });
  
  // Agendar para toda segunda-feira às 00:00
  ScriptApp.newTrigger('realizarBackup')
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.MONDAY)
    .atHour(0)
    .create();
  
  return {
    sucesso: true,
    mensagem: 'Backup semanal agendado para segundas-feiras às 00:00'
  };
}

// ============================================================================
// CONFIGURAÇÕES
// ============================================================================

function obterConfiguracoes() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.CONFIGURACOES);
  const dados = sheet.getDataRange().getValues();
  const resultado = {};
  
  for (let i = 1; i < dados.length; i++) {
    resultado[dados[i][0]] = dados[i][1];
  }
  
  return resultado;
}

function atualizarConfiguracao(chave, valor) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.CONFIGURACOES);
  const dados = sheet.getDataRange().getValues();
  
  for (let i = 1; i < dados.length; i++) {
    if (dados[i][0] === chave) {
      sheet.getRange(i + 1, 2).setValue(valor);
      return {
        sucesso: true,
        mensagem: 'Configuração atualizada com sucesso'
      };
    }
  }
  
  // Se não existir, adicionar nova
  sheet.appendRow([chave, valor]);
  
  return {
    sucesso: true,
    mensagem: 'Configuração adicionada com sucesso'
  };
}

// ============================================================================
// FORNECEDORES
// ============================================================================

function obterFornecedores() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.FORNECEDORES);
  const dados = sheet.getDataRange().getValues();
  const resultado = [];
  
  for (let i = 1; i < dados.length; i++) {
    resultado.push({
      id: dados[i][0],
      nome: dados[i][1],
      contato: dados[i][2],
      email: dados[i][3],
      telefone: dados[i][4],
      endereco: dados[i][5]
    });
  }
  
  return resultado;
}

function adicionarFornecedor(nome, contato, email, telefone, endereco) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.FORNECEDORES);
  const dados = sheet.getDataRange().getValues();
  const id = dados.length;
  
  sheet.appendRow([id, nome, contato, email, telefone, endereco]);
  
  return {
    sucesso: true,
    mensagem: 'Fornecedor adicionado com sucesso'
  };
}

// ============================================================================
// CLIENTES
// ============================================================================

function obterClientes() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.CLIENTES);
  const dados = sheet.getDataRange().getValues();
  const resultado = [];
  
  for (let i = 1; i < dados.length; i++) {
    resultado.push({
      id: dados[i][0],
      nome: dados[i][1],
      email: dados[i][2],
      telefone: dados[i][3],
      endereco: dados[i][4],
      dataCadastro: dados[i][5]
    });
  }
  
  return resultado;
}

function adicionarCliente(nome, email, telefone, endereco) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.CLIENTES);
  const dados = sheet.getDataRange().getValues();
  const id = dados.length;
  const dataCadastro = new Date().toLocaleDateString('pt-BR');
  
  sheet.appendRow([id, nome, email, telefone, endereco, dataCadastro]);
  
  return {
    sucesso: true,
    mensagem: 'Cliente adicionado com sucesso'
  };
}

// ============================================================================
// ENDPOINT PRINCIPAL - Roteador de Requisições
// ============================================================================

function doPost(e) {
  const parametros = JSON.parse(e.postData.contents);
  const acao = parametros.acao;
  
  let resultado;
  
  try {
    switch (acao) {
      // Autenticação
      case 'autenticar':
        resultado = autenticar(parametros.login, parametros.senha);
        break;
      case 'cadastrarUsuario':
        resultado = cadastrarUsuario(parametros.login, parametros.senha);
        break;
      
      // Precificação
      case 'obterPrecificacao':
        resultado = obterPrecificacao();
        break;
      case 'adicionarPrecificacao':
        resultado = adicionarPrecificacao(parametros.produto, parametros.custo, parametros.margem);
        break;
      
      // Estoque
      case 'obterEstoque':
        resultado = obterEstoque();
        break;
      case 'adicionarEstoque':
        resultado = adicionarEstoque(parametros.produto, parametros.quantidade, parametros.minimo, parametros.maximo, parametros.localizacao);
        break;
      
      // Financeiro
      case 'obterFinanceiro':
        resultado = obterFinanceiro();
        break;
      case 'adicionarTransacao':
        resultado = adicionarTransacao(parametros.data, parametros.tipo, parametros.descricao, parametros.valor, parametros.categoria);
        break;
      
      // Suporte
      case 'criarOS':
        resultado = criarOS(parametros.tipo, parametros.descricao, parametros.usuario);
        break;
      case 'encerrarOS':
        resultado = encerrarOS(parametros.os);
        break;
      case 'obterHistoricoSuporte':
        resultado = obterHistoricoSuporte();
        break;
      
      // Backup
      case 'realizarBackup':
        resultado = realizarBackup();
        break;
      case 'agendarBackupSemanal':
        resultado = agendarBackupSemanal();
        break;
      
      // Configurações
      case 'obterConfiguracoes':
        resultado = obterConfiguracoes();
        break;
      case 'atualizarConfiguracao':
        resultado = atualizarConfiguracao(parametros.chave, parametros.valor);
        break;
      
      // Fornecedores
      case 'obterFornecedores':
        resultado = obterFornecedores();
        break;
      case 'adicionarFornecedor':
        resultado = adicionarFornecedor(parametros.nome, parametros.contato, parametros.email, parametros.telefone, parametros.endereco);
        break;
      
      // Clientes
      case 'obterClientes':
        resultado = obterClientes();
        break;
      case 'adicionarCliente':
        resultado = adicionarCliente(parametros.nome, parametros.email, parametros.telefone, parametros.endereco);
        break;
      
      default:
        resultado = { sucesso: false, mensagem: 'Ação não encontrada' };
    }
  } catch (erro) {
    resultado = { sucesso: false, mensagem: 'Erro: ' + erro.toString() };
  }
  
  return ContentService.createTextOutput(JSON.stringify(resultado))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  return ContentService.createTextOutput('PRIPEL - Gestão API')
    .setMimeType(ContentService.MimeType.TEXT);
}
