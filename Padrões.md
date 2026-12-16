## Git Flow

O projeto utiliza a branch `dev` como branch principal e única branch protegida. O trabalho é orientado por issues do board do projeto

```
dev ──────────────────────────────────────────────────────▶ (branch principal)
  │
  ├── 222-refactor-reformulacao-do-fluxo-de-login ─── PR ── review ── merge em dev
  ├── 45-feat-cadastro-de-alunos ─────────────────── PR ── review ── merge em dev
  ├── 130-fix-corrigir-chamada-duplicada ─────────── PR ── review ── merge em dev
  └── 98-docs-atualizar-readme ───────────────────── PR ── review ── merge em dev
```

### Branches

| Branch | Finalidade | Protegida? |
|--------|------------|------------|
| `dev` | Branch principal (default), base de todo o desenvolvimento | Sim — somente via PR revisado |
| `{numero}-feat-*` | Novas funcionalidades | Não |
| `{numero}-fix-*` | Correções de bugs | Não |
| `{numero}-docs-*` | Alterações de documentação | Não |
| `{numero}-refactor-*` | Refatorações sem mudança de comportamento | Não |

> O nome da branch é gerado automaticamente pelo GitHub ao clicar em **"Create a branch"** na seção **Development** da issue (menu lateral direito). Isso vincula a branch à issue automaticamente.


### Fluxo de Trabalho

#### 1. Pegar a issue

1. Escolher uma issue na coluna **Ready** do [board](https://github.com/orgs/IFPBEsp/projects/14).
2. No menu lateral direito da issue:
   - **Assignees** — assinar a issue para si.
   - **Estimate** — preencher com o número de dias estimado para conclusão.
   - **Start date** — preencher com a data de início do trabalho.
3. Na seção **Development** (menu lateral direito), clicar em **"Create a branch"** — o GitHub gera a branch a partir de `dev` com nome no formato `{numero}-{tipo}-{descricao}` e vincula automaticamente.
4. Mover o card da issue de **Ready** para **In Progress** no board.
5. Fazer checkout da branch localmente:
   ```bash
   git fetch origin
   git checkout 222-refactor-reformulacao-do-fluxo-de-login
   ```

#### 2. Desenvolver

6. Realizar os commits seguindo o padrão de [Conventional Commits](#-conventional-commits).

#### 3. Solicitar revisão

7. Ao concluir, abrir um **Pull Request** para `dev`.
8. Na aba do PR, adicionar o **PO** e o **Scrum Master** como **Reviewers**.
9. Mover o card da issue de **In Progress** para **Code Review** no board.
10. Enviar o link do PR no **canal de Pull Requests** do produto Gestão Escolar no Discord, marcando o PO e o Scrum Master.

#### 4. Revisão

11. **Se aprovado** — o revisor realiza o merge em `dev` e move o card para **Weekly Review**.
12. **Se alterações forem solicitadas** — o revisor move o card para **Changes Requested** e comunica via Discord ou WhatsApp. O dev corrige e volta ao passo 7.

#### 5. Finalização

13. Na **reunião semanal** do time, as issues em **Weekly Review** são apresentadas ao grupo para visibilidade do que mudou no projeto durante a semana.
14. Após a apresentação, o card é movido para **Done**.

### Regras

1. **Nunca** faça commit diretamente em `dev`.
2. Cada issue do board deve ter **sua própria branch**, criada via GitHub para manter o vínculo.
3. O autor do PR **não pode** aprovar e mergear seu próprio código.
4. O merge só é feito após **revisão e aprovação** por PO ou Scrum Master.
5. Sempre **assinar a issue** e preencher **Estimate** e **Start date** antes de começar a trabalhar.
6. Sempre **comunicar via Discord** ao abrir um PR.

---

## Style Guide

### Geral

- **Idioma do código**: Inglês para nomes de variáveis, funções e classes. Português para commits, textos de interface, comentários de regra de negócio e documentação.
- **Indentação**: 2 espaços (frontend), 4 espaços (backend Java).
- **Ponto e vírgula**: Obrigatório em Java; padrão do Prettier no TypeScript.
- **Aspas**: Simples no frontend (configurado via Prettier), duplas no Java.

### Frontend (TypeScript / Next.js)

| Regra | Exemplo |
|-------|---------|
| Componentes em **PascalCase** | `AlunoCard.tsx`, `TurmaList.tsx` |
| Funções e variáveis em **camelCase** | `fetchAlunos`, `isLoading` |
| Tipos e interfaces em **PascalCase** | `AlunoResponse`, `TurmaFormData` |
| Arquivos de página: `page.tsx` | `app/admin/alunos/page.tsx` |
| Alias de importação com `@/` | `import { api } from '@/services/api'` |
| Estilização com **Tailwind CSS** | Classes utilitárias inline; sem CSS modules |
| Componentes de UI via **shadcn/ui** | Radix primitives + Tailwind; customizações em `components/ui/` |
| Formatação automática | ESLint flat config + Prettier (`.prettierrc`) |

### Backend (Java / Spring Boot)

| Regra | Exemplo |
|-------|---------|
| Classes em **PascalCase** | `AlunoController`, `TurmaService` |
| Métodos e variáveis em **camelCase** | `buscarPorId`, `isAtiva` |
| Constantes em **UPPER_SNAKE_CASE** | `JWT_SECRET`, `JWT_EXPIRATION` |
| Pacotes em **lowercase** | `com.apae.gestao.controller` |
| DTOs separados de entidades | `AlunoDetalhesDTO` vs `Aluno` |
| Validação com Bean Validation | `@Valid` nos controllers, `@NotBlank` nos DTOs |
| Lombok para boilerplate | `@Data`, `@NoArgsConstructor`, `@AllArgsConstructor`, `@Builder` |
| Endpoints REST com substantivos no plural | `/api/alunos`, `/api/turmas` |

### Clean Code

- **Responsabilidade Única**: cada classe/componente faz apenas uma coisa.
- **DRY**: extrair lógica duplicada para serviços/utils.
- **Nomes descritivos**: prefira `listarAlunosAtivosNaTurma` a `getList`.
- **Sem magic numbers**: use constantes nomeadas.
- **Tratamento de erros**: usar o `GlobalExceptionHandler` no backend; `try/catch` e toasts (Sonner) no frontend.

---

## Conventional Commits

Todos os commits devem seguir o padrão [Conventional Commits](https://www.conventionalcommits.org/):

```
tipo: descrição do commit
```

### Tipos

| Tipo | Quando usar | Exemplo |
|------|-------------|---------|
| `feat` | Nova funcionalidade | `feat: adicionando documentação do swagger ao readme` |
| `fix` | Correção de bug | `fix: corrige validação de token expirado` |
| `docs` | Documentação | `docs: atualiza README com diagrama ER` |
| `style` | Formatação (sem mudança de lógica) | `style: aplica prettier no frontend` |
| `refactor` | Refatoração (sem mudança de comportamento) | `refactor: padronizar documentação swagger e respostas de erro` |
| `test` | Testes | `test: adiciona teste unitário para AlunoService` |
| `chore` | Tarefas de manutenção | `chore: atualiza dependências do Spring Boot` |
| `perf` | Melhoria de performance | `perf: otimiza query de listagem de turmas` |
| `ci` | Integração contínua | `ci: adiciona workflow de lint no GitHub Actions` |

### Regras

- Formato: **`tipo: descrição`** (sem escopo entre parênteses).
- Descrição em **português**.
- Primeira letra **minúscula** na descrição.
- Sem ponto final na primeira linha.
- Corpo opcional para explicar o **porquê** da mudança.

### Exemplos completos

```bash
# Simples
git commit -m "feat: adicionando documentação do swagger ao readme"

# Refatoração
git commit -m "refactor: padronizar documentação swagger e respostas de erro"

# Com corpo explicativo
git commit -m "fix: corrige duplicação de registro de presença

Adiciona constraint unique (alunos_id, aulas_id) na tabela presencas
para impedir duplicação quando a chamada é registrada mais de uma vez."
```

---
