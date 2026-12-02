Exemplo de skill
Salve como .agents/skills/angular-frontend/SKILL.md:

---
name: angular-frontend
description: Desenvolve e mantém o front-end Angular deste projeto, seguindo suas convenções, acessibilidade e critérios de qualidade.
---

# Skill: desenvolvimento front-end Angular

## Antes de implementar

1. Leia as specs do projeto em `specs/`.
2. Consulte `package.json` e a estrutura existente antes de escolher bibliotecas ou criar arquivos.
3. Siga os padrões já usados no código para componentes, rotas, estilos e testes.
4. Se uma regra de produto estiver indefinida, escolha a opção mais simples e registre a decisão.

## Convenções de implementação

- Use componentes standalone e a sintaxe atual do Angular, salvo se o projeto já adotar outro padrão.
- Mantenha componentes pequenos, com responsabilidades claras.
- Separe apresentação, estado e acesso a dados quando isso reduzir o acoplamento.
- Use formulários reativos para formulários com validação.
- Prefira HTML semântico e controles nativos antes de criar controles personalizados.
- Não adicione dependências sem uma necessidade clara.
- Evite lógica de negócio complexa em templates.

## Acessibilidade e experiência

- Garanta navegação por teclado e foco visível.
- Associe rótulos aos campos e forneça mensagens de erro compreensíveis.
- Não use apenas cor para comunicar estados.
- Considere estados de carregamento, vazio e erro nas telas que dependem de dados.
- Verifique o comportamento em telas estreitas.

## Ao concluir uma alteração

- Confira se os critérios de aceite da spec foram atendidos.
- Execute os comandos de verificação definidos pelo projeto, se houver.
- Informe os arquivos alterados, o que mudou e eventuais limitações.


Salve como specs/tarefas.md:

# Aplicação de tarefas

## Objetivo

Permitir que uma pessoa organize tarefas pessoais em uma interface simples,
com suporte a criação, edição, conclusão e remoção.

## Usuário principal

Pessoa que quer consultar rapidamente suas tarefas e acompanhar o que já concluiu.

## Funcionalidades

### F1 — Listar tarefas

- Exibir título, status e data de criação de cada tarefa.
- Mostrar tarefas pendentes e concluídas.
- Se não houver tarefas, exibir uma mensagem de estado vazio.

### F2 — Criar tarefa

- Permitir informar um título obrigatório.
- Rejeitar títulos vazios ou compostos somente por espaços.
- Após salvar, mostrar a nova tarefa na lista.

### F3 — Editar tarefa

- Permitir alterar o título de uma tarefa existente.
- Preservar o status atual ao editar.

### F4 — Concluir tarefa

- Permitir alternar entre pendente e concluída.
- Indicar o estado também por texto ou ícone, não somente por cor.

### F5 — Remover tarefa

- Permitir remover uma tarefa.
- Pedir confirmação antes da remoção.

## Requisitos de interface

- Interface responsiva para celular e desktop.
- Formulários e ações utilizáveis por teclado.
- Campos com rótulos visíveis e mensagens de validação.
- Estados de carregamento e erro, caso os dados venham de uma API.

## Modelo de dados

```ts
interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string; // ISO 8601
}