# PRIPEL - Gestão | Arquitetura do Sistema

## Visão Geral
Aplicativo de gestão empresarial desenvolvido com **Google Apps Script** e **Google Sheets**, oferecendo uma interface web responsiva para desktop e mobile com funcionalidades de:
- Autenticação e controle de acesso
- Gestão de precificação
- Controle de estoque
- Controle financeiro
- Relatórios financeiros
- Sistema de suporte técnico com WhatsApp
- Backup automático e manual

## Estrutura do Banco de Dados (Google Sheets)

### Sheets Necessárias:

1. **credencial** - Armazena login/senha dos usuários
   - Colunas: ID, Login, Senha (hash), Data Criação, Status

2. **precificacao** - Tabela de precificação de produtos
   - Colunas: ID, Produto, Custo, Margem, Preço Final, Data Atualização

3. **estoque** - Controle de estoque
   - Colunas: ID, Produto, Quantidade, Mínimo, Máximo, Localização, Data Atualização

4. **financeiro** - Transações financeiras
   - Colunas: ID, Data, Tipo (Entrada/Saída), Descrição, Valor, Categoria, Status, Observações

5. **relatorio_financeiro** - Dados consolidados para relatórios
   - Colunas: Período, Receita Total, Despesa Total, Lucro, Margem

6. **suporte** - Histórico de Ordens de Serviço (OS)
   - Colunas: OS, Data, Tipo (Suporte/Manutenção/Melhorias), Descrição, Status, Data Conclusão

7. **fornecedores** - Cadastro de fornecedores
   - Colunas: ID, Nome, Contato, Email, Telefone, Endereço

8. **clientes** - Cadastro de clientes
   - Colunas: ID, Nome, Email, Telefone, Endereço, Data Cadastro

9. **configuracoes** - Configurações do aplicativo
   - Colunas: Chave, Valor (Tema, Logo URL, etc)

## Fluxo de Funcionamento

### 1. Autenticação
- Usuário acessa a aplicação
- Sistema verifica se existe conta (sheet "credencial")
- Se não existe: redireciona para cadastro
- Se existe: valida login/senha
- Após login: acesso aos módulos

### 2. Dashboard Principal
- Menu lateral com botões 3D
- Acesso aos módulos: Precificação, Estoque, Financeiro, Relatórios
- Botão de Suporte Técnico (WhatsApp)
- Botão de Configurações

### 3. Módulos
- **Precificação**: CRUD de produtos e preços
- **Estoque**: Visualização e atualização de quantidades
- **Financeiro**: Registro de transações (entrada/saída)
- **Relatórios**: Gráficos e análises financeiras

### 4. Suporte Técnico
- Botão abre modal com 3 opções: Suporte, Manutenção, Melhorias
- Usuário descreve o problema
- Sistema gera OS numerada (001-10000)
- Envia mensagem WhatsApp para 11981071822 com detalhes
- Histórico salvo em sheet "suporte"

### 5. Backup
- Backup automático semanal (segunda-feira às 00:00)
- Botão para backup manual
- Cria cópia da planilha com timestamp

## Tecnologias

- **Frontend**: React 19 + Tailwind CSS 4 + shadcn/ui
- **Backend**: Google Apps Script (Apps Script Execution API)
- **Banco de Dados**: Google Sheets
- **Autenticação**: Login/Senha (hash)
- **Integração WhatsApp**: API WhatsApp via URL
- **Responsividade**: Mobile-first design

## Segurança

- Senhas armazenadas com hash (SHA-256)
- Validação de sessão
- Proteção contra CSRF
- Dados sensíveis não expostos no frontend

## Fluxo de Dados

```
Frontend (React)
    ↓
Google Apps Script (API)
    ↓
Google Sheets (Banco de Dados)
    ↓
Integração WhatsApp (Suporte)
```

## Próximos Passos

1. Criar estrutura do Google Sheets
2. Desenvolver Google Apps Script
3. Implementar autenticação
4. Criar interface React
5. Integrar módulos
6. Testar responsividade
7. Implementar backup
8. Deploy e documentação
