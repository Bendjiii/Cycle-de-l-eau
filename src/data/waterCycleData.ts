export type CycleZone = 'atmosphere' | 'surface' | 'souterrain';

export interface WaterCycleStage {
  id: string;
  order: number;
  title: string;
  shortLabel: string;
  zone: CycleZone;
  zoneLabel: string;
  stateChange: string;
  /** Percentage position in the 1000x620 diorama viewBox */
  x: number;
  y: number;
  summary: string;
  explanation: string;
  funFact: string;
  simulationHint: string;
  /** Next logical step id in the guided droplet tour */
  nextStageId: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  targetStageId: string;
  options: {
    id: string;
    label: string;
  }[];
  explanation: string;
}

export const ZONE_FILTERS: { id: 'all' | CycleZone; label: string }[] = [
  { id: 'all', label: 'Tout voir' },
  { id: 'atmosphere', label: 'Atmosphère' },
  { id: 'surface', label: 'Surface' },
  { id: 'souterrain', label: 'Souterrain' },
];

export const WATER_CYCLE_STAGES: WaterCycleStage[] = [
  {
    id: 'oceans',
    order: 1,
    title: 'Les océans',
    shortLabel: 'Les océans',
    zone: 'surface',
    zoneLabel: 'Réservoir marin',
    stateChange: 'État liquide · 96,5 % de l’eau',
    x: 84,
    y: 74,
    summary:
      'Le grand point de départ : presque toute l’eau de la Terre y séjourne avant de repartir vers le ciel.',
    explanation:
      'Les océans et les mers stockent environ 96,5 % de toute l’eau de la planète. Sous l’effet de la chaleur du Soleil, leur surface alimente en continu l’atmosphère en vapeur d’eau.',
    funFact:
      'Une molécule d’eau reste en moyenne plus de 3 000 ans dans l’océan avant de s’évaporer !',
    simulationHint: 'Augmente la température pour accélérer le départ de la vapeur depuis l’océan.',
    nextStageId: 'evaporation',
  },
  {
    id: 'evaporation',
    order: 2,
    title: 'Évaporation',
    shortLabel: 'Évaporation',
    zone: 'atmosphere',
    zoneLabel: 'Atmosphère',
    stateChange: 'Liquide → Gaz (vapeur)',
    x: 80.5,
    y: 43,
    summary:
      'Chauffée par le Soleil, l’eau liquide devient un gaz invisible qui s’élève dans les airs.',
    explanation:
      'L’énergie solaire agite les molécules d’eau à la surface des océans, des lacs et des rivières jusqu’à ce qu’elles s’échappent dans l’air sous forme de vapeur. Le sel reste dans l’océan : l’eau qui monte est douce.',
    funFact:
      'Environ 86 % de l’évaporation mondiale provient directement des océans.',
    simulationHint: 'Plus le Soleil chauffe, plus le flux ascendant de vapeur s’intensifie.',
    nextStageId: 'evapotranspiration',
  },
  {
    id: 'evapotranspiration',
    order: 3,
    title: 'Évapotranspiration',
    shortLabel: 'Évapotranspiration',
    zone: 'atmosphere',
    zoneLabel: 'Atmosphère & Vivant',
    stateChange: 'Liquide → Gaz via plantes et sols',
    x: 61.5,
    y: 37.5,
    summary:
      'Les plantes puisent l’eau du sol par leurs racines et la rejettent en vapeur par leurs feuilles.',
    explanation:
      'C’est la combinaison de l’évaporation du sol et de la transpiration des végétaux (et dans une moindre mesure des animaux). Les forêts agissent comme de véritables pompes à vapeur vers l’atmosphère.',
    funFact:
      'Un grand chêne peut libérer plus de 400 litres de vapeur d’eau en une seule journée d’été.',
    simulationHint: 'Une chaleur élevée stimule aussi la transpiration des plantes.',
    nextStageId: 'condensation',
  },
  {
    id: 'condensation',
    order: 4,
    title: 'Condensation',
    shortLabel: 'Condensation',
    zone: 'atmosphere',
    zoneLabel: 'Atmosphère',
    stateChange: 'Gaz → Minuscules gouttelettes',
    x: 80.5,
    y: 21,
    summary:
      'En altitude, l’air refroidit et la vapeur se transforme en millions de gouttelettes qui forment les nuages.',
    explanation:
      'Plus l’air chaud chargé de vapeur monte, plus il se refroidit. La vapeur se condense autour de minuscules poussières en suspension pour créer des gouttelettes d’eau liquide ou de fins cristaux de glace visibles : les nuages.',
    funFact:
      'Un cumulus moyen pèse environ 500 tonnes, soit autant qu’une centaine d’éléphants, mais reste suspendu grâce aux courants d’air !',
    simulationHint: 'Monte le taux d’humidité pour épaissir les nuages.',
    nextStageId: 'atmosphere',
  },
  {
    id: 'atmosphere',
    order: 5,
    title: 'L’atmosphère',
    shortLabel: 'L’atmosphère',
    zone: 'atmosphere',
    zoneLabel: 'Atmosphère',
    stateChange: 'Transport gazeux et nuageux',
    x: 49.5,
    y: 12.5,
    summary:
      'Les vents transportent les nuages et la vapeur d’eau au-dessus des océans jusqu’aux continents.',
    explanation:
      'L’atmosphère joue le rôle d’autoroute aérienne de l’eau. Même si elle ne contient qu’une infime fraction de l’eau terrestre, elle la déplace sans relâche sur des milliers de kilomètres.',
    funFact:
      'Si toute l’eau de l’atmosphère tombait d’un seul coup, elle recouvrirait la Terre d’environ 2,5 cm de pluie.',
    simulationHint: 'Observe les masses nuageuses glisser de l’océan vers les montagnes.',
    nextStageId: 'vapeur-volcanique',
  },
  {
    id: 'vapeur-volcanique',
    order: 6,
    title: 'Vapeur volcanique',
    shortLabel: 'Vapeur volcanique',
    zone: 'atmosphere',
    zoneLabel: 'Atmosphère & Géologie',
    stateChange: 'Eau profonde → Gaz',
    x: 16,
    y: 17.5,
    summary:
      'Les volcans libèrent dans le ciel de la vapeur d’eau piégée dans les profondeurs de la croûte terrestre.',
    explanation:
      'Lors des éruptions ou via les fumerolles, le magma dégaze d’énormes quantités de vapeur d’eau. Ce phénomène naturel participe au renouvellement de l’eau atmosphérique depuis les origines de la Terre.',
    funFact:
      'La vapeur d’eau représente souvent 60 % à 90 % des gaz émis lors d’une éruption volcanique.',
    simulationHint: 'Le panache volcanique s’ajoute à l’humidité de l’atmosphère.',
    nextStageId: 'sublimation',
  },
  {
    id: 'sublimation',
    order: 7,
    title: 'Sublimation & Désublimation',
    shortLabel: 'Sublimation',
    zone: 'atmosphere',
    zoneLabel: 'Atmosphère froide',
    stateChange: 'Solide ↔ Gaz (sans phase liquide)',
    x: 38.5,
    y: 24.5,
    summary:
      'En haute montagne, la glace peut passer directement à l’état de vapeur, et inversement !',
    explanation:
      'La sublimation transforme directement la neige ou la glace en vapeur sous l’effet du Soleil et du vent sec, sans fondre. La désublimation (ou condensation solide) fait l’inverse : la vapeur forme directement des cristaux de glace.',
    funFact:
      'C’est le même principe qui fait rétrécir les glaçons oubliés au fond d’un congélateur.',
    simulationHint: 'Ces doubles flèches relient directement l’air froid d’altitude et les sommets.',
    nextStageId: 'precipitation',
  },
  {
    id: 'precipitation',
    order: 8,
    title: 'Précipitation',
    shortLabel: 'Précipitation',
    zone: 'atmosphere',
    zoneLabel: 'Atmosphère → Sol',
    stateChange: 'Nuage → Pluie, neige ou grêle',
    x: 29.5,
    y: 32,
    summary:
      'Devenues trop lourdes pour flotter dans le nuage, les gouttes ou cristaux tombent vers le sol.',
    explanation:
      'Lorsque les gouttelettes d’un nuage fusionnent et grossissent, la gravité l’emporte sur les courants d’air ascendants. Selon la température, l’eau retombe en pluie, en neige ou en grêle.',
    funFact:
      'Une goutte de pluie met en moyenne 2 minutes pour tomber d’un nuage situé à 1 000 mètres d’altitude.',
    simulationHint: 'Au-dessus de 55 % d’humidité, l’averse et les éclairs s’activent !',
    nextStageId: 'brouillard-rosee',
  },
  {
    id: 'brouillard-rosee',
    order: 9,
    title: 'Brouillard et rosée',
    shortLabel: 'Brouillard & rosée',
    zone: 'surface',
    zoneLabel: 'Surface & Basse atmosphère',
    stateChange: 'Gaz → Gouttelettes au ras du sol',
    x: 39.5,
    y: 39.5,
    summary:
      'Quand l’air humide refroidit au contact du sol frais, il forme un nuage au ras de terre ou de fines gouttes.',
    explanation:
      'Le brouillard est un nuage qui touche le sol, tandis que la rosée apparaît la nuit lorsque la vapeur d’eau se condense directement sur l’herbe et les feuilles refroidies.',
    funFact:
      'Dans certains déserts côtiers, des filets spéciaux capturent l’eau du brouillard pour approvisionner des villages.',
    simulationHint: 'Une forte humidité avec une température douce favorise le brouillard en vallée.',
    nextStageId: 'glace-neige',
  },
  {
    id: 'glace-neige',
    order: 10,
    title: 'Glace et neige',
    shortLabel: 'Glace et neige',
    zone: 'surface',
    zoneLabel: 'Cryosphère & Sommets',
    stateChange: 'Stockage à l’état solide',
    x: 11.5,
    y: 36,
    summary:
      'En haute montagne et aux pôles, l’eau est conservée sous forme de glaciers et de manteau neigeux.',
    explanation:
      'Les glaciers et calottes glaciaires constituent le plus grand réservoir d’eau douce de la Terre. Cette eau solide peut rester immobilisée pendant des siècles avant de fondre.',
    funFact:
      'Près de 69 % de toute l’eau douce de la planète est bloquée dans les glaces et les neiges éternelles.',
    simulationHint: 'La réserve neigeuse alimente les rivières dès que la température remonte.',
    nextStageId: 'fonte-neiges',
  },
  {
    id: 'fonte-neiges',
    order: 11,
    title: 'Fonte des neiges',
    shortLabel: 'Fonte des neiges',
    zone: 'surface',
    zoneLabel: 'Surface montagneuse',
    stateChange: 'Solide → Liquide',
    x: 18.8,
    y: 45.5,
    summary:
      'Quand l’air se réchauffe, la neige et la glace fondent et libèrent des torrents d’eau douce.',
    explanation:
      'Au printemps et en été, le rayonnement solaire transforme la neige accumulée en eau liquide. Cette eau de fonte nourrit les cours d’eau ou s’infiltre doucement dans le sol.',
    funFact:
      'Plus d’un milliard d’habitants sur Terre dépendent de la fonte saisonnière des neiges pour leur eau potable.',
    simulationHint: 'Augmente la température pour voir le débit de fonte s’accélérer.',
    nextStageId: 'ruissellement',
  },
  {
    id: 'ruissellement',
    order: 12,
    title: 'Ruissellement',
    shortLabel: 'Ruissellement',
    zone: 'surface',
    zoneLabel: 'Surface terrestre',
    stateChange: 'Écoulement liquide en pente',
    x: 51.2,
    y: 49.5,
    summary:
      'L’eau de pluie et de fonte glisse sur la pente du terrain sans s’enfoncer dans le sol.',
    explanation:
      'Lorsque le sol est saturé, imperméable (roche, bitume) ou très pentu, l’eau ruisselle en surface. Elle rejoint rapidement les ruisseaux, les lacs ou directement la mer.',
    funFact:
      'Le ruissellement sculpte peu à peu les vallées et transporte des minéraux jusqu’aux océans.',
    simulationHint: 'Les flèches bleues de surface montrent le chemin rapide vers la vallée.',
    nextStageId: 'debit-rivieres',
  },
  {
    id: 'debit-rivieres',
    order: 13,
    title: 'Débit des rivières',
    shortLabel: 'Débit des rivières',
    zone: 'surface',
    zoneLabel: 'Surface fluviale',
    stateChange: 'Liquide en mouvement',
    x: 35.5,
    y: 56,
    summary:
      'Les ruisseaux s’unissent pour former des rivières et des fleuves qui descendent vers les lacs et l’océan.',
    explanation:
      'Le débit des rivières collecte les eaux du ruissellement, de la fonte des neiges et des sources souterraines. Il constitue une artère vitale pour les écosystèmes et les villes.',
    funFact:
      'L’Amazone déverse à lui seul près d’un cinquième de toute l’eau douce qui arrive dans les océans.',
    simulationHint: 'Plus il pleut ou fond en amont, plus le courant fluvial s’intensifie.',
    nextStageId: 'stockage-eau-douce',
  },
  {
    id: 'stockage-eau-douce',
    order: 14,
    title: 'Stockage d’eau douce',
    shortLabel: 'Stockage d’eau douce',
    zone: 'surface',
    zoneLabel: 'Lacs & Bassins',
    stateChange: 'Réservoir liquide continental',
    x: 43,
    y: 66.5,
    summary:
      'Les lacs, étangs et zones humides retiennent l’eau douce à la surface des continents.',
    explanation:
      'Ces retenues naturelles stockent l’eau issue des rivières et des nappes affleurantes. Elles servent de réserve pour la faune, la flore et l’évaporation locale.',
    funFact:
      'Tous les lacs d’eau douce de la Terre réunis ne représentent qu’environ 0,26 % de l’eau douce mondiale !',
    simulationHint: 'Une partie de l’eau du lac s’évapore à nouveau vers les nuages.',
    nextStageId: 'infiltration',
  },
  {
    id: 'infiltration',
    order: 15,
    title: 'Infiltration',
    shortLabel: 'Infiltration',
    zone: 'souterrain',
    zoneLabel: 'Sol → Sous-sol',
    stateChange: 'Liquide filtré par les roches',
    x: 9.5,
    y: 67,
    summary:
      'Une grande partie de la pluie et de la neige fondue s’enfonce dans la terre et les fissures de la roche.',
    explanation:
      'Grâce à la gravité, l’eau traverse les couches perméables de sable, de gravier et de roche fracturée. Ce voyage lent filtre naturellement les impuretés.',
    funFact:
      'Un sol couvert de forêt absorbe beaucoup plus d’eau qu’un sol nu ou bétonné.',
    simulationHint: 'Suis les flèches qui plongent sous la terre à gauche du massif.',
    nextStageId: 'stockage-souterrain',
  },
  {
    id: 'stockage-souterrain',
    order: 16,
    title: 'Stockage de l’eau souterraine',
    shortLabel: 'Eau souterraine',
    zone: 'souterrain',
    zoneLabel: 'Aquifères profonds',
    stateChange: 'Réservoir liquide souterrain',
    x: 47.5,
    y: 91,
    summary:
      'En profondeur, l’eau remplit les pores des roches pour former d’immenses nappes phréatiques.',
    explanation:
      'Ces réservoirs souterrains (appelés aquifères) contiennent l’essentiel de l’eau douce liquide disponible sur Terre, bien à l’abri de l’évaporation directe.',
    funFact:
      'Certaines nappes souterraines profondes abritent de l’eau infiltrée il y a plusieurs milliers d’années.',
    simulationHint: 'Observe la couche bleue profonde tout en bas de la coupe géologique.',
    nextStageId: 'ecoulement-souterrain',
  },
  {
    id: 'ecoulement-souterrain',
    order: 17,
    title: 'Écoulement de l’eau souterraine',
    shortLabel: 'Écoulement souterrain',
    zone: 'souterrain',
    zoneLabel: 'Sous-sol en mouvement',
    stateChange: 'Circulation lente en aquifère',
    x: 26.8,
    y: 81.5,
    summary:
      'L’eau souterraine ne dort pas : elle circule lentement dans le sous-sol vers les sources, lacs et océans.',
    explanation:
      'Poussée par la pression et la pente des couches rocheuses, l’eau souterraine avance de quelques centimètres à quelques mètres par jour jusqu’à rejoindre des rivières ou le littoral marin.',
    funFact:
      'Sans cet apport souterrain discret, de nombreuses rivières seraient à sec entre deux épisodes de pluie.',
    simulationHint: 'Les flèches souterraines remontent vers les sources ou rejoignent l’océan.',
    nextStageId: 'source',
  },
  {
    id: 'source',
    order: 18,
    title: 'Source',
    shortLabel: 'Source',
    zone: 'souterrain',
    zoneLabel: 'Résurgence au jour',
    stateChange: 'Eau souterraine → Surface',
    x: 27.2,
    y: 65,
    summary:
      'Là où la nappe souterraine rencontre la pente d’une colline, l’eau jaillit naturellement à l’air libre.',
    explanation:
      'Une source marque le retour en surface de l’eau infiltrée dans le sous-sol. Elle alimente immédiatement ruisseaux, zones humides et lacs d’eau douce, bouclant la boucle vers l’océan.',
    funFact:
      'L’eau de source sort souvent à température presque constante toute l’année !',
    simulationHint: 'Clique pour suivre comment la nappe rejoint à nouveau les rivières et l’océan.',
    nextStageId: 'oceans',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    prompt:
      'Quel phénomène transforme l’eau liquide des océans en gaz invisible sous l’action du Soleil ?',
    targetStageId: 'evaporation',
    options: [
      { id: 'condensation', label: 'Condensation' },
      { id: 'evaporation', label: 'Évaporation' },
      { id: 'infiltration', label: 'Infiltration' },
      { id: 'ruissellement', label: 'Ruissellement' },
    ],
    explanation:
      'L’évaporation transforme l’eau liquide chauffée par le Soleil en vapeur d’eau qui s’élève dans l’atmosphère.',
  },
  {
    id: 'q2',
    prompt:
      'Comment s’appelle le passage direct de la glace ou de la neige à l’état de vapeur, sans fondre ?',
    targetStageId: 'sublimation',
    options: [
      { id: 'fonte-neiges', label: 'Fonte des neiges' },
      { id: 'sublimation', label: 'Sublimation' },
      { id: 'precipitation', label: 'Précipitation' },
      { id: 'source', label: 'Source' },
    ],
    explanation:
      'En haute montagne, la sublimation permet à la neige ou à la glace de devenir directement vapeur d’eau.',
  },
  {
    id: 'q3',
    prompt:
      'Quelle étape combine l’humidité du sol et la vapeur rejetée par les feuilles des plantes ?',
    targetStageId: 'evapotranspiration',
    options: [
      { id: 'evapotranspiration', label: 'Évapotranspiration' },
      { id: 'brouillard-rosee', label: 'Brouillard et rosée' },
      { id: 'debit-rivieres', label: 'Débit des rivières' },
      { id: 'ecoulement-souterrain', label: 'Écoulement souterrain' },
    ],
    explanation:
      'Les végétaux puisent l’eau du sol et la transpirent sous forme de vapeur : c’est l’évapotranspiration.',
  },
  {
    id: 'q4',
    prompt:
      'Où l’eau de pluie s’enfonce-t-elle dans le sol et les roches poreuses pour recharger les nappes ?',
    targetStageId: 'infiltration',
    options: [
      { id: 'ruissellement', label: 'Ruissellement' },
      { id: 'condensation', label: 'Condensation' },
      { id: 'infiltration', label: 'Infiltration' },
      { id: 'atmosphere', label: 'L’atmosphère' },
    ],
    explanation:
      'Lors de l’infiltration, l’eau pénètre dans les couches perméables du sol pour rejoindre les nappes souterraines.',
  },
  {
    id: 'q5',
    prompt:
      'À quel moment la vapeur d’eau refroidie en altitude redevient-elle des gouttelettes formant les nuages ?',
    targetStageId: 'condensation',
    options: [
      { id: 'condensation', label: 'Condensation' },
      { id: 'vapeur-volcanique', label: 'Vapeur volcanique' },
      { id: 'evaporation', label: 'Évaporation' },
      { id: 'glace-neige', label: 'Glace et neige' },
    ],
    explanation:
      'En se refroidissant dans le ciel, la vapeur se condense autour de fines poussières pour former les nuages.',
  },
  {
    id: 'q6',
    prompt:
      'Comment appelle-t-on l’endroit où une nappe d’eau souterraine ressort naturellement à la surface ?',
    targetStageId: 'source',
    options: [
      { id: 'stockage-souterrain', label: 'Stockage souterrain' },
      { id: 'source', label: 'Source' },
      { id: 'oceans', label: 'Les océans' },
      { id: 'brouillard-rosee', label: 'Brouillard et rosée' },
    ],
    explanation:
      'Une source apparaît là où l’eau souterraine rencontre la pente du relief et jaillit à l’air libre.',
  },
  {
    id: 'q7',
    prompt:
      'Quel terme désigne l’eau qui glisse à la surface des terrains en pente vers les rivières sans s’infiltrer ?',
    targetStageId: 'ruissellement',
    options: [
      { id: 'infiltration', label: 'Infiltration' },
      { id: 'ruissellement', label: 'Ruissellement' },
      { id: 'sublimation', label: 'Sublimation' },
      { id: 'condensation', label: 'Condensation' },
    ],
    explanation:
      'Le ruissellement correspond aux eaux qui s’écoulent en surface sur les pentes vers les rivières et les océans.',
  },
];

export type GlossaryCategory = 'etat' | 'flux' | 'reservoir';

export interface GlossaryTerm {
  id: string;
  term: string;
  category: GlossaryCategory;
  categoryLabel: string;
  definition: string;
  relatedStageId?: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'aquifere',
    term: 'Aquifère',
    category: 'reservoir',
    categoryLabel: 'Réservoir souterrain',
    definition:
      'Formation géologique perméable (sable, gravier, roche fissurée) capable de stocker de l’eau souterraine en grande quantité et de la laisser circuler.',
    relatedStageId: 'stockage-souterrain',
  },
  {
    id: 'atmosphere',
    term: 'Atmosphère',
    category: 'reservoir',
    categoryLabel: 'Réservoir aérien',
    definition:
      'Enveloppe gazeuse entourant la Terre où circulent la vapeur d’eau invisible et les nuages déplacés par les vents autour du globe.',
    relatedStageId: 'atmosphere',
  },
  {
    id: 'brouillard-rosee',
    term: 'Brouillard et rosée',
    category: 'etat',
    categoryLabel: 'Changement d’état',
    definition:
      'Phénomènes de condensation au ras du sol : le brouillard est un nuage touchant la surface, tandis que la rosée se forme en fines gouttelettes sur les végétaux refroidis.',
    relatedStageId: 'brouillard-rosee',
  },
  {
    id: 'condensation',
    term: 'Condensation',
    category: 'etat',
    categoryLabel: 'Changement d’état',
    definition:
      'Transformation d’un gaz en liquide. Dans l’atmosphère, la vapeur d’eau refroidie en altitude se condense en gouttelettes autour de minuscules poussières pour former les nuages.',
    relatedStageId: 'condensation',
  },
  {
    id: 'cryosphere',
    term: 'Cryosphère',
    category: 'reservoir',
    categoryLabel: 'Réservoir solide',
    definition:
      'Ensemble des zones de la planète où l’eau est présente à l’état solide : glaciers de montagne, calottes polaires, banquise et manteau neigeux.',
    relatedStageId: 'glace-neige',
  },
  {
    id: 'cycle-hydrologique',
    term: 'Cycle hydrologique',
    category: 'flux',
    categoryLabel: 'Processus global',
    definition:
      'Mouvement continu et fermé de l’eau entre les océans, l’atmosphère, les continents et le sous-sol, alimenté par l’énergie du Soleil et la gravité.',
    relatedStageId: 'oceans',
  },
  {
    id: 'debit-fluvial',
    term: 'Débit des rivières',
    category: 'flux',
    categoryLabel: 'Flux de surface',
    definition:
      'Volume d’eau liquide qui traverse une section d’un cours d’eau par seconde (exprimé en m³/s), alimenté par le ruissellement, la fonte et les sources.',
    relatedStageId: 'debit-rivieres',
  },
  {
    id: 'desublimation',
    term: 'Désublimation',
    category: 'etat',
    categoryLabel: 'Changement d’état',
    definition:
      'Passage direct de la vapeur d’eau (état gazeux) à la glace (état solide) sans passer par l’état liquide, fréquent dans les nuages très froids et en haute montagne.',
    relatedStageId: 'sublimation',
  },
  {
    id: 'evaporation',
    term: 'Évaporation',
    category: 'etat',
    categoryLabel: 'Changement d’état',
    definition:
      'Passage progressif de l’eau liquide à l’état de gaz (vapeur d’eau) à la surface des océans, des lacs ou des sols humides sous l’effet du rayonnement solaire.',
    relatedStageId: 'evaporation',
  },
  {
    id: 'evapotranspiration',
    term: 'Évapotranspiration',
    category: 'flux',
    categoryLabel: 'Flux biologique & aérien',
    definition:
      'Quantité totale d’eau transférée vers l’atmosphère par l’évaporation directe du sol combinée à la transpiration des plantes via leurs feuilles.',
    relatedStageId: 'evapotranspiration',
  },
  {
    id: 'fonte-neiges',
    term: 'Fonte des neiges',
    category: 'etat',
    categoryLabel: 'Changement d’état',
    definition:
      'Fusion de la neige et de la glace accumulées en altitude lorsque la température dépasse 0 °C, libérant de l’eau douce vers les cours d’eau et les nappes.',
    relatedStageId: 'fonte-neiges',
  },
  {
    id: 'infiltration',
    term: 'Infiltration',
    category: 'flux',
    categoryLabel: 'Flux vertical',
    definition:
      'Pénétration de l’eau de pluie ou de fonte depuis la surface du sol vers les couches poreuses et fissurées du sous-sol sous l’effet de la gravité.',
    relatedStageId: 'infiltration',
  },
  {
    id: 'nappe-phreatique',
    term: 'Nappe phréatique',
    category: 'reservoir',
    categoryLabel: 'Réservoir souterrain',
    definition:
      'Première réserve d’eau souterraine rencontrée sous la surface du sol dans un aquifère peu profond ; son niveau varie selon les pluies et les saisons.',
    relatedStageId: 'ecoulement-souterrain',
  },
  {
    id: 'precipitation',
    term: 'Précipitation',
    category: 'flux',
    categoryLabel: 'Flux atmosphérique',
    definition:
      'Chute vers le sol de particules d’eau liquide ou solide (pluie, neige, grêle) lorsque les gouttelettes ou cristaux d’un nuage deviennent trop lourds pour rester en suspension.',
    relatedStageId: 'precipitation',
  },
  {
    id: 'ruissellement',
    term: 'Ruissellement',
    category: 'flux',
    categoryLabel: 'Flux de surface',
    definition:
      'Écoulement gravitaire de l’eau à la surface du sol sans infiltration, particulièrement rapide sur les pentes fortes ou les surfaces imperméables.',
    relatedStageId: 'ruissellement',
  },
  {
    id: 'source',
    term: 'Source',
    category: 'flux',
    categoryLabel: 'Résurgence',
    definition:
      'Point d’émergence naturelle où l’eau d’une nappe souterraine affleure à la surface du terrain, donnant naissance à un ruisseau ou alimentant un lac.',
    relatedStageId: 'source',
  },
  {
    id: 'sublimation',
    term: 'Sublimation',
    category: 'etat',
    categoryLabel: 'Changement d’état',
    definition:
      'Transformation directe de l’eau solide (neige ou glace) en vapeur d’eau sans passer par la phase liquide, favorisée par l’air sec et le soleil en altitude.',
    relatedStageId: 'sublimation',
  },
];

export interface StatBarItem {
  id: string;
  label: string;
  percent: number;
  detail: string;
  colorClass: string;
  relatedStageId?: string;
}

export interface DailyWaterBenchmark {
  id: string;
  label: string;
  litersPerDay: number;
  note: string;
}

export interface ResidenceTimeItem {
  id: string;
  reservoir: string;
  duration: string;
  relatedStageId: string;
}

export const GLOBAL_WATER_SPLIT: StatBarItem[] = [
  {
    id: 'saltwater',
    label: 'Eau salée (océans, mers et lacs salés)',
    percent: 97.5,
    detail: '97,5 %',
    colorClass: 'bg-sky-700',
    relatedStageId: 'oceans',
  },
  {
    id: 'freshwater',
    label: 'Eau douce totale sur Terre',
    percent: 2.5,
    detail: '2,5 %',
    colorClass: 'bg-emerald-500',
    relatedStageId: 'stockage-eau-douce',
  },
];

export const FRESHWATER_BREAKDOWN: StatBarItem[] = [
  {
    id: 'glaciers',
    label: 'Glaciers et calottes polaires',
    percent: 68.7,
    detail: '68,7 %',
    colorClass: 'bg-sky-400',
    relatedStageId: 'glace-neige',
  },
  {
    id: 'groundwater',
    label: 'Eaux souterraines (nappes et aquifères)',
    percent: 30.1,
    detail: '30,1 %',
    colorClass: 'bg-indigo-600',
    relatedStageId: 'stockage-souterrain',
  },
  {
    id: 'surface',
    label: 'Lacs, rivières, sols et atmosphère',
    percent: 1.2,
    detail: '1,2 %',
    colorClass: 'bg-emerald-500',
    relatedStageId: 'debit-rivieres',
  },
];

export const WORLD_SECTOR_USAGE: StatBarItem[] = [
  {
    id: 'agriculture',
    label: 'Agriculture et irrigation',
    percent: 70,
    detail: '70 %',
    colorClass: 'bg-emerald-600',
  },
  {
    id: 'industry',
    label: 'Industrie et énergie',
    percent: 19,
    detail: '19 %',
    colorClass: 'bg-amber-500',
  },
  {
    id: 'domestic',
    label: 'Usage domestique et eau potable',
    percent: 11,
    detail: '11 %',
    colorClass: 'bg-sky-600',
  },
];

export type SectorRegionKey = 'world' | 'developed' | 'developing';

export interface SectorChartEntry {
  id: 'agriculture' | 'industry' | 'domestic';
  name: string;
  shortName: string;
  percent: number;
  volumeKm3: number;
  color: string;
  example: string;
}

export const SECTOR_USAGE_DATASETS: Record<
  SectorRegionKey,
  { label: string; subtitle: string; data: SectorChartEntry[] }
> = {
  world: {
    label: 'Monde',
    subtitle: 'Moyenne mondiale des prélèvements d’eau douce (~4 000 km³/an, FAO)',
    data: [
      {
        id: 'agriculture',
        name: 'Agriculture et irrigation',
        shortName: 'Agriculture',
        percent: 70,
        volumeKm3: 2800,
        color: '#059669',
        example: 'Irrigation des cultures (céréales, riz, coton) et abreuvement du bétail.',
      },
      {
        id: 'industry',
        name: 'Industrie et énergie',
        shortName: 'Industrie',
        percent: 19,
        volumeKm3: 760,
        color: '#D97706',
        example: 'Refroidissement des centrales électriques, métallurgie, chimie et papeterie.',
      },
      {
        id: 'domestic',
        name: 'Usage domestique',
        shortName: 'Domestique',
        percent: 11,
        volumeKm3: 440,
        color: '#0284C7',
        example: 'Eau potable, hygiène, cuisine et réseaux municipaux des villes.',
      },
    ],
  },
  developed: {
    label: 'Pays industrialisés',
    subtitle: 'Répartition type dans les pays à hauts revenus (OCDE / Europe)',
    data: [
      {
        id: 'agriculture',
        name: 'Agriculture et irrigation',
        shortName: 'Agriculture',
        percent: 30,
        volumeKm3: 360,
        color: '#059669',
        example: 'Irrigation saisonnière ciblée (souvent très intense en été).',
      },
      {
        id: 'industry',
        name: 'Industrie et énergie',
        shortName: 'Industrie',
        percent: 59,
        volumeKm3: 708,
        color: '#D97706',
        example: 'Forte demande pour le refroidissement des centrales thermiques et usines.',
      },
      {
        id: 'domestic',
        name: 'Usage domestique',
        shortName: 'Domestique',
        percent: 11,
        volumeKm3: 132,
        color: '#0284C7',
        example: 'Réseaux d’eau potable urbains et usages ménagers quotidiens.',
      },
    ],
  },
  developing: {
    label: 'Pays en dév.',
    subtitle: 'Répartition type dans les régions à forte économie agricole',
    data: [
      {
        id: 'agriculture',
        name: 'Agriculture et irrigation',
        shortName: 'Agriculture',
        percent: 82,
        volumeKm3: 2296,
        color: '#059669',
        example: 'L’irrigation alimentaire absorbe plus de 4 litres prélevés sur 5.',
      },
      {
        id: 'industry',
        name: 'Industrie et énergie',
        shortName: 'Industrie',
        percent: 10,
        volumeKm3: 280,
        color: '#D97706',
        example: 'Part industrielle en croissance avec l’urbanisation et l’énergie.',
      },
      {
        id: 'domestic',
        name: 'Usage domestique',
        shortName: 'Domestique',
        percent: 8,
        volumeKm3: 224,
        color: '#0284C7',
        example: 'Alimentation en eau potable des foyers et besoins sanitaires essentiels.',
      },
    ],
  },
};

export const DAILY_CONSUMPTION_BENCHMARKS: DailyWaterBenchmark[] = [
  {
    id: 'france',
    label: 'Moyenne en France',
    litersPerDay: 148,
    note: 'Dont 39 % bains/douches, 20 % sanitaires, 12 % linge, 1 % boisson.',
  },
  {
    id: 'world',
    label: 'Moyenne mondiale estimée',
    litersPerDay: 135,
    note: 'Forts écarts : plus de 300 L/j en Amérique du Nord contre < 30 L/j en zone aride.',
  },
  {
    id: 'who',
    label: 'Seuil vital recommandé (OMS)',
    litersPerDay: 50,
    note: 'Volume minimal par personne pour couvrir boisson, cuisine et hygiène de base.',
  },
];

export const RESIDENCE_TIMES: ResidenceTimeItem[] = [
  {
    id: 'res-atm',
    reservoir: 'Atmosphère (vapeur et nuages)',
    duration: '~ 9 jours',
    relatedStageId: 'atmosphere',
  },
  {
    id: 'res-river',
    reservoir: 'Rivières et fleuves',
    duration: '~ 16 jours',
    relatedStageId: 'debit-rivieres',
  },
  {
    id: 'res-aquifer',
    reservoir: 'Nappes souterraines profondes',
    duration: '~ 1 400 ans',
    relatedStageId: 'stockage-souterrain',
  },
  {
    id: 'res-ocean',
    reservoir: 'Océans',
    duration: '~ 3 200 ans',
    relatedStageId: 'oceans',
  },
];


