import type { AudioDocument, ExamDefinition } from "../types/exam";

const dalfC2OralDebateAudio: AudioDocument = {
  id: "dalf-c2-cpo-doc1",
  title:
    "Table ronde — Langue des jeunes, norme académique et vitalité du français contemporain",
  context:
    "Extrait de l'émission radiophonique « Controverses linguistiques » sur France Culture, animée par Olivier Marchand, avec la professeure Camille Rocher (sociolinguiste à l'Université Paris-Cité) et Jean-Baptiste Delacroix (écrivain, essayiste et membre de la Commission d'enrichissement de la langue française). Deux écoutes en mode examen.",
  maxPlaysExam: 2,
  pauseBetweenPlaysSec: 180,
  estimatedDurationSec: 225,
  turns: [
    {
      speaker: "A",
      speakerName: "Olivier Marchand",
      text: "Bienvenue dans « Controverses linguistiques ». Chaque rentrée voit resurgir la même inquiétude : entre verlan, emprunts à l'arabe maghrébin, au romani ou à l'anglais numérique, la langue des jeunes annoncerait-elle le naufrage du français, ou témoigne-t-elle au contraire de sa vitalité ? Camille Rocher, vous êtes sociolinguiste : ce diagnostic de décadence vous fait-il sourire ?",
    },
    {
      speaker: "B",
      speakerName: "Camille Rocher",
      text: "Il m'interroge surtout par son amnésie historique, Olivier. On oublie que le français le plus admiré du répertoire classique n'est rien d'autre qu'un latin parlé fortement transformé, hybridé au fil des siècles par le gaulois, le francique, l'italien de la Renaissance, puis l'arabe médiéval et l'anglais industriel. Quand des adolescents forgent des néologismes, inversent des syllabes ou déplacent le sens d'un verbe, ils ne « massacrent » pas la langue : ils activent sa créativité morphologique et sémantique. Ce qui inquiète souvent les commentateurs, ce n'est pas l'état objectif du système linguistique, mais la visibilité sociale de locuteurs qui ne détiennent pas le monopole légitime de la norme.",
    },
    {
      speaker: "A",
      speakerName: "Olivier Marchand",
      text: "Jean-Baptiste Delacroix, vous siégez dans des instances normatives et vous défendez une exigence stylistique assumée. Réduisez-vous cette inquiétude à un simple réflexe de classe ?",
    },
    {
      speaker: "C",
      speakerName: "Jean-Baptiste Delacroix",
      text: "Certainement pas, et je récuse d'emblée la caricature du puriste figé dans le formol du Grand Siècle. Je reconnais très volontiers à Camille Rocher que la littérature s'est constamment régénérée à l'énergie de la rue — songez à Rabelais, à Céline ou à Queneau. Mon alarme ne porte pas sur le pittoresque lexical d'une cour de récréation. Elle porte sur un phénomène tout différent : l'atrophie progressive de la syntaxe complexe, la perte de la subordination fine, le rétrécissement du vocabulaire abstrait qui permet d'articuler la concession, l'hypothèse ou l'ironie. Lorsqu'un étudiant dispose de trois cents mots passe-partout pour exprimer tout le spectre de l'expérience humaine, ce n'est pas de la créativité, c'est une mutilation de la pensée.",
    },
    {
      speaker: "B",
      speakerName: "Camille Rocher",
      text: "Vous mettez précisément le doigt sur la distinction qui devrait ordonner ce débat : confondre la vitalité d'un sociolecte générationnel avec l'insécurité linguistique est une erreur analytique. Le véritable enjeu démocratique n'est pas d'éradiquer la langue vernaculaire — qui remplit des fonctions essentielles d'appartenance, d'humour et de connivence — mais de garantir à tous la maîtrise de la variation diaphasique, c'est-à-dire la capacité de changer de registre selon la situation. Un avocat issu d'un milieu favorisé peut plaisanter en argot avec ses proches puis plaider dans une langue impeccable devant une cour d'appel. L'injustice frappe ceux qui restent captifs d'un registre unique et se heurtent alors à un mur symbolique lorsqu'ils abordent l'université ou l'entretien d'embauche.",
    },
    {
      speaker: "C",
      speakerName: "Jean-Baptiste Delacroix",
      text: "Eh bien, sur ce point précis, je vous rejoins bien plus que vous ne le supposez ! Ce que je redoute par-dessus tout, c'est une forme de populisme linguistique bien-pensant qui, sous prétexte de tolérance ou d'authenticité, renoncerait à transmettre la norme académique aux enfants des classes populaires. En sanctifiant leur parler immédiat comme un horizon indépassable, on les assigne à résidence sociale. La norme partagée, loin d'être un caprice académique, constitue une passerelle diachronique et civique : elle nous permet de lire Montaigne comme de débattre à égalité dans l'espace public d'un bout à l'autre de la francophonie.",
    },
    {
      speaker: "B",
      speakerName: "Camille Rocher",
      text: "À condition toutefois de ne pas confondre cette norme émancipatrice avec le fétichisme orthographique ! En France, on continue d'utiliser quelques subtilités graphiques arbitraires comme un filtre de sélection sociale, au lieu d'enseigner explicitement la rhétorique, l'argumentation et la compréhension des registres. Si l'on désarme le mépris de classe qui accompagne trop souvent la correction grammaticale, alors oui, la maîtrise de la langue standard redevient un formidable levier d'autonomie.",
    },
    {
      speaker: "A",
      speakerName: "Olivier Marchand",
      text: "C'est donc autour de cette ligne de crête — refuser à la fois le mépris normatif et la démission pédagogique — que se dessine votre étonnante convergence. Merci à tous deux pour cet échange stimulant.",
    },
  ],
  script:
    "Olivier Marchand : Bienvenue dans « Controverses linguistiques ». Chaque rentrée voit resurgir la même inquiétude : entre verlan, emprunts à l'arabe maghrébin, au romani ou à l'anglais numérique, la langue des jeunes annoncerait-elle le naufrage du français, ou témoigne-t-elle au contraire de sa vitalité ? Camille Rocher, vous êtes sociolinguiste : ce diagnostic de décadence vous fait-il sourire ?\n\nCamille Rocher : Il m'interroge surtout par son amnésie historique, Olivier. On oublie que le français le plus admiré du répertoire classique n'est rien d'autre qu'un latin parlé fortement transformé, hybridé au fil des siècles par le gaulois, le francique, l'italien de la Renaissance, puis l'arabe médiéval et l'anglais industriel. Quand des adolescents forgent des néologismes, inversent des syllabes ou déplacent le sens d'un verbe, ils ne « massacrent » pas la langue : ils activent sa créativité morphologique et sémantique. Ce qui inquiète souvent les commentateurs, ce n'est pas l'état objectif du système linguistique, mais la visibilité sociale de locuteurs qui ne détiennent pas le monopole légitime de la norme.\n\nOlivier Marchand : Jean-Baptiste Delacroix, vous siégez dans des instances normatives et vous défendez une exigence stylistique assumée. Réduisez-vous cette inquiétude à un simple réflexe de classe ?\n\nJean-Baptiste Delacroix : Certainement pas, et je récuse d'emblée la caricature du puriste figé dans le formol du Grand Siècle. Je reconnais très volontiers à Camille Rocher que la littérature s'est constamment régénérée à l'énergie de la rue — songez à Rabelais, à Céline ou à Queneau. Mon alarme ne porte pas sur le pittoresque lexical d'une cour de récréation. Elle porte sur un phénomène tout différent : l'atrophie progressive de la syntaxe complexe, la perte de la subordination fine, le rétrécissement du vocabulaire abstrait qui permet d'articuler la concession, l'hypothèse ou l'ironie. Lorsqu'un étudiant dispose de trois cents mots passe-partout pour exprimer tout le spectre de l'expérience humaine, ce n'est pas de la créativité, c'est une mutilation de la pensée.\n\nCamille Rocher : Vous mettez précisément le doigt sur la distinction qui devrait ordonner ce débat : confondre la vitalité d'un sociolecte générationnel avec l'insécurité linguistique est une erreur analytique. Le véritable enjeu démocratique n'est pas d'éradiquer la langue vernaculaire — qui remplit des fonctions essentielles d'appartenance, d'humour et de connivence — mais de garantir à tous la maîtrise de la variation diaphasique, c'est-à-dire la capacité de changer de registre selon la situation. Un avocat issu d'un milieu favorisé peut plaisanter en argot avec ses proches puis plaider dans une langue impeccable devant une cour d'appel. L'injustice frappe ceux qui restent captifs d'un registre unique et se heurtent alors à un mur symbolique lorsqu'ils abordent l'université ou l'entretien d'embauche.\n\nJean-Baptiste Delacroix : Eh bien, sur ce point précis, je vous rejoins bien plus que vous ne le supposez ! Ce que je redoute par-dessus tout, c'est une forme de populisme linguistique bien-pensant qui, sous prétexte de tolérance ou d'authenticité, renoncerait à transmettre la norme académique aux enfants des classes populaires. En sanctifiant leur parler immédiat comme un horizon indépassable, on les assigne à résidence sociale. La norme partagée, loin d'être un caprice académique, constitue une passerelle diachronique et civique : elle nous permet de lire Montaigne comme de débattre à égalité dans l'espace public d'un bout à l'autre de la francophonie.\n\nCamille Rocher : À condition toutefois de ne pas confondre cette norme émancipatrice avec le fétichisme orthographique ! En France, on continue d'utiliser quelques subtilités graphiques arbitraires comme un filtre de sélection sociale, au lieu d'enseigner explicitement la rhétorique, l'argumentation et la compréhension des registres. Si l'on désarme le mépris de classe qui accompagne trop souvent la correction grammaticale, alors oui, la maîtrise de la langue standard redevient un formidable levier d'autonomie.\n\nOlivier Marchand : C'est donc autour de cette ligne de crête — refuser à la fois le mépris normatif et la démission pédagogique — que se dessine votre étonnante convergence. Merci à tous deux pour cet échange stimulant.",
};

export const dalfC1Exam: ExamDefinition = {
  id: "dalf-c1",
  code: "DALF-C1",
  family: "dalf",
  title: "DALF C1 — Examen blanc complet",
  subtitle: "Diplôme Approfondi de Langue Française · Niveau autonome C1 (format unifié post-2020)",
  badge: "C1 · Filières sélectives & Masters",
  levels: ["C1"],
  primaryLevel: "C1",
  totalDurationMinutes: 150,
  scoringSystem: "delf_100",
  passingNote:
    "Seuil DALF C1 : 50 / 100 (éliminatoire < 5 / 25 par épreuve) · Requis filières sélectives & Masters",
  description:
    "Simulation fidèle du DALF C1 unifié de France Éducation International (réforme post-2020 sans choix de domaine). L'examen évalue l'autonomie intellectuelle et linguistique sur quatre compétences de 25 points : compréhension fine de documents radiophoniques et d'un essai analytique long par QCM ciblés, rédaction d'une synthèse objective et d'un essai argumenté à partir d'un dossier, puis exposé problématisé suivi d'un débat exigeant avec le jury.",
  officialFormatSummary: [
    "Épreuve 1 — Compréhension de l'oral (40 min · 25 pts) : 1 entretien académique long (2 écoutes) + 3 flashs brefs (1 écoute), 16 QCM analytiques.",
    "Épreuve 2 — Compréhension des écrits (50 min · 25 pts) : 1 article de fond analytique (~900 mots), 14 QCM d'inférence, de nuance et de lexique conceptuel.",
    "Épreuve 3 — Production écrite (150 min · 25 pts) : 1 synthèse objective de 3 documents (200–240 mots, 12,5 pts) + 1 essai argumenté (250 mots min., 12,5 pts).",
    "Épreuve 4 — Production orale (60 min prép. + 30 min passation · 25 pts) : exposé personnel problématisé à partir d'un dossier, suivi d'un entretien contradictoire.",
    "Validation : 50 / 100 minimum et aucune note inférieure à 5 / 25 dans l'une des quatre épreuves.",
  ],
  sections: [
    {
      id: "dalf-c1-co",
      title: "Épreuve 1 — Compréhension de l'oral",
      shortTitle: "Compréhension orale",
      skill: "listening",
      durationMinutes: 40,
      pointsTotal: 25,
      instructions:
        "Vous allez entendre quatre documents sonores. Le premier document (entretien académique) bénéficie de deux écoutes séparées par une pause. Les documents 2, 3 et 4 (flashs et chronique radio) ne font l'objet que d'une seule écoute en mode examen. Répondez aux 16 questions en choisissant la proposition la plus fidèle aux propos explicites et implicites des intervenants.",
      allowBacktrackInExamMode: true,
      audioDocs: [
        {
          id: "dalf-c1-co-doc1",
          title:
            "Document 1 — Entretien : La transition énergétique, un « nœud gordien anthropologique »",
          context:
            "Entretien radiophonique diffusé dans l'émission « Idées & Savoirs » : la journaliste Claire Delmas reçoit Henri-Luc Vernier, philosophe des sciences et des techniques, à l'occasion de la parution de son essai « L'Illusion prométhéenne : penser l'après-carbone ». Deux écoutes en mode examen.",
          maxPlaysExam: 2,
          pauseBetweenPlaysSec: 180,
          estimatedDurationSec: 185,
          turns: [
            {
              speaker: "A",
              speakerName: "Claire Delmas",
              text: "Henri-Luc Vernier, bonjour. Dès les premières pages de votre livre, vous écrivez que la transition énergétique n'est pas d'abord une affaire d'ingénieurs, mais un « nœud gordien anthropologique ». N'est-ce pas minimiser l'urgence industrielle du déploiement des énergies décarbonées ?",
            },
            {
              speaker: "B",
              speakerName: "Henri-Luc Vernier",
              text: "Bonjour Claire. Loin de moi l'idée de négliger le génie technique : nous aurons évidemment besoin d'électricité bas-carbone, de réseaux intelligents et de stockage. Mais l'erreur collective consiste à imaginer qu'il suffirait de substituer des panneaux solaires et des éoliennes au pétrole sans toucher à notre rapport culturel à l'abondance, à la vitesse et à l'instantanéité. Si l'on maintient intacte l'exigence d'une croissance matérielle perpétuelle, la transition ne fait qu'opérer un déplacement géographique et minéral de la prédation : on remplace la dépendance aux hydrocarbures par une ruée vertigineuse vers le cuivre, le lithium ou le cobalt, souvent au prix de lourds dégâts écosystémiques ailleurs sur la planète.",
            },
            {
              speaker: "A",
              speakerName: "Claire Delmas",
              text: "Pourtant, les gains de rendement technologique sont bien réels : nos ampoules, nos moteurs, nos serveurs consomment infiniment moins par unité de service qu'il y a trente ans.",
            },
            {
              speaker: "B",
              speakerName: "Henri-Luc Vernier",
              text: "C'est tout le piège de ce que les économistes nomment l'effet rebond, ou paradoxe de Jevons. Historiquement, chaque progrès d'efficacité abaisse le coût unitaire d'un usage et finit par en démultiplier le volume global. Les diodes électroluminescentes devaient diviser par cinq la facture électrique de l'éclairage ; elles ont surtout multiplié les façades illuminées et prolongé l'éclairage nocturne. De même, les gains sur les moteurs thermiques ont été absorbés par l'alourdissement constant des véhicules, devenus des salons roulants de deux tonnes. Quant au solutionnisme technologique — cette foi quasi religieuse dans la géo-ingénierie ou une fusion nucléaire miraculeuse pour demain —, on attend la percée salvatrice comme jadis on attendait la providence, ce qui présente l'avantage politique inestimable de ne rien modifier au présent.",
            },
            {
              speaker: "A",
              speakerName: "Claire Delmas",
              text: "Vous appelez donc à la sobriété. Mais avouez que, pour des ménages qui comptent déjà chaque euro à la pompe ou sur leur facture de chauffage, ce discours philosophique peut résonner comme une leçon de morale plutôt élitiste...",
            },
            {
              speaker: "B",
              speakerName: "Henri-Luc Vernier",
              text: "L'objection est capitale, et c'est pourquoi j'insiste sur la frontière entre sobriété subie et sobriété choisie. La sobriété subie, c'est la pénurie, le rationnement, le sentiment d'un déclassement social ; personne ne peut raisonnablement la désirer. La sobriété choisie, à l'inverse, n'est pas une ascèse culpabilisante adressée aux plus modestes : elle commence par la transformation des infrastructures collectives — transports publics maillés, rénovation thermique massive, droit à la réparabilité — et par l'encadrement des consommations les plus ostentatoires. C'est une reconquête du temps et de l'autonomie face à l'obsolescence programmée.",
            },
            {
              speaker: "A",
              speakerName: "Claire Delmas",
              text: "Vous n'êtes pourtant pas tendre non plus envers les théoriciens de l'effondrement, que l'on associe parfois à vos critiques du productivisme.",
            },
            {
              speaker: "B",
              speakerName: "Henri-Luc Vernier",
              text: "En effet, je renvoie dos à dos le techno-optimisme béat et la collapsologie catastrophiste. Le catastrophisme sidère et démobilise tout autant que le déni : en présentant la ruine comme une fatalité mécanique, il ferme l'horizon historique et dispense d'agir collectivement. Or le défi est éminemment politique. Pour éviter qu'une écologie technocratique ne suscite une révolte légitime, il faut réinventer la délibération — à travers des conventions citoyennes dotées d'un vrai poids et une comptabilité écologique intégrée aux budgets municipaux et nationaux — afin de redéfinir ensemble ce que nous appelons la prospérité.",
            },
          ],
          script:
            "Claire Delmas : Henri-Luc Vernier, bonjour. Dès les premières pages de votre livre, vous écrivez que la transition énergétique n'est pas d'abord une affaire d'ingénieurs, mais un « nœud gordien anthropologique ». N'est-ce pas minimiser l'urgence industrielle du déploiement des énergies décarbonées ?\n\nHenri-Luc Vernier : Bonjour Claire. Loin de moi l'idée de négliger le génie technique : nous aurons évidemment besoin d'électricité bas-carbone, de réseaux intelligents et de stockage. Mais l'erreur collective consiste à imaginer qu'il suffirait de substituer des panneaux solaires et des éoliennes au pétrole sans toucher à notre rapport culturel à l'abondance, à la vitesse et à l'instantanéité. Si l'on maintient intacte l'exigence d'une croissance matérielle perpétuelle, la transition ne fait qu'opérer un déplacement géographique et minéral de la prédation : on remplace la dépendance aux hydrocarbures par une ruée vertigineuse vers le cuivre, le lithium ou le cobalt, souvent au prix de lourds dégâts écosystémiques ailleurs sur la planète.\n\nClaire Delmas : Pourtant, les gains de rendement technologique sont bien réels : nos ampoules, nos moteurs, nos serveurs consomment infiniment moins par unité de service qu'il y a trente ans.\n\nHenri-Luc Vernier : C'est tout le piège de ce que les économistes nomment l'effet rebond, ou paradoxe de Jevons. Historiquement, chaque progrès d'efficacité abaisse le coût unitaire d'un usage et finit par en démultiplier le volume global. Les diodes électroluminescentes devaient diviser par cinq la facture électrique de l'éclairage ; elles ont surtout multiplié les façades illuminées et prolongé l'éclairage nocturne. De même, les gains sur les moteurs thermiques ont été absorbés par l'alourdissement constant des véhicules, devenus des salons roulants de deux tonnes. Quant au solutionnisme technologique — cette foi quasi religieuse dans la géo-ingénierie ou une fusion nucléaire miraculeuse pour demain —, on attend la percée salvatrice comme jadis on attendait la providence, ce qui présente l'avantage politique inestimable de ne rien modifier au présent.\n\nClaire Delmas : Vous appelez donc à la sobriété. Mais avouez que, pour des ménages qui comptent déjà chaque euro à la pompe ou sur leur facture de chauffage, ce discours philosophique peut résonner comme une leçon de morale plutôt élitiste...\n\nHenri-Luc Vernier : L'objection est capitale, et c'est pourquoi j'insiste sur la frontière entre sobriété subie et sobriété choisie. La sobriété subie, c'est la pénurie, le rationnement, le sentiment d'un déclassement social ; personne ne peut raisonnablement la désirer. La sobriété choisie, à l'inverse, n'est pas une ascèse culpabilisante adressée aux plus modestes : elle commence par la transformation des infrastructures collectives — transports publics maillés, rénovation thermique massive, droit à la réparabilité — et par l'encadrement des consommations les plus ostentatoires. C'est une reconquête du temps et de l'autonomie face à l'obsolescence programmée.\n\nClaire Delmas : Vous n'êtes pourtant pas tendre non plus envers les théoriciens de l'effondrement, que l'on associe parfois à vos critiques du productivisme.\n\nHenri-Luc Vernier : En effet, je renvoie dos à dos le techno-optimisme béat et la collapsologie catastrophiste. Le catastrophisme sidère et démobilise tout autant que le déni : en présentant la ruine comme une fatalité mécanique, il ferme l'horizon historique et dispense d'agir collectivement. Or le défi est éminemment politique. Pour éviter qu'une écologie technocratique ne suscite une révolte légitime, il faut réinventer la délibération — à travers des conventions citoyennes dotées d'un vrai poids et une comptabilité écologique intégrée aux budgets municipaux et nationaux — afin de redéfinir ensemble ce que nous appelons la prospérité.",
        },
        {
          id: "dalf-c1-co-doc2",
          title:
            "Document 2 — Flash société : Les étudiants lisent-ils moins ou autrement ?",
          context:
            "Brève radiophonique diffusée dans le journal de 8 heures à propos d'une enquête de l'Observatoire national de la vie étudiante. Une seule écoute en mode examen.",
          maxPlaysExam: 1,
          estimatedDurationSec: 38,
          script:
            "Une enquête publiée ce matin par l'Observatoire de la vie étudiante nuance fortement le cliché selon lequel les jeunes ne liraient plus. En volume brut, un étudiant d'aujourd'hui déchiffre même davantage de mots par jour que son aîné d'il y a vingt ans, entre messageries, fils d'actualité et fiches de synthèse en ligne. En revanche, la lecture longue et immersive — celle d'ouvrages dépassant deux cents pages — recule nettement sous l'effet de la fragmentation attentionnelle. Les chercheurs distinguent désormais la lecture de repérage, rapide et guidée par mots-clés, de la lecture approfondie, indispensable pour suivre une démonstration nuancée et tolérer l'ambiguïté. Ce glissement inquiète les universités : il creuse discrètement l'écart entre les étudiants initiés très tôt dans leur milieu familial aux textes longs et ceux qui comptaient sur l'enseignement supérieur pour s'y former.",
        },
        {
          id: "dalf-c1-co-doc3",
          title:
            "Document 3 — Flash économique : La relocalisation industrielle à l'épreuve des faits",
          context:
            "Point économique matinal sur le bilan de la politique européenne de souveraineté industrielle. Une seule écoute en mode examen.",
          maxPlaysExam: 1,
          estimatedDurationSec: 36,
          script:
            "Derrière les annonces officielles célébrant le grand retour de l'usine en Europe, un audit indépendant rendu public hier invite à la prudence. Certes, des investissements ciblés émergent dans les principes actifs pharmaceutiques, les batteries et les semi-conducteurs. Mais plutôt qu'une relocalisation intégrale vers les bassins historiques, les industriels privilégient une régionalisation stratégique à l'échelle européenne ou méditerranéenne, adossée à des usines ultra-automatisées qui créent beaucoup moins d'emplois peu qualifiés que promis. Surtout, les porteurs de projets se heurtent à trois goulets d'étranglement persistants : la rareté du foncier disponible face aux règles limitant l'artificialisation des sols, la volatilité des tarifs électriques et une pénurie aiguë de techniciens spécialisés en maintenance industrielle.",
        },
        {
          id: "dalf-c1-co-doc4",
          title:
            "Document 4 — Chronique linguistique : Quel avenir pour la francophonie scientifique ?",
          context:
            "Extrait de la chronique « Les Mots du savoir » consacrée aux langues de publication dans la recherche internationale. Une seule écoute en mode examen.",
          maxPlaysExam: 1,
          estimatedDurationSec: 38,
          script:
            "Faut-il se résigner à ce que la science ne s'écrive plus qu'en anglais international ? Poser la question en ces termes expose souvent à l'accusation de repli nationaliste. Pourtant, les chercheurs qui défendent la francophonie scientifique ne prônent nullement l'isolement ni le boycott des revues anglophones. Leur mise en garde est d'ordre épistémologique : penser exclusivement dans une seule langue réduit l'éventail des cadres conceptuels, particulièrement en sciences humaines et sociales, où la nuance lexicale façonne l'objet même de l'étude. En lieu et place du monolinguisme par défaut, de nombreuses académies plaident aujourd'hui pour un plurilinguisme organisé, appuyé sur des outils de traduction scientifique en accès ouvert et sur une véritable revalorisation des publications francophones dans l'évaluation des carrières universitaires.",
        },
      ],
      items: [
        {
          id: "dalf-c1-co-q1",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Conceptualisation",
          audioDocId: "dalf-c1-co-doc1",
          prompt:
            "Pourquoi le professeur Vernier qualifie-t-il la transition énergétique de « nœud gordien anthropologique » ?",
          options: [
            "Parce que les technologies actuelles de stockage électrique demeurent scientifiquement irréalisables.",
            "Parce que les ingénieurs refusent traditionnellement de collaborer avec les philosophes des sciences.",
            "Parce qu'elle met en cause nos représentations culturelles de l'abondance et du temps, bien au-delà des seuls défis d'ingénierie.",
            "Parce qu'elle exige l'abandon immédiat de toute production d'électricité décarbonée à grande échelle.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Vernier précise qu'il ne néglige pas le génie technique, mais que le blocage profond réside dans notre rapport culturel à l'abondance, à la vitesse et à la croissance matérielle perpétuelle.",
        },
        {
          id: "dalf-c1-co-q2",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Sens implicite",
          audioDocId: "dalf-c1-co-doc1",
          prompt:
            "Que désigne le philosophe lorsqu'il évoque « un déplacement géographique et minéral de la prédation » ?",
          options: [
            "Le fait que l'essor des énergies renouvelables reporte les pressions extractives vers de nouveaux métaux et d'autres territoires.",
            "La disparition progressive des conflits géopolitiques liés au contrôle des ressources naturelles souterraines.",
            "Le transfert des industries polluantes vers des régions inhabitées afin de préserver les écosystèmes européens.",
            "La substitution intégrale des matières premières minières par des matériaux biodégradables d'origine locale.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Il explique que sans remise en cause des volumes consommés, on remplace la dépendance aux hydrocarbures par une ruée vers le cuivre, le lithium et le cobalt, générant des dégâts écologiques ailleurs.",
        },
        {
          id: "dalf-c1-co-q3",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Exemple et concept",
          audioDocId: "dalf-c1-co-doc1",
          prompt:
            "À travers les exemples de l'éclairage LED et de l'alourdissement des automobiles, que démontre Henri-Luc Vernier ?",
          options: [
            "Que les consommateurs ignorent le coût réel de l'électricité et des carburants fossiles.",
            "Que les industriels dissimulent volontairement les progrès techniques réalisés sur les moteurs.",
            "Que les innovations écologiques réduisent mécaniquement l'empreinte globale dès lors qu'elles sont rentables.",
            "Que les gains d'efficacité technique tendent historiquement à stimuler une hausse globale des usages.",
          ],
          correctIndex: 3,
          points: 1.5,
          explanation:
            "Ces deux exemples illustrent l'effet rebond (paradoxe de Jevons) : la baisse du coût unitaire d'un service entraîne une multiplication ou un alourdissement des consommations qui annule les économies attendues.",
        },
        {
          id: "dalf-c1-co-q4",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Ironie et attitude",
          audioDocId: "dalf-c1-co-doc1",
          prompt:
            "Quelle est l'attitude implicite de l'intervenant envers le « solutionnisme technologique » ?",
          options: [
            "Une adhésion prudente réservée aux projets internationaux de fusion nucléaire.",
            "Une ironie critique face à une croyance qui permet surtout d'ajourner toute remise en question politique immédiate.",
            "Une indifférence totale fondée sur la conviction que la science ne progresse plus.",
            "Une inquiétude exclusivement centrée sur le financement public de la recherche fondamentale.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "En comparant l'attente d'une percée miraculeuse à la « providence » et en soulignant son « avantage politique inestimable de ne rien modifier au présent », Vernier recourt clairement à l'ironie critique.",
        },
        {
          id: "dalf-c1-co-q5",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Distinction conceptuelle",
          audioDocId: "dalf-c1-co-doc1",
          prompt:
            "Quelle opposition fondamentale le philosophe établit-il au sujet de la sobriété ?",
          options: [
            "Il distingue une sobriété urbaine accessible à tous d'une sobriété rurale incompatible avec la mobilité.",
            "Il oppose une sobriété fiscale décidée par l'État à une sobriété volontaire gérée par les entreprises.",
            "Il oppose une restriction contrainte, vécue comme un déclassement, à une modération délibérée offrant davantage d'autonomie.",
            "Il différencie la réduction temporaire des achats en période de crise d'un retour à l'autosubsistance agricole.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Vernier sépare explicitement la « sobriété subie » (pénurie, rationnement, sentiment de déclassement) de la « sobriété choisie », présentée comme une reconquête du temps et de l'autonomie.",
        },
        {
          id: "dalf-c1-co-q6",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Argumentation croisée",
          audioDocId: "dalf-c1-co-doc1",
          prompt:
            "Pour quelle raison Henri-Luc Vernier renvoie-t-il dos à dos le techno-optimisme et la collapsologie ?",
          options: [
            "Parce que ces deux postures produisent, par des voies opposées, une forme de paralysie de l'action collective.",
            "Parce que toutes deux surestiment la capacité des gouvernements à réformer les modes de vie.",
            "Parce qu'elles reposent sur les mêmes modèles économiques hérités de la révolution industrielle.",
            "Parce qu'elles accordent une place excessive aux assemblées citoyennes au détriment des experts.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Le philosophe affirme que le catastrophisme « sidère et démobilise tout autant que le déni » : comme le techno-optimisme, il dispense d'agir politiquement en transformant l'avenir en fatalité.",
        },
        {
          id: "dalf-c1-co-q7",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Interaction et objection",
          audioDocId: "dalf-c1-co-doc1",
          prompt:
            "Que reproche implicitement la journaliste Claire Delmas aux thèses du philosophe au milieu de l'entretien ?",
          options: [
            "De manquer de références scientifiques vérifiées sur les émissions de carbone.",
            "De sous-estimer la vitesse à laquelle les ménages européens adoptent déjà les véhicules électriques.",
            "De s'appuyer sur une définition trop technique de la croissance économique.",
            "De pouvoir apparaître comme une injonction morale élitiste pour des ménages déjà contraints financièrement.",
          ],
          correctIndex: 3,
          points: 1.5,
          explanation:
            "Claire Delmas rappelle la situation des ménages qui comptent chaque euro pour l'essence ou le chauffage et demande si ce discours ne résonne pas comme une « leçon de morale plutôt élitiste ».",
        },
        {
          id: "dalf-c1-co-q8",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Réfutation nuancée",
          audioDocId: "dalf-c1-co-doc1",
          prompt:
            "Comment Henri-Luc Vernier désamorce-t-il cette critique sociale ?",
          options: [
            "En affirmant que les ménages modestes sont paradoxalement les principaux responsables du gaspillage domestique.",
            "En soulignant que la sobriété passe d'abord par les infrastructures collectives et la régulation des consommations ostentatoires.",
            "En reconnaissant que son projet ne concerne dans un premier temps que les catégories urbaines diplômées.",
            "En proposant de compenser la hausse des prix de l'énergie par un rationnement uniforme par foyer.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Il refuse « l'ascèse culpabilisante adressée aux plus modestes » et place en priorité les infrastructures publiques (transports, rénovation thermique, réparabilité) et l'encadrement des excès ostentatoires.",
        },
        {
          id: "dalf-c1-co-q9",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Propositions institutionnelles",
          audioDocId: "dalf-c1-co-doc1",
          prompt:
            "Sur le plan politique, quelle démarche l'invité préconise-t-il pour conduire cette transformation sans provoquer de rejet démocratique ?",
          options: [
            "Confier la planification énergétique à une autorité indépendante d'ingénieurs à l'abri des cycles électoraux.",
            "Remplacer les budgets municipaux actuels par un système volontaire d'échanges locaux non monétaires.",
            "Associer les citoyens à des décisions dotées d'un réel poids et intégrer une comptabilité écologique aux budgets publics.",
            "Reporter toute mesure contraignante jusqu'à ce qu'un consensus mondial unanime soit signé.",
          ],
          correctIndex: 2,
          points: 2,
          explanation:
            "Pour éviter les dérives d'une écologie technocratique, Vernier préconise des conventions citoyennes influentes et l'inscription d'une comptabilité écologique dans les budgets municipaux et nationaux.",
        },
        {
          id: "dalf-c1-co-q10",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Synthèse et visée",
          audioDocId: "dalf-c1-co-doc1",
          prompt:
            "Quelle formulation rend le mieux compte de la visée globale d'Henri-Luc Vernier tout au long de cet entretien ?",
          options: [
            "Réinvestir la délibération politique afin de redéfinir collectivement la prospérité, sans céder ni au mirage technique ni au fatalisme.",
            "Démontrer que le progrès scientifique est intrinsèquement incompatible avec toute justice sociale durable.",
            "Convaincre les auditeurs que les gestes individuels suffiront à compenser l'inertie des pouvoirs publics.",
            "Réhabiliter la décroissance subie comme seule issue réaliste face à l'épuisement des ressources minières.",
          ],
          correctIndex: 0,
          points: 2,
          explanation:
            "Son fil conducteur articule critique du solutionnisme technique, refus du fatalisme collapsologue et appel à une réappropriation démocratique de la notion de prospérité.",
        },
        {
          id: "dalf-c1-co-q11",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Paradoxe",
          audioDocId: "dalf-c1-co-doc2",
          prompt:
            "Quel paradoxe met en évidence l'enquête de l'Observatoire de la vie étudiante ?",
          options: [
            "Les étudiants achètent davantage de livres papier, mais ne les empruntent plus en bibliothèque universitaire.",
            "Les étudiants lisent quotidiennement davantage de mots qu'auparavant, tout en peinant de plus en plus à maintenir une lecture longue et continue.",
            "Les étudiants maîtrisent mieux la lecture approfondie sur écran que sur support imprimé, contrairement aux attentes des chercheurs.",
            "Les étudiants consacrent plus de temps aux ouvrages spécialisés, mais délaissent totalement les réseaux d'information.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Le flash souligne que le volume brut de mots déchiffrés chaque jour augmente (messageries, fils, synthèses), mais que la lecture immersive d'ouvrages de plus de 200 pages recule nettement.",
        },
        {
          id: "dalf-c1-co-q12",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Enjeu social",
          audioDocId: "dalf-c1-co-doc2",
          prompt:
            "Quelle conséquence silencieuse de cette mutation préoccupe particulièrement les universités ?",
          options: [
            "La fermeture programmée des librairies universitaires face à la gratuité des fiches en ligne.",
            "L'incapacité des étudiants à effectuer des recherches rapides par mots-clés dans les bases numériques.",
            "La baisse généralisée du temps de travail hebdomadaire consacré à la préparation des examens.",
            "Le creusement des inégalités entre les étudiants familiarisés tôt avec les textes complexes dans leur famille et les autres.",
          ],
          correctIndex: 3,
          points: 1.5,
          explanation:
            "La fin de la brève pointe un écart croissant entre les étudiants initiés à la lecture longue dans leur milieu familial et ceux qui comptaient sur l'université pour acquérir cette compétence.",
        },
        {
          id: "dalf-c1-co-q13",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Nuance économique",
          audioDocId: "dalf-c1-co-doc3",
          prompt:
            "Selon l'audit indépendant cité dans le flash économique, quelle réalité se cache derrière les annonces sur la réindustrialisation ?",
          options: [
            "Une dynamique plus sélective qu'annoncé, prenant surtout la forme d'une régionalisation sur des sites très automatisés.",
            "Un échec complet sans aucun investissement dans les secteurs pharmaceutique ou électronique.",
            "Un retour massif des emplois peu qualifiés dans les anciens bassins industriels européens.",
            "Une délocalisation accélérée des usines de batteries vers les pays hors du bassin méditerranéen.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "L'audit note des investissements ciblés, mais souligne qu'il s'agit surtout d'une régionalisation stratégique très automatisée, créant moins d'emplois peu qualifiés qu'annoncé.",
        },
        {
          id: "dalf-c1-co-q14",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Facteurs explicatifs",
          audioDocId: "dalf-c1-co-doc3",
          prompt:
            "Lequel de ces facteurs est explicitement mentionné parmi les obstacles concrets aux projets industriels ?",
          options: [
            "L'opposition syndicale à l'automatisation des chaînes de production pharmaceutiques.",
            "L'absence totale de demande européenne pour les composants verts et les semi-conducteurs.",
            "La rareté du foncier disponible conjuguée au coût de l'énergie et au manque de techniciens qualifiés.",
            "Le retrait des financements bancaires privés au profit exclusif des subventions municipales.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Les trois goulets d'étranglement cités sont la rareté du foncier (règles contre l'artificialisation), la volatilité des tarifs électriques et la pénurie de techniciens spécialisés en maintenance.",
        },
        {
          id: "dalf-c1-co-q15",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Enjeu épistémologique",
          audioDocId: "dalf-c1-co-doc4",
          prompt:
            "Pour quelle raison fondamentale la chronique met-elle en garde contre le monopole de l'anglais dans la recherche ?",
          options: [
            "Parce que les revues anglophones refuseraient systématiquement les travaux issus des universités francophones.",
            "Parce que la maîtrise de l'anglais scientifique entraînerait une baisse de la productivité des laboratoires.",
            "Parce que les chercheurs francophones souhaitent rompre leurs collaborations avec les équipes internationales.",
            "Parce qu'une langue unique appauvrit les cadres conceptuels, surtout lorsque les nuances lexicales construisent l'objet d'étude.",
          ],
          correctIndex: 3,
          points: 1.5,
          explanation:
            "La chronique qualifie l'enjeu d'« épistémologique » : penser dans une seule langue réduit l'éventail conceptuel, notamment en sciences humaines et sociales où la finesse lexicale façonne la pensée.",
        },
        {
          id: "dalf-c1-co-q16",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Positionnement",
          audioDocId: "dalf-c1-co-doc4",
          prompt:
            "Quelle solution est défendue en conclusion de la chronique linguistique ?",
          options: [
            "L'interdiction progressive des publications en langue anglaise dans les universités financées par l'État.",
            "Un plurilinguisme organisé reposant sur la traduction ouverte et la valorisation des revues francophones dans les carrières.",
            "La création d'un idiome scientifique artificiel neutre destiné à remplacer l'anglais et le français.",
            "Le maintien du monolinguisme anglais en sciences humaines associé au français dans les sciences exactes.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Loin de tout repli nationaliste, la chronique défend un plurilinguisme appuyé sur la traduction scientifique en accès ouvert et la reconnaissance des revues francophones dans l'évaluation des carrières.",
        },
      ],
    },
    {
      id: "dalf-c1-ce",
      title: "Épreuve 2 — Compréhension des écrits",
      shortTitle: "Compréhension écrite",
      skill: "reading",
      durationMinutes: 50,
      pointsTotal: 25,
      instructions:
        "Lisez attentivement cet article analytique d'environ 900 mots, puis répondez aux 14 questions à choix multiple. Prêtez une attention particulière à la progression argumentative, aux concessions de l'auteur, aux connotations lexicales et aux implicites conceptuels.",
      allowBacktrackInExamMode: true,
      readingDocs: [
        {
          id: "dalf-c1-ce-doc1",
          label: "Document d'étude",
          source:
            "Revue Esprit Critique & Sociétés Numériques, dossier « Algorithmes et vie de l'esprit », n° 148, automne 2025",
          title:
            "Algorithmes prédictifs et disparition de la sérendipité : vers une uniformisation de la pensée ?",
          paragraphs: [
            "Quiconque a déjà arpenté les rayonnages d'une bibliothèque universitaire ou d'une librairie généraliste connaît ce léger déraillement fécond : parti chercher un traité précis, le regard accroche soudain, sur l'étagère voisine, un titre imprévu qui déplace durablement la trajectoire d'une recherche et féconde une intuition encore informulée. Au XVIIIe siècle, l'écrivain britannique Horace Walpole forgea le mot de sérendipité pour nommer cette « sagacité accidentelle » permettant de découvrir par hasard ce que l'on ne cherchait pas, pour peu que l'esprit demeure assez disponible et cultivé pour en saisir la portée. À l'ère des moteurs de recommandation prédictive, cette rencontre heureuse avec l'inattendu semble paradoxalement promise partout — nos plateformes culturelles, musicales et informationnelles se vantent de nous faire « découvrir » chaque jour de nouveaux horizons — tout en s'effaçant silencieusement derrière la mécanique implacable du calcul.",
            "Car les algorithmes de recommandation ne fonctionnent pas comme de simples miroirs neutres qui refléteraient fidèlement nos inclinations préexistantes. En croisant des milliards de micro-traces comportementales — temps de pause sur une image, abandon d'un article au troisième paragraphe, réécoute nocturne d'un morceau, corrélations fines avec des profils jugés analogues —, ils sélectionnent ce qui maximise la probabilité d'un clic immédiat ou d'une consultation prolongée. Ce faisant, ils façonnent performativement nos préférences : à force de nous soumettre des variations rassurantes sur ce que nous avons déjà validé, le système creuse les sillons les plus prévisibles de notre curiosité, récompense l'habitude plutôt que l'écart et relègue dans l'invisibilité statistique tout ce qui dévie trop fortement de notre historique.",
            "Cette architecture répond moins à un projet culturel ou émancipateur qu'aux impératifs de l'économie de l'attention. Dans un environnement saturé où la valeur marchande dépend de la captation ininterrompue du regard, la friction est traitée comme une défaillance technique à éliminer sans délai : tout temps mort, toute perplexité, toute résistance d'une œuvre menace de provoquer le décrochage immédiat de l'utilisateur. Or la vie de l'esprit obéit à une économie rigoureusement inverse. Penser véritablement suppose d'accepter l'inconfort du détour, l'opacité provisoire d'un argument qui ne se livre pas d'emblée, la lente maturation d'un doute ou d'une lecture exigeante. En fluidifiant à l'extrême l'accès aux contenus, la prédiction algorithmique évacue précisément cette friction fertile sans laquelle la curiosité s'étiole et se réduit à une consommation réflexe.",
            "Il serait toutefois injuste — et analytiquement stérile — de dresser un réquisitoire univoque contre la curation automatisée. Dans un océan numérique où paraissent chaque jour des centaines de milliers d'enregistrements, d'essais scientifiques et de vidéos, nul individu ne pourrait s'orienter sans instruments de filtrage sophistiqués. Les moteurs de recommandation ont indiscutablement permis à des créateurs indépendants, à des archives oubliées ou à des scènes musicales périphériques d'atteindre un public international sans devoir obtenir l'aval des prescripteurs traditionnels — grands éditeurs, critiques influents ou chaînes dominantes — qui exerçaient autrefois un monopole tout aussi normatif et parfois socialement fermé. L'algorithme n'a pas inventé la sélection culturelle ; il en a déplacé les critères, remplaçant l'autorité verticale d'institutions parfois élitistes par l'agrégation horizontale et permanente des comportements de masse.",
            "Aussi convient-il de nuancer la célèbre métaphore des « bulles de filtre », devenue un lieu commun paresseux du débat public. Plusieurs enquêtes empiriques montrent que les internautes exposés aux algorithmes ne vivent pas dans un isolement idéologique hermétique : ils croisent fréquemment des thèses adverses, ne serait-ce que parce que la polémique et l'indignation engendrent un fort taux d'engagement. Le péril le plus profond est moins l'enfermement sectaire que l'uniformisation esthétique et cognitive : un aplatissement progressif vers une moyenne consensuelle. Afin d'être repérés et relayés par les systèmes prédictifs, articles, documentaires, morceaux musicaux et même travaux de vulgarisation tendent à se couler dans des formats calibrés pour séduire dans les trois premières secondes, au détriment des œuvres lentes, obliques ou déroutantes qui exigent d'être patiemment apprivoisées.",
            "Se dessine ainsi un enjeu proprement anthropologique qui touche à la genèse même du goût, du jugement et de l'autonomie du sujet. Lorsque la machine anticipe nos envies avant même qu'un manque conscient ne se soit formulé, elle substitue insensiblement la probabilité statistique au choix réflexif. L'individu cesse d'être un explorateur capable de rompre avec son propre passé ou de se surprendre lui-même pour devenir le prolongement calculable de ses archives comportementales. Certes, personne ne nous contraint par la force à cliquer sur la suggestion proposée ; mais un déterminisme doux, enveloppé dans le confort flatteur de la personnalisation, finit par atrophier l'effort délibéré nécessaire pour vouloir autre chose que ce qui nous ressemble déjà.",
            "Sortir de cette impasse n'exige nullement un luddisme nostalgique qui rêverait d'abolir le numérique pour restaurer le fichier cartonné d'autrefois. Il s'agit plutôt de revendiquer une véritable ingénierie de l'altérité et de bâtir des espaces numériques de sérendipité publique. Cela passe par la transparence et l'auditabilité des paramètres de recommandation, par le financement durable de plateformes d'intérêt général adossées à une médiation éditoriale humaine — bibliothécaires, chercheurs, programmateurs culturels — et par la possibilité offerte à chaque citoyen de régler librement le degré d'imprévisibilité de ses flux. À l'échelle individuelle enfin, préserver la pluralité de la pensée suppose de réhabiliter une discipline modeste mais décisive : l'art du détour, qui consiste à accepter de se perdre pour demeurer capable d'être surpris.",
          ],
        },
      ],
      items: [
        {
          id: "dalf-c1-ce-q1",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Structure rhétorique",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Dans le premier paragraphe, quelle fonction remplit l'évocation de la bibliothèque universitaire et de la librairie ?",
          options: [
            "Démontrer la supériorité scientifique des ouvrages imprimés sur les bases de données numériques.",
            "Illustrer la fécondité intellectuelle d'une découverte fortuite née de la proximité matérielle d'ouvrages inattendus.",
            "Critiquer le classement archaïque des bibliothèques traditionnelles qui empêche de trouver rapidement une référence.",
            "Expliquer pourquoi Horace Walpole s'opposait déjà au XVIIIe siècle à la diffusion massive des catalogues.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "L'ouverture met en scène ce « léger déraillement fécond » où le regard tombe par hasard sur un titre voisin, préparant la définition de la sérendipité et le contraste avec les algorithmes prédictifs.",
        },
        {
          id: "dalf-c1-ce-q2",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Lexique conceptuel",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Dans le deuxième paragraphe, que signifie l'idée selon laquelle les algorithmes façonnent « performativement » nos préférences ?",
          options: [
            "Qu'ils évaluent la performance intellectuelle des utilisateurs à partir de leur vitesse de lecture.",
            "Qu'ils améliorent la qualité esthétique des œuvres culturelles avant de les diffuser au public.",
            "Qu'ils se contentent d'enregistrer objectivement des goûts déjà stabilisés par l'éducation.",
            "Qu'ils ne reflètent pas passivement nos inclinations, mais les produisent et les orientent activement par leurs suggestions.",
          ],
          correctIndex: 3,
          points: 1.5,
          explanation:
            "L'auteur oppose explicitement le « miroir neutre » à une action performative : en proposant sans cesse des variations sur l'existant, l'algorithme creuse et produit lui-même des préférences prévisibles.",
        },
        {
          id: "dalf-c1-ce-q3",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Opposition logique",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Selon le troisième paragraphe, en quoi la logique de l'économie de l'attention s'oppose-t-elle frontalement au travail de la pensée ?",
          options: [
            "Elle cherche à supprimer toute hésitation afin de retenir l'utilisateur, tandis que la réflexion exige résistance, opacité provisoire et doute.",
            "Elle impose un paiement préalable à chaque lecture, alors que la culture critique repose sur la gratuité absolue.",
            "Elle privilégie les contenus trop complexes, ce qui décourage les lecteurs curieux d'approfondir un sujet.",
            "Elle réduit volontairement le temps passé sur les plateformes afin de limiter la saturation cognitive.",
          ],
          correctIndex: 0,
          points: 2,
          explanation:
            "Le texte oppose l'élimination de toute friction (perçue comme un défaut technique risquant le décrochage) à la « friction fertile » (détour, perplexité, maturation du doute) indispensable à la pensée.",
        },
        {
          id: "dalf-c1-ce-q4",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Progression argumentative",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Quel rôle joue le quatrième paragraphe dans la démarche argumentative de l'auteur ?",
          options: [
            "Réfuter l'ensemble des critiques formulées dans les trois premiers paragraphes.",
            "Prouver que les critiques culturels traditionnels étaient toujours plus objectifs que les algorithmes.",
            "Introduire une concession mesurée reconnaissant certains effets émancipateurs de la recommandation automatisée.",
            "Proposer une classification technique des différents types d'algorithmes de filtrage existants.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Introduit par « Il serait toutefois injuste — et analytiquement stérile — de dresser un réquisitoire univoque », ce paragraphe nuance le propos en reconnaissant les apports du filtrage algorithmique.",
        },
        {
          id: "dalf-c1-ce-q5",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Compréhension fine",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Parmi les effets positifs des moteurs de recommandation évoqués au quatrième paragraphe, lequel est retenu par l'auteur ?",
          options: [
            "L'accès d'œuvres indépendantes ou périphériques à un public international sans dépendre des prescripteurs dominants.",
            "La disparition totale des critères marchands dans la diffusion des créations musicales contemporaines.",
            "Le renforcement de l'autorité verticale des grands éditeurs sur les catalogues numériques.",
            "L'élimination complète de la surcharge informationnelle grâce à la réduction du nombre d'œuvres publiées.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "L'auteur souligne que la curation automatisée aide à s'orienter dans l'abondance et permet à des créateurs indépendants ou des scènes périphériques d'échapper au monopole des prescripteurs traditionnels.",
        },
        {
          id: "dalf-c1-ce-q6",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Nuance et déplacement du débat",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Pourquoi l'auteur juge-t-il insuffisante la métaphore des « bulles de filtre » au cinquième paragraphe ?",
          options: [
            "Parce que les études empiriques démontrent que les algorithmes n'influencent aucunement les pratiques culturelles.",
            "Parce que seuls les utilisateurs les plus jeunes seraient réellement exposés à l'enfermement idéologique.",
            "Parce que l'indignation en ligne empêche désormais tout partage d'articles sur les réseaux sociaux.",
            "Parce que les internautes croisent encore des opinions adverses, tandis que le danger majeur réside dans le nivellement des formes culturelles.",
          ],
          correctIndex: 3,
          points: 2,
          explanation:
            "L'auteur observe que les utilisateurs ne sont pas coupés des thèses adverses (souvent relayées par l'indignation), et déplace l'alerte vers « l'uniformisation esthétique et cognitive ».",
        },
        {
          id: "dalf-c1-ce-q7",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Interprétation d'une expression",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Que désigne exactement l'expression « un aplatissement progressif vers une moyenne consensuelle » (paragraphe 5) ?",
          options: [
            "L'instauration d'une censure politique coordonnée par les plateformes numériques.",
            "Le calibrage croissant des créations sur des formats immédiatement captables, au détriment des œuvres lentes ou déroutantes.",
            "Le refus des créateurs indépendants de diffuser leurs œuvres sur plusieurs plateformes à la fois.",
            "La baisse du niveau technique des équipements utilisés pour produire des contenus audiovisuels.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "L'expression est immédiatement éclairée par la phrase suivante : les œuvres tendent à se mouler dans des formats pensés pour séduire en trois secondes, marginalisant ce qui demande du temps.",
        },
        {
          id: "dalf-c1-ce-q8",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Enjeu anthropologique",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Quel risque anthropologique le sixième paragraphe associe-t-il à une prédiction qui devance le désir conscient ?",
          options: [
            "La perte de mémoire factuelle due à la délégation du stockage des données aux serveurs distants.",
            "Une contrainte juridique explicite obligeant les usagers à consommer uniquement des contenus sponsorisés.",
            "L'affaiblissement de la capacité du sujet à élaborer des choix autonomes en rupture avec son passé comportemental.",
            "La disparition complète de tout plaisir esthétique lors de la consultation d'œuvres numériques.",
          ],
          correctIndex: 2,
          points: 2,
          explanation:
            "En devançant l'émergence même d'un manque, la prédiction substitue la probabilité statistique au choix réflexif et atrophie l'effort requis pour désirer autre chose que ce qui nous ressemble déjà.",
        },
        {
          id: "dalf-c1-ce-q9",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Distinction conceptuelle",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Quelle opposition conceptuelle sous-tend la réflexion développée dans le sixième paragraphe ?",
          options: [
            "Un déterminisme statistique qui prolonge le passé contre une liberté réflexive ouverte à la rupture.",
            "La créativité collective des usagers contre l'individualisme des auteurs classiques.",
            "L'efficacité des statistiques publiques contre l'imprécision des enquêtes sociologiques.",
            "La liberté d'expression commerciale contre la protection de la propriété intellectuelle.",
          ],
          correctIndex: 0,
          points: 2,
          explanation:
            "Le paragraphe oppose l'individu réduit au « prolongement calculable de ses archives comportementales » (déterminisme doux) à « l'explorateur capable de rompre avec son propre passé ».",
        },
        {
          id: "dalf-c1-ce-q10",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Implicite lexical",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Dans le dernier paragraphe, que signifie le refus du « luddisme nostalgique » ?",
          options: [
            "La condamnation des jeux vidéo qui utilisent des algorithmes de recommandation.",
            "Le souhait de remplacer définitivement les bibliothécaires par des outils d'audit automatisés.",
            "L'adhésion sans réserve à toute innovation numérique susceptible d'accélérer l'accès au savoir.",
            "Le rejet d'une posture passéiste qui prônerait la suppression du numérique pour revenir aux supports d'autrefois.",
          ],
          correctIndex: 3,
          points: 1.5,
          explanation:
            "En référence aux luddites (briseurs de machines du XIXe siècle), l'auteur écarte l'illusion nostalgique d'un retour au « fichier cartonné d'autrefois » au profit d'une refonte des outils numériques.",
        },
        {
          id: "dalf-c1-ce-q11",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Synthèse des propositions",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Que recouvre précisément l'idée d'une « ingénierie de l'altérité » dans la conclusion ?",
          options: [
            "Le développement d'algorithmes encore plus précis afin d'anticiper les goûts minoritaires avant l'utilisateur.",
            "La conception d'espaces numériques transparents combinant médiation humaine et réglage volontaire de l'imprévisibilité.",
            "La création de réseaux fermés réservés aux chercheurs afin d'éviter la vulgarisation scientifique.",
            "La suppression de toute personnalisation des plateformes culturelles par décret international.",
          ],
          correctIndex: 1,
          points: 2,
          explanation:
            "L'auteur décline cette ingénierie en trois volets concrets : auditabilité des paramètres, plateformes d'intérêt général appuyées sur des médiateurs humains, et contrôle par l'usager du degré d'imprévisibilité.",
        },
        {
          id: "dalf-c1-ce-q12",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Précision sémantique",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Quelle nuance essentielle apporte l'expression « sagacité accidentelle » pour définir la sérendipité (paragraphe 1) ?",
          options: [
            "Elle indique que les découvertes scientifiques majeures résultent toutes d'erreurs de calcul involontaires.",
            "Elle suggère que seul un spécialiste diplômé peut bénéficier du hasard lors d'une recherche documentaire.",
            "Elle souligne que le hasard ne suffit pas : la découverte exige un esprit assez attentif et disponible pour en reconnaître la valeur.",
            "Elle oppose l'intelligence instinctive des lecteurs anciens à l'esprit rationnel des algorithmes modernes.",
          ],
          correctIndex: 2,
          points: 2,
          explanation:
            "La formule associe l'accident (le hasard) à la sagacité (la finesse d'esprit), explicitée par « pour peu que l'esprit demeure assez disponible pour en saisir la portée ».",
        },
        {
          id: "dalf-c1-ce-q13",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Ton et posture énonciative",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Comment caractériser le plus justement la posture énonciative de l'auteur dans cet essai ?",
          options: [
            "Critique et nuancée, attentive aux ambivalences de la technique avant de proposer des réponses institutionnelles et personnelles.",
            "Polémique et alarmiste, assimilant l'ensemble des plateformes numériques à une entreprise de manipulation totalitaire.",
            "Pure description sociologique s'interdisant toute prise de position normative sur l'avenir du numérique.",
            "Ironique et détachée, traitant la disparition de la sérendipité comme une mode intellectuelle passagère.",
          ],
          correctIndex: 0,
          points: 2,
          explanation:
            "L'auteur articule une critique philosophique rigoureuse avec des concessions explicites (paragraphes 4 et 5), évite tout catastrophisme et conclut par des propositions civiques et éthiques concrètes.",
        },
        {
          id: "dalf-c1-ce-q14",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Thèse globale",
          readingDocId: "dalf-c1-ce-doc1",
          prompt:
            "Quelle formulation synthétise le plus fidèlement la thèse générale de l'article ?",
          options: [
            "Les algorithmes de recommandation ont démocratisé la culture en supprimant définitivement l'influence des normes sociales.",
            "L'enfermement idéologique provoqué par les bulles de filtre rend désormais impossible toute lecture critique en ligne.",
            "Pour sauver la créativité humaine, il convient de réserver le numérique aux recherches factuelles et le papier à la culture.",
            "Bien qu'utiles face à la surabondance culturelle, les systèmes prédictifs menacent l'autonomie du goût et appellent une gouvernance réhabilitant le détour.",
          ],
          correctIndex: 3,
          points: 2,
          explanation:
            "Cette synthèse intègre exactement les trois mouvements de l'essai : utilité du filtrage, menace d'uniformisation et de déterminisme doux sur le goût, et nécessité d'une ingénierie de l'altérité et de l'art du détour.",
        },
      ],
    },
    {
      id: "dalf-c1-pe",
      title: "Épreuve 3 — Production écrite (Synthèse et Essai argumenté)",
      shortTitle: "Production écrite",
      skill: "writing",
      durationMinutes: 150,
      pointsTotal: 25,
      instructions:
        "Cette épreuve dure 2 h 30 et comprend deux exercices indépendants à partir d'un même dossier de trois documents consacré à l'intelligence artificielle et au travail intellectuel : une synthèse objective (strictement entre 200 et 240 mots) puis un essai argumenté (250 mots minimum).",
      allowBacktrackInExamMode: true,
      readingDocs: [
        {
          id: "dalf-c1-pe-doc1",
          label: "Document 1",
          source:
            "Le Monde Économie & Idées, tribune de Claire Montel, économiste du travail, mars 2025",
          title:
            "Métiers cognitifs : vers une polarisation sans précédent ?",
          paragraphs: [
            "Jusqu'à une période récente, chaque vague d'automatisation avait principalement affecté les tâches manuelles, industrielles ou administratives répétitives, épargnant relativement les professions hautement diplômées. L'irruption de l'intelligence artificielle générative renverse cette logique historique bien établie. Synthèse juridique, rédaction de notes financières, traduction technique, analyse de marché ou développement informatique élémentaire : ce sont désormais les activités cognitives intermédiaires, longtemps considérées comme un refuge sûr, qui se trouvent directement exposées à une substitution partielle ou à une accélération radicale.",
            "Pour les entreprises, les gains de productivité immédiats sont tangibles, notamment sur la production de premiers jets, l'extraction de clauses contractuelles ou le traitement documentaire massif. Pourtant, un risque structurel moins visible inquiète déjà les économistes du travail : la fragilisation silencieuse de l'échelle d'apprentissage. Dans de nombreux cabinets de conseil, d'avocats, d'audit ou d'ingénierie, les tâches confiées aux jeunes recrues — recherche jurisprudentielle, compilation analytique, correction de code — servaient précisément de terrain d'entraînement irremplaçable avant d'accéder à des responsabilités stratégiques plus complexes.",
            "Si ces missions d'entrée de carrière sont massivement déléguées à des systèmes automatisés, comment se forgera demain la prochaine génération d'experts capables d'encadrer, de contester et d'évaluer ces outils ? L'enjeu n'est donc pas une disparition brutale du travail intellectuel, mais une polarisation aiguë entre une minorité de professionnels chevronnés, augmentés par la machine, et des débutants privés des marches indispensables à leur montée en compétence, sauf à repenser en profondeur les dispositifs de formation initiale et de tutorat en entreprise.",
          ],
        },
        {
          id: "dalf-c1-pe-doc2",
          label: "Document 2",
          source:
            "Sciences Humaines & Travail, entretien avec Malik Benali, sociologue des organisations, juin 2025",
          title:
            "L'outil ne remplace pas le jugement : l'illusion de l'automatisation totale",
          paragraphs: [
            "Sur le terrain, les enquêtes ethnographiques menées dans les rédactions de presse, les hôpitaux universitaires ou les services juridiques nuancent fortement les prophéties d'un remplacement intégral des travailleurs du savoir. L'intelligence artificielle excelle assurément dans le tri de corpus volumineux et l'assemblage de formulations statistiquement probables, ce qui peut libérer un temps précieux pour des activités irréductiblement situées : la négociation délicate, l'écoute clinique d'un patient ou d'un client, l'arbitrage éthique face à une situation inédite et la lecture fine des rapports de force humains au sein d'un collectif.",
            "Cependant, cette promesse d'allègement se heurte fréquemment à une réalité organisationnelle beaucoup plus ambiguë. Dès lors que l'outil permet de produire deux ou trois fois plus vite, de nombreuses directions tendent à rehausser les objectifs quantitatifs, à multiplier les livrables et à comprimer les délais. Le travail intellectuel ne disparaît nullement : il se reconfigure en une tâche continue d'audit, de vérification minutieuse et de rectification sous pression temporelle.",
            "Or traquer des erreurs plausibles — ces fameuses « hallucinations » formulées dans un style impeccable et confiant — réclame une vigilance épuisante et paradoxalement plus ardue que la rédaction directe. L'assistance algorithmique peut ainsi engendrer une intensification cognitive et une perte de sens lorsque le salarié n'a plus l'impression de concevoir une œuvre personnelle, mais simplement de superviser à la chaîne des sorties probabilistes. Tout dépendra dès lors des choix managériaux et de la négociation collective autour des rythmes de travail.",
          ],
        },
        {
          id: "dalf-c1-pe-doc3",
          label: "Document 3",
          source:
            "Cahiers de l'Éthique Numérique, essai de Sophie Vasseur, philosophe, octobre 2025",
          title:
            "Déléguer l'écriture, est-ce déléguer la pensée ?",
          paragraphs: [
            "Une conception purement utilitariste du langage voudrait que l'écriture ne soit que l'emballage final et interchangeable d'une pensée déjà entièrement formée dans l'esprit. S'il en était ainsi, confier la rédaction d'un rapport, d'une argumentation ou d'une note d'analyse à un modèle statistique ne présenterait qu'un avantage de rapidité sans conséquence profonde. Mais l'expérience intellectuelle enseigne exactement l'inverse : écrire n'est pas transcrire, c'est élaborer. C'est dans la résistance de la phrase, dans le choix hésitant d'un concept, d'une articulation logique ou d'une nuance, que l'idée se précise, découvre ses failles et gagne en rigueur.",
            "Externaliser systématiquement ce labeur vers des générateurs de texte expose dès lors les professions intellectuelles à une érosion silencieuse mais cumulative : l'affaiblissement de la mémoire critique, l'uniformisation d'un style lissé dépourvu de voix singulière, et la tentation de valider par paresse cognitive des raisonnements séduisants mais superficiels. À terme, quiconque n'exerce plus l'effort exigeant de structurer sa propre argumentation risque de perdre jusqu'à la faculté de juger la pertinence de celle que lui soumet la machine.",
            "Préserver la vitalité du travail intellectuel appelle ainsi une véritable déontologie professionnelle adaptée à l'ère algorithmique. Il ne s'agit pas d'interdire l'assistance numérique par principe, mais de tracer clairement ce qui doit demeurer sous responsabilité humaine irréductible : la formulation des questions, l'engagement auctorial, la délibération contradictoire et la transparence explicite sur la part automatisée d'une production.",
          ],
        },
      ],
      items: [
        {
          id: "dalf-c1-pe-synthese",
          type: "writing",
          level: "C1",
          skill: "writing",
          title: "Exercice 1 — Synthèse de documents",
          taskType: "Synthèse objective (200 à 240 mots)",
          readingDocIds: [
            "dalf-c1-pe-doc1",
            "dalf-c1-pe-doc2",
            "dalf-c1-pe-doc3",
          ],
          minWords: 200,
          maxWords: 240,
          points: 12.5,
          prompt:
            "Vous ferez une synthèse des documents proposés, en 200 à 240 mots. Pour cela, vous dégagerez les idées et les informations essentielles qu'ils contiennent, vous les regrouperez et les classerez en fonction du thème commun à tous ces documents, et vous les présenterez avec vos propres mots, sous forme d'un nouveau texte suivi et cohérent. Attention : vous devez rédiger un texte unique en suivant un ordre qui vous est propre, et non résumer les textes les uns après les autres ; vous ne devez pas introduire d'autres idées ou informations que celles qui se trouvent dans le document, ni faire de commentaires personnels ; vous pouvez bien entendu réutiliser les « mots clés » des documents, mais non des phrases ou des passages entiers.",
          rubric: [
            {
              id: "c1-syn-consigne",
              label: "Respect de la consigne et neutralité",
              description:
                "Fourchette stricte de 200 à 240 mots respectée, objectivité totale (zéro opinion personnelle, zéro apport extérieur), absence de recopiage.",
              maxPoints: 1.5,
            },
            {
              id: "c1-syn-traitement",
              label: "Capacité à traiter et croiser les textes",
              description:
                "Sélection fidèle et complète des idées essentielles des trois documents, confrontées au sein d'un plan thématique unifié (sans résumé juxtaposé).",
              maxPoints: 3,
            },
            {
              id: "c1-syn-coherence",
              label: "Cohérence et cohésion",
              description:
                "Problématique fédératrice claire, articulation fluide entre paragraphes, connecteurs logiques précis et progression rigoureuse.",
              maxPoints: 3,
            },
            {
              id: "c1-syn-lexique",
              label: "Compétence lexicale et reformulation",
              description:
                "Reformulation synthétique personnelle dans un registre soutenu, précision conceptuelle et concision propre au niveau C1.",
              maxPoints: 2.5,
            },
            {
              id: "c1-syn-grammaire",
              label: "Compétence grammaticale et orthographe",
              description:
                "Structures syntaxiques variées et économiques (nominalisations, participiales, subordonnées), orthographe maîtrisée.",
              maxPoints: 2.5,
            },
          ],
          modelAnswer:
            "Contrairement aux vagues antérieures d'automatisation qui touchaient surtout les tâches routinières, l'intelligence artificielle générative bouleverse directement les métiers cognitifs. Face à cette mutation inédite, les trois documents du dossier examinent comment ces outils transforment la nature du travail intellectuel et quelles garanties doivent encadrer leur diffusion.\n\nCertes, ces systèmes accélèrent sensiblement le tri documentaire, le traitement de vastes corpus et la production d'ébauches, ce qui peut dégager du temps pour des activités irréductiblement humaines telles que la négociation, l'écoute située ou l'arbitrage éthique. Toutefois, leur déploiement expose les professions du savoir à trois dérives majeures. Sur le plan économique, l'automatisation des missions intermédiaires menace de priver les jeunes diplômés des tâches d'apprentissage indispensables à l'acquisition d'une expertise, accentuant la polarisation entre experts augmentés et novices fragilisés. Sur le plan organisationnel, l'élévation des exigences de productivité tend à réduire le salarié au rôle épuisant de contrôleur d'erreurs algorithmiques plausibles, générant surcharge mentale et perte de sens. Enfin, sur le plan cognitif, déléguer l'écriture — véritable laboratoire de l'élaboration intellectuelle — risque d'éroder la mémoire critique, d'uniformiser le style et d'atrophier la capacité même d'évaluer la machine.\n\nPlutôt que de bannir l'assistance numérique, le dossier converge vers une régulation volontariste : réinventer la formation et le tutorat des débutants, négocier collectivement les cadences de travail et établir une déontologie claire garantissant la transparence, la délibération et la responsabilité intellectuelle humaine.",
          keyTips: [
            "Ne citez jamais « Selon le document 1… » : fusionnez les idées des trois textes dans un plan thématique synthétique (ex. : apports et ambivalences / risques structurels / conditions d'encadrement).",
            "Vérifiez scrupuleusement le décompte des mots : entre 200 et 240 mots (toute dérive importante au-delà de la tolérance entraîne une pénalité immédiate).",
            "Traquez toute trace d'opinion personnelle (« il faut absolument », « à mon avis ») et tout exemple absent du dossier.",
            "Privilégiez la nominalisation et la condensation syntaxique pour restituer toute la richesse des trois sources sans paraphraser.",
            "Conservez les termes clés indispensables (intelligence artificielle générative, polarisation, déontologie) tout en reformulant intégralement les phrases.",
          ],
        },
        {
          id: "dalf-c1-pe-essai",
          type: "writing",
          level: "C1",
          skill: "writing",
          title: "Exercice 2 — Essai argumenté",
          taskType:
            "Contribution à une revue universitaire (250 mots minimum)",
          readingDocIds: [
            "dalf-c1-pe-doc1",
            "dalf-c1-pe-doc2",
            "dalf-c1-pe-doc3",
          ],
          minWords: 250,
          points: 12.5,
          prompt:
            "Vous êtes invité(e) à rédiger une tribune argumentée pour la revue d'analyse d'une université francophone. En prenant une position personnelle, nuancée et étayée par des exemples précis (sans résumer le dossier), vous répondrez à la question suivante : « Face à l'essor de l'intelligence artificielle générative, comment préserver la valeur formative et critique du travail intellectuel ? » (250 mots minimum).",
          rubric: [
            {
              id: "c1-ess-consigne",
              label: "Respect de la consigne et adéquation sociolinguistique",
              description:
                "Longueur >= 250 mots, prise de position claire adaptée au genre de la tribune universitaire, registre soutenu constant.",
              maxPoints: 1.5,
            },
            {
              id: "c1-ess-argumentation",
              label: "Capacité à argumenter et nuancer",
              description:
                "Problématique personnelle, arguments approfondis illustrés d'exemples pertinents, intégration fluide d'une contre-argumentation.",
              maxPoints: 3.5,
            },
            {
              id: "c1-ess-coherence",
              label: "Cohérence et cohésion",
              description:
                "Progression logique maîtrisée, paragraphes équilibrés, transitions élégantes et conclusion ouverte.",
              maxPoints: 2.5,
            },
            {
              id: "c1-ess-lexique",
              label: "Étendue et précision lexicale",
              description:
                "Lexique abstrait riche, collocations idiomatiques, absence de répétitions pauvres ou d'impropriétés.",
              maxPoints: 2.5,
            },
            {
              id: "c1-ess-grammaire",
              label: "Correction morphosyntaxique et orthographe",
              description:
                "Maîtrise de la syntaxe complexe C1 (subjonctif, concession, mise en relief, concordance des temps) et rigueur orthographique.",
              maxPoints: 2.5,
            },
          ],
          modelAnswer:
            "L'entrée fulgurante de l'intelligence artificielle générative dans les amphithéâtres comme dans les entreprises suscite deux tentations également stériles : l'interdiction crispée, aussi vaine qu'illusoire dans un monde connecté, et l'enthousiasme technophile qui réduit l'activité de l'esprit à un simple rendement rédactionnel. Or préserver la valeur formative et critique du travail intellectuel suppose moins de bannir ces systèmes que de redéfinir exigeamment nos pratiques de formation, d'évaluation et de responsabilité professionnelle.\n\nIl serait d'abord hypocrite de nier l'utilité heuristique de ces outils lorsqu'ils demeurent subordonnés à un projet maîtrisé. Employés comme contradicteurs, comme aides à l'exploration bibliographique ou comme supports de révision linguistique, ils accélèrent la recherche documentaire et libèrent un temps précieux pour l'approfondissement conceptuel. Encore faut-il que l'utilisateur possède déjà la solide culture disciplinaire qui lui permette de déceler une approximation factuelle, une référence inventée ou un raisonnement spécieux. Autrement dit, l'algorithme n'augmente véritablement que celles et ceux qui ont préalablement construit leur propre capacité de discernement.\n\nC'est précisément pourquoi les universités et les organisations professionnelles doivent sanctuariser des temps d'apprentissage sans béquille algorithmique, en particulier durant les années d'initiation. De même que la calculatrice n'a jamais dispensé les élèves d'assimiler le sens des opérations mathématiques, la génération automatique de texte ne saurait remplacer l'effort solitaire de problématisation, de doute et d'écriture. Concrètement, cela implique de revaloriser les épreuves en présentiel, la soutenance orale contradictoire, l'analyse commentée de brouillons successifs et l'étude de cas situés où l'étudiant ou le jeune praticien doit justifier de vive voix chaque étape de sa démarche.\n\nEn définitive, loin de sonner le glas du travail intellectuel, l'intelligence artificielle nous oblige à en rappeler le cœur irréductible : non pas l'assemblage fluide de phrases statistiquement probables, mais la faculté de douter, de formuler une question singulière et de répondre personnellement de ses idées devant autrui. C'est à cette condition exigeante que la technique demeurera une servante de l'intelligence humaine, et non son substitut appauvrissant.",
          keyTips: [
            "Adoptez dès l'introduction le ton d'une tribune pour une revue universitaire : problématisation élégante, posture assumée et refus des lieux communs.",
            "Ne recyclez pas les arguments du dossier de manière mécanique ; apportez vos propres exemples concrets (calculatrice, soutenance orale, étude de brouillons, pratiques académiques).",
            "Soignez la dialectique : concédez ce qui est fondé dans la thèse adverse avant de déployer votre proposition centrale.",
            "Variez vos structures C1 : subordonnées concessives (« encore faut-il que… »), comparaisons analytiques (« de même que… »), négation soutenue (« ne saurait remplacer »).",
            "Visez idéalement 300 à 350 mots bien ciselés plutôt qu'un texte trop long et répétitif qui dilue la rigueur.",
          ],
        },
      ],
    },
    {
      id: "dalf-c1-po",
      title: "Épreuve 4 — Production orale (Exposé et Entretien)",
      shortTitle: "Production orale",
      skill: "speaking",
      durationMinutes: 90,
      pointsTotal: 25,
      instructions:
        "Vous disposez d'une heure de préparation pour analyser le document déclencheur ci-dessous, dégager une problématique et construire un exposé personnel structuré (8 à 10 minutes), suivi d'un entretien contradictoire avec le jury (15 à 20 minutes). Vous ne devez pas résumer le texte, mais l'utiliser comme point de départ de votre réflexion.",
      allowBacktrackInExamMode: true,
      items: [
        {
          id: "dalf-c1-po-task1",
          type: "speaking",
          level: "C1",
          skill: "speaking",
          title:
            "Exposé argumenté et débat — Mission de l'université contemporaine",
          partLabel: "Préparation 60 min · Exposé (8–10 min) + Entretien (15–20 min)",
          prepMinutes: 60,
          speakMinutes: 30,
          points: 25,
          prompt:
            "À partir du document ci-dessous, vous préparerez un exposé personnel, clair et structuré sur la question suivante : « L'université doit-elle privilégier l'employabilité immédiate ou la formation intellectuelle critique ? » Vous formulerez une problématique précise, développerez une argumentation nuancée nourrie d'exemples personnels et ouvrirez le débat. L'exposé sera suivi d'un entretien approfondi au cours duquel le jury vous invitera à préciser, défendre ou nuancer vos positions.",
          triggerDocument: {
            id: "dalf-c1-po-doc1",
            label: "Document déclencheur",
            source:
              "Revue Enseignement Supérieur & Cité, dossier de rentrée universitaire, octobre 2025",
            title:
              "Entre impératif d'insertion et idéal critique : quelle boussole pour l'université du XXIe siècle ?",
            paragraphs: [
              "Depuis deux décennies, les classements internationaux et les politiques publiques évaluent de plus en plus les universités à l'aune d'un indicateur décisif : le taux d'insertion professionnelle six ou dix-huit mois après l'obtention du diplôme. Face à la hausse du coût des études et à l'anxiété des familles devant un marché du travail incertain, le développement des licences professionnelles, de l'alternance et des modules de compétences opérationnelles apparaît comme une réponse pragmatique et socialement responsable. Car pour un étudiant sans réseau familial, un diplôme déconnecté des débouchés concrets peut rapidement se muer en promesse déçue.",
              "Pourtant, de nombreux universitaires et dirigeants d'entreprise eux-mêmes s'inquiètent d'une dérive utilitariste qui réduirait l'université à une agence d'ajustement aux besoins immédiats des employeurs. Dans une économie bouleversée par l'automatisation et la transition écologique, les savoir-faire techniques pointus vieillissent parfois en quelques années. Former un diplômé uniquement à un logiciel ou à une procédure en vogue revient paradoxalement à programmer son obsolescence professionnelle.",
              "À l'inverse, l'héritage critique de l'université — apprentissage de la méthode scientifique, culture historique, rigueur argumentative, capacité à problématiser l'incertain — ne relève pas d'un luxe désintéressé réservé à quelques disciplines académiques. Il constitue le socle qui permet non seulement de s'adapter tout au long d'une carrière à des métiers qui n'existent pas encore, mais aussi d'exercer un jugement civique autonome dans des sociétés démocratiques complexes.",
              "Dès lors, l'opposition frontale entre professionnalisation et formation fondamentale n'est-elle pas en partie artificielle ? Le véritable défi pour les établissements supérieurs réside sans doute dans l'invention de cursus hybrides où l'exigence théorique et l'expérience du terrain se fécondent mutuellement, sans que la logique du rendement à court terme ne dicte l'ensemble du projet intellectuel.",
            ],
          },
          guidedQuestions: [
            "Ne trouvez-vous pas que défendre la « formation critique désintéressée » reste plus facile pour des étudiants issus de milieux aisés que pour ceux qui ont besoin d'un emploi rapide dès la fin de la licence ?",
            "Certains employeurs affirment préférer recruter des profils de philosophie ou de mathématiques pures puis les former en interne, tandis que d'autres exigent des candidats opérationnels dès le premier jour. Comment expliquez-vous cette contradiction ?",
            "L'essor des formations courtes et certifiantes privées (bootcamps, micro-certifications) menace-t-il selon vous le modèle universitaire classique, ou l'oblige-t-il au contraire à clarifier sa singularité ?",
            "Comment financer des filières de recherche fondamentale sans retombée économique mesurable à court terme lorsque les budgets publics sont soumis à des arbitrages stricts ?",
            "Dans votre propre parcours ou dans votre pays, avez-vous observé un équilibre réussi — ou au contraire un déséquilibre — entre formation théorique et préparation au métier ?",
            "Si vous dirigiez une université, quelle réforme concrète lanceriez-vous pour réconcilier exigence intellectuelle et insertion professionnelle sans alourdir démesurément les cursus ?",
          ],
          rubric: [
            {
              id: "c1-po-arg",
              label: "Monologue suivi — Problématisation et argumentation",
              description:
                "Capacité à dégager une problématique pertinente sans résumer le document, à défendre une thèse nuancée et à l'étayer par des exemples précis.",
              maxPoints: 5,
            },
            {
              id: "c1-po-org",
              label: "Monologue suivi — Cohérence et organisation du discours",
              description:
                "Plan structuré et annoncé, transitions orales naturelles, gestion équilibrée du temps sans lecture mécanique des notes.",
              maxPoints: 4,
            },
            {
              id: "c1-po-inter",
              label: "Interaction — Débat avec le jury",
              description:
                "Aisance à réagir aux objections, à reformuler, nuancer ou défendre ses arguments avec souplesse et esprit critique.",
              maxPoints: 5,
            },
            {
              id: "c1-po-lex",
              label: "Étendue et maîtrise lexicale",
              description:
                "Vocabulaire académique riche et précis, expressions idiomatiques appropriées, recours fluide à la périphrase si besoin.",
              maxPoints: 4,
            },
            {
              id: "c1-po-gram",
              label: "Correction morphosyntaxique",
              description:
                "Structures complexes variées (subjonctif, conditionnel, concession, pronoms relatifs composés), haut degré de correction.",
              maxPoints: 4,
            },
            {
              id: "c1-po-phono",
              label: "Maîtrise phonologique et prosodie",
              description:
                "Prononciation claire, débit maîtrisé, intonation expressive mettant en relief les articulations logiques du propos.",
              maxPoints: 3,
            },
          ],
          modelOutline:
            "INTRODUCTION (1 min 30)\n• Accroche : L'université contemporaine se trouve prise en étau entre deux attentes puissantes : garantir une insertion rapide sur un marché tendu et préserver un espace de pensée libre, dégagé de l'urgence économique.\n• Présentation rapide du document : L'article de la revue « Enseignement Supérieur & Cité » met en lumière cette tension tout en suggérant de dépasser une opposition trop binaire.\n• Problématique : Dès lors, comment l'université peut-elle répondre à l'exigence légitime d'employabilité sans sacrifier la formation critique qui fonde sa vocation civique et la durabilité même des compétences ?\n• Annonce du plan : J'analyserai d'abord la légitimité sociale de l'impératif d'insertion (I), puis les limites paradoxales d'une professionnalisation à courte vue (II), avant de montrer comment une hybridation exigeante permet de réconcilier ces deux missions (III).\n\nI. LA LÉGITIMITÉ SOCIALE D'UNE UNIVERSITÉ SOUCIEUSE D'INSERTION (2 min 30)\n• Dimension démocratique : Massification de l'enseignement supérieur ; les étudiants de première génération ne disposent pas d'un capital relationnel compensant un diplôme sans débouché.\n• Réalisme économique : Coût de la vie étudiante, nécessité d'éviter le déclassement et la désillusion post-diplôme.\n• Exemple concret : Succès de l'alternance dans les masters publics ou des stages longs encadrés, qui brisent l'isolement entre campus et tissu socio-économique.\n\nII. LES IMPASSES D'UNE EMPLOYABILITÉ STRICTEMENT IMMÉDIATE (2 min 30)\n• Paradoxe de l'obsolescence : Former à un outil ou un protocole éphémère fragilise le diplômé face aux mutations technologiques (IA, transition écologique) ; la véritable « employabilité durable » repose sur la capacité d'apprendre à apprendre.\n• Appauvrissement démocratique : Si l'université renonce à la recherche fondamentale, aux humanités et à l'esprit critique, quelle institution formera des citoyens capables d'évaluer des choix scientifiques ou politiques complexes ?\n• Exemple concret : Les grandes entreprises technologiques et les cabinets de conseil recrutent de plus en plus des profils hybrides mêlant rigueur méthodologique, éthique et sciences humaines.\n\nIII. DÉPASSER LE DILEMME : VERS UNE UNIVERSITÉ DE L'HYBRIDATION CRITIQUE (2 min 30)\n• Articuler théorie et terrain : Ne pas juxtaposer des cours abstraits et des ateliers techniques, mais faire du terrain (cliniques juridiques, projets de recherche-action, études de cas réels) un objet d'analyse critique.\n• Assumer la pluralité des rythmes : Articuler formation initiale généraliste exigeante et formation continue tout au long de la vie (micro-certifications adossées à la recherche) plutôt que de tout sacrifier à l'immédiateté.\n• Préserver l'autonomie des financements publics pour la recherche fondamentale.\n\nCONCLUSION & OUVERTURE (1 min)\n• Synthèse : Opposer employabilité et esprit critique repose sur une vision étroite de l'un comme de l'autre ; la pensée critique est précisément la compétence la plus pérenne dans un monde instable.\n• Ouverture vers le débat : La question qui se pose in fine est celle du contrat social : acceptons-nous de financer collectivement le temps long du savoir comme un bien public, ou le soumettons-nous intégralement à la rentabilité immédiate ?\n\nSTRATÉGIES POUR L'ENTRETIEN (15–20 min)\n• Concéder avant de préciser : « Vous soulevez une objection tout à fait fondée sur l'urgence financière des étudiants ; toutefois, il me semble que… »\n• Illustrer systématiquement une abstraction par un exemple situé (système universitaire francophone, parcours personnel, secteur professionnel précis).\n• Maintenir une interaction vivante : reformuler une prémisse du jury lorsqu'elle enferme le débat dans une alternative trop rigide.",
        },
      ],
    },
  ],
};

export const dalfC2Exam: ExamDefinition = {
  id: "dalf-c2",
  code: "DALF-C2",
  family: "dalf",
  title: "DALF C2 — Examen blanc complet",
  subtitle:
    "Diplôme Approfondi de Langue Française · Niveau maîtrise C2 (épreuves intégrées)",
  badge: "C2 · Maîtrise & Recherche",
  levels: ["C2"],
  primaryLevel: "C2",
  totalDurationMinutes: 150,
  scoringSystem: "delf_100",
  passingNote:
    "Seuil DALF C2 : 50 / 100 (2 épreuves × 50 pts · note éliminatoire < 10 / 50)",
  description:
    "Simulation complète du DALF C2 conforme à l'architecture intégrée de France Éducation International : deux grandes épreuves transversales de 50 points combinant réception de haut niveau et production experte. L'écrit associe l'analyse critique d'un dossier académique complexe (10 questions de calibrage C2) et la rédaction d'un rapport de fond de 700 mots minimum ; l'oral associe l'écoute fine d'un débat radiophonique (5 questions de calibrage) à une passation en trois phases (compte rendu objectif, développement personnel argumenté et débat avec le jury).",
  officialFormatSummary: [
    "Épreuve 1 — Compréhension et Production Écrites (120 min · 50 pts) : dossier de 3 textes académiques (~1 200 mots), 10 QCM d'analyse C2 (15 pts) + rapport argumenté de 700 mots min. (35 pts).",
    "Épreuve 2 — Compréhension et Production Orales (90 min · 50 pts) : débat académique radiophonique (2 écoutes), 5 QCM de calibrage C2 (10 pts) + passation intégrée en 3 phases (40 pts).",
    "Validation : 50 / 100 minimum et note supérieure ou égale à 10 / 50 à chacune des deux épreuves intégrées.",
  ],
  sections: [
    {
      id: "dalf-c2-cpe",
      title: "Épreuve 1 — Compréhension et Production Écrites",
      shortTitle: "Écrit intégré (C2)",
      skill: "writing",
      durationMinutes: 120,
      pointsTotal: 50,
      instructions:
        "Étudiez attentivement ce dossier de trois textes académiques (~1 200 mots) consacré à la méritocratie et à l'équité dans l'enseignement supérieur. Vous répondrez d'abord aux 10 questions d'analyse et de maîtrise linguistique C2 (15 points), puis vous rédigerez un rapport argumenté / article de fond de 700 mots minimum destiné au Conseil académique d'une université francophone (35 points).",
      allowBacktrackInExamMode: true,
      readingDocs: [
        {
          id: "dalf-c2-cpe-doc1",
          label: "Document 1",
          source:
            "Revue Française de Sociologie & Politiques Publiques, article de la Pr. Éléonore Chavanne, janvier 2025",
          title:
            "La méritocratie comme fiction légitimatrice : de l'égalité formelle à la consolidation des privilèges",
          paragraphs: [
            "Dans l'imaginaire républicain contemporain, la méritocratie occupe une place quasi sacrée : elle promet de substituer à l'arbitraire de la naissance la seule sanction impersonnelle du talent et de l'effort, réconciliant ainsi justice civique et efficacité collective. Pourtant, un demi-siècle d'enquêtes sociologiques longitudinales invite à dissiper cet enchantement tenace. En confondant l'égalité formelle des chances — l'application d'une même épreuve anonyme et d'un même barème à tous les candidats — avec l'équité réelle, le système universitaire occulte l'inégale distribution des ressources qui précèdent de longue date le jour de l'examen : familiarité précoce avec la langue académique et ses implicites rhétoriques, stratégies d'orientation minutieusement informées, cours particuliers, séjours linguistiques, qualité différenciée des établissements secondaires, capital culturel transmis au quotidien ou simple sérénité matérielle autorisant une concentration durable sur les apprentissages les plus abstraits.",
            "L'évaluation purement chiffrée opère ainsi une véritable amnésie sociale : elle isole la performance instantanée de l'histoire collective qui l'a patiemment rendue possible, convertissant par une alchimie discrète un héritage culturel en don individuel mesurable. C'est précisément dans ce mécanisme de transmutation que réside la violence symbolique propre aux sociétés méritocratiques, plus insidieuse à bien des égards que celle des ordres aristocratiques anciens. Tandis que le privilège de naissance affichait ouvertement son caractère arbitraire et suscitait la contestation politique, la fiction méritocratique alimente chez les lauréats un orgueil d'autosuffisance — l'hubris des vainqueurs, persuadés de ne devoir leur ascension qu'à leur seule vertu — tout en insinuant chez les relégués la conviction intime, démobilisatrice et douloureuse, qu'ils méritent finalement leur sort.",
            "Pour autant, conclure de cette déconstruction critique qu'il conviendrait d'abolir toute exigence intellectuelle ou tout critère d'évaluation explicite constituerait un grave contresens sociologique et politique. L'histoire comparée des institutions universitaires montre en effet que lorsque reculent les épreuves codifiées, publiques et opposables, ce n'est nullement l'égalité qui triomphe, mais le retour silencieux des réseaux d'interconnaissance, de la recommandation discrète, des lettres de parrainage et de la cooptation informelle — autant de pratiques encore plus impitoyablement défavorables aux entrants dépourvus de capital relationnel. En outre, vider les diplômes de leur contenu disciplinaire dévalorise précisément le seul titre sur lequel peuvent s'appuyer les étudiants issus des classes populaires pour accéder aux professions qualifiées. Le véritable dépassement de l'illusion méritocratique ne passe donc ni par le cynisme ni par le nivellement des savoirs, mais par une lucidité institutionnelle capable de reconnaître les inégalités initiales sans jamais renoncer à l'ambition cognitive ni à la clarté des critères.",
          ],
        },
        {
          id: "dalf-c2-cpe-doc2",
          label: "Document 2",
          source:
            "Commentaire & Institutions, tribune du Pr. Damien Kergoat, juriste et ancien président d'université, avril 2025",
          title:
            "Défendre l'exigence sélective : pourquoi l'ouverture sans régulation dessert les plus vulnérables",
          paragraphs: [
            "À chaque réforme de l'accès à l'enseignement supérieur, le seul mot de « sélection » cristallise une réprobation presque pavlovienne, comme si l'absence de filtrage préalable suffisait par magie à garantir la démocratisation universitaire et la mobilité ascendante. L'expérience quotidienne des premiers cycles non sélectifs, observée durant des décennies dans les facultés de droit, de médecine ou de sciences humaines, démontre hélas rigoureusement l'inverse. Ouvrir massivement les amphithéâtres sans vérifier la maîtrise des prérequis fondamentaux ni proportionner les moyens d'encadrement pédagogique ne supprime nullement la sélection : cela la déplace, en toute hypocrisie, vers une sélection par l'échec à l'issue de la première année, infiniment plus cruelle, plus coûteuse pour la collectivité et plus socialement biaisée qu'une orientation transparente en amont.",
            "Car un étudiant issu d'un milieu favorisé absorbe sans dommage irréversible une réorientation tardive ou une année universitaire infructueuse : sa famille amortit le coût financier du logement, fournit un appui logistique et désamorce le découragement psychologique de l'errance. Un boursier de première génération, au contraire, paie au prix fort chaque impasse académique ; contraint de cumuler un emploi salarié ou de justifier chaque semestre devant ses proches, il décroche bien plus rapidement lorsque l'institution l'abandonne à l'anonymat de cours magistraux surchargés. Défendre une orientation exigeante et lisible n'a donc rien d'un conservatisme élitiste ; encore faudrait-il que l'université ne s'exonérât point de sa mission propédeutique, en offrant des années de remise à niveau véritablement valorisées, un tutorat serré assuré par des titulaires et des bourses dignes permettant de se consacrer pleinement aux études.",
            "Cette défense assumée de l'exigence exige toutefois une vigilance nouvelle face aux plateformes algorithmiques nationales d'affectation. À force de compiler chaque note, chaque appréciation et chaque spécialité dès le lycée dans un dossier indélébile, le système risque de verser dans une hypermnésie évaluative qui fige définitivement un jeune adulte de dix-huit ans dans ses performances passées, ne laissant aucune marge à l'accident biographique, à l'émancipation tardive ou au déclic intellectuel survenu en cours de route. Une telle mémoire mécanique transforme de surcroît l'adolescence entière en une compétition anxieuse où le droit à l'erreur disparaît. Une université véritablement juste et fidèle à son idéal d'émancipation doit donc concilier la clarté des attendus disciplinaires avec un droit effectif à la seconde chance, ménageant des passerelles souples pour les maturations tardives et les parcours non linéaires afin qu'une erreur d'aiguillage initiale ne se transforme jamais en assignation sociale perpétuelle.",
          ],
        },
        {
          id: "dalf-c2-cpe-doc3",
          label: "Document 3",
          source:
            "Observatoire Européen de l'Enseignement Supérieur, rapport comparatif de Nadia Benmoussa et Luc-Antoine Mercier, septembre 2025",
          title:
            "Quotas territoriaux, tirage au sort pondéré, filières passerelles : bilan critique des dispositifs d'équité",
          paragraphs: [
            "Pour corriger les biais de recrutement sans sacrifier l'exigence scientifique, plusieurs systèmes universitaires occidentaux ont expérimenté au cours des quinze dernières années des mécanismes correcteurs originaux : conventions d'éducation prioritaire dans les grandes écoles françaises, dossiers académiques contextualisés au Royaume-Uni, tirage au sort pondéré par paliers de notes aux Pays-Bas ou collèges passerelles intermédiaires au Québec. L'évaluation longitudinale de ces politiques publiques, fondée sur le suivi de plusieurs cohortes sur cinq ans, livre aujourd'hui un bilan résolument nuancé, bien éloigné des slogans partisans qui les encensent comme des panacées ou les diabolisent comme le fossoyeur du mérite.",
            "D'un côté, les voies d'accès territorialisées et l'examen contextualisé des résultats scolaires ont indéniablement brisé certains phénomènes d'autocensure géographique et diversifié l'origine sociale d'établissements jadis quasi homogènes, sans entraîner la chute de niveau tant redoutée par leurs détracteurs — les étudiants admis par ces procédures atteignant généralement, dès la fin de la deuxième année, des taux de réussite et de mention comparables à la moyenne générale. D'un autre côté, des effets pervers tangibles apparaissent à l'usage : stratégies d'aubaine de familles très informées contournant habilement la carte scolaire pour bénéficier d'un quota de secteur, opacité bureaucratique de coefficients de pondération mal expliqués au public, ou encore stigmatisation implicite de bénéficiaires injustement soupçonnés par leurs pairs d'avoir profité d'un passe-droit.",
            "Quoique le tirage au sort pondéré neutralise l'illusion d'une hiérarchie au centième de point entre des candidats de valeur équivalente, il ne saurait se substituer à une diversification réelle des voies d'excellence. Tant que la réussite sociale, la reconnaissance symbolique et l'accès aux responsabilités publiques demeureront suspendus à l'entrée dans une poignée de filières hyper-concentrées au sommet d'une pyramide unique, toute procédure d'admission, si ingénieuse soit-elle, subira une pression stratégique insoutenable de la part des familles les mieux armées. L'expérience québécoise comme celle des universités nord-européennes rappellent par ailleurs que la qualité des infrastructures, l'encadrement de proximité et la dignité reconnue aux formations techniques et professionnelles pèsent tout autant que le mode de recrutement initial. Aucun dispositif technique isolé ne compensera à lui seul les inégalités accumulées avant le baccalauréat : l'équité universitaire appelle un véritable écosystème articulant démocratisation culturelle en amont, transparence auditable des critères, soutien financier ambitieux et pluralité reconnue des pôles d'excellence.",
          ],
        },
      ],
      items: [
        {
          id: "dalf-c2-cpe-q1",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Distinction philosophique",
          readingDocId: "dalf-c2-cpe-doc1",
          prompt:
            "Chez Éléonore Chavanne (Document 1), quelle distinction conceptuelle sépare « l'égalité formelle des chances » de « l'équité réelle » ?",
          options: [
            "L'égalité formelle privilégie les épreuves orales, tandis que l'équité réelle impose exclusivement des évaluations écrites anonymes.",
            "L'égalité formelle concerne l'accès aux universités publiques, alors que l'équité réelle s'applique aux établissements privés.",
            "La première applique une règle identique à des candidats inégalement dotés en ressources culturelles, tandis que la seconde intègre les conditions effectives d'accès à la réussite.",
            "La première garantit la réussite de tous les étudiants, tandis que la seconde réserve l'accompagnement aux candidats les mieux classés.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Chavanne montre que soumettre tous les candidats à une même épreuve anonyme (égalité formelle) masque les ressources inégales accumulées en amont (langue académique, information, sérénité matérielle), que seule une approche en termes d'équité réelle permet d'appréhender.",
        },
        {
          id: "dalf-c2-cpe-q2",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Sociologie et implicite",
          readingDocId: "dalf-c2-cpe-doc1",
          prompt:
            "En quoi la violence symbolique des sociétés méritocratiques est-elle jugée « plus insidieuse » que celle des régimes aristocratiques (Document 1) ?",
          options: [
            "Parce qu'elle conduit les perdants à intérioriser leur relégation comme une insuffisance personnelle plutôt que comme une injustice structurelle.",
            "Parce qu'elle interdit formellement aux classes populaires de se présenter aux concours de l'enseignement supérieur.",
            "Parce qu'elle repose sur une transmission héréditaire officielle des diplômes universitaires.",
            "Parce qu'elle suscite une révolte collective immédiate qui déstabilise les institutions républicaines.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Alors que le privilège de naissance rendait son injustice visible et contestable, la fiction méritocratique nourrit l'hubris des vainqueurs et persuade les exclus qu'ils méritent leur sort.",
        },
        {
          id: "dalf-c2-cpe-q3",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Nuance et mise en garde",
          readingDocId: "dalf-c2-cpe-doc1",
          prompt:
            "Contre quel contresens Éléonore Chavanne met-elle en garde dans le troisième paragraphe du Document 1 ?",
          options: [
            "Croire que les enquêtes sociologiques suffisent à réformer les programmes du lycée.",
            "Penser que l'anonymat des copies favorise systématiquement les étudiants issus de familles aisées.",
            "Supposer que les élites économiques s'intéressent encore à la valeur des diplômes universitaires.",
            "Imaginer que l'abandon de critères d'évaluation explicites servirait l'égalité, alors qu'il favoriserait des réseaux de cooptation encore plus opaques.",
          ],
          correctIndex: 3,
          points: 1.5,
          explanation:
            "La sociologue souligne explicitement que le recul des épreuves codifiées et publiques profite aux réseaux d'interconnaissance et à la cooptation informelle, encore plus défavorables aux candidats sans capital relationnel.",
        },
        {
          id: "dalf-c2-cpe-q4",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Logique argumentative",
          readingDocId: "dalf-c2-cpe-doc2",
          prompt:
            "Sur quel paradoxe social Damien Kergoat (Document 2) appuie-t-il sa critique de l'accès universitaire non régulé ?",
          options: [
            "L'ouverture sans prérequis découragerait les meilleurs élèves d'intégrer les universités publiques.",
            "L'absence d'orientation préalable se traduit par une sélection par l'échec en première année qui pénalise davantage les étudiants dépourvus de filet familial.",
            "Les amphithéâtres surchargés réduiraient mécaniquement le montant des bourses accordées aux étudiants de première génération.",
            "La gratuité des études empêcherait les universités de recruter des enseignants issus du secteur privé.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Kergoat démontre que la non-sélection à l'entrée ne supprime pas la sélection mais la déplace vers l'échec de première année, dont le coût financier et psychologique frappe bien plus durement les boursiers de première génération.",
        },
        {
          id: "dalf-c2-cpe-q5",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Concept C2",
          readingDocId: "dalf-c2-cpe-doc2",
          prompt:
            "Que désigne l'« hypermnésie évaluative » redoutée par Damien Kergoat au dernier paragraphe du Document 2 ?",
          options: [
            "L'obligation pour les étudiants de mémoriser des programmes encyclopédiques déconnectés de la recherche.",
            "La tendance des universités à conserver indéfiniment les copies d'examen en cas de recours contentieux.",
            "L'archivage algorithmique permanent des notes antérieures qui risque d'enfermer durablement un candidat dans son passé scolaire.",
            "La multiplication des évaluations orales subjectives au détriment des classements chiffrés.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "L'auteur oppose cette « hypermnésie évaluative » (compilation indélébile des performances passées dès le lycée) au « droit effectif à la seconde chance » permettant des maturations tardives et des parcours non linéaires.",
        },
        {
          id: "dalf-c2-cpe-q6",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Intertextualité",
          readingDocId: "dalf-c2-cpe-doc1",
          prompt:
            "À quelle forme d'« amnésie » renvoie le Document 1 lorsqu'il analyse la portée réelle de l'évaluation purement chiffrée ?",
          options: [
            "L'oubli institutionnel des déterminants sociaux et culturels qui ont conditionné en amont la performance mesurée.",
            "La perte progressive de la mémoire historique concernant la création des grandes écoles au XVIIIe siècle.",
            "L'incapacité des plateformes d'affectation à enregistrer les notes obtenues par les candidats au lycée.",
            "Le refus délibéré des enseignants de tenir compte des progrès accomplis par un étudiant entre deux examens.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Le Document 1 parle d'« amnésie sociale » : l'évaluation chiffrée détache la performance ponctuelle de son histoire collective et convertit un héritage culturel en don purement individuel.",
        },
        {
          id: "dalf-c2-cpe-q7",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Bilan critique",
          readingDocId: "dalf-c2-cpe-doc3",
          prompt:
            "Selon le rapport comparatif (Document 3), quel effet pervers peut accompagner les dispositifs de quotas territoriaux et d'admission contextualisée ?",
          options: [
            "Un effondrement durable des taux de réussite académique des bénéficiaires au bout de deux ans d'études.",
            "La disparition totale de l'attractivité internationale des universités ayant adopté ces dispositifs.",
            "L'impossibilité juridique de maintenir des bourses d'études fondées sur les revenus familiaux.",
            "Des stratégies d'aubaine de familles averties et un soupçon implicite pesant sur la légitimité des étudiants admis par cette voie.",
          ],
          correctIndex: 3,
          points: 1.5,
          explanation:
            "Benmoussa et Mercier réfutent la crainte d'une baisse de niveau (les résultats convergent en deux ans), mais pointent les effets d'aubaine sur la carte scolaire, l'opacité des pondérations et le risque de stigmatisation.",
        },
        {
          id: "dalf-c2-cpe-q8",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Synthèse intertextuelle",
          readingDocId: "dalf-c2-cpe-doc3",
          prompt:
            "Quel constat transversal permet de relier les positions pourtant distinctes des trois documents du dossier ?",
          options: [
            "L'adoption généralisée du tirage au sort intégral constituerait la solution la plus consensuelle pour l'enseignement supérieur.",
            "Aucune procédure d'admission isolée ne suffit à résorber les inégalités sociales sans action en amont et accompagnement ambitieux.",
            "Les inégalités sociales à l'université résultent uniquement d'un défaut d'information sur les filières sélectives.",
            "La démocratisation universitaire impose inévitablement un abaissement transitoire des exigences disciplinaires.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Les trois textes convergent sur ce point central : Chavanne refuse l'abolition des exigences tout en pointant l'amont social, Kergoat exige propédeutique et bourses, et le Document 3 conclut qu'aucun dispositif technique isolé ne compense les inégalités antérieures.",
        },
        {
          id: "dalf-c2-cpe-q9",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Syntaxe et nuance C2",
          readingDocId: "dalf-c2-cpe-doc2",
          prompt:
            "Dans la phrase « encore faudrait-il que l'université ne s'exonérât point de sa mission propédeutique » (Document 2), quelle valeur exacte revêt cette tournure ?",
          options: [
            "Une restriction conditionnelle de registre très soutenu énonçant un préalable indispensable mais jugé loin d'être garanti.",
            "Un regret portant sur une réforme définitivement abandonnée dans le passé.",
            "Une concession minimisant l'importance de la mission d'accompagnement de première année.",
            "Une constatation factuelle confirmant que les universités assurent déjà pleinement cette remise à niveau.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "« Encore faudrait-il que » + imparfait du subjonctif (« ne s'exonérât point ») exprime, dans un style académique très soutenu, une condition restrictive jugée essentielle mais incertaine ou insuffisamment remplie.",
        },
        {
          id: "dalf-c2-cpe-q10",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Reformulation C2",
          readingDocId: "dalf-c2-cpe-doc3",
          prompt:
            "Quelle reformulation restitue le plus fidèlement, dans une syntaxe C2 rigoureuse, la concession du Document 3 : « Quoique le tirage au sort pondéré neutralise l'illusion d'une hiérarchie au centième de point, il ne saurait se substituer à une diversification des voies d'excellence » ?",
          options: [
            "Puisque le tirage au sort pondéré renforce l'illusion d'un classement infinitésimal, il impose une diversification immédiate des voies d'excellence.",
            "Bien que la diversification des voies d'excellence neutralise les classements au centième de point, elle reste inférieure au tirage au sort pondéré.",
            "Si utile que soit le tirage au sort pondéré pour dissiper la fiction d'un classement infinitésimal, il demeure impuissant à remplacer une pluralité réelle des pôles d'excellence.",
            "À supposer même que le tirage au sort pondéré soit généralisé, il suffirait amplement à remplacer toute politique de diversification des filières.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "La structure concessive « Si + adjectif + que + subjonctif » (« Si utile que soit… ») combinée à « demeure impuissant à remplacer » transpose avec exactitude la relation de concession et la portée sémantique de « ne saurait se substituer à ».",
        },
        {
          id: "dalf-c2-cpe-rapport",
          type: "writing",
          level: "C2",
          skill: "writing",
          title:
            "Production écrite C2 — Rapport argumenté au Conseil académique",
          taskType:
            "Rapport argumenté / Article de fond institutionnel (700 mots minimum)",
          readingDocIds: [
            "dalf-c2-cpe-doc1",
            "dalf-c2-cpe-doc2",
            "dalf-c2-cpe-doc3",
          ],
          minWords: 700,
          points: 35,
          prompt:
            "En tant que membre de la commission de prospective d'une université francophone de premier plan, vous êtes chargé(e) de rédiger un rapport argumenté (ou article de fond destiné aux Cahiers du Conseil académique) d'au moins 700 mots. En exploitant de manière approfondie, critique et personnelle l'ensemble du dossier fourni, vous analyserez les impasses contemporaines de la méritocratie universitaire et formulerez des propositions cohérentes, réalistes et hiérarchisées permettant à votre établissement de concilier exigence académique et équité sociale.",
          rubric: [
            {
              id: "c2-pe-situation",
              label: "Respect de la situation d'énonciation et du genre",
              description:
                "Posture crédible de rapporteur universitaire, adresse institutionnelle adaptée au Conseil académique, ampleur >= 700 mots.",
              maxPoints: 4,
            },
            {
              id: "c2-pe-dossier",
              label: "Exploitation critique et intégration du dossier",
              description:
                "Capacité à synthétiser, confronter et dépasser l'ensemble des trois documents avec hauteur de vue, sans placage ni omission.",
              maxPoints: 8,
            },
            {
              id: "c2-pe-argumentation",
              label: "Profondeur, nuance et force de proposition",
              description:
                "Problématisation rigoureuse, dialectique maîtrisée, propositions institutionnelles hiérarchisées, réalistes et soucieuses d'anticiper les objections.",
              maxPoints: 8,
            },
            {
              id: "c2-pe-coherence",
              label: "Cohérence, cohésion et architecture rhétorique",
              description:
                "Construction claire d'un texte long, progression fluide, transitions sophistiquées et lisibilité argumentative.",
              maxPoints: 5,
            },
            {
              id: "c2-pe-lexique",
              label: "Maîtrise lexicale C2",
              description:
                "Étendue, finesse des connotations, précision académique et idiomaticité naturelle sans lourdeur ni pédantisme.",
              maxPoints: 5,
            },
            {
              id: "c2-pe-grammaire",
              label: "Maîtrise morphosyntaxique et orthographique",
              description:
                "Syntaxe complexe fluide, variété stylistique, maîtrise des temps et modes, orthographe et ponctuation quasi irréprochables.",
              maxPoints: 5,
            },
          ],
          modelAnswer:
            "PLAN DÉTAILLÉ POUR UN RAPPORT COMPLET (750–850 MOTS)\n• En-tête institutionnel : Note de synthèse et propositions de la Commission de prospective au Conseil académique.\n• Introduction : Constat de crise de légitimité du modèle méritocratique ; dépassement de la fausse alternative entre élitisme aveugle et ouverture non régulée ; problématique directrice.\n• Partie I — Diagnostic : Déconstruire les deux symétries trompeuses (1.1 L'amnésie sociale de l'égalité formelle et la violence symbolique méritocratique ; 1.2 Les leurres de la non-sélection sans encadrement et l'hypermnésie algorithmique).\n• Partie II — Enseignements comparés : Ni fétichisme de la procédure ni relativisme académique (analyse critique des quotas, du tirage au sort pondéré et de la contextualisation : acquis réels vs effets d'aubaine et risques de stigmatisation).\n• Partie III — Feuille de route pour notre université : Quatre chantiers hiérarchisés (1. Contextualisation transparente et auditée des admissions ; 2. Sanctuarisation d'une année propédeutique et de passerelles de seconde chance ; 3. Couplage entre ambition intellectuelle et sécurisation matérielle des boursiers ; 4. Partenariats territoriaux en amont et valorisation d'une excellence plurielle).\n• Conclusion : Refonder le contrat universitaire autour d'une « exigence hospitalière ».\n\nEXEMPLAIRE RÉDIGÉ DE NIVEAU C2 (~450 MOTS — CORPS CENTRAL À DÉPLOYER SELON LE PLAN CI-DESSUS)\n\nÀ l'attention des membres du Conseil académique\nObjet : Refonder l'équité d'accès sans affaiblir l'exigence universitaire\n\nLe débat sur la sélection universitaire demeure trop souvent prisonnier d'une polarisation stérile. D'un côté, l'attachement légitime à l'idéal républicain d'égalité formelle tend à masquer la reproduction silencieuse des privilèges culturels ; de l'autre, la dénonciation justifiée des biais méritocratiques conduit parfois à défendre une massification indifférenciée dont les premières victimes sont précisément les étudiants les moins dotés. Pour notre établissement, l'enjeu n'est donc plus de choisir entre sélection et ouverture, mais de concevoir une architecture d'équité qui assume pleinement la rigueur intellectuelle tout en neutralisant les mécanismes d'éviction sociale.\n\nUn diagnostic lucide impose d'abord d'écarter deux illusions symétriques. La première réside dans l'amnésie sociale des classements purement chiffrés : en mesurant une performance instantanée sans égard pour le capital linguistique, informationnel et matériel qui l'a forgée, la méritocratie convertit un avantage hérité en vertu personnelle, infligeant aux exclus une culpabilisation d'autant plus vive qu'elle se pare de neutralité. Mais la seconde illusion n'est pas moins délétère : ouvrir les portes sans régulation ni encadrement revient à substituer à l'orientation explicite une sélection par l'échec en première année, redoutable pour les boursiers de première génération dépourvus de filet de sécurité. S'y ajoute désormais l'écueil d'une hypermnésie évaluative où la traçabilité algorithmique des notes lycéennes menace de figer à jamais des trajectoires encore inachevées.\n\nLes expérimentations menées en Europe et en Amérique du Nord nous invitent à une égale prudence face aux solutions miracles. Si la contextualisation des dossiers ou les conventions territoriales ont prouvé qu'elles diversifiaient les promotions sans abaisser le niveau académique à moyen terme, elles exposent aussi à des stratégies d'aubaine et à une stigmatisation insidieuse lorsque leurs règles manquent de lisibilité. Quant au tirage au sort pondéré, s'il a le mérite de dissiper la fiction d'une hiérarchie au centième de point, il ne saurait pallier l'étroitesse d'une pyramide unique où quelques filières concentrent l'essentiel du prestige.\n\nAussi la commission recommande-t-elle au Conseil académique d'engager une stratégie graduée autour de quatre axes complémentaires. Premièrement, rendre publiques et lisibles des grilles d'admission contextualisées, croisant trajectoire scolaire, environnement d'origine et potentiel de progression, afin d'éviter aussi bien l'opacité technocratique que le retour de la cooptation informelle. Deuxièmement, instituer une véritable propédeutique universitaire assortie de passerelles de seconde chance, reconnaissant explicitement le droit à la maturation tardive. Troisièmement, adosser toute politique d'ouverture à un fonds social et à un tutorat par les pairs garantissant aux étudiants modestes les conditions matérielles de la persévérance. Quatrièmement, tisser des partenariats durables avec les lycées périphériques afin de lutter en amont contre l'autocensure, tout en valorisant au sein même de l'université une pluralité de pôles d'excellence.\n\nL'université ne trahit pas sa vocation lorsqu'elle regarde en face les inégalités qui la traversent ; elle l'honore pleinement lorsqu'elle substitue à la méritocratie aveugle une exigence hospitalière, capable d'élever chacun au lieu de consacrer les seuls héritiers.",
          keyTips: [
            "Adoptez d'emblée la voix d'un acteur institutionnel (rapporteur au Conseil académique) : structure lisible, rigueur analytique, propositions hiérarchisées et réalisme budgétaire/organisationnel.",
            "Ne rédigez pas une simple synthèse allongée : les trois documents constituent un tremplin que vous devez intégrer, confronter et prolonger par une vision cohérente.",
            "Maniez avec précision les concepts clés du dossier (égalité formelle vs équité réelle, amnésie sociale, sélection par l'échec, hypermnésie évaluative, effets d'aubaine) sans jamais plagier de phrases sources.",
            "Anticipez systématiquement les objections possibles à vos propositions (coût, risque de stigmatisation, acceptabilité par les enseignants et les familles).",
            "Soignez l'amplitude du texte (700 mots minimum requis au DALF C2) en développant chaque proposition concrète par ses modalités de mise en œuvre et ses indicateurs d'évaluation.",
            "Privilégiez la netteté stylistique : des phrases complexes parfaitement équilibrées valent toujours mieux que des périodes surchargées qui nuisent à la clarté.",
          ],
        },
      ],
    },
    {
      id: "dalf-c2-cpo",
      title: "Épreuve 2 — Compréhension et Production Orales",
      shortTitle: "Oral intégré (C2)",
      skill: "speaking",
      durationMinutes: 90,
      pointsTotal: 50,
      instructions:
        "Vous allez entendre deux fois un débat radiophonique de haut niveau consacré à la langue des jeunes, à la norme académique et à la vitalité du français contemporain. Vous répondrez d'abord aux 5 questions de calibrage (10 points), puis vous disposerez d'une heure de préparation pour votre passation orale de 30 minutes en trois phases officielles : compte rendu objectif, développement personnel argumenté et débat avec le jury (40 points).",
      allowBacktrackInExamMode: true,
      audioDocs: [dalfC2OralDebateAudio],
      items: [
        {
          id: "dalf-c2-cpo-q1",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Perspective historique",
          audioDocId: "dalf-c2-cpo-doc1",
          prompt:
            "Pour quelle raison la sociolinguiste Camille Rocher récuse-t-elle l'idée d'une « décadence » du français sous l'effet des parlers jeunes ?",
          options: [
            "Parce que les néologismes adolescents disparaissent systématiquement avant d'atteindre l'âge adulte.",
            "Parce que l'hybridation, l'emprunt et la créativité morphologique constituent depuis toujours le moteur ordinaire de l'histoire du français.",
            "Parce que les jeunes d'aujourd'hui utilisent exclusivement des emprunts à l'anglais numérique faciles à assimiler.",
            "Parce que la langue classique du XVIIe siècle était déjà plus pauvre sur le plan syntaxique que le français actuel.",
          ],
          correctIndex: 1,
          points: 2,
          explanation:
            "Camille Rocher dénonce une « amnésie historique » : le français classique lui-même est issu d'un latin parlé hybridé par le gaulois, le francique, l'italien, l'arabe et l'anglais. Les usages jeunes activent cette créativité ordinaire.",
        },
        {
          id: "dalf-c2-cpo-q2",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Distinction sociolinguistique",
          audioDocId: "dalf-c2-cpo-doc1",
          prompt:
            "Selon Camille Rocher, où réside la véritable injustice linguistique que l'institution scolaire doit résorber ?",
          options: [
            "Dans l'existence même de sociolectes générationnels que l'école devrait éradiquer dès le collège.",
            "Dans la difficulté des avocats et des universitaires à comprendre l'argot utilisé sur les réseaux sociaux.",
            "Dans la disparition totale des fonctions identitaires et humoristiques de la langue vernaculaire.",
            "Dans l'incapacité de certains locuteurs à alterner librement entre registre vernaculaire et registre académique selon la situation.",
          ],
          correctIndex: 3,
          points: 2,
          explanation:
            "La sociolinguiste distingue le parler vernaculaire (légitime dans ses fonctions de connivence) de l'enjeu démocratique majeur : la maîtrise de la « variation diaphasique », qui évite d'être captif d'un registre unique.",
        },
        {
          id: "dalf-c2-cpo-q3",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Implicite critique",
          audioDocId: "dalf-c2-cpo-doc1",
          prompt:
            "Que vise précisément Jean-Baptiste Delacroix lorsqu'il met en garde contre un « populisme linguistique bien-pensant » ?",
          options: [
            "La tentation de renoncer à enseigner la norme académique aux jeunes des milieux populaires sous prétexte de respecter leur authenticité.",
            "L'usage excessif de slogans politiques simplificateurs par les élus lors des campagnes électorales.",
            "Le projet de réformer la Commission d'enrichissement de la langue française par tirage au sort citoyen.",
            "La critique virulente de l'orthographe traditionnelle par les écrivains contemporains.",
          ],
          correctIndex: 0,
          points: 2,
          explanation:
            "Delacroix explique qu'en « sanctifiant leur parler immédiat comme un horizon indépassable, on les assigne à résidence sociale » et on les prive des outils symboliques permettant de débattre à égalité.",
        },
        {
          id: "dalf-c2-cpo-q4",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Concession et nuance",
          audioDocId: "dalf-c2-cpo-doc1",
          prompt:
            "Quelle concession explicite Jean-Baptiste Delacroix accorde-t-il à sa contradictrice dans le débat ?",
          options: [
            "Il admet que la maîtrise de la subordination complexe n'est plus nécessaire à la précision de la pensée.",
            "Il concède que l'enseignement de l'orthographe devrait être supprimé afin de réduire le mépris social.",
            "Il reconnaît que la littérature s'est toujours régénérée au contact de la rue et rejette la caricature du puriste figé.",
            "Il reconnaît que la francophonie internationale ne nécessite plus de norme commune pour l'intercompréhension.",
          ],
          correctIndex: 2,
          points: 2,
          explanation:
            "Il récuse la caricature du « puriste figé dans le formol du Grand Siècle » et cite Rabelais, Céline et Queneau pour illustrer l'apport fécond de la langue populaire à la littérature.",
        },
        {
          id: "dalf-c2-cpo-q5",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Convergence dialectique",
          audioDocId: "dalf-c2-cpo-doc1",
          prompt:
            "Sur quelle ligne de crête les deux intervenants finissent-ils par converger en conclusion de l'émission ?",
          options: [
            "L'idée que le lexique numérique anglais représente un danger supérieur à l'atrophie syntaxique.",
            "Le refus conjoint du mépris social attaché au fétichisme normatif et de toute démission pédagogique dans la transmission de la langue standard.",
            "La conviction que seule la lecture d'auteurs classiques du XVIe siècle permet d'acquérir la variation diaphasique.",
            "Le constat que les désaccords entre sociolinguistes et écrivains restent irréconciliables sur le rôle de l'école.",
          ],
          correctIndex: 1,
          points: 2,
          explanation:
            "Comme le résume Olivier Marchand après les concessions réciproques de Delacroix et de Rocher, leur convergence repose sur le refus simultané du mépris normatif (fétichisme orthographique) et de la démission pédagogique.",
        },
        {
          id: "dalf-c2-cpo-oral",
          type: "speaking",
          level: "C2",
          skill: "speaking",
          title:
            "Passation orale intégrée C2 — Compte rendu, Développement argumenté et Débat",
          partLabel:
            "2 écoutes · Préparation 60 min · Passation 30 min (3 phases officielles)",
          prepMinutes: 60,
          speakMinutes: 30,
          points: 40,
          triggerAudio: dalfC2OralDebateAudio,
          prompt:
            "Votre prestation orale de 30 minutes s'articule en trois phases officielles à partir du débat radiophonique que vous venez d'écouter :\n1. Compte rendu objectif (5 à 10 min) : restituez de manière fidèle, ordonnée et synthétique l'ensemble du débat (thèses en présence, nuances, arguments clés et zones de convergence), sans exprimer votre opinion personnelle.\n2. Développement personnel argumenté (10 min env.) : exposez votre propre réflexion problématisée sur la question suivante : « L'institution scolaire et universitaire doit-elle assouplir la norme académique au nom de l'inclusion, ou la défendre avec exigence comme levier d'émancipation ? »\n3. Débat avec le jury (10 à 15 min) : répondez aux questions, objections et relances des examinateurs en défendant et en affinant vos analyses avec précision, souplesse rhétorique et culture générale.",
          guidedQuestions: [
            "Si la langue standard évolue historiquement, à partir de quel critère objectif décider qu'une tournure jadis jugée fautive mérite d'entrer dans la norme académique ?",
            "Une simplification raisonnée de l'orthographe française — sur le modèle de l'espagnol ou de l'italien — appauvrirait-elle la langue ou libérerait-elle du temps scolaire pour la syntaxe et l'argumentation ?",
            "Comment l'exigence d'une norme francophone partagée peut-elle s'accorder avec la légitimité croissante des français régionaux et des variétés africaines, québécoises ou antillaises ?",
            "Les correcteurs grammaticaux intégrés à l'intelligence artificielle rendent-ils obsolète l'enseignement rigoureux de la norme écrite, ou exigent-ils au contraire une conscience métalinguistique plus aiguë ?",
            "Dans le débat sur l'écriture inclusive, s'agit-il selon vous d'un enrichissement démocratique de la langue ou d'une perturbation de sa lisibilité commune ?",
            "Ne risque-t-on pas, en enseignant la « variation diaphasique » de façon purement utilitaire, de conforter l'idée que la langue académique reste une langue étrangère imposée de l'extérieur ?",
          ],
          rubric: [
            {
              id: "c2-po-cr",
              label:
                "Phase 1 — Compte rendu (fidélité, exhaustivité, objectivité et structuration)",
              description:
                "Restitution rigoureuse et neutre des enjeux, nuances, désaccords et convergences du débat radiophonique, reformulée dans une organisation personnelle claire.",
              maxPoints: 10,
            },
            {
              id: "c2-po-dev",
              label:
                "Phase 2 — Développement personnel (problématisation, profondeur et persuasion)",
              description:
                "Point de vue original et nuancé, architecture dialectique convaincante, exemples culturels/institutionnels précis et hauteur de vue C2.",
              maxPoints: 10,
            },
            {
              id: "c2-po-debat",
              label:
                "Phase 3 — Débat avec le jury (réactivité, finesse rhétorique et interaction)",
              description:
                "Capacité à rebondir immédiatement, désamorcer une objection, nuancer ou défendre sa thèse avec naturel, précision et aisance intellectuelle.",
              maxPoints: 8,
            },
            {
              id: "c2-po-lex",
              label: "Maîtrise lexicale C2",
              description:
                "Richesse, exactitude des nuances connotatives, maîtrise des registres et des expressions idiomatiques sans recherche laborieuse.",
              maxPoints: 4,
            },
            {
              id: "c2-po-gram",
              label: "Maîtrise morphosyntaxique",
              description:
                "Structures complexes variées et parfaitement dominées, correction quasi irréprochable même dans l'improvisation exigeante.",
              maxPoints: 4,
            },
            {
              id: "c2-po-phono",
              label: "Maîtrise phonologique et prosodique",
              description:
                "Débit fluide et naturel, articulation nette, prosodie expressive soulignant finement l'ironie, la concession et l'emphase argumentative.",
              maxPoints: 4,
            },
          ],
          modelOutline:
            "PHASE 1 — COMPTE RENDU OBJECTIF (7 à 8 min · Zéro opinion personnelle)\n1. Cadre énonciatif : Extrait de « Controverses linguistiques » (France Culture), animé par Olivier Marchand, confrontant la sociolinguiste Camille Rocher et l'écrivain-académicien Jean-Baptiste Delacroix autour de la langue des jeunes et de la norme.\n2. Axe 1 — Deux lectures opposées de la mutation linguistique :\n   • Pour C. Rocher, le discours décliniste souffre d'amnésie historique : le français s'est toujours constitué par hybridation et emprunts ; les usages adolescents manifestent une vitalité morphologique et sémantique, et l'inquiétude reflète souvent une résistance sociale face à de nouveaux locuteurs.\n   • Tout en se défendant de tout purisme figé et en reconnaissant l'apport littéraire de la rue (Rabelais, Céline, Queneau), J.-B. Delacroix déplace le diagnostic : le péril n'est pas l'argot ludique, mais l'atrophie de la syntaxe complexe et du lexique abstrait, qui réduit la capacité même de penser la nuance.\n3. Axe 2 — Déplacement du problème vers l'inégalité d'accès aux registres :\n   • C. Rocher distingue vitalité vernaculaire et insécurité linguistique : l'enjeu civique est la maîtrise de la variation diaphasique (passer librement d'un registre à l'autre), dont l'absence bloque l'ascension sociale des locuteurs captifs d'un registre unique.\n4. Axe 3 — Une convergence finale inattendue :\n   • J.-B. Delacroix rejoint sa contradictrice pour dénoncer un « populisme linguistique » qui, en sanctifiant le parler immédiat, assignerait les classes populaires à résidence sociale ; il défend la norme comme passerelle diachronique et francophone.\n   • C. Rocher souscrit à cette norme émancipatrice à condition de la dissocier du « fétichisme orthographique » et du mépris de classe, au profit d'un enseignement explicite de la rhétorique et des registres.\n5. Transition explicite vers la Phase 2 : « Ce débat rigoureux invite ainsi à dépasser la querelle entre laxisme et conservatisme pour interroger directement la responsabilité de l'école et de l'université. »\n\nPHASE 2 — DÉVELOPPEMENT PERSONNEL ARGUMENTÉ (10 min)\n• Problématique : Comment l'institution éducative peut-elle transmettre une norme exigeante sans en faire un instrument d'exclusion symbolique, ni céder à un relativisme qui entérinerait les inégalités ?\n• I. Pourquoi l'assouplissement indifférencié est un faux ami de l'inclusion :\n  – Distinction entre inclusivité de façade (baisser les attentes) et démocratisation réelle (donner les clés des discours de pouvoir : droit, science, délibération politique).\n  – Lien entre complexité syntaxique (concession, condition, implicite) et autonomie critique ; référence aux travaux de Bernard Lahire ou de Pierre Bourdieu sur le capital linguistique.\n• II. Pourquoi une défense crispée et sacralisée de la norme trahit sa vocation émancipatrice :\n  – Critique de la confusion française entre rigueur de pensée et piégeage orthographique (ex. : règles arbitraires sur certains accords de participes passés qui détournent du temps d'enseignement au détriment de l'argumentation).\n  – Nécessité de reconnaître la francophonie pluricentrique (norme commune d'intercompréhension compatible avec la richesse lexicale de Dakar, Montréal, Bruxelles ou Fort-de-France).\n• III. Pour une pédagogie explicite de la pluralité des registres :\n  – Désacraliser la norme en l'enseignant comme un code social historiquement construit et appropriable (à la manière d'une langue de spécialité ou d'un outil d'atelier), sans humilier les langues familiales ou générationnelles.\n  – Rééquilibrer l'évaluation : privilégier la précision conceptuelle, la cohésion argumentative et la capacité de révision critique (y compris face aux textes générés par IA) sur le seul décompte des pièges orthographiques.\n• Conclusion ouverte : Faire de la langue académique non pas un mur de distinction, mais un bien commun hospitalier qui dote chaque citoyen du pouvoir de nommer, de contester et de créer.\n\nPHASE 3 — REPÈRES RHÉTORIQUES POUR LE DÉBAT AVEC LE JURY (12–15 min)\n• Gérer une objection frontale : « L'objection touche juste si l'on réduit la norme à une police des formes ; en revanche, dès qu'on l'envisage comme une grammaire de la nuance… »\n• Recadrer une fausse dichotomie : « Il me semble que nous gagnons à dissocier deux plans que l'on confond trop souvent : le plan graphique, parfaitement réformable par convention, et le plan syntaxique, qui engage l'architecture même de la pensée. »\n• Mobiliser des exemples variés : réforme orthographique de 1990 (timidement appliquée), vitalité de la littérature francophone contemporaine (Alain Mabanckou, Patrick Chamoiseau), usages hybrides dans les médias numériques.",
        },
      ],
    },
  ],
};
