# Guia de Contribuição e Padronização — Projeto Cartório

## 1. Objetivo

Este documento estabelece padrões para organização e desenvolvimento do Projeto Cartório, buscando manter o repositório organizado, facilitar a colaboração entre os integrantes e tornar o histórico de alterações mais compreensível.

As orientações abrangem a criação de Issues, branches, commits e Pull Requests (PRs).

## 2. Organização das branches

O projeto utilizará duas branches principais:

- **main:** contém a versão principal e estável do projeto. Será atualizada preferencialmente ao final de cada sprint.
- **dev:** branch de integração e desenvolvimento. Recebe as funcionalidades e correções desenvolvidas pela equipe.

Cada integrante deverá criar uma branch própria para trabalhar em sua tarefa, utilizando a `dev` como base.

### 2.1. Atualizando a branch dev

Antes de iniciar uma nova tarefa, executar:

```bash
git switch dev
git pull --ff-only origin dev
```

O parâmetro `--ff-only` significa *fast-forward only* (somente avanço rápido). Ele permite atualizar a branch local quando não há divergência entre o histórico local e o remoto, evitando a criação automática de commits de merge durante o `pull`.

Caso existam históricos divergentes, o Git interromperá a operação para que a situação seja analisada antes de continuar.

### 2.2. Criando uma branch de trabalho

Após atualizar a `dev`, criar uma branch específica para a tarefa:

```bash
git switch -c tipo/nome-da-tarefa
```

### 2.3. Padrões para nomes de branches

| Prefixo | Utilização | Exemplo |
|---|---|---|
| `feat/` | Nova funcionalidade | `feat/cadastro-usuario` |
| `fix/` | Correção de erros | `fix/validacao-login` |
| `docs/` | Documentação | `docs/guia-contribuicao` |
| `refactor/` | Refatoração de código | `refactor/servico-usuario` |
| `test/` | Criação ou alteração de testes | `test/cadastro-usuario` |
| `chore/` | Manutenção e configurações | `chore/configuracao-projeto` |

**Regras:**
- Utilizar letras minúsculas.
- Separar palavras com hífen.
- Evitar espaços, acentos e caracteres especiais.
- Criar uma branch para cada tarefa ou Issue.
- Não desenvolver diretamente nas branches `main` ou `dev`.

## 3. Criação de Issues

As Issues devem representar tarefas, funcionalidades, correções ou melhorias necessárias no projeto.

### 3.1. Padrão de título

Utilizar títulos objetivos, começando preferencialmente por um verbo no infinitivo.

Exemplos:
- Implementar cadastro de usuários.
- Criar endpoint de consulta de cidades.
- Corrigir validação do formulário de login.
- Documentar configuração do ambiente.

### 3.2. Estrutura da descrição

Sempre que possível, utilizar a seguinte estrutura:

**Objetivo:** explicar o que precisa ser desenvolvido.

**Descrição:** apresentar o contexto e os detalhes da tarefa.

**Critérios de conclusão:**
- [ ] Primeiro requisito atendido.
- [ ] Segundo requisito atendido.
- [ ] Demais requisitos necessários.

**Observações:** incluir informações técnicas, dependências ou referências relevantes.

### 3.3. Organização

- Evitar Issues duplicadas.
- Relacionar tarefas a uma Issue principal quando necessário.
- Utilizar labels para identificar categorias, prioridades ou áreas do projeto.
- Manter as Issues atualizadas conforme o desenvolvimento avança.

## 4. Padronização de commits

Os commits devem apresentar mensagens curtas, objetivas e que indiquem claramente o tipo de alteração realizada.

Será utilizado o padrão **Conventional Commits**:

```text
tipo: descrição da alteração
```

### 4.1. Tipos de commits

| Tipo | Utilização |
|---|---|
| `feat` | Nova funcionalidade |
| `fix` | Correção de erro |
| `docs` | Alteração na documentação |
| `style` | Alterações de formatação sem mudar a lógica |
| `refactor` | Refatoração sem adicionar funcionalidades ou corrigir erros |
| `test` | Criação ou alteração de testes |
| `chore` | Tarefas de manutenção e configuração |

### 4.2. Exemplos

```bash
git commit -m "feat: implementar cadastro de usuarios"
git commit -m "fix: corrigir validacao do formulario"
git commit -m "docs: adicionar guia de contribuicao"
git commit -m "test: adicionar testes de autenticacao"
```

**Boas práticas:**
- Utilizar uma descrição objetiva da alteração.
- Evitar mensagens genéricas como `alterações`, `atualização` ou `ajustes`.
- Cada commit deve representar uma alteração lógica.
- Evitar misturar funcionalidades diferentes no mesmo commit.

## 5. Pull Requests (PRs)

As Pull Requests são utilizadas para integrar as alterações desenvolvidas nas branches de trabalho à branch `dev`.

### 5.1. Destino das PRs

O fluxo padrão será:

```text
feat/nome-da-tarefa
        |
        v
       dev
        |
        v
       main
```

- PRs de funcionalidades e correções devem ter como destino a `dev`.
- A integração da `dev` na `main` deverá ocorrer preferencialmente ao final de cada sprint.
- Não abrir PR de uma funcionalidade diretamente para a `main`, salvo decisão específica da equipe.

### 5.2. Estrutura da PR

**Título:** utilizar uma descrição objetiva da alteração.

**Descrição:**

- **Objetivo:** explicar o que foi realizado.
- **Alterações:** listar as principais modificações.
- **Issue relacionada:** informar o número da Issue correspondente.

Exemplo:

```markdown
## Objetivo
Implementar o cadastro de usuários.

## Alterações
- Criado formulário de cadastro.
- Adicionadas validações dos campos.
- Implementada integração com a API.

## Issue relacionada
Closes #12
```

### 5.3. Boas práticas

- Manter as PRs focadas em uma tarefa ou funcionalidade.
- Evitar PRs muito grandes, com alterações sem relação entre si.
- Conferir os arquivos modificados antes de abrir a PR.
- Aguardar a revisão e aprovação conforme as regras da equipe.
- Corrigir os apontamentos realizados durante a revisão.

## 6. Fluxo de trabalho recomendado

O fluxo padrão para desenvolvimento de uma tarefa será:

1. Criar ou identificar a Issue.
2. Atualizar a branch `dev`.
3. Criar uma branch específica para a tarefa.
4. Desenvolver a funcionalidade ou correção.
5. Verificar as alterações e realizar commits seguindo o padrão definido.
6. Enviar a branch para o GitHub.
7. Abrir uma Pull Request com destino à `dev`.
8. Aguardar revisão e aprovação.
9. Após a aprovação, realizar o merge da PR.

### Comandos de referência

```bash
# Atualizar a dev
git switch dev
git pull --ff-only origin dev

# Criar branch
git switch -c feat/nome-da-tarefa

# Verificar arquivos modificados
git status

# Opção 1: adicionar somente um arquivo específico
git add caminho/do/arquivo

# Opção 2: adicionar vários arquivos específicos
git add arquivo1.ts arquivo2.css arquivo3.tsx

# Opção 3: adicionar todas as alterações do diretório atual
git add .

# Criar commit
git commit -m "feat: implementar funcionalidade"

# Enviar branch ao GitHub
git push -u origin feat/nome-da-tarefa
```

**Atenção:** antes de realizar um commit, execute `git status` para conferir os arquivos modificados. Prefira adicionar arquivos específicos quando não quiser incluir todas as alterações. Utilize `git add .` somente quando tiver revisado e desejar adicionar todas as alterações do diretório atual.

## 7. Considerações finais

A padronização tem como objetivo facilitar o trabalho coletivo, melhorar a organização do histórico do projeto e reduzir problemas durante a integração das alterações.

As orientações poderão ser revisadas e aprimoradas conforme as necessidades da equipe e a evolução do Projeto Cartório.