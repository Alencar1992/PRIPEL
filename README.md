# PRIPEL - Gestão

**Aplicativo web de gestão empresarial completo** desenvolvido com React, Google Apps Script e Google Sheets. Perfeito para pequenas e médias empresas que precisam controlar precificação, estoque, financeiro e suporte técnico.

![PRIPEL - Gestão](https://img.shields.io/badge/PRIPEL-Gestão-blue?style=flat-square)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square)
![Google Apps Script](https://img.shields.io/badge/Google-Apps%20Script-red?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 🎯 Características Principais

### Autenticação
- ✅ Login e cadastro de usuários
- ✅ Senhas criptografadas com SHA-256
- ✅ Sessão persistente no navegador
- ✅ Suporte a múltiplos usuários

### Precificação
- ✅ Cadastro de produtos
- ✅ Cálculo automático de preço final (custo + margem)
- ✅ Histórico de atualizações
- ✅ Visualização em tabela

### Estoque
- ✅ Controle de quantidade
- ✅ Definição de mínimos e máximos
- ✅ Alertas de estoque crítico
- ✅ Localização de produtos

### Financeiro
- ✅ Registro de entradas e saídas
- ✅ Categorização de transações
- ✅ Cálculo automático de saldo
- ✅ Histórico completo

### Relatórios
- ✅ Dashboard com resumo financeiro
- ✅ Análise por categoria
- ✅ Gráficos de comparação
- ✅ Filtro por período (mensal)

### Suporte Técnico
- ✅ Sistema de Ordens de Serviço (OS)
- ✅ Tipos: Suporte, Manutenção, Melhorias
- ✅ Integração automática com WhatsApp
- ✅ Histórico de todas as OS
- ✅ Numeração sequencial (001-10000)

### Configurações
- ✅ Cadastro de fornecedores
- ✅ Cadastro de clientes
- ✅ Backup manual e automático
- ✅ Personalização de tema e logo

### Responsividade
- ✅ Design mobile-first
- ✅ Interface adaptável para desktop e mobile
- ✅ Menu lateral colapsável
- ✅ Otimizado para todos os navegadores

## 🚀 Quick Start

### Pré-requisitos
- Conta Google ativa
- Navegador web moderno

### Instalação Rápida

1. **Crie uma planilha no Google Drive**
   - Acesse [Google Drive](https://drive.google.com)
   - Clique em "Novo" > "Planilha"
   - Nomeie como "PRIPEL - Gestão"

2. **Configure o Google Apps Script**
   - Acesse Extensões > Apps Script
   - Cole o código de `apps-script-code.gs`
   - Clique em Salvar

3. **Implante como Aplicação Web**
   - Clique em "Implantar" > "Novo Implantação"
   - Selecione "Aplicação Web"
   - Copie a URL de implantação

4. **Configure a aplicação web**
   - Acesse a aplicação PRIPEL - Gestão
   - Vá para Configurações > Geral
   - Cole a URL do Apps Script

5. **Crie sua primeira conta**
   - Clique em "Cadastrar"
   - Preencha login e senha
   - Pronto! Você está dentro

Para instruções detalhadas, consulte [INSTALACAO.md](./INSTALACAO.md)

## 📖 Guia de Uso

### Dashboard
O painel principal exibe 6 botões 3D para acessar os módulos principais:
- **Precificação**: Gerenciar produtos e preços
- **Estoque**: Controlar quantidade de itens
- **Financeiro**: Registrar transações
- **Relatórios**: Visualizar análises
- **Suporte**: Abrir Ordens de Serviço
- **Configurações**: Personalizar o aplicativo

### Precificação
1. Clique em "Novo Produto"
2. Preencha: Nome, Custo, Margem (%)
3. O preço final é calculado automaticamente
4. Clique em "Salvar"

### Estoque
1. Clique em "Novo Item"
2. Preencha: Produto, Quantidade, Mínimo, Máximo, Localização
3. O sistema alerta quando estoque está crítico
4. Clique em "Salvar"

### Financeiro
1. Clique em "Nova Transação"
2. Preencha: Data, Tipo (Entrada/Saída), Descrição, Valor, Categoria
3. O saldo é atualizado automaticamente
4. Clique em "Salvar"

### Relatórios
1. Selecione o mês desejado
2. Visualize receitas, despesas e lucro
3. Analise por categoria
4. Veja gráficos de comparação

### Suporte Técnico
1. Clique em "Abrir OS"
2. Selecione o tipo: Suporte, Manutenção ou Melhorias
3. Descreva o problema
4. Clique em "Abrir OS e Enviar WhatsApp"
5. Uma mensagem será enviada para o suporte

### Configurações
- **Geral**: Alterar tema, logo, cor primária e senha
- **Fornecedores**: Cadastrar e gerenciar fornecedores
- **Clientes**: Cadastrar e gerenciar clientes
- **Backup**: Realizar backup manual ou agendar automático

## 🔧 Tecnologias

- **Frontend**: React 19, TypeScript, Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Backend**: Google Apps Script
- **Banco de Dados**: Google Sheets
- **Autenticação**: Login/Senha com hash SHA-256
- **Integração**: WhatsApp Web API

## 📊 Estrutura do Banco de Dados

O aplicativo utiliza 9 sheets no Google Sheets:

| Sheet | Descrição |
|-------|-----------|
| credencial | Dados de login dos usuários |
| precificacao | Produtos e preços |
| estoque | Controle de inventário |
| financeiro | Transações financeiras |
| relatorio_financeiro | Dados consolidados |
| suporte | Histórico de Ordens de Serviço |
| fornecedores | Cadastro de fornecedores |
| clientes | Cadastro de clientes |
| configuracoes | Configurações do aplicativo |

## 🔐 Segurança

- Senhas armazenadas com hash SHA-256
- Cada usuário tem sua própria conta
- Sessão mantida no navegador local
- Dados armazenados no Google Drive (seguro e confiável)
- Sem exposição de dados sensíveis

## 📱 Responsividade

O aplicativo é totalmente responsivo:
- **Desktop**: Layout completo com sidebar
- **Tablet**: Menu colapsável
- **Mobile**: Interface otimizada com menu hamburger

## 🤝 Integração WhatsApp

Ao abrir uma Ordem de Serviço, uma mensagem é automaticamente enviada para:
- **Número**: 11 98107-1822
- **Formato**: OS #XXX | Tipo | Descrição

## 💾 Backup

### Automático
- Executado toda segunda-feira à meia-noite
- Cria cópia da planilha com timestamp

### Manual
- Acesse Configurações > Backup
- Clique em "Fazer Backup Agora"

## 📋 Checklist de Instalação

- [ ] Criar planilha no Google Drive
- [ ] Copiar código do Apps Script
- [ ] Implantar como Aplicação Web
- [ ] Copiar URL de implantação
- [ ] Configurar na aplicação web
- [ ] Criar primeira conta
- [ ] Testar funcionalidades
- [ ] Cadastrar produtos
- [ ] Configurar estoque
- [ ] Personalizar tema

## 🐛 Troubleshooting

### Erro: "URL do Apps Script não configurada"
**Solução**: Verifique se você copiou corretamente a URL de implantação e se o Apps Script foi implantado como "Aplicação Web".

### Erro: "Autorização negada"
**Solução**: Autorize o acesso ao Apps Script quando solicitado. Verifique se sua conta Google tem permissão para acessar a planilha.

### Dados não aparecem
**Solução**: Atualize a página (F5). Verifique se o Apps Script foi executado com sucesso e se as sheets foram criadas.

### WhatsApp não recebe mensagens
**Solução**: Verifique se o número está correto. Certifique-se de que o navegador permite abrir novas abas.

## 📞 Suporte

Para dúvidas ou problemas:
1. Abra uma OS no aplicativo
2. Descreva o problema
3. Uma mensagem será enviada para o WhatsApp do suporte

## 📄 Documentação

- [Guia de Instalação](./INSTALACAO.md)
- [Arquitetura do Sistema](./ARQUITETURA.md)
- [Código Google Apps Script](./apps-script-code.gs)

## 📝 Versão

- **Versão**: 1.0.0
- **Última atualização**: Janeiro 2024
- **Status**: Pronto para produção

## 📄 Licença

MIT License - Veja LICENSE para detalhes

## 🎨 Design

O aplicativo utiliza um design moderno com:
- Paleta de cores vibrante
- Botões 3D interativos
- Ícones intuitivos (Lucide React)
- Animações suaves
- Interface limpa e organizada

## 🚀 Próximos Passos

1. Customize a logo no menu de configurações
2. Cadastre seus produtos na precificação
3. Configure seu estoque
4. Registre suas transações financeiras
5. Convide outros usuários criando novas contas

## 💡 Dicas

- Use a função de backup regularmente
- Mantenha os dados de estoque atualizados
- Revise os relatórios mensalmente
- Configure alertas de estoque crítico
- Organize seus clientes e fornecedores

## 🙏 Agradecimentos

Desenvolvido com ❤️ para pequenas e médias empresas.

---

**PRIPEL - Gestão** © 2024. Todos os direitos reservados.

Para mais informações, visite [www.pripel.com.br](https://www.pripel.com.br)
