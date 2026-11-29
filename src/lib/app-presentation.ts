export type AppSlide = {
  kicker: string;
  title: string;
  subtitle: string;
  stages: [string, string, string];
  points: { title: string; text: string }[];
  code: string;
  source: string;
};

/** Educational content only: opening the deck does not run calculation engines. */
export const APP_SLIDES: AppSlide[] = [
  {
    kicker: "BLOCO 01 · PROBLEMA E PÚBLICO · 1 MIN",
    title: "Álgebra abstrata encontra a geometria",
    subtitle: "Problema, público-alvo e a proposta do CalculusLab",
    stages: ["Barreira no Cálculo", "Público de Exatas", "Laboratório no navegador"],
    points: [
      { title: "O problema", text: "Calcular fórmulas no papel nem sempre conecta a álgebra à intuição geométrica — enxergar a reta tangente na curva ou a integral como soma acumulada." },
      { title: "Público-alvo", text: "Estudantes de Computação, Engenharias e Ciências Exatas em Cálculo 1 e 2 que precisam testar hipóteses e conferir exercícios rapidamente." },
      { title: "A solução", text: "Laboratório web direto no navegador: entrada natural (3x, sin(x), x^2), comparação de curvas, limites, tangente móvel e sólidos 2D/3D." },
    ],
    code: "Entrada natural: 3x, sin(x), x^2\nSaída: gráficos 2D/3D, limites, reta tangente e áreas acumuladas",
    source: "Roteiro 7–10 min · Bloco 1 · Funções, Limites, Derivadas e Integrais",
  },
  {
    kicker: "BLOCO 02 · DEMONSTRAÇÃO AO VIVO · 3 MIN",
    title: "Caso prático: f(x) = x³ − 3x",
    subtitle: "Uma única função percorrendo Funções, Derivadas e Integrais",
    stages: ["Funções e Tabela (/)", "Derivadas (/derivadas)", "Integrais (/integrais)"],
    points: [
      { title: "Funções e tabela", text: "Plotar x^3 - 3x com zoom/pan. Na Tabela de Valores: busca direta (x = 2 → f(2) = 2) e inversa (f(x) = 0 → −√3, 0 e √3)." },
      { title: "Derivadas e tangente", text: "Derivada simbólica f′(x) = 3x² − 3. Em x₀ = 2, a reta tangente verde toca (2, 2) com inclinação m = 9 e equação y = 9x − 16." },
      { title: "Integrais e 3D", text: "Definir a = 0 até b = 2, destacar a área sob a curva via Regra de Simpson e girar o Sólido de Revolução 3D." },
    ],
    code: "f(x) = x³ - 3x  |  f(2) = 2  |  f′(x) = 3x² - 3  |  y = 9x - 16\nPlano B: manter 4 prints em alta resolução ou vídeo curto de 30s",
    source: "Bloco 2 · Demonstração ao vivo · Funções · Derivadas · Integrais",
  },
  {
    kicker: "BLOCO 03A · ALGORITMOS · REGRA DE SIMPSON",
    title: "Cálculo numérico de área (Simpson)",
    subtitle: "Entradas, variáveis, condicional de paridade e laço de repetição",
    stages: ["Entradas (f, a, b, n)", "Laço com pesos 4 e 2", "Saída (s · h) / 3"],
    points: [
      { title: "Entradas e variáveis", text: "Recebe a função f, extremos a e b e n = 2000 partições. h guarda a largura (b − a) / n e s acumula a soma ponderada." },
      { title: "Condicional", text: "if (n % 2) n++ garante que n seja par, requisito matemático dos polinômios interpoladores da Regra de Simpson." },
      { title: "Laço e saída", text: "O for percorre de 1 a n − 1 com peso ternário (i % 2 ? 4 : 2) e retorna (s * h) / 3 com precisão de até 6 casas decimais." },
    ],
    code: "if (n % 2) n++; const h = (b - a) / n; let s = f(a) + f(b);\nfor (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);\nreturn (s * h) / 3;",
    source: "Bloco 3 (3–4 min) · src/lib/calc.ts · integrate(f, a, b, n = 2000)",
  },
  {
    kicker: "BLOCO 03B · ALGORITMOS · DERIVAÇÃO NUMÉRICA",
    title: "Derivação com detecção de quinas",
    subtitle: "Duas escalas laterais e decisão para bloquear tangentes falsas",
    stages: ["Domínio finito", "Laterais em h e h/2", "Filtro de bicos → média"],
    points: [
      { title: "Verificação inicial", text: "Avalia y = f(x) e, se !Number.isFinite(y), retorna NaN para descartar pontos fora do domínio antes de aproximar." },
      { title: "Duas escalas", text: "Calcula derivadas laterais esquerda e direita em h = 1e-5 e em h/2, comparando a diferença gap contra halfGap." },
      { title: "Condicional de segurança", text: "Em curvas suaves, a diferença cai pela metade. Em bicos como |x| em 0, ela não encolhe: retorna NaN em vez de tangente falsa." },
    ],
    code: "const gap = Math.abs(left - right), halfGap = Math.abs(halfLeft - halfRight);\nif (halfGap > 1e-4 * scale && halfGap > gap * 0.8) return NaN;\nreturn (halfLeft + halfRight) / 2;",
    source: "Bloco 3 (3–4 min) · src/lib/calc.ts · derivative(f, x, h = 1e-5)",
  },
  {
    kicker: "BLOCO 03C · ALGORITMOS · ESTRUTURAS DE DADOS",
    title: "Vetores e amostragem do gráfico",
    subtitle: "Como arrays de pontos e quebras com null evitam linhas falsas",
    stages: ["Vetor de pontos X", "Mapeamento { x, y }", "Quebra com null"],
    points: [
      { title: "Vetores (arrays)", text: "O gráfico não é uma linha contínua mágica: o sistema gera um vetor de 600 pontos linearmente espaçados no eixo X." },
      { title: "Mapeamento { x, y }", text: "Cada coordenada x é aplicada em f(x) para montar um vetor de objetos { x, y } entregue ao renderizador gráfico." },
      { title: "Tratamento de assíntotas", text: "Em descontinuidades infinitas como tan(x) em π/2, o algoritmo insere null para quebrar o traço e evitar ligar +∞ a −∞." },
    ],
    code: "x[0..599] → { x, y: f(x) }\ntan(x) em π/2 → null  (quebra a linha em vez de traçar reta vertical)",
    source: "Bloco 3 (3–4 min) · src/lib/plot-sampling.ts · src/lib/limits.ts",
  },
  {
    kicker: "BLOCO 04 · USO DE IA E METODOLOGIA · 1 A 2 MIN",
    title: "Uso transparente de IA e trabalho do grupo",
    subtitle: "Aceleração da interface com Lovable e rigor matemático revisado",
    stages: ["Base acelerada (IA)", "Refino do grupo", "Validação e domínio"],
    points: [
      { title: "Papel da IA (Lovable)", text: "Acelerou o boilerplate e a casca visual em React, componentes com Tailwind/Radix UI e a estrutura inicial das rotas." },
      { title: "Onde o grupo atuou", text: "Ajustou tolerâncias numéricas, detecção de quinas, assíntotas verticais e normalização de entrada para aceitar 3x sem erro." },
      { title: "Testes e domínio", text: "Suíte unitária em Vitest comparada a gabaritos de Guidorizzi e Stewart, com domínio completo de cada laço e condicional." },
    ],
    code: "IA: boilerplate, UI React e rotas\nGrupo: rigor matemático, saneamento de entrada e testes com Vitest",
    source: "Bloco 4 · Transparência metodológica · Guidorizzi · Stewart · Vitest",
  },
  {
    kicker: "BLOCO 05 · TESTES, LIMITAÇÕES E PRÓXIMOS PASSOS · 1 MIN",
    title: "Resultados, limitações e evolução",
    subtitle: "Precisão validada, casos patológicos e créditos da equipe",
    stages: ["Onde funciona bem", "Limitação mapeada", "Próximos passos"],
    points: [
      { title: "Onde funciona bem", text: "Polinômios, trigonométricas regulares, exponenciais e logaritmos no domínio real; Simpson entrega erro menor que 10⁻⁵ em milissegundos." },
      { title: "Limitação encontrada", text: "Oscilações infinitas como sin(1/x) perto de 0 desafiam amostragens finitas; uma condicional detecta o padrão e avisa que o limite oscila." },
      { title: "Próximos passos", text: "Séries de Taylor/Maclaurin com slider de grau n, integrais duplas com volume 3D e exportação de caderno de exercícios em PDF." },
    ],
    code: "UniCatólica do RN · AP2 de Cálculo Diferencial e Integral\nProfas.: Flaviana M. S. Amorim e Luana D. P. E. Casado\nAlunos: Elder B. S. Terceiro, Nathan E. S. de Paiva e Erick E. O. Araujo",
    source: "Bloco 5 · Conclusão e Créditos · CalculusLab",
  },
];

export function presentationSlide(value: unknown): number | undefined {
  const number = Number(value);
  return Number.isInteger(number) && number >= 1 && number <= APP_SLIDES.length ? number : undefined;
}

export function movePresentationSlide(current: number, delta: number): number {
  return Math.max(1, Math.min(APP_SLIDES.length, current + delta));
}