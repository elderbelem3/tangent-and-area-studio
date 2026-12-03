# CalculusLab — Cálculo 1 e 2
- Elder Belem da Silva Terceiro
- Nathan Emanuel Silva de Paiva
- Erick Emanoel Oliveira Araujo

Laboratório interativo de Cálculo Diferencial e Integral: digite uma função, veja o gráfico, entenda o cálculo por trás do resultado.

**App no ar:** https://tangent-and-area-studio.lovable.app
**Código-fonte:** este repositório


---

## 1. Como usar em 30 segundos

1. Abra o link acima.
2. Escolha uma aba no topo: **Funções**, **Limites**, **Derivadas**, **Integrais**, **Aprenda** ou **Créditos**.
3. Digite uma função no campo `f(x)` (ex.: `x^3 - 3x`) ou clique em um **exemplo oficial**.
4. Ajuste o intervalo e leia o gráfico, a tabela e o painel de resultado.

Não é preciso instalar nada e não há cadastro.

---

## 2. Escrevendo uma função

O campo aceita a sintaxe usual de calculadora, interpretada pelo parser do app:

| Você digita | Significa |
| --- | --- |
| `x^2`, `x^(1/2)` | potência |
| `sqrt(x)`, `cbrt(x)`, `nthRoot(x, 3)` | raiz quadrada, cúbica e de índice escolhido |
| `sin(x)`, `cos(x)`, `tan(x)` | trigonométricas (em radianos) |
| `exp(x)`, `log(x)`, `ln(x)` | exponencial, logaritmo na base 10, logaritmo natural |
| `log(8, 2)` ou `log_2(8)` | logaritmo de 8 na base 2 |
| `abs(x)`, `pi`, `e` | módulo e constantes |
| `infinity` (ou `∞`) | infinito, no ponto do limite e nos extremos do intervalo |
| `f(x, y)` com a variável `y` | superfície para o gráfico 3D |

Atalhos e ajudas no campo de função:

- **Teclado científico** — painel com categorias (Básicas, Trigonométricas, Expoentes/Raízes, Constantes/Limites). Ao clicar, o símbolo entra na posição do cursor, com o cursor já dentro dos parênteses.
- **Blocos estruturados** — expoente, fração, raiz e parênteses com espaços a preencher; navegue com `Tab` ou seta direita.
- **Autocompletar** — sugestões contextuais (`log`, `sin`, `x^`…). Aceite com clique, `Tab` ou `Enter`; feche com `Esc` ou clicando fora.
- **Expoentes** — `x^3`, `x^{10}` e até `x³` são aceitos; expoentes negativos usam parênteses: `x^(-2)`.
- **Até 5 funções** ao mesmo tempo em **Funções** e **Derivadas** (botão "+ Adicionar função"), cada uma com cor própria e remoção individual.

Se a expressão for inválida ou o cálculo não puder ser concluído, o app mostra um aviso amigável em vez de um erro técnico.

---

## 3. As abas de cálculo

### Funções (`/`)
Gráfico 2D de até cinco funções, com zoom e deslocamento (roda do mouse, pinça ou botões), cruz com coordenadas e **Tabela de Valores**. A tabela tem duas modalidades: **Encontrar f(x)** (escolha x e leia f(x)) e **Encontre x** (escolha f(x) = y e o app devolve todos os x, com raízes repetidas indexadas como x₁, x₂, x₃…). Com uma função de duas variáveis, aparece o botão **3D** (Smart Canvas).

### Limites (`/limites`)
Informe `f(x)`, o ponto `c` e a direção (esquerda, direita ou ambos). A tabela de aproximação mostra x se aproximando de c e os valores correspondentes, e o gráfico destaca o ponto do limite. Funciona com `c` no infinito.

### Derivadas (`/derivadas`)
Mostra a **derivada simbólica** formatada (frações, expoentes e raízes desenhados, sem LaTeX cru), o valor em um ponto x₀ escolhido por função, a **reta tangente** no gráfico e a interpretação geométrica da inclinação.

### Integrais (`/integrais`)
Integral **indefinida** (com `+ C`) e **definida** em `[a, b]`, ambas com notação matemática tradicional, área sombreada no gráfico e o sólido de revolução em 3D quando fizer sentido. Integrais impróprias não verificadas são recusadas em vez de devolver um número falso.

### Aprenda (`/aprenda`)
Centro de estudos com teoria, fórmulas, exemplos resolvidos e dicas de sintaxe para Cálculo 1 e 2, com barra lateral de navegação. Inclui a seção **Regras e Propriedades** em quatro pilares (Funções, Limites, Derivadas, Integrais) e botões **Testar no Gráfico** que abrem o exemplo direto na aba correspondente.

### Créditos (`/creditos`)
Título do trabalho, professoras, alunos e a instituição **UniCatólica do RN** com o logotipo.

---

## 4. Modos de visualização

O seletor no cabeçalho (ícone de sol/lua/quadro) alterna:

- **Modo Claro** — fundo claro, visual padrão.
- **Modo Escuro** — cinza escuro sólido, tipografia limpa, sem textura.
- **Modo Quadro Negro** — lousa com moldura de madeira, giz colorido, anotações de máximos, mínimos e raízes.

Camadas adicionais:

- **Luz Negra** (aparece só com o Quadro Negro ativo) — inspeção analítica: marcações neon de raízes, interceptos, pontos críticos, assíntotas, reta tangente e área, além do painel **Resolução Passo a Passo** em cada módulo.
- **Modo Código** — abre um terminal dentro da página com a expressão original, os tokens e a árvore de parsing, as amostras reais x/f(x) usadas pelo gráfico, a derivação passo a passo e o estado do renderizador. O botão **Arquivos** mostra a árvore do projeto, destaca os arquivos responsáveis pela etapa inspecionada e abre o código de cada um. É somente leitura: nada muda nos cálculos.

---

## 5. Ajuda, apresentação e validação

- **Como Usar** (menu com o ícone "?") — **Tour Guiado** com destaque passo a passo sobre cada ferramenta.
- **Como o Código Funciona** (`/como-funciona`) — guia com capítulos sobre cada módulo e a busca; botão **Apresentação do App** abre os slides com navegação por botões, teclado ou gestos.
- **Validação Algorítmica** (`/validacao`) — botão **Executar Bateria de Testes** roda 64 casos com gabaritos analíticos nos quatro pilares e mostra aprovados, divergências, erro e tempo por caso.
- **Rota antiga `/ia`** — redireciona para a aba de Funções; as funcionalidades de IA foram removidas.

---

## 6. Rodando o projeto no computador

Pré-requisitos: Node.js e npm.

```sh
git clone <url-deste-repositório>
cd <nome-do-repositório>
npm install
npm run dev
```

Abra o endereço local que aparece no terminal (algo como `http://localhost:8080`).

Comandos úteis:

```sh
npm run test        # testes automatizados (Vitest)
npm run test:watch  # testes observando alterações
npm run build       # build de produção
npm run preview     # serve o build gerado
npm run lint        # ESLint
npm run format      # Prettier
```

---

## 7. Estrutura do código

```text
src/
  routes/          páginas: index (Funções), limites, derivadas,
                   integrais, aprenda, creditos, como-funciona, validacao
  components/      gráficos, editor de função, tema, tour, terminal, painéis UV
  lib/             motores de cálculo e conteúdo:
                   calc.ts (parser e avaliação), limits.ts, domain.ts,
                   table-roots.ts e inverse.ts (raízes e inversa),
                   plot-sampling.ts e plot-viewport.ts (gráficos e zoom),
                   learn-content.ts e learn-rules.ts (Aprenda),
                   stress-test.ts (gabaritos da validação),
                   code-guide.ts e app-presentation.ts (guia e slides)
  integrations/    cliente do backend (gerado automaticamente)
src/test/          testes unitários por módulo
drizzle/           migrations do banco
```

Regras de arquitetura e decisões técnicas estão em `AGENTS.md`; o histórico de refinamentos, em `roadmap.md`.

---

## 8. Observações

- O app calcula tudo localmente, no navegador; nenhuma conta é necessária.
- O estado digitado em cada aba é preservado ao alternar entre elas, mas é limpo ao recarregar a página.
- Gestos táteis (pinça, deslocamento com o dedo e teclado nativo) foram verificados em emulador de celular; em aparelho físico a experiência pode variar.

---

## 9. Ficha do projeto

**AP2 de Cálculo Diferencial e Integral** — UniCatólica do RN

Professoras: Flaviana Moreira de Souza Amorim · Luana Dantas Pontes Espinola Casado
Alunos: Elder Belem da Silva Terceiro · Nathan Emanuel Silva de Paiva · Erick Emanoel Oliveria Araujo

Construído com [Lovable](https://lovable.dev). Cada alteração feita no editor é enviada a este repositório, e o código é seu: envie mudanças para `main` e elas voltam ao editor.
