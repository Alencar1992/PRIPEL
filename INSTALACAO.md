# PRIPEL - Gestão | Guia de Instalação

## Visão Geral

O **PRIPEL - Gestão** é um aplicativo web de gestão empresarial desenvolvido com **React** e **Google Apps Script**, que utiliza o **Google Sheets** como banco de dados. Este guia fornece instruções passo a passo para instalar e configurar o aplicativo.

## Pré-requisitos

- Conta Google ativa
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Acesso à internet

## Passo 1: Preparar a Planilha Google

1. Acesse [Google Drive](https://drive.google.com)
2. Clique em **"+ Novo"** > **"Planilha"**
3. Nomeie a planilha como **"PRIPEL - Gestão"**
4. Clique em **"Criar"**

## Passo 2: Configurar o Google Apps Script

1. Na planilha criada, acesse **Extensões** > **Apps Script**
2. Uma nova aba será aberta com o editor de Apps Script
3. Limpe o código padrão e copie todo o conteúdo do arquivo `apps-script-code.gs`
4. Cole o código no editor
5. Clique em **"Salvar"** (ícone de disquete)

## Passo 3: Implantar o Apps Script

1. No editor de Apps Script, clique em **"Implantar"** (botão azul no topo)
2. Selecione **"Novo Implantação"**
3. Clique no ícone de engrenagem e selecione **"Aplicação Web"**
4. Preencha os campos:
   - **Executar como**: Sua conta Google
   - **Quem tem acesso**: Qualquer pessoa
5. Clique em **"Implantar"**
6. Autorize o acesso quando solicitado
7. **Copie a URL de implantação** (algo como: `https://script.google.com/macros/d/...`)

## Passo 4: Configurar as Sheets

O Apps Script criará automaticamente as sheets necessárias na primeira execução. Para inicializar manualmente:

1. No editor de Apps Script, clique em **"Executar"** > **"inicializarPlanilha"**
2. Autorize o acesso se solicitado
3. Verifique se as seguintes sheets foram criadas na planilha:
   - credencial
   - precificacao
   - estoque
   - financeiro
   - relatorio_financeiro
   - suporte
   - fornecedores
   - clientes
   - configuracoes

## Passo 5: Configurar a Aplicação Web

1. Acesse a aplicação web do PRIPEL - Gestão
2. Na página de configurações, adicione a URL do Apps Script:
   - Vá para **Configurações** > **Geral**
   - Cole a URL de implantação do Apps Script no campo **"URL do Apps Script"**

## Passo 6: Primeiro Acesso

1. Acesse a aplicação web
2. Você será redirecionado para a página de login
3. Clique em **"Cadastrar"** para criar sua primeira conta
4. Preencha:
   - **Login**: Seu usuário
   - **Senha**: Sua senha (mínimo 6 caracteres)
   - **Confirmar Senha**: Repita a senha
5. Clique em **"Criar Conta"**
6. Você será automaticamente autenticado e redirecionado para o dashboard

## Funcionalidades Principais

### Precificação
- Cadastre produtos com custo e margem
- O preço final é calculado automaticamente
- Visualize e atualize precificações

### Estoque
- Controle quantidade de produtos
- Defina mínimos e máximos
- Receba alertas quando estoque está crítico

### Financeiro
- Registre entradas e saídas
- Categorize transações
- Acompanhe fluxo de caixa

### Relatórios
- Visualize receitas, despesas e lucro
- Análise por categoria
- Gráficos de comparação mensal

### Suporte Técnico
- Abra Ordens de Serviço (OS)
- Tipos: Suporte, Manutenção, Melhorias
- Integração automática com WhatsApp
- Histórico de todas as OS

### Configurações
- Cadastro de fornecedores
- Cadastro de clientes
- Backup manual e automático
- Personalização do tema

## Integração WhatsApp

Ao abrir uma Ordem de Serviço (OS), uma mensagem é automaticamente enviada para o WhatsApp do suporte técnico:

- **Número**: 11 98107-1822
- **Formato**: Mensagem contém OS, tipo de solicitação e descrição

## Backup de Dados

### Backup Automático
- Executado toda segunda-feira à meia-noite
- Cria uma cópia da planilha com timestamp

### Backup Manual
- Acesse **Configurações** > **Backup**
- Clique em **"Fazer Backup Agora"**
- Uma cópia será criada no Google Drive

## Segurança

- Senhas são armazenadas com hash SHA-256
- Cada usuário tem sua própria conta
- Sessão mantida no navegador
- Dados armazenados no Google Drive (seguro e confiável)

## Troubleshooting

### Erro: "URL do Apps Script não configurada"
- Verifique se você copiou corretamente a URL de implantação
- Certifique-se de que o Apps Script foi implantado como "Aplicação Web"

### Erro: "Autorização negada"
- Autorize o acesso ao Apps Script quando solicitado
- Verifique se sua conta Google tem permissão para acessar a planilha

### Dados não aparecem
- Verifique se o Apps Script foi executado com sucesso
- Confirme que as sheets foram criadas na planilha
- Tente atualizar a página (F5)

### WhatsApp não recebe mensagens
- Verifique se o número está correto (11 98107-1822)
- Certifique-se de que o navegador permite abrir novas abas
- Teste manualmente abrindo https://wa.me/5511981071822

## Suporte

Para dúvidas ou problemas:
1. Abra uma OS no aplicativo
2. Descreva o problema
3. Uma mensagem será enviada para o WhatsApp do suporte

## Próximos Passos

1. **Cadastre seus produtos** na seção Precificação
2. **Configure seu estoque** na seção Estoque
3. **Registre suas transações** na seção Financeiro
4. **Personalize as configurações** conforme necessário
5. **Convide outros usuários** criando novas contas

## Versão

- **Versão**: 1.0.0
- **Última atualização**: Janeiro 2024
- **Desenvolvido com**: React 19, Google Apps Script, Google Sheets

---

**PRIPEL - Gestão** © 2024. Todos os direitos reservados.
