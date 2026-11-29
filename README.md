# Sport Gym

E-commerce em HTML/CSS/JS, Node.js 22 e SQLite. Layout baseado no Figma: [home](https://www.figma.com/design/3O2jUIM3X2BTUTwsdbeWOe?node-id=1-2) e [produto](https://www.figma.com/design/3O2jUIM3X2BTUTwsdbeWOe?node-id=9-182).

## Rodar
Node.js 22.13+ (SQLite nativo). Execute `npm start` e abra http://localhost:4173. `npm test` executa testes do catálogo e integração. `npm run build` verifica sintaxe. Sem dependências npm externas. Para administração, configure ADMIN_TOKEN aleatório (32+ caracteres) no ambiente do processo e acesse /admin.html. Para carregar arquivo de ambiente local, use `node --env-file=.env server.js`. SQLite exige disco persistente e uma instância única; Dockerfile incluso. Monte volume persistente em /app/data com permissões para o usuário node.

## Fluxo
Home, catálogo, busca, favoritos, carrinho, variantes, galeria, checkout, consulta via código privado, administração de produtos/preço/estoque/publicação, envio/rastreio. O servidor confere preços e estoque agregado, reserva em transação SQLite e prepara Stripe Checkout. Webhook valida HMAC, tolerância de tempo, deduplicação, moeda e total; sessão expirada devolve estoque. Falha incerta de criação fica em revisão: reconcilie no Stripe antes de liberar a reserva. Dados de cartão não são armazenados.

## Demonstração
Por padrão não há cobrança; pedidos de teste não guardam os dados pessoais digitados. Frete demonstrativo R$ 19,90 / 7 dias úteis e estoque inicial de 30 unidades. Banco demo e produção não podem ser compartilhados. As 15 ilustrações originais permanecem. As imagens não exportadas do Figma foram substituídas por 8 SVGs vetoriais locais criados em código, não pelas fotografias originais. Catálogo, preço e variantes são demonstrativos. Sem deploy executado.

## Ativar vendas (não realizado)
Configure STORE_LIVE=true, PUBLIC_URL HTTPS (origem, sem caminho), STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, ADMIN_TOKEN e tabela SHIPPING_PRICE_CENTS / SHIPPING_DAYS no ambiente do servidor. Se definir DB_PATH, aponte a um novo banco. Cadastre /api/stripe/webhook no Stripe para checkout.session.completed, checkout.session.expired e checkout.session.async_payment_succeeded. Comece com Stripe em modo de teste. Publique apenas produtos reais com foto licenciada (adicione arquivos em assets/ e indique caminho no painel), estoque e preço confirmados. O estoque é agregado por produto; variantes com preços/estoques distintos devem ser cadastradas como SKUs separados. Frete usa tabela fixa da loja, não cotação automática da transportadora. Checkout implementado para cartão, sem Pix. Consulta por código privado, sem conta com senha ou envio de e-mail. Notas fiscais, política de devolução/reembolso, antifraude, monitoramento, backups, conciliação de falhas e sincronização de fornecedores exigem validação e implementação operacional. Não considere a loja pronta para receber cobranças reais sem testar o ambiente Stripe e revisar catálogo e políticas.

Os testes são versionados em tests/; execute em Node.js 22 antes de publicar. O painel está disponível em /admin.html, protegido por token configurado no ambiente. O catálogo sem produtos publicados em modo comercial não exibe itens de demonstração.

## Deploy na Vercel

O frontend é exportado por `npm run build:vercel` para `dist/`. O preset é Other (framework null), Node 22, sem servidor Node no entrypoint. O deploy estático permite navegar pelo catálogo e usar favoritos e carrinho local. O checkout e o painel exigem uma API persistente; `server.js` usa SQLite e deve ser hospedado separadamente em uma instância com volume persistente. Até integrar essa API, a Vercel fica em modo de demonstração, sem pagamentos. Não hospedar SQLite no filesystem efêmero de funções serverless.

### Renderização da loja na Vercel
O build gera HTML inicial completo usando o mesmo renderizador compartilhado do navegador (`storefront.js`). A versão estática não aguarda a API SQLite e não publica o painel administrativo. O servidor separado continua oferecendo o painel. A configuração de demonstração mantém o checkout desativado até a integração do backend.
