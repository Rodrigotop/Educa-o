# EducaMais

Plataforma de estudos: frontend em HTML, CSS e JS puro; backend em Node.js, Express e MySQL.

## Pastas
- `public/`: site (única pasta servida ao navegador)
- `server/`: API, sessões e permissões
- `sql/`: tabelas e usuário limitado do banco
- `scripts/`: carga do conteúdo inicial e criação do master

## Permissões (checadas no servidor)
| Ação | master | aluno | aluno liberado |
|---|---|---|---|
| Ver lista de tópicos e assistir videoaulas | sim | sim | sim |
| Resumo, macetes, status, notas e prints próprios | sim | não | sim |
| Anexar/remover videoaulas, criar/editar matérias e tópicos | sim | não | não |
| Usuários, hierarquia, configurações e auditoria | sim | não | não |

## Rodar no computador
Precisa de Node 22+ e MySQL 8.
1. `npm install`
2. Crie o banco `educamais` e, como administrador, execute `sql/01_schema.sql` e depois `sql/02_usuario_app.sql` (troque a senha antes).
3. Copie `.env.example` para `.env` e preencha.
4. `npm run seed`
5. `npm run criar-master` (depois apague `MASTER_SENHA`)
6. `npm run dev` e abra http://localhost:3000

## Publicar no Railway
1. Crie um projeto com um serviço MySQL e outro a partir deste repositório.
2. Com o usuário administrador (root), execute os dois arquivos de `sql/`. No `02`, troque `educamais.*` pelo nome do banco do Railway.
3. No serviço da aplicação, defina: `NODE_ENV=production`, `TRUST_PROXY=1`, `APP_ORIGIN=https://seu-endereco` (sem barra no final) e `DB_*` **com o usuário educamais_app, não o root**.
4. Rode `seed` e `criar-master` uma vez, do seu computador, apontando o `.env` para o banco do Railway (endereço público).

## Rotas
| Rota | Quem |
|---|---|
| `POST /api/cadastro` (cria sempre um aluno), `POST /api/login`, `POST /api/logout`, `GET /api/eu` | todos |
| `GET /api/catalogo`, `GET /api/topicos/:id/videoaulas` | logado |
| `GET /api/topicos/:id/estudo`, `PUT .../status`, `PUT .../nota`, `POST .../prints`, `GET/DELETE /api/prints/:id` | master ou aluno liberado |
| `POST /api/topicos/:id/videoaulas`, `DELETE /api/videoaulas/:id` | master |
| `POST /api/materias`, `PUT /api/materias/:id`, `POST /api/categorias`, `POST /api/topicos`, `PUT /api/topicos/:id` | master |
| `/api/admin/usuarios`, `/api/admin/configuracoes`, `/api/admin/auditoria` | master |
