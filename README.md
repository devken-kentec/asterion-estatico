# Asterion — Front-end

Aplicação de gestão financeira desenvolvida em Angular 19. A interface organiza períodos, descrições de receitas e despesas e seus lançamentos financeiros. O front-end consome uma API HTTP externa; não contém o servidor nem o banco de dados.

## Requisitos

- Node.js e npm compatíveis com Angular CLI 19.
- API Asterion em execução para carregar e salvar dados. No ambiente atual, a URL configurada é `http://localhost:8080`.

## Instalação e execução

Na raiz do repositório:

```bash
npm install
npm start
```

A aplicação de desenvolvimento fica disponível em [http://localhost:4200](http://localhost:4200).

## Comandos disponíveis

| Comando | Descrição |
| --- | --- |
| `npm start` | Inicia o servidor Angular de desenvolvimento. |
| `npm run build` | Gera a aplicação de produção em `dist/asterion`. |
| `npm run watch` | Recompila continuamente com configuração de desenvolvimento. |
| `npm test` | Inicia os testes configurados com Angular CLI, Karma e Jasmine. |

O projeto ainda não possui arquivos de teste `*.spec.ts`. O build de produção aplica os limites definidos em `angular.json`: aviso acima de 500 kB para o pacote inicial e erro acima de 1 MB; para estilos de componentes, aviso acima de 4 kB e erro acima de 8 kB.

## Funcionalidades e rotas

As rotas são definidas em `src/app/app.routes.ts` e carregam os módulos sob demanda.

| Rota | Função |
| --- | --- |
| `/home` | Página inicial. |
| `/login` | Tela de login. |
| `/periodo` | Lista períodos; `new` cria e `editar/:id` edita. |
| `/receita` | Lista descrições de receitas; `new` cria e `editar/:id` edita. |
| `/despesa` | Lista descrições de despesas; `new` cria e `editar/:id` edita. |
| `/movfin` | Lista lançamentos de receitas. `rec` abre o formulário de lançamento. |
| `/movfindesp` | Lista lançamentos de despesas. `desp` abre o formulário de lançamento. |

As listas de períodos, receitas e despesas oferecem edição e inativação com confirmação. As listas de lançamentos exibem os registros da respectiva natureza e permitem busca por intervalo de datas.

## Organização do código

```text
src/
├── app/
│   ├── app.component.*       # Layout, navegação principal e menu
│   ├── app.config.ts         # Provedores do Angular, rotas, HTTP e notificações
│   ├── app.routes.ts         # Rotas principais
│   ├── domain/               # Interfaces dos dados de domínio
│   └── modulos/              # Funcionalidades agrupadas por domínio
├── environments/            # URL da API e configuração do ambiente
├── shared/                   # Serviços reutilizados, combos e notificações
├── styles.css                # Estilos globais
└── main.ts                   # Inicialização da aplicação
public/                       # Imagens e outros arquivos estáticos
```

Cada módulo mantém suas rotas, componentes e serviços próximos. Os componentes usam a arquitetura standalone do Angular e os formulários usam Reactive Forms ou `FormsModule`, conforme a funcionalidade.

## Comunicação com a API

A URL base está em `src/environments/environments.ts`, na propriedade `api`. Os serviços acrescentam o caminho `/asterion/api/v1` e os endpoints específicos. Para apontar para outro servidor, altere essa configuração local de acordo com o ambiente desejado.

| Recurso | Endpoints usados pelo front-end |
| --- | --- |
| Períodos | `GET /periodo/todosPeriodo`, `GET /periodo/editarPeriodo/{id}`, `POST /periodo`, `PUT /periodo`, `DELETE /periodo/inativarPeriodo/{id}` |
| Descrições de receita | `GET /descricaoReceita/receitaAtiva`, `DELETE /descricaoReceita/inativarReceita/{id}` |
| Descrições de despesa | `GET /descricaoDespesa/despesaAtiva`, `DELETE /descricaoDespesa/inativarDespesa/{id}` |
| Lançamentos de receita | `GET /movimentoFinanceiro/listaReceita`, `POST /movimentoFinanceiro/receita`, `PUT /movimentoFinanceiro/receita`, `GET /movimentoFinanceiro/buscarReceita` |
| Lançamentos de despesa | `GET /movimentoFinanceiro/listaDespesa`, `POST /movimentoFinanceiro/despesa`, `PUT /movimentoFinanceiro/despesa`, `GET /movimentoFinanceiro/buscarDespesa` |
| Dados compartilhados | Período vigente, descrições ativas de receita/despesa e carteiras, via `SharedService` |

Os caminhos da tabela são relativos ao prefixo `/asterion/api/v1`, exceto autenticação (`/auth/v1/config`). A API deve permitir chamadas do endereço do front-end (CORS). A configuração de ambiente do Angular é distribuída ao navegador; não armazene segredos nela.

## Estilos e arquivos estáticos

Use `src/styles.css` para estilos globais e o CSS do componente para estilos específicos. Arquivos estáticos devem ficar em `public/` e podem ser referenciados a partir da raiz pública, por exemplo `imagens/asterion_logo.jpeg`.

## Convenções para contribuir

- Mantenha a organização por funcionalidade em `src/app/modulos/`.
- Use nomes de arquivos em kebab-case, classes e tipos em PascalCase e membros em camelCase.
- Preserve os padrões Angular e TypeScript existentes e mantenha interfaces de domínio em `src/app/domain/`.
- Ao incluir uma tela, configure a rota do módulo e, quando necessário, acrescente o atalho correspondente na navegação.
- Adicione testes Jasmine próximos ao código como arquivos `*.spec.ts` quando implementar comportamento novo.
