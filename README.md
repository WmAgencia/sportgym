# Sport Gym

Frontend inicial da loja Sport Gym, baseado nas telas aprovadas no [Figma](https://www.figma.com/design/3O2jUIM3X2BTUTwsdbeWOe?node-id=1-2) e na [página de produto](https://www.figma.com/design/3O2jUIM3X2BTUTwsdbeWOe?node-id=9-182).

## Rodar

Site estático, sem dependências externas de execução. Com Python 3, rode `npm start` e abra http://localhost:4173. Também pode ser publicado por qualquer hospedagem estática.

`npm test` verifica dados do catálogo e existência dos SVGs. `npm run build` verifica sintaxe JavaScript.

## Entregue

- Home responsiva, departamentos, três vitrines de produtos e campanhas.
- Página de produto reutilizável, quantidade, variantes, abas e produtos relacionados.
- Busca e filtros de categorias, favoritos e carrinho persistidos no navegador.
- Interface de CEP com validação de formato; não inventa cotação.
- 15 ilustrações SVG originais do Figma, armazenadas localmente em assets/.

## Pendências explícitas

As fotografias das campanhas e as quatro fotos do halter não foram exportadas devido ao limite do plano Starter do Figma e à indisponibilidade de download por rede. Os espaços estão reservados e marcados na interface, sem referências a URLs temporárias. As ilustrações de rolo e caneleiras e os ícones SVG também não foram recuperados. Ícones simples de interface usam texto ou CSS provisoriamente. A galeria usa a ilustração original do halter enquanto a foto não estiver disponível.

Para finalizar a fidelidade visual, exportar as fotos dos nós 1:46, 7:356, 9:229, 9:235, 9:236 e 9:237. Salvar as quatro fotos como assets/halter-1.png até assets/halter-4.png, ativar photosReady em catalog.js e preencher os espaços das campanhas em app.js. Exportar rolo (7:318), caneleiras (7:342) e ícones. Inter usa fallback do sistema quando não instalada.

Dados de catálogo e preços são ilustrativos; não há integração de pagamento, estoque, conta, pedidos, avaliações ou frete real. Não é uma loja transacional pronta para operar. Nenhum deploy externo foi iniciado.
