# Conecta Periferia

**Uma vitrine de serviços de beleza para quem trabalha nas periferias do Rio de Janeiro.** Projeto desenvolvido no InovaHack Rio.

[Acessar a plataforma](https://periferia-servicos-perto.lovable.app) · [Ver o pitch em PDF](./Conecta-Periferia-Pitch.pdf) · [Rodar a demonstração](#como-rodar-a-demonstração)

## Como chegar à próxima cliente?

Dandara é trancista no Complexo do Alemão. Uma cliente desmarcou e ela divulgou o horário livre no status do WhatsApp. A duas ruas dali, uma nova moradora procura alguém que faça box braids. Como ela vai encontrar Dandara se ainda não conhece ninguém no bairro?

Dandara é uma personagem da demonstração. A história ilustra o problema que motivou o projeto. Quando a reputação de uma profissional circula apenas entre quem já conhece seu trabalho, até clientes que moram perto podem deixar de encontrá-la.

O Conecta Periferia dá às profissionais um lugar para mostrar o portfólio, reunir avaliações e receber pedidos de orçamento. Nosso foco inicial são mulheres negras que empreendem na beleza. Queremos fortalecer a Economia Negra e ampliar a circulação de renda nos próprios bairros.

[![Apresentação do Conecta Periferia com telas da plataforma e QR code de acesso](./Conecta-Periferia-Slide.png)](https://periferia-servicos-perto.lovable.app)

## Explore a plataforma

| Área | O que você pode fazer |
| --- | --- |
| [Serviços](https://periferia-servicos-perto.lovable.app/) | Buscar por profissão, filtrar por bairro e abrir perfis com avaliações e contato pelo WhatsApp, quando disponível. |
| [Feed](https://periferia-servicos-perto.lovable.app/feed) | Descobrir profissionais pelas fotos dos trabalhos publicados. |
| [Comunidade](https://periferia-servicos-perto.lovable.app/comunidade) | Acompanhar conversas sobre atendimento, preços e parcerias locais. |
| [Educação](https://periferia-servicos-perto.lovable.app/educacao) | Ler o resumo de cada curso e assistir à introdução, quando disponível, antes de acessar o site da instituição. |

### Como funciona o “Perto de mim”

Ao ativar a opção, você pode autorizar o navegador a usar sua localização. O app calcula a distância no dispositivo usando pontos de referência dos bairros do Rio. A ordem é aproximada e não indica a distância até a porta do salão. Se preferir, escolha o bairro manualmente.

### Como queremos medir o impacto

A pergunta central do piloto é **quantas profissionais conquistaram uma cliente nova pela plataforma?** A meta proposta é que, em quatro semanas, pelo menos 8 de 20 participantes confirmem um primeiro atendimento a uma nova cliente. Esse resultado ainda precisa ser validado em campo.

## Como rodar a demonstração

Com Git, Node.js 22.12 ou superior da série 22 e npm instalados, execute no terminal:

```bash
git clone https://github.com/dvsalvaya/InovaHack.git
cd InovaHack
npm install
npm run demo
```

Abra [http://127.0.0.1:5173](http://127.0.0.1:5173). Para testar o fluxo principal, procure por **tranças**, abra um perfil e consulte as avaliações.

O modo de demonstração funciona sem credenciais do Supabase. Ele usa dados fictícios, não cria sessões e não grava publicações no banco. Os anúncios ilustram espaços comerciais e não representam patrocínios confirmados.

> O nome **Confia** ainda aparece em partes da interface local e em documentos da primeira versão do projeto.

## Desenvolvimento com Supabase

Para testar autenticação, uploads e gravação de dados, use um projeto Supabase com o esquema, as políticas de acesso e os buckets de armazenamento da aplicação já configurados. O projeto original é gerenciado pelo Lovable.

1. Copie [`.env.example`](./.env.example) para `.env.local` e preencha as variáveis públicas `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` e `VITE_SUPABASE_PROJECT_ID`.
2. Configure `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` e `SUPABASE_SERVICE_ROLE_KEY` no ambiente do servidor. Mantenha a chave de serviço exclusivamente no servidor, sem o prefixo `VITE_`.
3. Execute `npm run dev` e abra o endereço exibido no terminal.

### Comandos

| Comando | Finalidade |
| --- | --- |
| `npm test` | Executa os testes com Vitest. |
| `npm run test:watch` | Repete os testes durante o desenvolvimento. |
| `npm run lint` | Analisa o código com ESLint. |
| `npm run build` | Gera a versão de produção. |
| `npm run preview` | Visualiza a versão gerada localmente. |

### Onde encontrar o código

- [Rotas e telas](./src/routes) — React 19, TypeScript, TanStack Start e TanStack Router.
- [Componentes](./src/components) — interface construída com Tailwind CSS e Radix UI.
- [Regras da aplicação](./src/lib) — filtros, consultas com TanStack Query, validações e dados de demonstração.
- [Localização](./src/hooks/use-nearby.ts) — acesso à geolocalização do navegador e tratamento de permissões.
- [Integração com Supabase](./src/integrations/supabase) — clientes do navegador e do servidor.

Antes de contribuir, consulte as [orientações do projeto](./AGENTS.md) sobre arquivos gerados e alterações no banco de dados.
