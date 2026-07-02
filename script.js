const searchInput = document.querySelector("#guideSearch");
const filterButtons = Array.from(document.querySelectorAll(".filter"));
const guideCards = Array.from(document.querySelectorAll(".guide-card"));
const languageButtons = Array.from(document.querySelectorAll("[data-lang]"));
const translatableNodes = Array.from(document.querySelectorAll("[data-i18n]"));
const placeholderNodes = Array.from(document.querySelectorAll("[data-i18n-placeholder]"));
const languagePanels = Array.from(document.querySelectorAll("[data-lang-panel]"));

let activeFilter = "todos";
let activeLanguage = localStorage.getItem("kingshotLanguage") || "en";

const translations = {
  en: {
    brand: "Kingshot Alliance Hub",
    navGuides: "Guides",
    navPriorities: "Priorities",
    navEvents: "Events",
    navContribute: "Contribute",
    heroEyebrow: "Organized tutorials for an international alliance",
    heroTitle: "Kingshot Alliance Hub",
    heroBody: "One place to gather strategy, quick answers, growth paths and notes that usually get lost in chats, screenshots and scattered messages.",
    heroCtaGuides: "View guides",
    heroCtaContribute: "Send tutorial",
    searchLabel: "Search",
    searchPlaceholder: "Ex.: heroes, troops, event...",
    filterAll: "All",
    filterStarter: "Starter",
    filterGrowth: "Growth",
    filterCombat: "Combat",
    filterEvents: "Events",
    libraryEyebrow: "Library",
    libraryTitle: "Main guides",
    guideHeroBody: "Original content is kept in English, with Portuguese and Japanese versions available from the language selector.",
    tagStarter: "Starter",
    tagGrowth: "Growth",
    tagCombat: "Combat",
    tagEvents: "Events",
    cardFirstTitle: "First 7 days",
    cardFirstBody: "What to prioritize early so construction, troops and gathering keep moving.",
    cardGrowthTitle: "Growth planning",
    cardGrowthBody: "How to save speedups, items and resources for days that actually score.",
    cardCombatTitle: "Heroes and rallies",
    cardCombatBody: "Which heroes help the alliance and which ones should stay out of rallies.",
    cardEventsTitle: "Event preparation",
    cardEventsBody: "Checklists for resources, speedups, alliance goals and rewards.",
    openGuide: "Open guide",
    routeEyebrow: "Fast route",
    routeTitle: "Priorities by phase",
    routeBody: "Use this page as a living board: each block can later become a full tutorial with images, tables and videos.",
    phaseStartTitle: "Start",
    phaseStartBody: "Focus on base, gathering, daily tasks and avoiding impulsive speedup spending.",
    phaseMidTitle: "Mid game",
    phaseMidBody: "Tune heroes, strengthen research and choose events where you will compete seriously.",
    phaseWarTitle: "War",
    phaseWarBody: "Organize schedules, targets, reinforcements, healing and alliance communication.",
    organizedEyebrow: "From chat to site",
    organizedTitle: "Separated content areas",
    areaRules: "Fixed alliance rules",
    areaStrategy: "Strategy and combat guides",
    areaEvents: "Event guides and checklists",
    areaEquipment: "Hero equipment notes",
    planningEyebrow: "Planning",
    planningTitle: "Event board",
    boardPrepare: "Prepare",
    boardSpeedupsTitle: "Save speedups",
    boardSpeedupsBody: "Use them on event days where the score is worth the cost.",
    boardCheck: "Check",
    boardAllianceTitle: "Alliance goals",
    boardAllianceBody: "Align schedules and priorities before attacking major objectives.",
    boardRecord: "Record",
    boardResultsTitle: "Results",
    boardResultsBody: "Note what worked so the next cycle gets better.",
    communityEyebrow: "Community",
    communityTitle: "Have a tutorial?",
    communityBody: "The goal is to turn scattered knowledge into pages that are easy to find. Start with a title, category, goal and main steps.",
    emailButton: "Send by email",
    footerText: "Fan project to organize Kingshot content. Replace this text with credits, community links and a brand notice before publishing."
  },
  pt: {
    brand: "Kingshot Brasil",
    navGuides: "Guias",
    navPriorities: "Prioridades",
    navEvents: "Eventos",
    navContribute: "Contribuir",
    heroEyebrow: "Tutoriais organizados para uma alianca internacional",
    heroTitle: "Kingshot Brasil",
    heroBody: "Um lugar para reunir estrategias, respostas rapidas, rotas de evolucao e materiais que hoje ficam perdidos em chats, prints e anotacoes soltas.",
    heroCtaGuides: "Ver guias",
    heroCtaContribute: "Enviar tutorial",
    searchLabel: "Buscar",
    searchPlaceholder: "Ex.: herois, tropas, evento...",
    filterAll: "Todos",
    filterStarter: "Iniciante",
    filterGrowth: "Crescimento",
    filterCombat: "Combate",
    filterEvents: "Eventos",
    libraryEyebrow: "Biblioteca",
    libraryTitle: "Guias principais",
    guideHeroBody: "O conteudo original fica em ingles, com versoes em portugues e japones disponiveis no seletor de idioma.",
    tagStarter: "Iniciante",
    tagGrowth: "Crescimento",
    tagCombat: "Combate",
    tagEvents: "Eventos",
    cardFirstTitle: "Primeiros 7 dias",
    cardFirstBody: "O que priorizar no comeco para manter construcao, tropas e coleta andando.",
    cardGrowthTitle: "Planejamento de crescimento",
    cardGrowthBody: "Como guardar aceleradores, itens e recursos para os dias que pontuam.",
    cardCombatTitle: "Herois e rallies",
    cardCombatBody: "Quais herois ajudam a alianca e quais devem ficar fora dos rallies.",
    cardEventsTitle: "Preparacao de eventos",
    cardEventsBody: "Checklists de recursos, aceleradores, metas da alianca e recompensas.",
    openGuide: "Abrir guia",
    routeEyebrow: "Rota rapida",
    routeTitle: "Prioridades por fase",
    routeBody: "Use esta pagina como painel vivo: cada bloco pode virar um tutorial completo, com imagens, tabelas e videos depois.",
    phaseStartTitle: "Inicio",
    phaseStartBody: "Foque base, coleta, tarefas diarias e evite gastar aceleradores por impulso.",
    phaseMidTitle: "Meio de jogo",
    phaseMidBody: "Ajuste herois, fortaleça pesquisa e escolha eventos para competir de verdade.",
    phaseWarTitle: "Guerra",
    phaseWarBody: "Organize horarios, alvos, reforcos, cura e comunicacao da alianca.",
    organizedEyebrow: "Do chat para o site",
    organizedTitle: "Areas de conteudo separadas",
    areaRules: "Regras fixas da alianca",
    areaStrategy: "Guias de estrategia e combate",
    areaEvents: "Guias e checklists de eventos",
    areaEquipment: "Notas de equipamentos de herois",
    planningEyebrow: "Planejamento",
    planningTitle: "Quadro de eventos",
    boardPrepare: "Preparar",
    boardSpeedupsTitle: "Guardar aceleradores",
    boardSpeedupsBody: "Use nos dias de evento em que a pontuacao compensa o gasto.",
    boardCheck: "Checar",
    boardAllianceTitle: "Metas da alianca",
    boardAllianceBody: "Alinhe horarios e prioridades antes de atacar objetivos grandes.",
    boardRecord: "Registrar",
    boardResultsTitle: "Resultados",
    boardResultsBody: "Anote o que funcionou para melhorar o proximo ciclo.",
    communityEyebrow: "Comunidade",
    communityTitle: "Tem um tutorial?",
    communityBody: "A ideia e transformar conhecimento solto em paginas faceis de achar. Comece com um titulo, categoria, objetivo e os passos principais.",
    emailButton: "Enviar por email",
    footerText: "Projeto de fas para organizar conteudo de Kingshot. Troque este texto por creditos, links da sua comunidade e aviso de marca quando publicar."
  },
  ja: {
    brand: "Kingshot Alliance Hub",
    navGuides: "ガイド",
    navPriorities: "優先度",
    navEvents: "イベント",
    navContribute: "投稿",
    heroEyebrow: "国際同盟のための整理されたチュートリアル",
    heroTitle: "Kingshot Alliance Hub",
    heroBody: "チャット、スクリーンショット、メモに散らばりがちな戦略、回答、育成ルートを一か所にまとめます。",
    heroCtaGuides: "ガイドを見る",
    heroCtaContribute: "チュートリアルを送る",
    searchLabel: "検索",
    searchPlaceholder: "例: 英雄、部隊、イベント...",
    filterAll: "すべて",
    filterStarter: "初心者",
    filterGrowth: "育成",
    filterCombat: "戦闘",
    filterEvents: "イベント",
    libraryEyebrow: "ライブラリ",
    libraryTitle: "主要ガイド",
    guideHeroBody: "元の内容は英語で管理し、言語セレクターからポルトガル語と日本語版を表示できます。",
    tagStarter: "初心者",
    tagGrowth: "育成",
    tagCombat: "戦闘",
    tagEvents: "イベント",
    cardFirstTitle: "最初の7日間",
    cardFirstBody: "建設、兵士、採集を止めないために序盤で優先すること。",
    cardGrowthTitle: "育成計画",
    cardGrowthBody: "加速、アイテム、資源を得点日に使うための準備。",
    cardCombatTitle: "英雄とラリー",
    cardCombatBody: "同盟に役立つ英雄と、ラリーに入れない方がよい英雄。",
    cardEventsTitle: "イベント準備",
    cardEventsBody: "資源、加速、同盟目標、報酬のチェックリスト。",
    openGuide: "ガイドを開く",
    routeEyebrow: "クイックルート",
    routeTitle: "段階別の優先度",
    routeBody: "このページは生きたボードです。各ブロックは後で画像、表、動画付きの完全なガイドにできます。",
    phaseStartTitle: "序盤",
    phaseStartBody: "基地、採集、デイリー、加速の無駄遣い防止を優先します。",
    phaseMidTitle: "中盤",
    phaseMidBody: "英雄と研究を整え、本気で参加するイベントを選びます。",
    phaseWarTitle: "戦争",
    phaseWarBody: "時間、目標、援軍、治療、同盟連絡を整理します。",
    organizedEyebrow: "チャットからサイトへ",
    organizedTitle: "分けたコンテンツエリア",
    areaRules: "固定の同盟ルール",
    areaStrategy: "戦略と戦闘ガイド",
    areaEvents: "イベントガイドとチェックリスト",
    areaEquipment: "英雄装備メモ",
    planningEyebrow: "計画",
    planningTitle: "イベントボード",
    boardPrepare: "準備",
    boardSpeedupsTitle: "加速を保存",
    boardSpeedupsBody: "得点効率が良いイベント日に使います。",
    boardCheck: "確認",
    boardAllianceTitle: "同盟目標",
    boardAllianceBody: "大きな目標を攻める前に時間と優先度を合わせます。",
    boardRecord: "記録",
    boardResultsTitle: "結果",
    boardResultsBody: "うまくいったことを記録し、次のサイクルを改善します。",
    communityEyebrow: "コミュニティ",
    communityTitle: "チュートリアルがありますか？",
    communityBody: "散らばった知識を探しやすいページに変えることが目的です。タイトル、カテゴリ、目的、主な手順から始めましょう。",
    emailButton: "メールで送る",
    footerText: "Kingshotコンテンツを整理するファンプロジェクトです。公開前にクレジット、コミュニティリンク、ブランド表記を入れてください。"
  }
};

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function updateGuides() {
  if (!searchInput || guideCards.length === 0) {
    return;
  }

  const query = normalize(searchInput.value.trim());

  guideCards.forEach((card) => {
    const category = card.dataset.category;
    const text = normalize(`${card.textContent} ${card.dataset.keywords || ""}`);
    const matchesFilter = activeFilter === "todos" || category === activeFilter;
    const matchesSearch = !query || text.includes(query);

    card.classList.toggle("hidden", !(matchesFilter && matchesSearch));
  });
}

if (filterButtons.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle("active", item === button));
      updateGuides();
    });
  });
}

if (searchInput) {
  searchInput.addEventListener("input", updateGuides);
}

function applyLanguage(language) {
  activeLanguage = translations[language] ? language : "en";
  localStorage.setItem("kingshotLanguage", activeLanguage);
  document.documentElement.lang = activeLanguage === "ja" ? "ja" : activeLanguage === "pt" ? "pt-BR" : "en";

  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[activeLanguage][key]) {
      node.textContent = translations[activeLanguage][key];
    }
  });

  placeholderNodes.forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (translations[activeLanguage][key]) {
      node.placeholder = translations[activeLanguage][key];
    }
  });

  languageButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === activeLanguage);
  });

  languagePanels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.langPanel === activeLanguage);
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

applyLanguage(activeLanguage);
