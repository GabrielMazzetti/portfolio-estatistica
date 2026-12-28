/* =========================================================
   SISTEMA MULTILÍNGUE DO PORTFÓLIO (9 IDIOMAS GLOBAIS)
   PT · EN · ES · FR · DE · ZH · AR (RTL) · RU · HI
========================================================= */
const PORTFOLIO_I18N = {
    pt: {
        _meta_title: "Gabriel Mazzetti — Estatística Aplicada e Computação",
        "nav.home": "Início",
        "nav.work": "Trabalhos",
        "nav.about": "Sobre & Formação",
        "nav.lang_header": "Idioma / Language",
        "nav.contact": "Entrar em contato",
        "common.back_home": "← Voltar ao início",
        "common.view_case": "Ver Case",
        "hero.eyebrow": "Estatística · UFJF · Juiz de Fora, MG",
        "hero.title": "Estatística aplicada<br>e Computação",
        "hero.lead": "Desenvolvo aplicações interativas, análises reprodutíveis e materiais técnicos em R e Python para apoiar decisões a partir de dados.",
        "hero.cta_work": "Conhecer trabalhos ↓",
        "hero.cta_contact": "Entrar em contato",
        "hero.focus_label": "Foco de Atuação",
        "hero.focus_text": "Estatística aplicada, modelagem e desenvolvimento computacional.",
        "work.title": "Trabalhos & Decisões",
        "work.subtitle": "Aplicações publicadas, pesquisa e projetos autorais.",
        "p1.kicker": "01 / Iniciação Científica · Embrapa · 2026",
        "p1.title": "Exploração Interativa dos Sumários de Touros",
        "p1.desc": "Programação integral dos aplicativos Right Sire (Gir Leiteiro e Girolando), convertendo sumários extensos em PDF em filtros genéticos multivariados, índices customizados, radar multi-touro e matrizes de consanguinidade e adaptação tropical.",
        "p1.kpi1": "touros Gir (PNMGL)",
        "p1.kpi2": "touros Girolando (PMGG)",
        "p1.kpi3_val": "2 apps",
        "p1.kpi3": "em produção na nuvem",
        "p1.decision": "<strong>Decisão técnica:</strong> descarte de módulo cujos intervalos de confiança excessivamente amplos geravam baixa utilidade prática ao criador.",
        "p1.btn_case": "Ler Estudo de Caso",
        "p1.btn_gir": "App Gir ↗",
        "p1.btn_giro": "App Girolando ↗",
        "p1.tab_gir_rank": "Gir · Ranking (679)",
        "p1.tab_giro_ietg": "Girolando · Adaptação IETG",
        "p1.tab_gir_sust": "Gir · Sustentabilidade",
        "p2.wurl": "98,88% acurácia LOOCV · Wine UCI",
        "p2.kicker": "02 / Estudo Aplicado · UFJF",
        "p2.title": "Classificação de Vinhos (Wine UCI)",
        "p2.desc": "Implementação algébrica manual da PCA via decomposição espectral, escolha de fatores por razão de verossimilhança e adoção da LDA frente à QDA por parcimônia paramétrica em 178 amostras.",
        "p2.tag_pca": "PCA Espectral",
        "p2.tag_fa": "Análise Fatorial",
        "p2.btn_report": "Relatório Interativo ↗",
        "p3.wurl": "7 capítulos abertos · GitHub Pages",
        "p3.kicker": "03 / Iniciação Científica · UFJF · Set 2026",
        "p3.title": "Python para Estatísticos: Livro Digital",
        "p3.desc": "Autoria de livro didático executável estruturado em Quarto, guiando estudantes de Estatística por manipulação tabular, simulações de Monte Carlo do TCL e coleta via web scraping.",
        "p3.btn_book": "Ler Livro Digital ↗",
        "p4.kicker": "05 / Projeto Pessoal Independente",
        "p4.title": "KinoMap — Mapa do Cinema Mundial",
        "p4.desc": "Aplicação web autoral para descobrir obras fora do circuito comercial por país a partir dos datasets oficiais do IMDb. (Hospedado em camada gratuita no Render; o 1º acesso pode levar ~30s).",
        "p4.btn_open": "Abrir Site ↗",
        "p5.kicker": "06 / Diagnóstico Exploratório",
        "p5.chip": "16,12% rotatividade · n=1.470",
        "p5.title": "Employee Attrition (IBM HR)",
        "p5.desc": "Investigação descritiva em R e Quarto sobre padrões demográficos, salariais e de carreira associados ao desligamento voluntário e aos custos contratuais.",
        "p5.btn_report": "Abrir Relatório ↗",
        "p6.kicker": "04 / Projeto Autoral · NHL · 2026",
        "p6.title": "Cup Race: Quem Vai Levantar a Stanley Cup?",
        "p6.desc": "Modelo estatístico que estima a chance de título dos 32 times da NHL durante a fase regular, em um site atualizado diariamente. Modelo de minha autoria; programação com o suporte do Claude.",
        "p6.kpi1": "times de playoffs",
        "p6.kpi2": "hipóteses testadas",
        "p6.kpi3_val": "20 mil",
        "p6.kpi3": "simulações por atualização",
        "p6.decision": "<strong>Decisão técnica:</strong> três variáveis em vez de 29, porque com só 17 campeões os modelos maiores previam pior.",
        "p6.tag_log": "Regressão Logística",
        "about.eyebrow": "Por trás do código",
        "about.title": "Rigor analítico antes da caixa-preta",
        "about.p1": "Graduando em Estatística pela UFJF, busco estruturar minha formação unindo fundamentação metodológica e desenvolvimento computacional: compreender o comportamento matemático dos métodos — implementando procedimentos passo a passo quando necessário — e entregar ferramentas funcionais e reprodutíveis para quem precisa analisar dados.",
        "about.p2": "Tenho interesse em oportunidades de pesquisa aplicada, estágio e projetos que envolvam modelagem estatística, análise de dados e construção de aplicações analíticas.",
        "about.ms_eyebrow": "Vínculos institucionais & Base complementar",
        "about.ms1_yr": "Em andamento",
        "about.ms1_title": "Bacharelado em Estatística — UFJF",
        "about.ms1_sub": "Instituto de Ciências Exatas · Juiz de Fora, MG.",
        "about.ms2_title": "Embrapa Gado de Leite",
        "about.ms2_sub": "Bolsista de Iniciação Científica (PNMGL & PMGG).",
        "about.ms3_title": "Departamento de Estatística — UFJF",
        "about.ms3_sub": "Iniciação Científica · Linha Indústria 4.0 (Fase 3).",
        "about.ms4_yr": "Complemento",
        "about.ms4_title": "Banco de Dados & Versionamento",
        "about.ms4_sub": "Consultas relacionais em <b>SQL</b> e controle de versão com <b>Git / GitHub</b>.",
        "contact.title": "Vamos conversar sobre pesquisa, estágio ou dados?",
        "contact.btn_email": "Enviar E-mail",
        "footer.right": "Estatística · UFJF"
    },

    en: {
        _meta_title: "Gabriel Mazzetti — Applied Statistics & Computing",
        "nav.home": "Home",
        "nav.work": "Projects",
        "nav.about": "About & Education",
        "nav.lang_header": "Select Language",
        "nav.contact": "Get in touch",
        "common.back_home": "← Back to home",
        "common.view_case": "View Case",
        "hero.eyebrow": "Statistics · UFJF · Juiz de Fora, Brazil",
        "hero.title": "Applied Statistics<br>&amp; Computing",
        "hero.lead": "I build interactive applications, reproducible analyses, and technical materials in R and Python to support data-driven decisions.",
        "hero.cta_work": "Explore projects ↓",
        "hero.cta_contact": "Get in touch",
        "hero.focus_label": "Core Focus",
        "hero.focus_text": "Applied statistics, modeling, and computational development.",
        "work.title": "Projects & Decisions",
        "work.subtitle": "Published applications, research, and independent work.",
        "p1.kicker": "01 / Undergraduate Research · Embrapa · 2026",
        "p1.title": "Interactive Exploration of Sire Summaries",
        "p1.desc": "End-to-end programming of the Right Sire R Shiny suite (Dairy Gir and Girolando), turning extensive static PDF bull catalogs into multivariate genetic filters, custom selection indices, multi-sire radar charts, and inbreeding & tropical adaptation matrices.",
        "p1.kpi1": "Dairy Gir sires (PNMGL)",
        "p1.kpi2": "Girolando sires (PMGG)",
        "p1.kpi3_val": "2 apps",
        "p1.kpi3": "live in cloud production",
        "p1.decision": "<strong>Technical decision:</strong> removed an estimation module whose overly wide confidence intervals provided low practical value for breeders.",
        "p1.btn_case": "Read Case Study",
        "p1.btn_gir": "Gir App ↗",
        "p1.btn_giro": "Girolando App ↗",
        "p1.tab_gir_rank": "Gir · Ranking (679)",
        "p1.tab_giro_ietg": "Girolando · IETG Matrix",
        "p1.tab_gir_sust": "Gir · Sustainability",
        "p2.wurl": "98.88% LOOCV accuracy · Wine UCI",
        "p2.kicker": "02 / Applied Study · UFJF",
        "p2.title": "Wine Classification (Wine UCI)",
        "p2.desc": "Manual algebraic implementation of PCA via spectral decomposition, factor selection by likelihood-ratio testing, and selection of LDA over QDA by parametric parsimony across 178 samples.",
        "p2.tag_pca": "Spectral PCA",
        "p2.tag_fa": "Factor Analysis",
        "p2.btn_report": "Interactive Report ↗",
        "p3.wurl": "7 open chapters · GitHub Pages",
        "p3.kicker": "03 / Undergraduate Research · UFJF · Sep 2026",
        "p3.title": "Python for Statisticians: Digital Book",
        "p3.desc": "Authored an executable Quarto textbook guiding statistics students through tabular data wrangling, Monte Carlo CLT simulations, and automated web scraping.",
        "p3.btn_book": "Read Digital Book ↗",
        "p4.kicker": "05 / Independent Personal Project",
        "p4.title": "KinoMap — World Cinema Map",
        "p4.desc": "Self-directed web application for discovering non-mainstream films by country using official IMDb datasets. (Hosted on Render free tier; initial cold start may take ~30s).",
        "p4.btn_open": "Open Site ↗",
        "p5.kicker": "06 / Exploratory Diagnostics",
        "p5.chip": "16.12% attrition · n=1,470",
        "p5.title": "Employee Attrition (IBM HR)",
        "p5.desc": "Descriptive investigation in R and Quarto examining demographic, compensation, and career patterns associated with voluntary turnover and hiring costs.",
        "p5.btn_report": "Open Report ↗",
        "p6.kicker": "04 / Independent Project · NHL · 2026",
        "p6.title": "Cup Race: Who Will Lift the Stanley Cup?",
        "p6.desc": "Statistical model estimating every NHL team’s championship chances during the regular season, on a website updated daily. The model is my own; programming with the support of Claude.",
        "p6.kpi1": "playoff teams",
        "p6.kpi2": "hypotheses tested",
        "p6.kpi3_val": "20,000",
        "p6.kpi3": "simulations per update",
        "p6.decision": "<strong>Technical decision:</strong> three variables instead of 29, because with only 17 champions the larger models predicted worse.",
        "p6.tag_log": "Logistic Regression",
        "about.eyebrow": "Behind the code",
        "about.title": "Analytical rigor over black boxes",
        "about.p1": "As an undergraduate in Statistics at UFJF, I combine methodological foundations with computational development: understanding the mathematical behavior of estimators — coding procedures from scratch when needed — and delivering functional, reproducible tools for data exploration.",
        "about.p2": "I am open to applied research, internships, and projects involving statistical modeling, data analysis, and analytical software engineering.",
        "about.ms_eyebrow": "Institutional affiliations & Complementary stack",
        "about.ms1_yr": "In progress",
        "about.ms1_title": "B.Sc. in Statistics — UFJF",
        "about.ms1_sub": "Institute of Exact Sciences · Juiz de Fora, MG, Brazil.",
        "about.ms2_title": "Embrapa Dairy Cattle",
        "about.ms2_sub": "Undergraduate Research Fellow (PNMGL & PMGG).",
        "about.ms3_title": "Department of Statistics — UFJF",
        "about.ms3_sub": "Undergraduate Researcher · Industry 4.0 Track (Phase 3).",
        "about.ms4_yr": "Complement",
        "about.ms4_title": "Databases & Version Control",
        "about.ms4_sub": "Relational querying with <b>SQL</b> and version control via <b>Git / GitHub</b>.",
        "contact.title": "Let's talk about research, internships, or data?",
        "contact.btn_email": "Send Email",
        "footer.right": "Statistics · UFJF"
    },

    es: {
        _meta_title: "Gabriel Mazzetti — Estadística Aplicada y Computación",
        "nav.home": "Inicio",
        "nav.work": "Proyectos",
        "nav.about": "Sobre mí y Formación",
        "nav.lang_header": "Idioma / Language",
        "nav.contact": "Contactar",
        "common.back_home": "← Volver al inicio",
        "common.view_case": "Ver Caso",
        "hero.eyebrow": "Estadística · UFJF · Juiz de Fora, Brasil",
        "hero.title": "Estadística aplicada<br>y Computación",
        "hero.lead": "Desarrollo aplicaciones interactivas, análisis reproducibles y materiales técnicos en R y Python para respaldar decisiones basadas en datos.",
        "hero.cta_work": "Explorar proyectos ↓",
        "hero.cta_contact": "Contactar",
        "hero.focus_label": "Enfoque de Actuación",
        "hero.focus_text": "Estadística aplicada, modelado y desarrollo computacional.",
        "work.title": "Proyectos y Decisiones",
        "work.subtitle": "Aplicaciones publicadas, investigación y proyectos propios.",
        "p1.kicker": "01 / Iniciación Científica · Embrapa · 2026",
        "p1.title": "Exploración Interactiva de Sumarios de Toros",
        "p1.desc": "Programación integral de las aplicaciones Right Sire (Gir Lechero y Girolando), transformando extensos catálogos en PDF en filtros genéticos multivariados, índices personalizados, gráficos de radar y matrices de consanguinidad y adaptación tropical.",
        "p1.kpi1": "toros Gir (PNMGL)",
        "p1.kpi2": "toros Girolando (PMGG)",
        "p1.kpi3_val": "2 apps",
        "p1.kpi3": "en producción en la nube",
        "p1.decision": "<strong>Decisión técnica:</strong> descarte de un módulo cuyos intervalos de confianza excesivamente amplios ofrecían baja utilidad práctica al criador.",
        "p1.btn_case": "Leer Estudio de Caso",
        "p1.btn_gir": "App Gir ↗",
        "p1.btn_giro": "App Girolando ↗",
        "p1.tab_gir_rank": "Gir · Ranking (679)",
        "p1.tab_giro_ietg": "Girolando · Adaptación IETG",
        "p1.tab_gir_sust": "Gir · Sostenibilidad",
        "p2.wurl": "98,88% precisión LOOCV · Wine UCI",
        "p2.kicker": "02 / Estudio Aplicado · UFJF",
        "p2.title": "Clasificación de Vinos (Wine UCI)",
        "p2.desc": "Implementación algebraica manual de PCA mediante descomposición espectral, selección de factores por razón de verosimilitud y elección de LDA frente a QDA por parsimonia paramétrica en 178 muestras.",
        "p2.tag_pca": "PCA Espectral",
        "p2.tag_fa": "Análisis Factorial",
        "p2.btn_report": "Informe Interactivo ↗",
        "p3.wurl": "7 capítulos abiertos · GitHub Pages",
        "p3.kicker": "03 / Iniciación Científica · UFJF · Sep 2026",
        "p3.title": "Python para Estadísticos: Libro Digital",
        "p3.desc": "Autoría de un libro didáctico ejecutable en Quarto que guía a estudiantes de Estadística en manipulación tabular, simulaciones Monte Carlo del TCL y web scraping.",
        "p3.btn_book": "Leer Libro Digital ↗",
        "p4.kicker": "05 / Proyecto Personal Independiente",
        "p4.title": "KinoMap — Mapa del Cine Mundial",
        "p4.desc": "Aplicación web propia para descubrir películas fuera del circuito comercial por país con datos oficiales de IMDb. (Alojado en capa gratuita de Render; la carga inicial puede tardar ~30s).",
        "p4.btn_open": "Abrir Sitio ↗",
        "p5.kicker": "06 / Diagnóstico Exploratorio",
        "p5.chip": "16,12% rotación · n=1.470",
        "p5.title": "Employee Attrition (IBM HR)",
        "p5.desc": "Investigación descriptiva en R y Quarto sobre patrones demográficos, salariales y de carrera asociados a la rotación voluntaria de personal.",
        "p5.btn_report": "Abrir Informe ↗",
        "p6.kicker": "04 / Proyecto Propio · NHL · 2026",
        "p6.title": "Cup Race: ¿Quién Levantará la Stanley Cup?",
        "p6.desc": "Modelo estadístico que estima la probabilidad de título de los 32 equipos de la NHL durante la temporada regular, en un sitio actualizado a diario. Modelo de mi autoría; programación con el apoyo de Claude.",
        "p6.kpi1": "equipos de playoffs",
        "p6.kpi2": "hipótesis probadas",
        "p6.kpi3_val": "20 mil",
        "p6.kpi3": "simulaciones por actualización",
        "p6.decision": "<strong>Decisión técnica:</strong> tres variables en lugar de 29, porque con solo 17 campeones los modelos más grandes predecían peor.",
        "p6.tag_log": "Regresión Logística",
        "about.eyebrow": "Detrás del código",
        "about.title": "Rigor analítico antes que cajas negras",
        "about.p1": "Estudiante de Estadística en la UFJF, integro fundamentación metodológica y desarrollo computacional: comprender el comportamiento matemático de los métodos — implementándolos paso a paso cuando es necesario — y entregar herramientas reproducibles.",
        "about.p2": "Busco oportunidades de investigación aplicada, prácticas profesionales y proyectos en modelado estadístico, análisis de datos y aplicaciones analíticas.",
        "about.ms_eyebrow": "Vínculos institucionales y Base complementaria",
        "about.ms1_yr": "En curso",
        "about.ms1_title": "Grado en Estadística — UFJF",
        "about.ms1_sub": "Instituto de Ciencias Exactas · Juiz de Fora, MG, Brasil.",
        "about.ms2_title": "Embrapa Ganado de Leche",
        "about.ms2_sub": "Becario de Iniciación Científica (PNMGL y PMGG).",
        "about.ms3_title": "Departamento de Estadística — UFJF",
        "about.ms3_sub": "Iniciación Científica · Línea Industria 4.0 (Fase 3).",
        "about.ms4_yr": "Complemento",
        "about.ms4_title": "Bases de Datos y Control de Versiones",
        "about.ms4_sub": "Consultas relacionales en <b>SQL</b> y control de versiones con <b>Git / GitHub</b>.",
        "contact.title": "¿Hablamos sobre investigación, prácticas o datos?",
        "contact.btn_email": "Enviar Correo",
        "footer.right": "Estadística · UFJF"
    },

    fr: {
        _meta_title: "Gabriel Mazzetti — Statistique Appliquée et Informatique",
        "nav.home": "Accueil",
        "nav.work": "Travaux",
        "nav.about": "À propos & Formation",
        "nav.lang_header": "Langue / Language",
        "nav.contact": "Me contacter",
        "common.back_home": "← Retour à l'accueil",
        "common.view_case": "Voir l'étude",
        "hero.eyebrow": "Statistique · UFJF · Juiz de Fora, Brésil",
        "hero.title": "Statistique appliquée<br>et Informatique",
        "hero.lead": "Je conçois des applications interactives, des analyses reproductibles et des supports techniques en R et Python pour éclairer la prise de décision par les données.",
        "hero.cta_work": "Découvrir les travaux ↓",
        "hero.cta_contact": "Me contacter",
        "hero.focus_label": "Domaine d'activité",
        "hero.focus_text": "Statistique appliquée, modélisation et développement informatique.",
        "work.title": "Travaux & Décisions",
        "work.subtitle": "Applications publiées, recherche et projets personnels.",
        "p1.kicker": "01 / Initiation Scientifique · Embrapa · 2026",
        "p1.title": "Exploration Interactive des Catalogues de Taureaux",
        "p1.desc": "Programmation intégrale des applications Right Sire (Gir Laitier et Girolando), transformant des catalogues PDF statiques en filtres génétiques multivariés, indices personnalisés, radars multi-reproducteurs et matrices de consanguinité et d'adaptation tropicale.",
        "p1.kpi1": "taureaux Gir (PNMGL)",
        "p1.kpi2": "taureaux Girolando (PMGG)",
        "p1.kpi3_val": "2 apps",
        "p1.kpi3": "déployées dans le cloud",
        "p1.decision": "<strong>Décision technique :</strong> retrait d'un module dont les intervalles de confiance trop larges offraient peu d'utilité pratique aux éleveurs.",
        "p1.btn_case": "Lire l'étude de cas",
        "p1.btn_gir": "App Gir ↗",
        "p1.btn_giro": "App Girolando ↗",
        "p1.tab_gir_rank": "Gir · Classement (679)",
        "p1.tab_giro_ietg": "Girolando · Adaptation IETG",
        "p1.tab_gir_sust": "Gir · Durabilité",
        "p2.wurl": "98,88 % précision LOOCV · Wine UCI",
        "p2.kicker": "02 / Étude Appliquée · UFJF",
        "p2.title": "Classification de Vins (Wine UCI)",
        "p2.desc": "Implémentation algébrique manuelle de l'ACP par décomposition spectrale, sélection de facteurs par rapport de vraisemblance et choix de la LDA face à la QDA par parcimonie sur 178 échantillons.",
        "p2.tag_pca": "ACP Spectrale",
        "p2.tag_fa": "Analyse Factorielle",
        "p2.btn_report": "Rapport Interactif ↗",
        "p3.wurl": "7 chapitres ouverts · GitHub Pages",
        "p3.kicker": "03 / Initiation Scientifique · UFJF · Sept 2026",
        "p3.title": "Python pour Statisticiens : Livre Numérique",
        "p3.desc": "Rédaction d'un ouvrage exécutable sous Quarto guidant les étudiants en statistique à travers la manipulation de données, les simulations Monte Carlo du TCL et le web scraping.",
        "p3.btn_book": "Lire le livre ↗",
        "p4.kicker": "05 / Projet Personnel Indépendant",
        "p4.title": "KinoMap — Carte du Cinéma Mondial",
        "p4.desc": "Application web indépendante pour découvrir des films hors des circuits commerciaux par pays à partir des bases officielles d'IMDb. (Hébergé sur Render gratuit ; premier chargement ~30s).",
        "p4.btn_open": "Ouvrir le site ↗",
        "p5.kicker": "06 / Diagnostic Exploratoire",
        "p5.chip": "16,12 % rotation · n=1 470",
        "p5.title": "Employee Attrition (IBM HR)",
        "p5.desc": "Analyse descriptive en R et Quarto des facteurs démographiques, salariaux et de carrière liés aux départs volontaires.",
        "p5.btn_report": "Ouvrir le rapport ↗",
        "p6.kicker": "04 / Projet Personnel · LNH · 2026",
        "p6.title": "Cup Race : Qui Soulèvera la Coupe Stanley ?",
        "p6.desc": "Modèle statistique estimant les chances de titre des 32 équipes de la LNH pendant la saison régulière, sur un site mis à jour chaque jour. Le modèle est de moi ; programmation avec l’aide de Claude.",
        "p6.kpi1": "équipes en séries",
        "p6.kpi2": "hypothèses testées",
        "p6.kpi3_val": "20 000",
        "p6.kpi3": "simulations par mise à jour",
        "p6.decision": "<strong>Décision technique :</strong> trois variables au lieu de 29, car avec seulement 17 champions les modèles plus grands prédisaient moins bien.",
        "p6.tag_log": "Régression Logistique",
        "about.eyebrow": "Derrière le code",
        "about.title": "La rigueur analytique avant la boîte noire",
        "about.p1": "Étudiant en licence de Statistique à l'UFJF, j'associe fondements méthodologiques et développement informatique : comprendre le comportement mathématique des méthodes — en les programmant pas à pas si nécessaire — et livrer des outils reproductibles.",
        "about.p2": "Je recherche des opportunités de recherche appliquée, de stage et de projets mêlant modélisation statistique, analyse de données et conception d'applications analytiques.",
        "about.ms_eyebrow": "Affiliations institutionnelles & Socle complémentaire",
        "about.ms1_yr": "En cours",
        "about.ms1_title": "Licence en Statistique — UFJF",
        "about.ms1_sub": "Institut des Sciences Exactes · Juiz de Fora, MG, Brésil.",
        "about.ms2_title": "Embrapa Bovins Laitiers",
        "about.ms2_sub": "Boursier de recherche de premier cycle (PNMGL & PMGG).",
        "about.ms3_title": "Département de Statistique — UFJF",
        "about.ms3_sub": "Recherche · Axe Industrie 4.0 (Phase 3).",
        "about.ms4_yr": "Complément",
        "about.ms4_title": "Bases de Données & Versionnage",
        "about.ms4_sub": "Requêtes relationnelles en <b>SQL</b> et gestion de versions sous <b>Git / GitHub</b>.",
        "contact.title": "Échangeons sur la recherche, un stage ou vos projets ?",
        "contact.btn_email": "Envoyer un e-mail",
        "footer.right": "Statistique · UFJF"
    },

    de: {
        _meta_title: "Gabriel Mazzetti — Angewandte Statistik und Informatik",
        "nav.home": "Start",
        "nav.work": "Projekte",
        "nav.about": "Profil & Studium",
        "nav.lang_header": "Sprache / Language",
        "nav.contact": "Kontakt",
        "common.back_home": "← Zurück zur Startseite",
        "common.view_case": "Fallstudie",
        "hero.eyebrow": "Statistik · UFJF · Juiz de Fora, Brasilien",
        "hero.title": "Angewandte Statistik<br>&amp; Computing",
        "hero.lead": "Ich entwickle interaktive Webanwendungen, reproduzierbare Analysen und Fachmaterialien in R und Python zur datengestützten Entscheidungsfindung.",
        "hero.cta_work": "Projekte ansehen ↓",
        "hero.cta_contact": "Kontakt aufnehmen",
        "hero.focus_label": "Schwerpunkt",
        "hero.focus_text": "Angewandte Statistik, Modellierung und Softwareentwicklung.",
        "work.title": "Projekte & Entscheidungen",
        "work.subtitle": "Veröffentlichte Anwendungen, Forschung und eigene Projekte.",
        "p1.kicker": "01 / Forschungsstipendium · Embrapa · 2026",
        "p1.title": "Interaktive Exploration von Zuchtbullenkatalogen",
        "p1.desc": "Vollständige Entwicklung der R-Shiny-Anwendungen Right Sire (Milch-Gir und Girolando): Umwandlung statischer PDF-Berichte in multivariate genetische Filter, individuelle Selektionsindizes, Radar-Vergleiche sowie Inzucht- und Tropenanpassungsmatrizen.",
        "p1.kpi1": "Gir-Bullen (PNMGL)",
        "p1.kpi2": "Girolando-Bullen (PMGG)",
        "p1.kpi3_val": "2 Apps",
        "p1.kpi3": "produktiv in der Cloud",
        "p1.decision": "<strong>Technische Entscheidung:</strong> Entfernung eines Moduls mit zu breiten, praktisch wenig aussagekräftigen Konfidenzintervallen.",
        "p1.btn_case": "Fallstudie lesen",
        "p1.btn_gir": "Gir-App ↗",
        "p1.btn_giro": "Girolando-App ↗",
        "p1.tab_gir_rank": "Gir · Ranking (679)",
        "p1.tab_giro_ietg": "Girolando · IETG-Matrix",
        "p1.tab_gir_sust": "Gir · Nachhaltigkeit",
        "p2.wurl": "98,88 % LOOCV-Genauigkeit · Wine UCI",
        "p2.kicker": "02 / Angewandte Studie · UFJF",
        "p2.title": "Weinklassifikation (Wine UCI)",
        "p2.desc": "Manuelle Implementierung der PCA mittels Spektralzerlegung, Faktorenwahl per Likelihood-Quotienten-Test und Bevorzugung der LDA gegenüber QDA aus Sparsamkeitsgründen bei 178 Proben.",
        "p2.tag_pca": "Spektrale PCA",
        "p2.tag_fa": "Faktorenanalyse",
        "p2.btn_report": "Interaktiver Bericht ↗",
        "p3.wurl": "7 offene Kapitel · GitHub Pages",
        "p3.kicker": "03 / Forschungsprojekt · UFJF · Sep 2026",
        "p3.title": "Python für Statistiker: Digitales Lehrbuch",
        "p3.desc": "Ausführbares Quarto-Fachbuch für Statistikstudierende zu Datenaufbereitung mit pandas, Monte-Carlo-Simulationen des ZGS und Web Scraping.",
        "p3.btn_book": "Buch lesen ↗",
        "p4.kicker": "05 / Unabhängiges Eigenprojekt",
        "p4.title": "KinoMap — Weltkarte des Kinos",
        "p4.desc": "Webanwendung zur länderweisen Entdeckung von Filmen abseits des Mainstreams auf Basis offizieller IMDb-Datensätze. (Kostenlose Render-Instanz; Kaltstart ca. 30 s).",
        "p4.btn_open": "Website öffnen ↗",
        "p5.kicker": "06 / Explorative Diagnose",
        "p5.chip": "16,12 % Fluktuation · n=1.470",
        "p5.title": "Employee Attrition (IBM HR)",
        "p5.desc": "Deskriptive Untersuchung in R und Quarto zu demografischen, gehaltsbezogenen und laufbahnrelevanten Mustern freiwilliger Kündigungen.",
        "p5.btn_report": "Bericht öffnen ↗",
        "p6.kicker": "04 / Eigenprojekt · NHL · 2026",
        "p6.title": "Cup Race: Wer Holt den Stanley Cup?",
        "p6.desc": "Statistisches Modell, das die Titelchancen aller 32 NHL-Teams während der Hauptrunde schätzt, auf einer täglich aktualisierten Website. Das Modell stammt von mir; Programmierung mit Unterstützung von Claude.",
        "p6.kpi1": "Playoff-Teams",
        "p6.kpi2": "getestete Hypothesen",
        "p6.kpi3_val": "20.000",
        "p6.kpi3": "Simulationen pro Aktualisierung",
        "p6.decision": "<strong>Technische Entscheidung:</strong> drei Variablen statt 29, denn bei nur 17 Meistern sagten größere Modelle schlechter voraus.",
        "p6.tag_log": "Logistische Regression",
        "about.eyebrow": "Hinter dem Code",
        "about.title": "Analytische Strenge statt Blackbox",
        "about.p1": "Als Statistikstudent an der UFJF verbinde ich methodische Grundlagen mit Softwareentwicklung: mathematische Eigenschaften von Verfahren im Detail verstehen und reproduzierbare Werkzeuge für die Praxis bereitstellen.",
        "about.p2": "Ich interessiere mich für angewandte Forschung, Praktika und Projekte in statistischer Modellierung, Datenanalyse und analytischer Anwendungsentwicklung.",
        "about.ms_eyebrow": "Institutionelle Anbindung & Ergänzende Werkzeuge",
        "about.ms1_yr": "Laufend",
        "about.ms1_title": "B.Sc. Statistik — UFJF",
        "about.ms1_sub": "Institut für Exakte Wissenschaften · Juiz de Fora, Brasilien.",
        "about.ms2_title": "Embrapa Milchrinderforschung",
        "about.ms2_sub": "Nachwuchsforscher (PNMGL & PMGG).",
        "about.ms3_title": "Institut für Statistik — UFJF",
        "about.ms3_sub": "Forschungsprojekt · Industrie 4.0 (Phase 3).",
        "about.ms4_yr": "Ergänzung",
        "about.ms4_title": "Datenbanken & Versionskontrolle",
        "about.ms4_sub": "Relationale Abfragen in <b>SQL</b> sowie Versionsverwaltung mit <b>Git / GitHub</b>.",
        "contact.title": "Interesse an Austausch zu Forschung, Praktikum oder Daten?",
        "contact.btn_email": "E-Mail senden",
        "footer.right": "Statistik · UFJF"
    },

    zh: {
        _meta_title: "Gabriel Mazzetti — 应用统计学与科学计算",
        "nav.home": "首页",
        "nav.work": "项目作品",
        "nav.about": "简介与教育",
        "nav.lang_header": "选择语言 / Language",
        "nav.contact": "联系我",
        "common.back_home": "← 返回首页",
        "common.view_case": "查看案例",
        "hero.eyebrow": "统计学 · 茹伊斯迪福拉联邦大学 (UFJF) · 巴西",
        "hero.title": "应用统计学<br>与科学计算",
        "hero.lead": "使用 R 与 Python 构建交互式数据应用、可复现统计分析与技术读物，以严谨的方法论支持实际决策。",
        "hero.cta_work": "浏览项目作品 ↓",
        "hero.cta_contact": "联系交流",
        "hero.focus_label": "核心方向",
        "hero.focus_text": "应用统计、统计建模与计算软件开发。",
        "work.title": "项目与技术决策",
        "work.subtitle": "已上线交互应用、科研课题与独立开发项目。",
        "p1.kicker": "01 / 科研训练项目 · 巴西农牧业研究公司 (Embrapa) · 2026",
        "p1.title": "种公牛遗传评估目录交互式探索系统",
        "p1.desc": "独立完成 Right Sire 系列 R Shiny 应用（乳用吉尔牛与吉罗兰多牛）的全部代码开发，将静态 PDF 评估报告转化为多维遗传筛选器、自定义选择指数、多公牛雷达对比图以及近交控制与热带适应性矩阵。",
        "p1.kpi1": "头吉尔种公牛 (PNMGL)",
        "p1.kpi2": "头吉罗兰多种公牛 (PMGG)",
        "p1.kpi3_val": "2 个应用",
        "p1.kpi3": "已部署云端运行",
        "p1.decision": "<strong>统计决策：</strong>主动剔除了置信区间过宽、对育种者缺乏实际指导意义的分析模块。",
        "p1.btn_case": "阅读完整案例",
        "p1.btn_gir": "打开 Gir 应用 ↗",
        "p1.btn_giro": "打开 Girolando 应用 ↗",
        "p1.tab_gir_rank": "Gir · 排名 (679)",
        "p1.tab_giro_ietg": "Girolando · 热带适应矩阵",
        "p1.tab_gir_sust": "Gir · 遗传可持续性",
        "p2.wurl": "98.88% 留一法准确率 · Wine UCI",
        "p2.kicker": "02 / 多元统计应用研究 · UFJF",
        "p2.title": "葡萄酒分类研究 (Wine UCI)",
        "p2.desc": "基于相关矩阵谱分解手动实现主成分分析 (PCA)，通过似然比检验确定因子数，并在 178 个样本上依据参数简约性原则选用线性判别分析 (LDA) 而非二次判别 (QDA)。",
        "p2.tag_pca": "谱分解 PCA",
        "p2.tag_fa": "因子分析",
        "p2.btn_report": "交互式报告 ↗",
        "p3.wurl": "7 个开源章节 · GitHub Pages",
        "p3.kicker": "03 / 科研训练项目 · UFJF · 2026年9月",
        "p3.title": "面向统计学者的 Python 数字教材",
        "p3.desc": "基于 Quarto 编写的可复现数字图书，涵盖 pandas 数据处理、NumPy 向量化与中心极限定理蒙特卡洛模拟，以及网页数据抓取 (Web Scraping)。",
        "p3.btn_book": "在线阅读图书 ↗",
        "p4.kicker": "05 / 独立个人项目",
        "p4.title": "KinoMap — 世界电影探索地图",
        "p4.desc": "基于 IMDb 官方数据集开发的独立网页应用，按国家探索主流商业院线之外的电影佳作。（托管于 Render 免费实例，首次唤醒约需 30 秒）。",
        "p4.btn_open": "访问网站 ↗",
        "p5.kicker": "06 / 探索性统计诊断",
        "p5.chip": "16.12% 离职率 · n=1,470",
        "p5.title": "员工离职影响因素分析 (IBM HR)",
        "p5.desc": "使用 R 与 Quarto 对 1,470 名员工数据进行描述性统计诊断，探究与主动离职相关的人口学、薪酬与晋升模式。",
        "p5.btn_report": "查看报告 ↗",
        "p6.kicker": "04 / 独立项目 · NHL · 2026",
        "p6.title": "Cup Race：谁将捧起斯坦利杯？",
        "p6.desc": "在常规赛期间估计 NHL 32 支球队夺冠概率的统计模型，网站每日更新。模型由我设计，编程得到 Claude 的协助。",
        "p6.kpi1": "支季后赛球队",
        "p6.kpi2": "个已检验假设",
        "p6.kpi3_val": "2 万次",
        "p6.kpi3": "每次更新的模拟",
        "p6.decision": "<strong>技术决策：</strong>使用 3 个变量而非 29 个，因为只有 17 个冠军样本，较大的模型预测更差。",
        "p6.tag_log": "逻辑回归",
        "about.eyebrow": "代码背后的方法论",
        "about.title": "拒绝黑箱，坚持分析严谨性",
        "about.p1": "作为 UFJF 统计学本科生，我注重将数理统计基础与计算实现相结合：深入理解估计量的数学性质（必要时从底层逐步编写算法），并交付清晰、可复现的分析工具。",
        "about.p2": "欢迎关于应用科研、数据分析实习及统计软件开发项目的交流与合作。",
        "about.ms_eyebrow": "学术机构经历与补充技能",
        "about.ms1_yr": "在读",
        "about.ms1_title": "统计学理学学士 — UFJF",
        "about.ms1_sub": "精确科学学院 · 巴西米纳斯吉拉斯州茹伊斯迪福拉。",
        "about.ms2_title": "巴西农牧业研究公司奶牛研究所 (Embrapa)",
        "about.ms2_sub": "本科生科研奖学金学者 (PNMGL & PMGG)。",
        "about.ms3_title": "UFJF 统计学系",
        "about.ms3_sub": "本科科研人员 · 工业 4.0 统计学习方向（第三阶段）。",
        "about.ms4_yr": "补充工具",
        "about.ms4_title": "数据库与版本控制",
        "about.ms4_sub": "熟练使用 <b>SQL</b> 进行关系型查询，并使用 <b>Git / GitHub</b> 管理可复现工作流。",
        "contact.title": "期待就科研课题、实习机会或数据项目与您交流",
        "contact.btn_email": "发送邮件",
        "footer.right": "统计学 · UFJF"
    },

    ar: {
        _meta_title: "غابرييل مازيتي — الإحصاء التطبيقي والحوسبة",
        "nav.home": "الرئيسية",
        "nav.work": "المشاريع",
        "nav.about": "نبذة والتكوين",
        "nav.lang_header": "اختر اللغة / Language",
        "nav.contact": "تواصل معي",
        "common.back_home": "العودة إلى الرئيسية ←",
        "common.view_case": "عرض الدراسة",
        "hero.eyebrow": "الإحصاء · جامعة UFJF · جويز دي فورا، البرازيل",
        "hero.title": "الإحصاء التطبيقي<br>والحوسبة",
        "hero.lead": "أطوّر تطبيقات تفاعلية وتحليلات قابلة للتكرار ومواد تقنية بلغتي R وPython لدعم اتخاذ القرارات المبنية على البيانات بدقة منهجية.",
        "hero.cta_work": "استكشف المشاريع ↓",
        "hero.cta_contact": "تواصل معي",
        "hero.focus_label": "مجال التركيز",
        "hero.focus_text": "الإحصاء التطبيقي، النمذجة الإحصائية، والتطوير الحاسوبي.",
        "work.title": "المشاريع والقرارات التقنية",
        "work.subtitle": "تطبيقات منشورة، أبحاث علمية ومشاريع مستقلة.",
        "p1.kicker": "01 / بحث علمي جامعي · Embrapa · 2026",
        "p1.title": "الاستكشاف التفاعلي لملخصات فحول الأبقار",
        "p1.desc": "برمجة كاملة لتطبيقات Right Sire بلغة R Shiny (لسلالتي Gir الحلوب وGirolando)، لتحويل تقارير PDF الثابتة إلى مرشحات وراثية متعددة المتغيرات ومؤشرات مخصصة ومخططات رادار ومصفوفات زواج الأقارب والتكيف المداري.",
        "p1.kpi1": "ثور Gir حلوب (PNMGL)",
        "p1.kpi2": "ثور Girolando (PMGG)",
        "p1.kpi3_val": "تطبيقان",
        "p1.kpi3": "قيد التشغيل السحابي",
        "p1.decision": "<strong>قرار إحصائي:</strong> استبعاد أداة ذات فترات ثقة واسعة جداً لضعف فائدتها العملية في قرارات المربين.",
        "p1.btn_case": "قراءة دراسة الحالة",
        "p1.btn_gir": "تطبيق Gir ↗",
        "p1.btn_giro": "تطبيق Girolando ↗",
        "p1.tab_gir_rank": "Gir · الترتيب (679)",
        "p1.tab_giro_ietg": "Girolando · التكيف المداري",
        "p1.tab_gir_sust": "Gir · الاستدامة الوراثية",
        "p2.wurl": "دقة 98.88% عبر LOOCV · Wine UCI",
        "p2.kicker": "02 / دراسة تطبيقية · UFJF",
        "p2.title": "تصنيف النبيذ (Wine UCI)",
        "p2.desc": "تنفيذ جبري يدوي لتحليل المركبات الرئيسية (PCA) عبر التفكيك الطيفي، واختيار العوامل باختبار نسبة الأرجحية، وتفضيل التحليل التمييزي الخطي (LDA) على التربيعي (QDA) لمبدأ الاقتصاد في المعلمات على 178 عينة.",
        "p2.tag_pca": "PCA طيفي",
        "p2.tag_fa": "تحليل عاملي",
        "p2.btn_report": "التقرير التفاعلي ↗",
        "p3.wurl": "7 فصول مفتوحة · GitHub Pages",
        "p3.kicker": "03 / بحث علمي جامعي · UFJF · سبتمبر 2026",
        "p3.title": "بايثون للإحصائيين: كتاب رقمي",
        "p3.desc": "تأليف كتاب رقمي قابل للتنفيذ عبر Quarto يرافق طلاب الإحصاء في معالجة البيانات ومحاكاة مونت كارلو لنظرية النهاية المركزية واستخراج بيانات الويب.",
        "p3.btn_book": "قراءة الكتاب الرقمي ↗",
        "p4.kicker": "05 / مشروع شخصي مستقل",
        "p4.title": "KinoMap — خريطة السينما العالمية",
        "p4.desc": "تطبيق ويب مستقل لاكتشاف الأفلام خارج النطاق التجاري المعتاد حسب الدولة بالاعتماد على بيانات IMDb الرسمية. (مستضاف على طبقة Render المجانية؛ قد يستغرق الفتح الأول نحو 30 ثانية).",
        "p4.btn_open": "فتح الموقع ↗",
        "p5.kicker": "06 / تشخيص استكشافي",
        "p5.chip": "معدل دوران 16.12% · n=1,470",
        "p5.title": "تحليل ترك العمل (IBM HR)",
        "p5.desc": "دراسة وصفية باستخدام R وQuarto للأنماط الديموغرافية والوظيفية المرتبطة بالاستقالة الطوعية.",
        "p5.btn_report": "فتح التقرير ↗",
        "p6.kicker": "04 / مشروع شخصي · NHL · 2026",
        "p6.title": "Cup Race: من سيرفع كأس ستانلي؟",
        "p6.desc": "نموذج إحصائي يقدّر فرص فوز فرق NHL الـ32 باللقب خلال الموسم العادي، في موقع يُحدَّث يوميًا. النموذج من إعدادي، والبرمجة بدعم من Claude.",
        "p6.kpi1": "فريقًا في الأدوار الإقصائية",
        "p6.kpi2": "فرضية مختبرة",
        "p6.kpi3_val": "20 ألف",
        "p6.kpi3": "محاكاة في كل تحديث",
        "p6.decision": "<strong>قرار تقني:</strong> ثلاثة متغيرات بدلًا من 29، لأن النماذج الأكبر كانت أسوأ تنبؤًا مع وجود 17 بطلًا فقط.",
        "p6.tag_log": "الانحدار اللوجستي",
        "about.eyebrow": "ما وراء الكود",
        "about.title": "الدقة التحليلية قبل الصندوق الأسود",
        "about.p1": "طالب بكالوريوس في الإحصاء بجامعة UFJF، أحرص على الجمع بين الأساس الرياضي والتطوير البرمجي: فهم السلوك الرياضي للطرق الإحصائية وبناء أدوات واضحة وقابلة للتكرار.",
        "about.p2": "أرحب بفرص البحث التطبيقي والتدريب والمشاريع في مجالات النمذجة الإحصائية وتحليل البيانات وبناء التطبيقات التحليلية.",
        "about.ms_eyebrow": "الانتماءات المؤسسية والأدوات المكملة",
        "about.ms1_yr": "قيد الدراسة",
        "about.ms1_title": "بكالوريوس في الإحصاء — UFJF",
        "about.ms1_sub": "معهد العلوم الدقيقة · جويز دي فورا، البرازيل.",
        "about.ms2_title": "مؤسسة Embrapa لأبحاث أبقار الحليب",
        "about.ms2_sub": "باحث منحة بحثية جامعية (PNMGL & PMGG).",
        "about.ms3_title": "قسم الإحصاء — جامعة UFJF",
        "about.ms3_sub": "بحث علمي جامعي · مسار الصناعة 4.0 (المرحلة 3).",
        "about.ms4_yr": "أدوات إضافية",
        "about.ms4_title": "قواعد البيانات وإدارة الإصدارات",
        "about.ms4_sub": "استعلامات علائقية بلغة <b>SQL</b> وإدارة الإصدارات عبر <b>Git / GitHub</b>.",
        "contact.title": "هل نتحاور حول البحث العلمي أو التدريب أو مشاريع البيانات؟",
        "contact.btn_email": "إرسال بريد إلكتروني",
        "footer.right": "الإحصاء · UFJF"
    },

    ru: {
        _meta_title: "Габриэл Маззетти — Прикладная статистика и вычисления",
        "nav.home": "Главная",
        "nav.work": "Проекты",
        "nav.about": "Обо мне и Образование",
        "nav.lang_header": "Язык / Language",
        "nav.contact": "Связаться",
        "common.back_home": "← На главную",
        "common.view_case": "Кейс",
        "hero.eyebrow": "Статистика · UFJF · Жуис-ди-Фора, Бразилия",
        "hero.title": "Прикладная статистика<br>и Вычисления",
        "hero.lead": "Разрабатываю интерактивные веб-приложения, воспроизводимые аналитические исследования и технические материалы на R и Python для поддержки решений на основе данных.",
        "hero.cta_work": "Смотреть проекты ↓",
        "hero.cta_contact": "Связаться",
        "hero.focus_label": "Направление работы",
        "hero.focus_text": "Прикладная статистика, моделирование и вычислительная разработка.",
        "work.title": "Проекты и Решения",
        "work.subtitle": "Опубликованные приложения, исследования и авторские разработки.",
        "p1.kicker": "01 / Научная работа · Embrapa · 2026",
        "p1.title": "Интерактивный анализ каталогов быков-производителей",
        "p1.desc": "Полная разработка веб-приложений Right Sire на R Shiny (породы молочный Гир и Жироландо): замена статических PDF-отчетов на многомерные генетические фильтры, пользовательские индексы, радар-диаграммы и матрицы инбридинга и тропической адаптации.",
        "p1.kpi1": "быков Гир (PNMGL)",
        "p1.kpi2": "быков Жироландо (PMGG)",
        "p1.kpi3_val": "2 приложения",
        "p1.kpi3": "развернуты в облаке",
        "p1.decision": "<strong>Техническое решение:</strong> исключен модуль со слишком широкими доверительными интервалами, не дававшими практической пользы селекционеру.",
        "p1.btn_case": "Читать кейс",
        "p1.btn_gir": "Приложение Gir ↗",
        "p1.btn_giro": "Приложение Girolando ↗",
        "p1.tab_gir_rank": "Gir · Рейтинг (679)",
        "p1.tab_giro_ietg": "Girolando · Матрица IETG",
        "p1.tab_gir_sust": "Gir · Родство",
        "p2.wurl": "Точность 98,88% LOOCV · Wine UCI",
        "p2.kicker": "02 / Прикладное исследование · UFJF",
        "p2.title": "Классификация вин (Wine UCI)",
        "p2.desc": "Ручная реализация PCA через спектральное разложение, выбор числа факторов критерием отношения правдоподобия и выбор LDA вместо QDA по принципу экономности параметров на 178 образцах.",
        "p2.tag_pca": "Спектральный PCA",
        "p2.tag_fa": "Факторный анализ",
        "p2.btn_report": "Интерактивный отчет ↗",
        "p3.wurl": "7 открытых глав · GitHub Pages",
        "p3.kicker": "03 / Научная работа · UFJF · Сен 2026",
        "p3.title": "Python для статистиков: Цифровая книга",
        "p3.desc": "Авторское учебное пособие в Quarto с исполняемым кодом: обработка таблиц в pandas, метод Монте-Карло для ЦПТ в NumPy и сбор данных методом веб-скрейпинга.",
        "p3.btn_book": "Читать книгу ↗",
        "p4.kicker": "05 / Независимый личный проект",
        "p4.title": "KinoMap — Карта мирового кино",
        "p4.desc": "Авторское веб-приложение для поиска некоммерческого кино по странам на основе официальных наборов данных IMDb. (Бесплатный тариф Render; первый запуск ~30 сек).",
        "p4.btn_open": "Открыть сайт ↗",
        "p5.kicker": "06 / Разведочный анализ",
        "p5.chip": "16,12% текучесть · n=1 470",
        "p5.title": "Employee Attrition (IBM HR)",
        "p5.desc": "Описательное исследование на R и Quarto демографических и карьерных факторов добровольного увольнения сотрудников.",
        "p5.btn_report": "Открыть отчет ↗",
        "p6.kicker": "04 / Личный проект · НХЛ · 2026",
        "p6.title": "Cup Race: кто поднимет Кубок Стэнли?",
        "p6.desc": "Статистическая модель, оценивающая шансы на титул всех 32 команд НХЛ в ходе регулярного чемпионата, на ежедневно обновляемом сайте. Модель моя; программирование при поддержке Claude.",
        "p6.kpi1": "команд плей-офф",
        "p6.kpi2": "проверенных гипотез",
        "p6.kpi3_val": "20 тыс.",
        "p6.kpi3": "симуляций за обновление",
        "p6.decision": "<strong>Техническое решение:</strong> три переменные вместо 29: при всего 17 чемпионах более крупные модели предсказывали хуже.",
        "p6.tag_log": "Логистическая регрессия",
        "about.eyebrow": "Подход к работе",
        "about.title": "Аналитическая строгость вместо «черного ящика»",
        "about.p1": "Студент бакалавриата по статистике в UFJF. Сочетаю математический фундамент с программной реализацией: от проверки предпосылок и ручной реализации алгоритмов до создания удобных воспроизводимых инструментов.",
        "about.p2": "Открыт к предложениям о стажировке, прикладных исследованиях и проектах в области статистического моделирования и анализа данных.",
        "about.ms_eyebrow": "Академические связи и дополнительные инструменты",
        "about.ms1_yr": "В процессе",
        "about.ms1_title": "Бакалавриат по статистике — UFJF",
        "about.ms1_sub": "Институт точных наук · Жуис-ди-Фора, Бразилия.",
        "about.ms2_title": "Embrapa (Молочное скотоводство)",
        "about.ms2_sub": "Стипендиат программы научных исследований (PNMGL и PMGG).",
        "about.ms3_title": "Кафедра статистики — UFJF",
        "about.ms3_sub": "Исследователь · Направление «Индустрия 4.0» (Фаза 3).",
        "about.ms4_yr": "Дополнительно",
        "about.ms4_title": "Базы данных и контроль версий",
        "about.ms4_sub": "Реляционные запросы на <b>SQL</b> и работа с <b>Git / GitHub</b>.",
        "contact.title": "Обсудим исследования, стажировку или проекты с данными?",
        "contact.btn_email": "Написать письмо",
        "footer.right": "Статистика · UFJF"
    },

    hi: {
        _meta_title: "गैब्रियल माज़ेत्ती — अनुप्रयुक्त सांख्यिकी और संगणन",
        "nav.home": "मुख्य पृष्ठ",
        "nav.work": "परियोजनाएँ",
        "nav.about": "परिचय व शिक्षा",
        "nav.lang_header": "भाषा चुनें / Language",
        "nav.contact": "संपर्क करें",
        "common.back_home": "← मुख्य पृष्ठ पर लौटें",
        "common.view_case": "केस स्टडी",
        "hero.eyebrow": "सांख्यिकी · UFJF · जुइज़ दे फ़ोरा, ब्राज़ील",
        "hero.title": "अनुप्रयुक्त सांख्यिकी<br>एवं संगणन",
        "hero.lead": "डेटा-आधारित निर्णयों को विधिपूर्वक सहयोग देने के लिए मैं R और Python में इंटरैक्टिव अनुप्रयोग, पुनरुत्पादनीय विश्लेषण और तकनीकी सामग्री विकसित करता हूँ।",
        "hero.cta_work": "परियोजनाएँ देखें ↓",
        "hero.cta_contact": "संपर्क करें",
        "hero.focus_label": "कार्य क्षेत्र",
        "hero.focus_text": "अनुप्रयुक्त सांख्यिकी, मॉडलिंग और कम्प्यूटेशनल विकास।",
        "work.title": "परियोजनाएँ और निर्णय",
        "work.subtitle": "प्रकाशित अनुप्रयोग, शोध कार्य और स्वतंत्र प्रोजेक्ट।",
        "p1.kicker": "01 / स्नातक शोध · Embrapa · 2026",
        "p1.title": "सांड मूल्यांकन सारांशों का इंटरैक्टिव अन्वेषण",
        "p1.desc": "Right Sire R Shiny अनुप्रयोगों (डेयरी गिर और जिरोलैंडो) की संपूर्ण प्रोग्रामिंग — स्थिर PDF तालिकाओं को बहुचर आनुवंशिक फ़िल्टर, कस्टम सूचकांक, रडार चार्ट तथा अंतःप्रजनन व उष्णकटिबंधीय अनुकूलन मैट्रिक्स में बदलना।",
        "p1.kpi1": "गिर सांड (PNMGL)",
        "p1.kpi2": "जिरोलैंडो सांड (PMGG)",
        "p1.kpi3_val": "2 ऐप्स",
        "p1.kpi3": "क्लाउड पर सक्रिय",
        "p1.decision": "<strong>तकनीकी निर्णय:</strong> अत्यधिक चौड़े विश्वास अंतराल वाले मॉड्यूल को हटाया गया क्योंकि वह व्यावहारिक चयन के लिए कम उपयोगी था।",
        "p1.btn_case": "केस स्टडी पढ़ें",
        "p1.btn_gir": "Gir ऐप ↗",
        "p1.btn_giro": "Girolando ऐप ↗",
        "p1.tab_gir_rank": "Gir · रैंकिंग (679)",
        "p1.tab_giro_ietg": "Girolando · IETG अनुकूलन",
        "p1.tab_gir_sust": "Gir · आनुवंशिक संतुलन",
        "p2.wurl": "98.88% LOOCV सटीकता · Wine UCI",
        "p2.kicker": "02 / अनुप्रयुक्त अध्ययन · UFJF",
        "p2.title": "वाइन वर्गीकरण (Wine UCI)",
        "p2.desc": "स्पेक्ट्रल अपघटन द्वारा PCA का मैनुअल कार्यान्वयन, संभावना-अनुपात परीक्षण से कारक चयन और 178 नमूनों में पैरामीट्रिक मितव्ययिता के आधार पर QDA की तुलना में LDA का चयन।",
        "p2.tag_pca": "स्पेक्ट्रल PCA",
        "p2.tag_fa": "कारक विश्लेषण",
        "p2.btn_report": "इंटरैक्टिव रिपोर्ट ↗",
        "p3.wurl": "7 खुले अध्याय · GitHub Pages",
        "p3.kicker": "03 / स्नातक शोध · UFJF · सितम्बर 2026",
        "p3.title": "सांख्यिकीविदों के लिए Python: डिजिटल पुस्तक",
        "p3.desc": "Quarto में निर्मित निष्पादन-योग्य पुस्तक जो pandas डेटा प्रबंधन, केंद्रीय सीमा प्रमेय के मोंटे कार्लो सिमुलेशन और वेब स्क्रैपिंग सिखाती है।",
        "p3.btn_book": "डिजिटल पुस्तक पढ़ें ↗",
        "p4.kicker": "05 / स्वतंत्र व्यक्तिगत प्रोजेक्ट",
        "p4.title": "KinoMap — विश्व सिनेमा मानचित्र",
        "p4.desc": "आधिकारिक IMDb डेटासेट की सहायता से देश-वार गैर-व्यावसायिक फिल्मों को खोजने का वेब अनुप्रयोग। (Render निःशुल्क सर्वर पर होस्टेड; पहली बार खुलने में ~30 सेकंड लग सकते हैं)।",
        "p4.btn_open": "वेबसाइट खोलें ↗",
        "p5.kicker": "06 / अन्वेषणात्मक निदान",
        "p5.chip": "16.12% नौकरी छोड़ने की दर · n=1,470",
        "p5.title": "Employee Attrition (IBM HR)",
        "p5.desc": "स्वैच्छिक कर्मचारी पलायन से जुड़े जनसांख्यिकीय और वेतन पैटर्न का R व Quarto में वर्णनात्मक अध्ययन।",
        "p5.btn_report": "रिपोर्ट खोलें ↗",
        "p6.kicker": "04 / स्वतंत्र प्रोजेक्ट · NHL · 2026",
        "p6.title": "Cup Race: स्टेनली कप कौन उठाएगा?",
        "p6.desc": "नियमित सीज़न के दौरान NHL की सभी 32 टीमों की खिताब जीतने की संभावना का अनुमान लगाने वाला सांख्यिकीय मॉडल, रोज़ अपडेट होने वाली वेबसाइट पर। मॉडल मेरा है; प्रोग्रामिंग Claude के सहयोग से।",
        "p6.kpi1": "प्लेऑफ़ टीमें",
        "p6.kpi2": "परखी गई परिकल्पनाएँ",
        "p6.kpi3_val": "20 हज़ार",
        "p6.kpi3": "सिमुलेशन प्रति अपडेट",
        "p6.decision": "<strong>तकनीकी निर्णय:</strong> 29 के बजाय तीन चर, क्योंकि केवल 17 चैंपियनों के साथ बड़े मॉडल का पूर्वानुमान कमज़ोर था।",
        "p6.tag_log": "लॉजिस्टिक रिग्रेशन",
        "about.eyebrow": "कोड के पीछे की सोच",
        "about.title": "ब्लैक-बॉक्स से पहले विश्लेषणात्मक कठोरता",
        "about.p1": "UFJF में सांख्यिकी स्नातक छात्र के रूप में मैं गणितीय आधार और सॉफ्टवेयर विकास को जोड़ता हूँ — विधियों के गणितीय व्यवहार को गहराई से समझना और उपयोगकर्ता के लिए स्पष्ट व पुनरुत्पादनीय उपकरण बनाना।",
        "about.p2": "मैं सांख्यिकीय मॉडलिंग, डेटा विश्लेषण और विश्लेषणात्मक अनुप्रयोग विकास से जुड़े शोध व इंटर्नशिप अवसरों के लिए उपलब्ध हूँ।",
        "about.ms_eyebrow": "संस्थागत संबद्धता और पूरक कौशल",
        "about.ms1_yr": "अध्ययनरत",
        "about.ms1_title": "सांख्यिकी स्नातक (B.Sc.) — UFJF",
        "about.ms1_sub": "सटीक विज्ञान संस्थान · जुइज़ दे फ़ोरा, ब्राज़ील।",
        "about.ms2_title": "Embrapa डेयरी मवेशी अनुसंधान",
        "about.ms2_sub": "स्नातक शोध फ़ेलो (PNMGL एवं PMGG)।",
        "about.ms3_title": "सांख्यिकी विभाग — UFJF",
        "about.ms3_sub": "स्नातक शोधकर्ता · इंडस्ट्री 4.0 (चरण 3)।",
        "about.ms4_yr": "पूरक",
        "about.ms4_title": "डेटाबेस और संस्करण नियंत्रण",
        "about.ms4_sub": "<b>SQL</b> द्वारा रिलेशनल क्वेरी तथा <b>Git / GitHub</b> द्वारा संस्करण प्रबंधन।",
        "contact.title": "शोध, इंटर्नशिप या डेटा प्रोजेक्ट्स पर बात करें?",
        "contact.btn_email": "ईमेल भेजें",
        "footer.right": "सांख्यिकी · UFJF"
    }
};

(function initPortfolioI18n() {
    const SUPPORTED = ["pt", "en", "es", "fr", "de", "zh", "ar", "ru", "hi"];
    const LANG_TAG_MAP = {
        pt: "pt-BR",
        en: "en",
        es: "es",
        fr: "fr",
        de: "de",
        zh: "zh",
        ar: "ar",
        ru: "ru",
        hi: "hi"
    };

    function getInitialLang() {
        const params = new URLSearchParams(window.location.search);
        const fromUrl = (params.get("lang") || "").toLowerCase();
        if (SUPPORTED.includes(fromUrl)) return fromUrl;
        try {
            const saved = localStorage.getItem("gm_portfolio_lang");
            if (saved && SUPPORTED.includes(saved)) return saved;
        } catch (_) {}
        return "pt";
    }

    function applyLanguage(lang) {
        if (!SUPPORTED.includes(lang)) lang = "pt";
        const dict = Object.assign(
            {},
            PORTFOLIO_I18N.pt,
            (window.PORTFOLIO_I18N_CASES && window.PORTFOLIO_I18N_CASES.pt) || {},
            PORTFOLIO_I18N[lang] || {},
            (window.PORTFOLIO_I18N_CASES && window.PORTFOLIO_I18N_CASES[lang]) || {}
        );

        document.documentElement.lang = LANG_TAG_MAP[lang] || lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

        const pageTitleKey = document.body.getAttribute("data-title-key") || "_meta_title";
        if (dict[pageTitleKey]) {
            document.title = dict[pageTitleKey];
        }

        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-html]").forEach(el => {
            const key = el.getAttribute("data-i18n-html");
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        const currentBadge = document.getElementById("lang-current");
        if (currentBadge) currentBadge.textContent = lang.toUpperCase();

        document.querySelectorAll(".lang-option").forEach(btn => {
            const isSel = btn.getAttribute("data-lang") === lang;
            btn.setAttribute("aria-selected", isSel ? "true" : "false");
        });

        try {
            localStorage.setItem("gm_portfolio_lang", lang);
        } catch (_) {}

        translateInternalPageBody(lang);
    }

    async function translateInternalPageBody(lang) {
        const caseMain = document.querySelector("main.case-page, main.internal-page");
        if (!caseMain) return;

        const nodes = Array.from(
            caseMain.querySelectorAll("h1, h2, h3, p, li, figcaption, .eyebrow, .section-label, .number, .stat span, .stat strong, .cta, .btn-claro, .btn-contorno, .btn-projeto, .link-github")
        ).filter(el => !el.hasAttribute("data-i18n") && !el.hasAttribute("data-i18n-html") && el.children.length <= 3);

        nodes.forEach(el => {
            if (!el.hasAttribute("data-orig-text")) {
                el.setAttribute("data-orig-text", el.textContent);
            }
        });

        if (lang === "pt") {
            nodes.forEach(el => {
                el.textContent = el.getAttribute("data-orig-text");
            });
            return;
        }

        // Tradução revisada, quando a página traz uma, tem prioridade sobre a automática
        const revisado = (window.PORTFOLIO_I18N_TEXTOS || {})[lang];
        if (revisado) {
            nodes.forEach(el => {
                const orig = el.getAttribute("data-orig-text").trim();
                el.textContent = revisado[orig] || orig;
            });
            return;
        }

        const cacheKey = "gm_i18n_page_" + window.location.pathname + "_" + lang;
        try {
            const cached = sessionStorage.getItem(cacheKey);
            if (cached) {
                const parsed = JSON.parse(cached);
                nodes.forEach((el, i) => {
                    if (parsed[i]) el.textContent = parsed[i];
                });
                return;
            }
        } catch (_) {}

        const tlMap = { zh: "zh-CN" };
        const tl = tlMap[lang] || lang;
        const SEP = " ||| ";
        const originals = nodes.map(el => el.getAttribute("data-orig-text").trim());

        // Divide em lotes curtos para tradução limpa nas páginas internas de case
        const translated = originals.slice();
        const batchSize = 12;
        try {
            for (let i = 0; i < originals.length; i += batchSize) {
                const slice = originals.slice(i, i + batchSize);
                const joined = slice.join(SEP);
                const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=pt&tl=" + encodeURIComponent(tl) + "&dt=t&q=" + encodeURIComponent(joined);
                const resp = await fetch(url);
                if (!resp.ok) continue;
                const data = await resp.json();
                const fullText = (data[0] || []).map(part => part[0]).join("");
                const parts = fullText.split(/\s*\|\|\|\s*/);
                for (let j = 0; j < slice.length; j++) {
                    if (parts[j]) translated[i + j] = parts[j].trim();
                }
            }
            if ((localStorage.getItem("gm_portfolio_lang") || "pt") === lang) {
                nodes.forEach((el, idx) => {
                    if (translated[idx]) el.textContent = translated[idx];
                });
            }
            sessionStorage.setItem(cacheKey, JSON.stringify(translated));
        } catch (_) {
            // Se offline, mantém o texto técnico original sem quebrar o layout
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        const toggle = document.getElementById("lang-toggle");
        const menu = document.getElementById("lang-menu");

        function closeMenu() {
            if (!menu || !toggle) return;
            menu.hidden = true;
            toggle.setAttribute("aria-expanded", "false");
        }

        if (toggle && menu) {
            toggle.addEventListener("click", (e) => {
                e.stopPropagation();
                const isOpen = !menu.hidden;
                menu.hidden = isOpen;
                toggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
            });

            menu.querySelectorAll(".lang-option").forEach(btn => {
                btn.addEventListener("click", () => {
                    const chosen = btn.getAttribute("data-lang");
                    applyLanguage(chosen);
                    closeMenu();
                });
            });

            document.addEventListener("click", (e) => {
                if (!menu.hidden && !menu.contains(e.target) && e.target !== toggle) {
                    closeMenu();
                }
            });

            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && !menu.hidden) {
                    closeMenu();
                    toggle.focus();
                }
            });
        }

        applyLanguage(getInitialLang());
    });
})();
