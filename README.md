# Tour of Heroes

CRUD de heróis em Angular 14 com Angular Material, feito a partir do tutorial oficial "Tour of Heroes" do Angular e estendido com módulos por funcionalidade, interceptors HTTP e um backend simulado com json-server.

![Angular](https://img.shields.io/badge/Angular-14-DD0031?logo=angular&logoColor=white)
![Angular Material](https://img.shields.io/badge/Angular%20Material-13-3F51B5?logo=angular&logoColor=white)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green)

> Contexto: projeto de estudo feito em janeiro de 2023 seguindo o tutorial [Tour of Heroes](https://angular.io/tutorial) do Angular, reorganizado em uma arquitetura modular durante um curso. Mantido como registro de aprendizado.

## Sobre

O ponto de partida é o tutorial oficial do Angular: uma lista de heróis com painel, busca, detalhe, criação, edição e exclusão. Sobre essa base, o projeto foi reestruturado com práticas usadas em aplicações maiores:

- **Módulos por funcionalidade** (`core`, `shared`, `auth`, `dashboard`, `heroes`) com *lazy loading* nas rotas de painel e heróis.
- **Interceptors HTTP**: um envia o cabeçalho `Authorization` com o token salvo no `localStorage`, outro controla o indicador de carregamento enquanto há requisições ativas e um terceiro transforma erros HTTP em mensagens na tela.
- **Backend simulado** com json-server (`src/mocks/db.json`), acessado em desenvolvimento pelo proxy `/api` do Angular CLI, com atraso de 500 ms para tornar o loading visível.
- **Formulários reativos** e componentes do Angular Material (toolbar, tabela, cards, autocomplete, menu, tooltips) com layout via `@angular/flex-layout`.

O login é apenas uma simulação de estudo: não existe validação no servidor. A senha digitada é guardada como "token" no `localStorage` e enviada no cabeçalho das requisições.

## Funcionalidades

- Painel com os heróis cadastrados e atalho para o detalhe
- Busca de heróis por nome com autocomplete (com `debounceTime` e `switchMap`)
- Listagem em tabela com exclusão
- Criação e edição de herói em formulário reativo com validação
- Página 404 para rotas inexistentes
- Login simulado, menu de usuário e logout
- Painel de mensagens com o histórico das operações e dos erros HTTP
- Indicador global de carregamento

## Demonstração

| Login | Painel |
|---|---|
| ![Tela de login](docs/screenshots/01-login.png) | ![Painel com os heróis](docs/screenshots/02-dashboard.png) |

| Busca com autocomplete | Lista de heróis |
|---|---|
| ![Busca de heróis](docs/screenshots/03-busca.png) | ![Tabela de heróis](docs/screenshots/04-herois.png) |

![Edição de herói](docs/screenshots/05-detalhe.png)

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Framework | Angular 14, TypeScript 4.7, RxJS 7 |
| Interface | Angular Material 13, Angular Flex Layout, SCSS |
| Backend simulado | json-server 0.17 |
| Testes | Karma + Jasmine (specs geradas pelo CLI) |

## Estrutura do projeto

```
src/
├── app/
│   ├── core/          # toolbar, loading, mensagens, 404, interceptors, serviços e modelos
│   ├── shared/        # componente de busca de heróis
│   ├── auth/          # login e AuthService
│   ├── dashboard/     # painel (lazy loading)
│   └── heroes/        # lista e detalhe/edição (lazy loading)
├── mocks/
│   ├── db.json        # dados do json-server
│   └── routes.json    # reescrita de rotas /api/* e busca por nome
└── proxy.conf.json    # /api -> http://localhost:3000
```

## Como executar

### Pré-requisitos

- Node.js 16 a 22 e npm

### Instalação

```bash
git clone https://github.com/EduardoLazaroo/tour-of-heroes.git
cd tour-of-heroes
npm ci
```

### Rodando

Em dois terminais:

```bash
npm run backend    # json-server em http://localhost:3000
npm start          # app em http://localhost:4200
```

Entre pela tela de login com qualquer senha de 5 caracteres ou mais (o e-mail vem preenchido). As alterações feitas na interface são gravadas em `src/mocks/db.json`.

### Build

```bash
npm run build      # saída em dist/
```

O ambiente de produção (`src/environments/environment.prod.ts`) aponta para a API remota usada no curso, que não está mais no ar. Para publicar, troque `baseUrl` pelo endereço de uma API compatível.

## Autor

**Eduardo Lázaro** — [GitHub](https://github.com/EduardoLazaroo) · [LinkedIn](https://www.linkedin.com/in/eduardo-lazaro666/)

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE).
