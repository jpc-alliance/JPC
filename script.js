const searchInput = document.querySelector("#guideSearch");
const filterButtons = Array.from(document.querySelectorAll(".filter"));
const guideCards = Array.from(document.querySelectorAll(".guide-card"));
const languageButtons = Array.from(document.querySelectorAll("[data-lang]"));
const translatableNodes = Array.from(document.querySelectorAll("[data-i18n]"));
const placeholderNodes = Array.from(document.querySelectorAll("[data-i18n-placeholder]"));
const languagePanels = Array.from(document.querySelectorAll("[data-lang-panel]"));

// Nova lógica de abas para o guias.html
const contentTabs = Array.from(document.querySelectorAll("[data-tab]"));
const contentArticles = Array.from(document.querySelectorAll(".guide-article"));

let activeFilter = "todos";
let activeLanguage = localStorage.getItem("kingshotLanguage") || "en";

const translations = {
  en: {
    brand: "JPC KingShot",
    navGuides: "Guides",
    navPriorities: "Priorities",
    navEvents: "Events",
    heroEyebrow: "Server 1803",
    heroTitle: "JPC",
    heroBody: "One place to gather strategy, quick answers, growth paths and notes that usually get lost in chats, screenshots and scattered messages.",
    heroCtaGuides: "View guides",
    searchLabel: "Search",
    searchPlaceholder: "Ex.: heroes, troops, event...",
    filterAll: "All",
    filterGrowth: "Growth",
    filterCombat: "Combat",
    filterEvents: "Events",
    libraryEyebrow: "Library",
    libraryTitle: "Main guides",
    guideHeroBody: "Original content is kept in English, with Portuguese and Japanese versions available from the language selector.",
    tagGrowth: "Growth",
    tagCombat: "Combat",
    tagEvents: "Events",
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
    footerText: "Fan project to organize Kingshot content. Replace this text with credits, community links and a brand notice before publishing."
  },
  pt: {
    brand: "JPC KingShot",
    navGuides: "Guias",
    navPriorities: "Prioridades",
    navEvents: "Eventos",
    heroEyebrow: "Servidor 1803",
    heroTitle: "JPC",
    heroBody: "Um lugar para reunir estratégias, respostas rápidas, rotas de evolução e materiais que hoje ficam perdidos em chats, prints e anotações soltas.",
    heroCtaGuides: "Ver guias",
    searchLabel: "Buscar",
    searchPlaceholder: "Ex.: heróis, tropas, evento...",
    filterAll: "Todos",
    filterGrowth: "Crescimento",
    filterCombat: "Combate",
    filterEvents: "Eventos",
    libraryEyebrow: "Biblioteca",
    libraryTitle: "Guias principais",
    guideHeroBody: "O conteúdo original fica em inglês, com versões em português e japonês disponíveis no seletor de idioma.",
    tagGrowth: "Crescimento",
    tagCombat: "Combate",
    tagEvents: "Eventos",
    cardGrowthTitle: "Planejamento de crescimento",
    cardGrowthBody: "Como guardar aceleradores, itens e recursos para os dias que pontuam.",
    cardCombatTitle: "Heróis e rallies",
    cardCombatBody: "Quais heróis ajudam a aliança e quais devem ficar fora dos rallies.",
    cardEventsTitle: "Preparação de eventos",
    cardEventsBody: "Checklists de recursos, aceleradores, metas da aliança e recompensas.",
    openGuide: "Abrir guia",
    routeEyebrow: "Rota rápida",
    routeTitle: "Prioridades por fase",
    routeBody: "Use esta página como painel vivo: cada bloco pode virar um tutorial completo, com imagens, tabelas e vídeos depois.",
    phaseStartTitle: "Início",
    phaseStartBody: "Foque base, coleta, tarefas diárias e evite gastar aceleradores por impulso.",
    phaseMidTitle: "Meio de jogo",
    phaseMidBody: "Ajuste heróis, fortaleça pesquisa e escolha eventos para competir de verdade.",
    phaseWarTitle: "Guerra",
    phaseWarBody: "Organize horários, alvos, reforços, cura e comunicação da aliança.",
    organizedEyebrow: "Do chat para o site",
    organizedTitle: "Áreas de conteúdo separadas",
    areaRules: "Regras fixas da aliança",
    areaStrategy: "Guias de estratégia e combate",
    areaEvents: "Guias e checklists de eventos",
    areaEquipment: "Notas de equipamentos de heróis",
    planningEyebrow: "Planejamento",
    planningTitle: "Quadro de eventos",
    boardPrepare: "Preparar",
    boardSpeedupsTitle: "Guardar aceleradores",
    boardSpeedupsBody: "Use nos dias de evento em que a pontuação compensa o gasto.",
    boardCheck: "Checar",
    boardAllianceTitle: "Metas da aliança",
    boardAllianceBody: "Alinhe horários e prioridades antes de atacar objetivos grandes.",
    boardRecord: "Registrar",
    boardResultsTitle: "Resultados",
    boardResultsBody: "Anote o que funcionou para melhorar o próximo ciclo.",
    footerText: "Projeto de fãs para organizar conteúdo de Kingshot."
  },
  ja: {
    brand: "JPC KingShot",
    navGuides: "ガイド",
    navPriorities: "優先度",
    navEvents: "イベント",
    heroEyebrow: "Server 1803",
    heroTitle: "JPC",
    heroBody: "チャット、スクリーンショット、メモに散らばりがちな戦略、回答、育成ルートを一か所にまとめます。",
    heroCtaGuides: "ガイドを見る",
    searchLabel: "検索",
    searchPlaceholder: "例: 英雄、部隊、イベント...",
    filterAll: "すべて",
    filterGrowth: "育成",
    filterCombat: "戦闘",
    filterEvents: "イベント",
    libraryEyebrow: "ライブラリ",
    libraryTitle: "主要ガイド",
    guideHeroBody: "元の内容は英語で管理し、言語セレクターからポルトガル語と日本語版を表示できます。",
    tagGrowth: "育成",
    tagCombat: "戦闘",
    tagEvents: "イベント",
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
    footerText: "Kingshotコンテンツを整理するファンプロジェクトです。"
  }
};

function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function updateGuides() {
  if (!searchInput || guideCards.length === 0) return;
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

if (searchInput) searchInput.addEventListener("input", updateGuides);

function applyLanguage(language) {
  activeLanguage = translations[language] ? language : "en";
  localStorage.setItem("kingshotLanguage", activeLanguage);
  document.documentElement.lang = activeLanguage === "ja" ? "ja" : activeLanguage === "pt" ? "pt-BR" : "en";

  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[activeLanguage][key]) node.textContent = translations[activeLanguage][key];
  });

  placeholderNodes.forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (translations[activeLanguage][key]) node.placeholder = translations[activeLanguage][key];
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

// Lógica para navegação das abas dentro da página de guias
if (contentTabs.length > 0) {
  contentTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      contentTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const targetSection = tab.dataset.tab;
      
      contentArticles.forEach(article => {
        if(article.dataset.section === targetSection) {
          article.style.display = "block";
        } else {
          article.style.display = "none";
        }
      });
    });
  });
  // Iniciar mostrando apenas a aba de regras
  contentTabs[0].click();
}

applyLanguage(activeLanguage);