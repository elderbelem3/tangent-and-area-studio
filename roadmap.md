# Refinamento visual
- [x] Reconhecer pi, π, e, exp(1), expressões simples e infinito nos campos numéricos de Limites, Derivadas e Integrais; rejeitar variáveis desconhecidas, preservar notação científica e bloquear integrais impróprias infinitas sem Simpson; 318 testes e fluxos desktop/mobile verificados.
- [x] Corrigir expansão polinomial, multiplicação implícita e equivalência simbólica das primitivas; 281 testes da suíte e seis regressões adicionais aprovados, oito casos enviados e versões implícitas verificados; navegador confirmou + C, 44/3, demais módulos, tela estreita e 64/64 casos de validação.
- [x] Padronizar Limites e Integrais com o teclado visual de Funções/Derivadas, preservando parâmetros e cálculos; frações, potências, raízes, edição e resultados verificados nas quatro abas, sem overflow mobile; 96 testes aprovados.
- [x] Corrigir visibilidade da ativação do Modo Código: trazer o terminal à tela e indicar o modo ativo no menu; ativação, árvore e desativação verificadas no computador e celular.
- [x] Integrar árvore real no terminal com busca, destaque dos responsáveis por etapa, expansão e inspeção segura; computador, celular, digitação ao vivo e 13 testes verificados. Destaques indicam associação ao fluxo, não rastreamento de instruções.
- [x] Adicionar Validação Algorítmica com 64 gabaritos nos quatro pilares, tolerância absoluta de 10⁻⁴, tempos e divergências; testes e execução desktop/mobile verificados.
- [x] Adicionar apresentação educacional de cinco slides no guia, com navegação, teclado/toque, URL por slide e leitura mobile; testes e navegação verificados.
- [x] Adicionar Modo Código informativo nos quatro módulos com expressão, árvore de parsing, prévia das amostras reais 2D/3D, derivação e estado do renderizador; edição, alternância, celular e 163 testes verificados.
- [x] Remover Tutor, ENADE, Copiloto, chamadas e dependência de IA; tour de 10 passos e guia de 11 capítulos atualizados, seis abas verificadas, link antigo redirecionado e 160 testes aprovados.
- [x] Adicionar página no Como Usar explicando código, abas e funcionalidades; acesso pelo menu, busca, capítulos e leitura mobile verificados.
- [x] Exibir derivadas simbólicas e integrais indefinidas formatadas, com valores de x₀ independentes por função; preservar cálculos definidos e verificar casos do relatório (173 testes e conferência visual; primitivas não verificadas recebem aviso).
- [x] Corrigir domínio e intervalos de monotonia, derivabilidade, limites e integrais apontados no relatório; padronizar fórmulas principais e verificar casos pendentes e preservação dos parâmetros. Integrais impróprias gerais continuam exigindo análise de convergência separada, sem retornar números não verificados.
- [x] Tratar constantes na análise UV e nas regras de derivação sem enumerar raízes ou pontos críticos; verificar testes e interface.
- [x] Ajustar foco nativo, alvos de toque e layout móvel; verificar digitação, teclado científico e gestos 2D (teclado do sistema em aparelhos físicos ainda não verificado).
- [x] Separar explicitamente trechos descontínuos nos dois gráficos 2D e verificar cortes por altura visível e polos racionais.
- [x] Reduzir trabalho do zoom/pan 2D com orçamento de amostras e atualizações por quadro; verificar descontinuidades e desempenho.
- [x] Adicionar autocompletar nos campos das quatro abas; verificar clique, Tab/Enter, Esc e cursor.
- [x] Corrigir descontinuidades e amostragem dinâmica no zoom out dos dois gráficos 2D; verificar funções racionais e raízes contínuas.
- [x] Otimizar carregamento e troca de abas com pré-carregamento, renderização eficiente e preservação de estado; verificar navegação e recursos.
- [x] Atualizar os exemplos oficiais das quatro abas, manter um único exemplo 3D e verificar seleção e cálculos.
- [x] Adicionar zoom/pan compartilhado aos gráficos 2D, ticks adaptativos e cursor preciso; verificar mouse e touch.
- [x] Ampliar tour com atalhos, teclado científico e Aprenda; validar sintaxe e navegação.
- [x] Refinar identidade, navegação e controles compartilhados.
- [x] Harmonizar as seis abas e gráficos sem mudar os cálculos.
- [x] Verificar navegação, teclado matemático, telas estreitas e testes existentes.

# Manual avançado Aprenda
- [x] Adicionar referência de Regras e Propriedades em quatro abas, com condições matemáticas, fórmulas e exemplos; navegação, fórmulas, leitura mobile e oito testes existentes verificados.
- [x] Expandir os conteúdos de Cálculo 1 e 2 com hipóteses, fórmulas e exemplos detalhados.
- [x] Organizar índice por curso e unidades, acordeões e destaque de teoremas.
- [x] Verificar fórmulas e navegação no manual em telas amplas e estreitas.

# Comparação de funções
- [x] Validar raízes reais e multiplicidades para f(x)=0 com contagem exata e avisos de capacidade; preservar buscas não nulas e dados, ampliar resultados e arredondar somente a exibição a três casas; 74 testes e tabela desktop/mobile verificados.
- [x] Reformular a Tabela de Valores com as modalidades x→f(x) e f(x)→x por função, absorvendo o painel de Função Inversa, com dados independentes por função e limpeza individual/geral.
- [x] Adicionar gestão de até cinco funções em Funções e Derivadas.
- [x] Comparar curvas com Recharts, cores distintas e legenda interativa.
- [x] Verificar limite, exclusão, reinserção e gráficos nos dois módulos.

# Modo Quadro Negro
- [x] Adicionar alternância no cabeçalho e persistência local.
- [x] Aplicar tokens, escrita de giz, moldura e anotações aos gráficos.
- [x] Verificar alternância, recarregamento e interações em todas as abas.

# Lousa realista
- [x] Refinar madeira, superfície apagada e contornos de giz.
- [x] Acrescentar setas, guias amarelas e calha com apagador e gizes.
- [x] Verificar aparência e interações sem alterar o modo padrão.
- [x] Preserve each module state (inputs, points, 3D, mode) across tab navigation
