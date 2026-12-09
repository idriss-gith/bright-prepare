import type { ExamDefinition, MCQQuestion } from "../types/exam";

const bright2WrittenQuestions: MCQQuestion[] = [
  // ===================== B1 (12 questions) =====================
  {
    id: "b2-w-01",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Temps du passé",
    prompt: "Hier soir, je ______ mon dossier d'inscription en ligne quand le serveur de l'université est tombé en panne.",
    options: [
      "remplissais",
      "ai rempli",
      "remplirai",
      "remplis"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "L'imparfait (« remplissais ») décrit une action en cours dans le passé, interrompue par un événement soudain au passé composé (« est tombé en panne »)."
  },
  {
    id: "b2-w-02",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "Le lundi ______ débutent les cours magistraux, tous les amphithéâtres affichent complet.",
    options: [
      "que",
      "dont",
      "lequel",
      "où"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Le pronom relatif « où » s'emploie aussi bien pour le lieu que pour le temps après un antécédent temporel (« le lundi où... »)."
  },
  {
    id: "b2-w-03",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Pronoms compléments",
    prompt: "La bibliothèque universitaire ferme désormais à 22 heures ; beaucoup d'étudiants ______ révisent chaque soir.",
    options: [
      "en",
      "la",
      "y",
      "lui"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Le pronom « y » remplace un complément de lieu introduit par « à » ou « dans » (« réviser à la bibliothèque »)."
  },
  {
    id: "b2-w-04",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Déposez vos justificatifs de revenus avant vendredi pour que le CROUS ______ calculer votre échelon de bourse.",
    options: [
      "peut",
      "puisse",
      "pouvait",
      "pourra"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "La locution conjonctive de but « pour que » est toujours suivie du subjonctif (« puisse »)."
  },
  {
    id: "b2-w-05",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Hypothèse & condition",
    prompt: "Si tu obtiens une convention de stage signée cette semaine, tu ______ commencer dès le 1er mars.",
    options: [
      "pourrais",
      "pourras",
      "pouvais",
      "aies pu"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Dans une hypothèse réalisable, la structure « si + présent » appelle le futur simple (« pourras ») dans la proposition principale."
  },
  {
    id: "b2-w-06",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Prépositions de temps",
    prompt: "Camille habite en résidence universitaire ______ trois semestres et elle en est très satisfaite.",
    options: [
      "dans",
      "depuis",
      "il y a",
      "pendant"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Avec un verbe au présent exprimant une situation toujours en cours, la durée est introduite par « depuis »."
  },
  {
    id: "b2-w-07",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Comparatif & superlatif",
    prompt: "Depuis qu'il travaille en groupe de TD, il comprend ______ les exercices de macroéconomie.",
    options: [
      "meilleur",
      "plus bien",
      "plus bon",
      "mieux"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "« Mieux » est le comparatif de l'adverbe « bien » et modifie le verbe « comprend » ; « meilleur » est un adjectif qui qualifie un nom."
  },
  {
    id: "b2-w-08",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Pronoms compléments",
    prompt: "Les nouveaux tuteurs sont très disponibles : n'hésitez pas à ______ envoyer un courriel en cas de doute.",
    options: [
      "les",
      "leurs",
      "eux",
      "leur"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "On « envoie quelque chose à quelqu'un ». Le pronom COI pluriel « leur » est toujours invariable et ne prend jamais de « s »."
  },
  {
    id: "b2-w-09",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Négation",
    prompt: "Je suis désolé, mais il ne reste ______ exemplaire disponible de ce manuel d'économie contemporaine.",
    options: [
      "aucun",
      "pas",
      "jamais",
      "rien"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Devant un nom singulier sans article (« exemplaire »), l'adjectif indéfini négatif « aucun » s'impose (« ne ... aucun exemplaire »)."
  },
  {
    id: "b2-w-10",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Concordance des temps",
    prompt: "Dès que vous ______ vos 180 crédits ECTS, le secrétariat éditera votre attestation de réussite en Licence.",
    options: [
      "avez validé",
      "validiez",
      "auriez validé",
      "aurez validé"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Après « dès que », lorsque la principale est au futur simple (« éditera »), l'action antérieure s'exprime au futur antérieur (« aurez validé »)."
  },
  {
    id: "b2-w-11",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Discours rapporté",
    prompt: "La responsable pédagogique demande ______ les étudiants en échange Erasmus ont déjà choisi leurs options.",
    options: [
      "que",
      "si",
      "est-ce que",
      "qu'est-ce que"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Une interrogation totale rapportée au discours indirect est toujours introduite par la conjonction « si » (jamais « est-ce que »)."
  },
  {
    id: "b2-w-12",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Lexique universitaire",
    prompt: "Pour valider son semestre, l'étudiant devra ______ l'épreuve de droit constitutionnel en juin prochain.",
    options: [
      "réussir à",
      "passer",
      "assister",
      "compléter"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "En français, on dit « passer un examen / une épreuve » pour le fait de s'y présenter (et « réussir un examen » pour obtenir la moyenne)."
  },

  // ===================== B2 (24 questions) =====================
  {
    id: "b2-w-13",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Bien que la commission des bourses ______ déjà réunie la semaine dernière, les résultats ne seront publiés que lundi.",
    options: [
      "s'est",
      "s'était",
      "se sera",
      "se soit"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "« Bien que » exige le subjonctif. L'action étant achevée dans le passé, on emploie le subjonctif passé (« se soit réunie »)."
  },
  {
    id: "b2-w-14",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "Elle prépare un mémoire de Master ______ la problématique porte sur la transition énergétique des PME.",
    options: [
      "dont",
      "duquel",
      "que",
      "où"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "« Dont » remplace le complément du nom introduit par « de » (« la problématique de ce mémoire »)."
  },
  {
    id: "b2-w-15",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Concordance des temps",
    prompt: "Le doyen a annoncé hier que la nouvelle salle informatique ______ inaugurée au début du second semestre prochain.",
    options: [
      "sera",
      "soit",
      "serait",
      "a été"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Dans le discours indirect introduit par un verbe au passé (« a annoncé »), le futur simple devient un conditionnel présent (futur dans le passé : « serait »)."
  },
  {
    id: "b2-w-16",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Hypothèse & condition",
    prompt: "Si le laboratoire disposait d'une subvention régionale supplémentaire, il ______ deux jeunes chercheurs dès l'automne.",
    options: [
      "recrutera",
      "recrutait",
      "ait recruté",
      "recruterait"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Une hypothèse non réalisée dans le présent se construit avec « si + imparfait » suivi du conditionnel présent (« recruterait »)."
  },
  {
    id: "b2-w-17",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Gérondif & participe",
    prompt: "C'est ______ régulièrement les annales des années précédentes que vous maîtriserez le format du concours.",
    options: [
      "travaillant",
      "à travailler",
      "en travaillant",
      "pour travailler"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Le gérondif (« en + participe présent ») exprime ici le moyen permettant d'atteindre un résultat."
  },
  {
    id: "b2-w-18",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Voix passive",
    prompt: "La bourse de mobilité internationale ______ aux trois candidatures les plus solides du département.",
    options: [
      "a attribué",
      "a été attribuée",
      "a été attribué",
      "est attribué"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "À la voix passive au passé composé, le participe passé s'accorde en genre et en nombre avec le sujet féminin singulier « la bourse » (« a été attribuée »)."
  },
  {
    id: "b2-w-19",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Connecteurs logiques",
    prompt: "______ la perturbation du trafic ferroviaire, l'ensemble des jurys de soutenance a pu siéger à l'heure prévue.",
    options: [
      "Bien que",
      "Malgré",
      "Cependant",
      "Pourtant"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "« Malgré » est une préposition de concession directement suivie d'un groupe nominal (« la perturbation »), contrairement à « bien que » (+ verbe)."
  },
  {
    id: "b2-w-20",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "La commission pédagogique ______ vous avez adressé votre demande de dispense se réunit jeudi matin.",
    options: [
      "à laquelle",
      "auquel",
      "dont",
      "à qui"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "On « adresse une demande à une commission » (nom féminin singulier désignant une institution) : le pronom relatif composé est « à laquelle »."
  },
  {
    id: "b2-w-21",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Pronoms compléments",
    prompt: "As-tu remis ta convention de stage signée à ton maître d'apprentissage ? — Oui, je ______ ai transmise ce matin.",
    options: [
      "lui l'",
      "le lui",
      "l'y",
      "la lui"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "« Ta convention » (féminin singulier COD) devient « la » et « à ton maître » (COI 3e personne) devient « lui » ; l'ordre des pronoms est COD avant COI : « je la lui ai transmise »."
  },
  {
    id: "b2-w-22",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Le directeur de mémoire ne pense pas que ce chapitre ______ encore prêt pour une diffusion en colloque.",
    options: [
      "est",
      "sera",
      "soit",
      "était"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Les verbes d'opinion comme « penser » employés à la forme négative expriment le doute et appellent généralement le subjonctif (« soit »)."
  },
  {
    id: "b2-w-23",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Les références bibliographiques que la doctorante a ______ enrichissent considérablement son état de l'art.",
    options: [
      "sélectionné",
      "sélectionnés",
      "sélectionnée",
      "sélectionnées"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Avec l'auxiliaire « avoir », le participe passé s'accorde avec le COD « les références bibliographiques » (féminin pluriel) placé avant le verbe via « que »."
  },
  {
    id: "b2-w-24",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Connecteurs logiques",
    prompt: "L'atelier d'écriture académique a dû être reporté ______ candidats inscrits en nombre suffisant.",
    options: [
      "à cause de",
      "par manque",
      "grâce à",
      "faute de"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "La locution prépositive « faute de » exprime l'absence causale et se construit directement devant un nom sans article (« faute de candidats »)."
  },
  {
    id: "b2-w-25",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Conditionnel & modalité",
    prompt: "Tu ______ déposer ton certificat médical avant la date limite d'hier pour être autorisé à repasser l'épreuve.",
    options: [
      "devrais",
      "avais dû",
      "aurais dû",
      "devais"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Le conditionnel passé (« aurais dû ») sert à exprimer un regret ou un reproche portant sur une obligation non remplie dans le passé (« avant la date limite d'hier »)."
  },
  {
    id: "b2-w-26",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Accords & indéfinis",
    prompt: "Chacun des étudiants sélectionnés pour le double diplôme ______ d'un tuteur attitré dès son arrivée.",
    options: [
      "bénéficient",
      "bénéficieront",
      "bénéficiera",
      "ont bénéficié"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Le pronom indéfini « chacun » est toujours sujet au singulier, même lorsqu'il est suivi d'un complément au pluriel (« des étudiants »)."
  },
  {
    id: "b2-w-27",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Connecteurs logiques",
    prompt: "Plus de quatre mille connexions simultanées ont saturé le portail, ______ le service informatique a prolongé la période d'inscription.",
    options: [
      "quoique",
      "afin que",
      "bien que",
      "si bien que"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "« Si bien que » introduit une conséquence réelle et se construit avec l'indicatif (« a prolongé »)."
  },
  {
    id: "b2-w-28",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Lexique universitaire",
    prompt: "Avant de finaliser votre inscription administrative, vous devez vous ______ de la contribution de vie étudiante et de campus.",
    options: [
      "rembourser",
      "exonérer",
      "dispenser",
      "acquitter"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "« S'acquitter de » signifie payer une somme due ou remplir une obligation administrative ou financière."
  },
  {
    id: "b2-w-29",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Participe présent & adjectif verbal",
    prompt: "La semaine ______ les examens partiels, la bibliothèque universitaire ouvre exceptionnellement le dimanche.",
    options: [
      "précédant",
      "précédent",
      "précédente",
      "précédée"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Suivi d'un COD (« les examens partiels »), le mot a une valeur verbale : c'est le participe présent invariable « précédant » (et non l'adjectif verbal « précédente »)."
  },
  {
    id: "b2-w-30",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Subjonctif & infinitif",
    prompt: "Relisez attentivement votre rapport de stage ______ le transmettre au service des relations entreprises.",
    options: [
      "avant que",
      "après que",
      "avant de",
      "pour que"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Lorsque les deux actions ont le même sujet (« vous »), on emploie la préposition « avant de » suivie de l'infinitif."
  },
  {
    id: "b2-w-31",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Infinitif passé",
    prompt: "Après ______ son mémoire de fin d'études devant le jury, Mehdi a reçu les félicitations du président.",
    options: [
      "avoir soutenu",
      "ayant soutenu",
      "soutenir",
      "être soutenu"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "La préposition « après » exprimant l'antériorité se construit obligatoirement avec l'infinitif passé (« après avoir soutenu »)."
  },
  {
    id: "b2-w-32",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "Un financement pluriannuel et des locaux adaptés : voilà exactement ______ notre équipe de recherche a besoin.",
    options: [
      "ce dont",
      "ce qui",
      "ce que",
      "ce à quoi"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "La locution verbale « avoir besoin de » appelle le pronom relatif « dont » précédé de l'antécédent neutre « ce » (« ce dont »)."
  },
  {
    id: "b2-w-33",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Nuances lexicales",
    prompt: "Le traitement des dossiers de validation d'acquis nécessite toujours ______ avant l'envoi de la réponse officielle.",
    options: [
      "un délai certain",
      "un délai propre",
      "un certain délai",
      "un propre délai"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Placé avant le nom, « un certain délai » signifie « une durée appréciable, non négligeable » ; placé après (« un délai certain »), il signifierait « une échéance assurée, indubitable »."
  },
  {
    id: "b2-w-34",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Les deux étudiantes se sont ______ leurs fiches de lecture pour préparer l'exposé collectif.",
    options: [
      "échangée",
      "échangées",
      "échangé",
      "échangés"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Dans « elles se sont échangé leurs fiches », le COD (« leurs fiches ») est placé après le verbe et « se » est COI (« l'une à l'autre ») : le participe passé reste invariable."
  },
  {
    id: "b2-w-35",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Lexique professionnel",
    prompt: "Selon la directrice du Master, ce stage de six mois en cabinet d'audit pourrait ______ une embauche en CDI.",
    options: [
      "déboucher sur",
      "aboutir dans",
      "provenir de",
      "découler sur"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Le verbe « déboucher sur » signifie « conduire à, avoir pour issue ». On dit « aboutir à » et « découler de »."
  },
  {
    id: "b2-w-36",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Connecteurs logiques",
    prompt: "______ l'affluence exceptionnelle au forum des métiers, l'université a ouvert un second hall d'exposition.",
    options: [
      "Étant donné",
      "Puisque",
      "Parce que",
      "Comme"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Devant un groupe nominal (« l'affluence exceptionnelle »), il faut une locution prépositive comme « étant donné » (les autres options introduisent une proposition conjuguée)."
  },

  // ===================== C1 (16 questions) =====================
  {
    id: "b2-w-37",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Après que le jury de thèse ______ à huis clos pendant deux heures, la candidate a été proclamée docteure.",
    options: [
      "a délibéré",
      "ait délibéré",
      "délibère",
      "eût délibéré"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Contrairement à « avant que », la conjonction « après que » introduit un fait accompli et exige l'indicatif (« a délibéré ») en français normatif."
  },
  {
    id: "b2-w-38",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Syntaxe avancée",
    prompt: "Les effectifs en informatique ont doublé en trois ans ; aussi la faculté ______ décidé de créer un nouveau parcours.",
    options: [
      "a-t-elle",
      "a",
      "avait",
      "aurait"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "En tête de proposition, l'adverbe de conséquence « aussi » (= c'est pourquoi) entraîne l'inversion du sujet (« aussi la faculté a-t-elle décidé »)."
  },
  {
    id: "b2-w-39",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Nous déplorons vivement que la convention de partenariat avec l'université de Montréal n'______ pas été renouvelée l'an dernier.",
    options: [
      "a",
      "soit",
      "avait",
      "ait"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Après un verbe de sentiment (« déplorer que »), on emploie le subjonctif ; la voix passive au passé demande « n'ait pas été renouvelée »."
  },
  {
    id: "b2-w-40",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "Le colloque international à l'issue ______ les actes seront publiés rassemblera quarante intervenants.",
    options: [
      "dont",
      "duquel",
      "auquel",
      "où"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Après une locution prépositive terminée par « de » (« à l'issue de »), on ne peut pas employer « dont » : on utilise « duquel » (masculin singulier)."
  },
  {
    id: "b2-w-41",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Hypothèse & condition",
    prompt: "Si la direction avait anticipé la hausse des candidatures l'an passé, les salles de TD ne ______ pas saturées aujourd'hui.",
    options: [
      "seront",
      "seraient",
      "auraient été",
      "fussent"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Dans une hypothèse mixte (cause irréelle dans le passé « avait anticipé » produisant un effet présent « aujourd'hui »), la principale est au conditionnel présent (« seraient »)."
  },
  {
    id: "b2-w-42",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Prépositions & régimes",
    prompt: "L'université a recruté des vacataires afin de ______ le manque criant d'encadrants en première année.",
    options: [
      "pallier",
      "pallier à",
      "remédier",
      "subvenir"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Le verbe « pallier » est transitif direct (« pallier un manque », jamais « pallier à »), contrairement à « remédier à » et « subvenir à »."
  },
  {
    id: "b2-w-43",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Concession & subordination",
    prompt: "______ rigoureuse que soit votre grille d'entretien, l'échantillon reste trop restreint pour généraliser les résultats.",
    options: [
      "Quelle que",
      "Quelque",
      "Quelques",
      "Quoique"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Devant un adjectif qualificatif (« rigoureuse »), « quelque » est un adverbe signifiant « si » et demeure strictement invariable (« Quelque rigoureuse que soit... »)."
  },
  {
    id: "b2-w-44",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Connecteurs logiques",
    prompt: "Les prévisions tablaient sur une baisse des inscriptions en lettres classiques ; ______, les chiffres de la rentrée révèlent une progression de 14 %.",
    options: [
      "car",
      "donc",
      "or",
      "puisque"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "La conjonction « or » introduit un fait nouveau qui vient nuancer ou contredire l'élément précédent dans une démonstration."
  },
  {
    id: "b2-w-45",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Des articles dans des revues à comité de lecture, cette jeune chercheuse en a déjà ______ une dizaine.",
    options: [
      "publié",
      "publiés",
      "publiée",
      "publiées"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Lorsque le pronom « en » est le seul COD placé avant l'auxiliaire « avoir », le participe passé reste invariable (« en a publié »)."
  },
  {
    id: "b2-w-46",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Structurez votre note de synthèse de sorte que chaque lecteur non spécialiste ______ en saisir l'enjeu économique.",
    options: [
      "peut",
      "pourra",
      "puisse",
      "pouvait"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Lorsque « de sorte que » exprime un but recherché (et non une conséquence déjà réalisée), il commande le subjonctif (« puisse »)."
  },
  {
    id: "b2-w-47",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Paronymes & nuances",
    prompt: "La ______ budgétaire particulièrement tendue conduit l'établissement à geler plusieurs projets immobiliers.",
    options: [
      "conjecture",
      "conjonction",
      "conjoncture",
      "contracture"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "La « conjoncture » désigne la situation économique ou politique à un moment donné, tandis que la « conjecture » désigne une hypothèse fondée sur des indices."
  },
  {
    id: "b2-w-48",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Ne explétif",
    prompt: "Aucun changement de filière ne sera accepté après le 15 octobre, à moins qu'une dérogation exceptionnelle ______ soit délivrée.",
    options: [
      "ne vous pas",
      "ne vous",
      "vous ne",
      "pas vous"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "La locution « à moins que » s'accompagne volontiers en registre soutenu du « ne » explétif, placé immédiatement avant le pronom complément et sans « pas » (« ne vous soit délivrée »)."
  },
  {
    id: "b2-w-49",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Participe présent & adjectif verbal",
    prompt: "Les associations étudiantes ______ à la charte écologique bénéficient d'une subvention dédiée aux événements zéro déchet.",
    options: [
      "adhérentes",
      "adhérent",
      "adhérant",
      "adhérantes"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Suivi d'un complément indirect (« à la charte »), il s'agit du participe présent invariable « adhérant », à distinguer de l'adjectif verbal « adhérent(e) »."
  },
  {
    id: "b2-w-50",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Hypothèse & condition",
    prompt: "Conservez une copie certifiée de vos relevés de notes au cas où l'université d'accueil vous ______ des pièces complémentaires.",
    options: [
      "réclame",
      "réclamera",
      "réclamerait",
      "réclamât"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "La locution conjonctive « au cas où » introduisant une éventualité exige toujours le conditionnel (« réclamerait »)."
  },
  {
    id: "b2-w-51",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Lexique académique",
    prompt: "Les nouvelles données recueillies sur le terrain viennent pleinement ______ l'hypothèse avancée par l'équipe en 2023.",
    options: [
      "abroger",
      "éluder",
      "corroborer",
      "usurper"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "« Corroborer » signifie appuyer, confirmer par de nouvelles preuves une thèse ou une hypothèse."
  },
  {
    id: "b2-w-52",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "C'est, à mon avis, l'étude sociologique la plus rigoureuse que ce centre de recherche ______ depuis une décennie.",
    options: [
      "a produit",
      "ait produite",
      "ait produit",
      "produisait"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Une relative dépendant d'un superlatif exprimant une appréciation subjective (« la plus rigoureuse ») appelle le subjonctif (« ait produite »), avec accord du participe passé avec le COD féminin « l'étude »."
  },

  // ===================== C2 (8 questions) =====================
  {
    id: "b2-w-53",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Syntaxe avancée",
    prompt: "______ déposé son dossier de candidature dès le mois de janvier, le comité d'admission l'aurait retenu sans réserve.",
    options: [
      "Aurait-il",
      "Eût-il",
      "Ait-il",
      "Avait-il"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "En français soutenu, le subjonctif plus-que-parfait avec inversion du sujet (« Eût-il déposé ») équivaut à « S'il avait déposé »."
  },
  {
    id: "b2-w-54",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Concession & subordination",
    prompt: "Le conseil de discipline ne saurait tolérer la moindre forme de plagiat, ______ dans une simple note de bas de page.",
    options: [
      "soit-ce",
      "fut-ce",
      "serait-ce",
      "fût-ce"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "La locution concessive figée « fût-ce » (= même si ce n'était que) s'écrit avec l'accent circonflexe du subjonctif imparfait."
  },
  {
    id: "b2-w-55",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Paronymes & nuances",
    prompt: "En raison d'un incident technique sur la plateforme nationale, le ministère a décidé de ______ de cinq jours la clôture des candidatures.",
    options: [
      "proroger",
      "abroger",
      "prodiguer",
      "déroger"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "« Proroger » signifie prolonger la durée d'un délai, d'un mandat ou d'une échéance. « Abroger » signifie annuler une loi et « déroger » s'emploie avec « à »."
  },
  {
    id: "b2-w-56",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "______ copie certifiée conforme de mon diplôme de Licence ainsi que mes relevés de notes traduits.",
    options: [
      "Ci-jointe",
      "Ci-joints",
      "Ci-jointes",
      "Ci-joint"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Placé en tête de phrase ou devant un nom sans déterminant (« copie »), l'adjectif « ci-joint » a valeur adverbiale et reste strictement invariable."
  },
  {
    id: "b2-w-57",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Accords & indéfinis",
    prompt: "À l'annonce des félicitations unanimes du jury, la lauréate est sortie de l'amphithéâtre ______ fière du chemin parcouru.",
    options: [
      "toute",
      "tout",
      "toutes",
      "tous"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Bien qu'adverbe (= tout à fait), « tout » s'accorde exceptionnellement par euphonie devant un adjectif féminin commençant par une consonne ou un « h » aspiré (« toute fière »)."
  },
  {
    id: "b2-w-58",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Syntaxe avancée",
    prompt: "La réforme annoncée des modalités de financement doctoral ne laisse pas ______ les directeurs d'unités de recherche.",
    options: [
      "à inquiéter",
      "pour inquiéter",
      "par inquiéter",
      "d'inquiéter"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "La tournure soutenue « ne pas laisser de + infinitif » (« ne laisse pas d'inquiéter ») signifie « ne pas cesser de, ne pas manquer de »."
  },
  {
    id: "b2-w-59",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Paronymes & nuances",
    prompt: "Dans le cadre de cette thèse de droit public, le concept d'autonomie doit s'entendre dans son ______ la plus stricte.",
    options: [
      "acceptation",
      "acception",
      "exception",
      "conception"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Une « acception » est le sens particulier dans lequel un mot ou un concept est employé, à ne pas confondre avec l'« acceptation » (fait d'accepter)."
  },
  {
    id: "b2-w-60",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "Nous avons consulté la directrice du département d'histoire contemporaine, ______ nous a assurés du soutien de son équipe.",
    options: [
      "lequel",
      "laquelle",
      "dont",
      "quoi"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "L'emploi du pronom relatif « laquelle » (féminin singulier) permet de lever toute ambiguïté d'antécédent entre « la directrice » et « le département »."
  }
];

const bright2ListeningQuestions: MCQQuestion[] = [
  // ===================== B1 (12 questions) =====================
  {
    id: "b2-l-01",
    type: "mcq",
    level: "B1",
    skill: "listening",
    topicTag: "Annonce universitaire",
    prompt: "Quand les étudiants peuvent-ils retirer leur carte étudiante cette semaine ?",
    inlineAudio: {
      id: "aud-b2-01",
      title: "Message du secrétariat de Licence",
      context: "Annonce téléphonique du bureau des inscriptions",
      script: "Bonjour, vous êtes bien au secrétariat de Licence d'économie. Cette semaine, nos guichets sont ouverts du lundi au jeudi de 9 heures à 16 heures sans interruption pour le retrait des cartes étudiantes. Attention : le bureau sera exceptionnellement fermé vendredi toute la journée en raison d'une réunion de service. Pensez à apporter une pièce d'identité et votre certificat de scolarité.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 22
    },
    options: [
      "Du lundi au jeudi uniquement, de 9 heures à 16 heures.",
      "Du lundi au vendredi jusqu'à 16 heures.",
      "Uniquement le vendredi matin sur rendez-vous.",
      "Tous les après-midis sauf le jeudi."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "L'annonce précise que les guichets sont ouverts du lundi au jeudi de 9 h à 16 h, mais exceptionnellement fermés toute la journée de vendredi."
  },
  {
    id: "b2-l-02",
    type: "mcq",
    level: "B1",
    skill: "listening",
    topicTag: "Bibliothèque & ressources",
    prompt: "Pourquoi l'étudiant ne peut-il pas prolonger son emprunt ?",
    inlineAudio: {
      id: "aud-b2-02",
      title: "À l'accueil de la bibliothèque universitaire",
      context: "Dialogue entre un étudiant et une bibliothécaire",
      script: "Étudiant : Bonjour madame, je voudrais prolonger cet ouvrage de sociologie pour deux semaines supplémentaires. Bibliothécaire : Bonjour. Je regarde votre compte... Ah, désolée, ce livre a été réservé par un autre lecteur hier soir. Vous devez donc le rendre d'ici demain midi. En revanche, la version numérique est consultable en ligne avec vos identifiants universitaires.",
      turns: [
        {
          speaker: "A",
          speakerName: "Étudiant",
          text: "Bonjour madame, je voudrais prolonger cet ouvrage de sociologie pour deux semaines supplémentaires."
        },
        {
          speaker: "B",
          speakerName: "Bibliothécaire",
          text: "Bonjour. Je regarde votre compte... Ah, désolée, ce livre a été réservé par un autre lecteur hier soir. Vous devez donc le rendre d'ici demain midi. En revanche, la version numérique est consultable en ligne avec vos identifiants universitaires."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 22
    },
    options: [
      "Il a déjà dépassé le nombre maximal d'emprunts autorisés.",
      "Sa carte de bibliothèque a expiré la veille.",
      "Un autre lecteur a réservé cet exemplaire.",
      "Cet ouvrage ne peut être consulté que sur place."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "La bibliothécaire explique que le livre a été réservé par un autre lecteur la veille au soir, ce qui empêche la prolongation."
  },
  {
    id: "b2-l-03",
    type: "mcq",
    level: "B1",
    skill: "listening",
    topicTag: "CROUS & vie étudiante",
    prompt: "Que doit envoyer l'étudiante avant le 12 septembre pour confirmer son logement ?",
    inlineAudio: {
      id: "aud-b2-03",
      title: "Message vocal du CROUS",
      context: "Message laissé sur la messagerie d'une étudiante",
      script: "Bonjour mademoiselle Garnier, ici le service logement du CROUS de Lyon. Nous avons bien reçu votre dépôt de garantie ainsi que votre attestation d'assurance habitation. Il nous manque toutefois l'acte de caution solidaire signé par votre garant. Merci de le téléverser sur votre espace personnel avant le 12 septembre, sans quoi votre attribution de studio serait annulée.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 22
    },
    options: [
      "Son attestation d'assurance habitation.",
      "Le virement du dépôt de garantie.",
      "L'acte de caution solidaire signé par son garant.",
      "Une copie de sa carte d'étudiante."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Le dépôt de garantie et l'assurance ont déjà été reçus ; il manque uniquement l'acte de caution solidaire signé par le garant."
  },
  {
    id: "b2-l-04",
    type: "mcq",
    level: "B1",
    skill: "listening",
    topicTag: "Annonce universitaire",
    prompt: "Où aura lieu le cours de travaux dirigés de jeudi à 14 heures ?",
    inlineAudio: {
      id: "aud-b2-04",
      title: "Annonce en fin de cours magistral",
      context: "Information donnée par un enseignant en amphithéâtre",
      script: "Avant de partir, notez bien une modification pour cette semaine : le TD d'économie politique habituellement prévu en salle B104 aura lieu jeudi à 14 heures en salle C212, au deuxième étage du bâtiment Sciences sociales. La salle B104 est réquisitionnée pour des travaux de climatisation. L'horaire, lui, reste inchangé.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 20
    },
    options: [
      "En ligne, en raison des travaux de climatisation.",
      "En salle B104, comme d'habitude.",
      "Dans l'amphithéâtre principal à 16 heures.",
      "En salle C212, au bâtiment Sciences sociales."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "L'enseignant précise que le TD est déplacé en salle C212 au bâtiment Sciences sociales, tout en conservant l'horaire habituel de jeudi à 14 h."
  },
  {
    id: "b2-l-05",
    type: "mcq",
    level: "B1",
    skill: "listening",
    topicTag: "Dialogue de scolarité",
    prompt: "Que conseille Nadia à Thomas avant de s'inscrire au cours d'espagnol ?",
    inlineAudio: {
      id: "aud-b2-05",
      title: "Discussion entre deux étudiants dans le hall",
      context: "Échange sur les inscriptions aux langues vivantes",
      script: "Thomas : Tu sais comment on s'inscrit à l'atelier d'espagnol en option libre ? Nadia : Oui, mais ne choisis pas directement ton groupe. Il faut d'abord passer le test de positionnement en ligne sur l'ENT avant mercredi soir. Ensuite, le centre de langues t'affectera automatiquement dans le groupe correspondant à ton niveau.",
      turns: [
        {
          speaker: "A",
          speakerName: "Thomas",
          text: "Tu sais comment on s'inscrit à l'atelier d'espagnol en option libre ?"
        },
        {
          speaker: "B",
          speakerName: "Nadia",
          text: "Oui, mais ne choisis pas directement ton groupe. Il faut d'abord passer le test de positionnement en ligne sur l'ENT avant mercredi soir. Ensuite, le centre de langues t'affectera automatiquement dans le groupe correspondant à ton niveau."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 19
    },
    options: [
      "De choisir immédiatement le groupe débutant.",
      "De passer le test de positionnement en ligne avant mercredi soir.",
      "D'aller s'inscrire au secrétariat dès jeudi matin.",
      "De contacter directement le professeur d'espagnol par courriel."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Nadia lui explique qu'il doit d'abord effectuer le test de positionnement sur l'ENT avant mercredi soir afin d'être affecté au bon groupe."
  },
  {
    id: "b2-l-06",
    type: "mcq",
    level: "B1",
    skill: "listening",
    topicTag: "CROUS & vie étudiante",
    prompt: "Quel changement est annoncé au restaurant universitaire à partir de lundi ?",
    inlineAudio: {
      id: "aud-b2-06",
      title: "Information au restaurant universitaire",
      context: "Annonce diffusée dans la cafétéria du campus",
      script: "Chers étudiants, à compter de lundi prochain, votre restaurant universitaire ouvre un nouveau comptoir entièrement dédié aux plats végétariens, au même tarif social que le menu classique. Par ailleurs, pour fluidifier les files d'attente entre midi et 13 heures, nous vous rappelons de recharger votre compte Izly avant votre passage en caisse.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 21
    },
    options: [
      "L'augmentation du prix du menu classique.",
      "La suppression du paiement par compte Izly.",
      "La fermeture du restaurant entre midi et 13 heures.",
      "L'ouverture d'un comptoir végétarien au tarif habituel."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "L'annonce présente l'ouverture dès lundi d'un comptoir de plats végétariens proposé au même tarif social que le menu classique."
  },
  {
    id: "b2-l-07",
    type: "mcq",
    level: "B1",
    skill: "listening",
    topicTag: "Vie étudiante",
    prompt: "Quel créneau d'escalade reste disponible pour l'étudiante ?",
    inlineAudio: {
      id: "aud-b2-07",
      title: "Inscription au bureau des sports (SUAPS)",
      context: "Dialogue entre une étudiante et un animateur sportif",
      script: "Étudiante : Bonjour, je souhaite m'inscrire au cours d'escalade du mardi soir. Animateur : Alors, le créneau du mardi à 18 heures est complet depuis hier. En revanche, il reste quatre places pour la séance du jeudi à 19 heures, qui est également ouverte aux débutants. Pensez simplement à fournir un certificat médical d'aptitude d'ici la deuxième séance.",
      turns: [
        {
          speaker: "A",
          speakerName: "Étudiante",
          text: "Bonjour, je souhaite m'inscrire au cours d'escalade du mardi soir."
        },
        {
          speaker: "B",
          speakerName: "Animateur",
          text: "Alors, le créneau du mardi à 18 heures est complet depuis hier. En revanche, il reste quatre places pour la séance du jeudi à 19 heures, qui est également ouverte aux débutants. Pensez simplement à fournir un certificat médical d'aptitude d'ici la deuxième séance."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 21
    },
    options: [
      "Le jeudi à 19 heures.",
      "Le mardi à 18 heures.",
      "Le jeudi à 18 heures, réservé aux confirmés.",
      "Aucun créneau n'est disponible ce semestre."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Le créneau du mardi à 18 h est complet, mais il reste quatre places pour celui du jeudi à 19 h."
  },
  {
    id: "b2-l-08",
    type: "mcq",
    level: "B1",
    skill: "listening",
    topicTag: "Annonce universitaire",
    prompt: "Pour quelle raison le contrôle continu d'histoire contemporaine est-il décalé ?",
    inlineAudio: {
      id: "aud-b2-08",
      title: "Message d'une enseignante sur la messagerie vocale",
      context: "Information adressée aux délégués de promotion",
      script: "Bonjour, c'est madame Delacroix. Je suis invitée à participer à un colloque à Strasbourg lundi prochain. Le contrôle continu d'histoire contemporaine initialement prévu ce jour-là est donc reporté au lundi suivant, le 20 novembre, à la même heure. Profitez de cette semaine supplémentaire pour relire le dossier de documents déposé sur la plateforme.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 21
    },
    options: [
      "La salle d'examen n'est pas disponible lundi prochain.",
      "Les étudiants n'ont pas encore reçu le dossier de documents.",
      "L'épreuve a été remplacée par un travail à la maison.",
      "L'enseignante assiste à un colloque à Strasbourg."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Madame Delacroix indique qu'elle participe à un colloque à Strasbourg lundi prochain, ce qui entraîne le report du contrôle au 20 novembre."
  },
  {
    id: "b2-l-09",
    type: "mcq",
    level: "B1",
    skill: "listening",
    topicTag: "Vie étudiante",
    prompt: "À qui s'adresse principalement le dispositif de tutorat présenté à la radio ?",
    inlineAudio: {
      id: "aud-b2-09",
      title: "Flash infos de Radio Campus",
      context: "Annonce associative sur la radio universitaire",
      script: "Sur Radio Campus, coup de projecteur sur l'association Entraide Fac : chaque mercredi de 17 heures à 19 heures, des étudiants de Master accompagnent gratuitement les inscrits en première année de Licence qui rencontrent des difficultés en méthodologie universitaire ou en prise de notes. Aucune inscription préalable n'est exigée : rendez-vous en salle A12.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 21
    },
    options: [
      "Aux étudiants de première année de Licence ayant besoin d'aide en méthodologie.",
      "Aux étudiants de Master préparant un mémoire.",
      "Aux futurs bacheliers visitant le campus le week-end.",
      "Aux doctorants cherchant un emploi rémunéré."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Ce sont les étudiants de Master qui encadrent les étudiants de première année de Licence rencontrant des difficultés en méthodologie ou en prise de notes."
  },
  {
    id: "b2-l-10",
    type: "mcq",
    level: "B1",
    skill: "listening",
    topicTag: "Dialogue de scolarité",
    prompt: "Comment l'étudiant peut-il obtenir son attestation de scolarité ?",
    inlineAudio: {
      id: "aud-b2-10",
      title: "Au guichet de la scolarité",
      context: "Échange entre un étudiant et un agent administratif",
      script: "Étudiant : Bonjour, j'aurais besoin d'une attestation de scolarité tamponnée pour mon dossier d'aide au logement. Agent : Nous ne délivrons plus de copies papier au guichet, monsieur. Vous pouvez la télécharger directement au format PDF dans la rubrique « Mes documents » de votre espace numérique. Elle comporte un code de vérification reconnu par la CAF.",
      turns: [
        {
          speaker: "A",
          speakerName: "Étudiant",
          text: "Bonjour, j'aurais besoin d'une attestation de scolarité tamponnée pour mon dossier d'aide au logement."
        },
        {
          speaker: "B",
          speakerName: "Agent",
          text: "Nous ne délivrons plus de copies papier au guichet, monsieur. Vous pouvez la télécharger directement au format PDF dans la rubrique « Mes documents » de votre espace numérique. Elle comporte un code de vérification reconnu par la CAF."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 21
    },
    options: [
      "En revenant la chercher au guichet sous 48 heures.",
      "En demandant son envoi par courrier postal.",
      "En la téléchargeant au format PDF depuis son espace numérique.",
      "En la faisant signer par son professeur principal."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "L'agent explique que les attestations papier ne sont plus remises au guichet et que le document PDF téléchargeable sur l'ENT est directement reconnu par la CAF."
  },
  {
    id: "b2-l-11",
    type: "mcq",
    level: "B1",
    skill: "listening",
    topicTag: "Bibliothèque & ressources",
    prompt: "Quelle règle nouvelle s'applique aux salles de travail en groupe pendant la période de révisions ?",
    inlineAudio: {
      id: "aud-b2-11",
      title: "Annonce sonore à la bibliothèque",
      context: "Consigne diffusée par haut-parleur à la BU",
      script: "Chers usagers, en cette période de préparation aux examens partiels, l'accès aux salles de travail en groupe est désormais limité à un créneau de deux heures par jour et par groupe de trois personnes minimum. La réservation s'effectue uniquement via l'application de la bibliothèque et est libérée automatiquement au bout de quinze minutes de retard.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 21
    },
    options: [
      "La réservation doit se faire sur papier auprès de l'accueil le matin même.",
      "Les salles sont réservées exclusivement aux étudiants travaillant seuls.",
      "La réservation est limitée à deux heures par jour pour au moins trois personnes.",
      "Un retard de trente minutes est toléré avant l'annulation du créneau."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "La consigne précise un maximum de deux heures par jour pour des groupes de trois personnes minimum, avec libération après quinze minutes de retard."
  },
  {
    id: "b2-l-12",
    type: "mcq",
    level: "B1",
    skill: "listening",
    topicTag: "Mobilité & Erasmus",
    prompt: "Que doit faire l'étudiante avant de faire signer son contrat d'études Erasmus ?",
    inlineAudio: {
      id: "aud-b2-12",
      title: "Permanence du bureau Erasmus",
      context: "Dialogue entre une étudiante et la coordinatrice internationale",
      script: "Étudiante : J'ai rempli mon contrat d'études pour mon semestre à Bologne. Pouvez-vous le signer aujourd'hui ? Coordinatrice : Attendez, je vérifie le total des crédits... Vous n'avez sélectionné que 24 crédits ECTS, alors qu'il en faut impérativement 30 pour valider votre semestre. Ajoutez un cours supplémentaire, faites-le valider par votre responsable de Licence, puis rapportez-moi le document avant le 15 mai.",
      turns: [
        {
          speaker: "A",
          speakerName: "Étudiante",
          text: "J'ai rempli mon contrat d'études pour mon semestre à Bologne. Pouvez-vous le signer aujourd'hui ?"
        },
        {
          speaker: "B",
          speakerName: "Coordinatrice",
          text: "Attendez, je vérifie le total des crédits... Vous n'avez sélectionné que 24 crédits ECTS, alors qu'il en faut impérativement 30 pour valider votre semestre. Ajoutez un cours supplémentaire, faites-le valider par votre responsable de Licence, puis rapportez-moi le document avant le 15 mai."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 24
    },
    options: [
      "Traduire son dossier en italien avant le 15 mai.",
      "Envoyer le contrat directement à l'université de Bologne sans signature.",
      "Supprimer un cours car elle a choisi trop de crédits.",
      "Ajouter un cours pour atteindre 30 crédits ECTS et obtenir l'accord de son responsable."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Elle n'a que 24 crédits au lieu des 30 requis ; elle doit donc ajouter un cours et le faire valider par son responsable de Licence."
  },

  // ===================== B2 (24 questions) =====================
  {
    id: "b2-l-13",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Permanence de professeur",
    prompt: "Quel défaut principal le professeur relève-t-il dans le projet de mémoire de Lucas ?",
    inlineAudio: {
      id: "aud-b2-13",
      title: "Permanence d'encadrement de mémoire",
      context: "Dialogue entre un étudiant de Master 1 et son directeur de mémoire",
      script: "Lucas : Monsieur, avez-vous pu parcourir ma note d'intention sur la transition écologique dans les transports en Europe ? Professeur : Oui, Lucas. Votre bibliographie est déjà solide et votre style est clair. Cela dit, embrasser toute l'Europe et tous les modes de transport en quatre-vingts pages, c'est irréaliste. Recentrez votre étude sur un cas précis, par exemple le fret ferroviaire franco-allemand depuis 2015.",
      turns: [
        {
          speaker: "A",
          speakerName: "Lucas",
          text: "Monsieur, avez-vous pu parcourir ma note d'intention sur la transition écologique dans les transports en Europe ?"
        },
        {
          speaker: "B",
          speakerName: "Professeur",
          text: "Oui, Lucas. Votre bibliographie est déjà solide et votre style est clair. Cela dit, embrasser toute l'Europe et tous les modes de transport en quatre-vingts pages, c'est irréaliste. Recentrez votre étude sur un cas précis, par exemple le fret ferroviaire franco-allemand depuis 2015."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 25
    },
    options: [
      "Son sujet est beaucoup trop vaste pour le format d'un mémoire.",
      "Sa bibliographie manque de sources récentes.",
      "Son niveau de rédaction n'est pas assez académique.",
      "Il doit obligatoirement inclure tous les pays de l'Union européenne."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Le professeur salue sa bibliographie et son style, mais juge le périmètre trop large (« irréaliste ») et lui demande de cibler un cas précis."
  },
  {
    id: "b2-l-14",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Entretien de stage",
    prompt: "Quelle particularité de l'offre d'alternance la recruteuse souligne-t-elle ?",
    inlineAudio: {
      id: "aud-b2-14",
      title: "Entretien pour un contrat d'alternance",
      context: "Dialogue entre une responsable RH et un candidat en Master Finance",
      script: "Recruteuse : Avant d'aborder vos expériences, je tiens à préciser un point d'organisation : notre équipe travaille en rythme trois semaines en entreprise, une semaine à l'université. Est-ce compatible avec le calendrier de votre Master ? Candidat : Tout à fait, c'est exactement le découpage prévu par ma formation. Recruteuse : Parfait. Sachez aussi qu'au second semestre, vous serez amené à accompagner nos consultants en déplacement chez nos clients deux jours par mois.",
      turns: [
        {
          speaker: "A",
          speakerName: "Recruteuse",
          text: "Avant d'aborder vos expériences, je tiens à préciser un point d'organisation : notre équipe travaille en rythme trois semaines en entreprise, une semaine à l'université. Est-ce compatible avec le calendrier de votre Master ?"
        },
        {
          speaker: "B",
          speakerName: "Candidat",
          text: "Tout à fait, c'est exactement le découpage prévu par ma formation."
        },
        {
          speaker: "A",
          speakerName: "Recruteuse",
          text: "Parfait. Sachez aussi qu'au second semestre, vous serez amené à accompagner nos consultants en déplacement chez nos clients deux jours par mois."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 28
    },
    options: [
      "Le poste impose un télétravail intégral toute l'année.",
      "L'alternant devra suivre des déplacements chez les clients au second semestre.",
      "Le rythme alterne une semaine sur deux entre cours et entreprise.",
      "Le calendrier de l'entreprise est incompatible avec le Master du candidat."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "La recruteuse indique un rythme de 3 semaines / 1 semaine compatible avec le Master, et ajoute que le candidat accompagnera les consultants en déplacement deux jours par mois au second semestre."
  },
  {
    id: "b2-l-15",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Mobilité & Erasmus",
    prompt: "Selon l'annonce, quel critère est décisif pour obtenir la bourse régionale de mobilité hors Europe ?",
    inlineAudio: {
      id: "aud-b2-15",
      title: "Réunion d'information sur la mobilité internationale",
      context: "Intervention de la directrice des relations internationales",
      script: "Concernant les départs vers le Canada, le Japon ou le Brésil, sachez que la bourse régionale n'est pas attribuée automatiquement à tous les étudiants sélectionnés. Si les ressources familiales entrent en ligne de compte pour moduler le montant, la commission examine en priorité la cohérence entre le programme de cours choisi à l'étranger et le projet professionnel de l'étudiant.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 24
    },
    options: [
      "L'obtention préalable d'une bourse du CROUS à l'échelon maximal.",
      "L'ordre d'arrivée des dossiers déposés sur la plateforme.",
      "Le pays de destination choisi parmi trois pays prioritaires.",
      "L'adéquation entre les cours suivis à l'étranger et le projet professionnel."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Les ressources familiales modulent le montant, mais la commission examine en priorité la cohérence entre les cours choisis et le projet professionnel."
  },
  {
    id: "b2-l-16",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Dialogue de scolarité",
    prompt: "Quelle solution la conseillère d'orientation propose-t-elle à l'étudiant ?",
    inlineAudio: {
      id: "aud-b2-16",
      title: "Rendez-vous au service d'orientation (SCUIO)",
      context: "Entretien entre un étudiant de L1 Droit et une conseillère",
      script: "Étudiant : Je réalise que le droit ne me correspond pas, mais je n'ai pas envie de perdre une année entière en attendant septembre. Conseillère : Rassurez-vous, vous n'êtes pas obligé d'attendre la rentrée prochaine. L'université propose un dispositif de réorientation semestrielle dès janvier vers la Licence de gestion ou de sciences politiques. En revanche, la campagne sur la plateforme interne ferme dans dix jours ; il faudra motiver votre choix par lettre.",
      turns: [
        {
          speaker: "A",
          speakerName: "Étudiant",
          text: "Je réalise que le droit ne me correspond pas, mais je n'ai pas envie de perdre une année entière en attendant septembre."
        },
        {
          speaker: "B",
          speakerName: "Conseillère",
          text: "Rassurez-vous, vous n'êtes pas obligé d'attendre la rentrée prochaine. L'université propose un dispositif de réorientation semestrielle dès janvier vers la Licence de gestion ou de sciences politiques. En revanche, la campagne sur la plateforme interne ferme dans dix jours ; il faudra motiver votre choix par lettre."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 27
    },
    options: [
      "De terminer son année de droit avant de changer de filière en septembre.",
      "De suspendre ses études pendant un semestre pour faire un stage.",
      "De s'inscrire simultanément en droit et en sciences politiques.",
      "De candidater sous dix jours à une réorientation semestrielle dès janvier."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "La conseillère lui propose une réorientation dès le mois de janvier, à condition de déposer une lettre de motivation sur la plateforme interne sous dix jours."
  },
  {
    id: "b2-l-17",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Séminaire & méthodologie",
    prompt: "Selon l'intervenante, quel est l'intérêt principal de croiser approche quantitative et approche qualitative ?",
    inlineAudio: {
      id: "aud-b2-17",
      title: "Extrait d'un séminaire de méthodologie",
      context: "Intervention d'une maître de conférences en sociologie",
      script: "On oppose souvent à tort les statistiques aux entretiens approfondis. Un questionnaire administré à cinq cents étudiants révèle des tendances mesurables, par exemple une baisse de fréquentation des cours en présentiel. Toutefois, seuls les entretiens semi-directifs permettent de comprendre les motivations fines derrière ces chiffres : emploi salarié, temps de trajet ou recours aux cours filmés. Combiner les deux méthodes évite les interprétations hâtives.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 27
    },
    options: [
      "Réduire le nombre d'étudiants à interroger par questionnaire.",
      "Remplacer totalement les analyses statistiques par des témoignages.",
      "Éclairer les tendances chiffrées grâce aux raisons concrètes qui les expliquent.",
      "Prouver que les cours filmés sont plus efficaces que le présentiel."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "L'approche quantitative mesure des tendances, tandis que les entretiens qualitatifs en dévoilent les motivations précises, évitant ainsi les interprétations hâtives."
  },
  {
    id: "b2-l-18",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Entretien de stage",
    prompt: "Que demande la responsable RH au candidat dans son message vocal ?",
    inlineAudio: {
      id: "aud-b2-18",
      title: "Message d'une chargée de recrutement",
      context: "Suite d'un entretien pour un stage de césure",
      script: "Bonjour monsieur Benali, ici Claire Moreau du cabinet Horizon Stratégie. Suite à notre échange très positif de mardi, la direction souhaite vous proposer le stage d'analyste junior à partir d'avril. Avant d'établir la convention, pourriez-vous nous confirmer par courriel votre accord sur la date de début ainsi que les coordonnées de votre référent universitaire ? Nous attendons votre retour d'ici vendredi midi.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 25
    },
    options: [
      "De confirmer par courriel sa date de début et les coordonnées de son référent.",
      "De passer un second entretien avec la direction vendredi matin.",
      "D'envoyer une nouvelle lettre de motivation avant mardi.",
      "De repousser le début de son stage au mois de septembre."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "La candidature est retenue ; la chargée de recrutement lui demande simplement de confirmer par courriel la date de début et les coordonnées de son référent universitaire."
  },
  {
    id: "b2-l-19",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Vie étudiante",
    prompt: "Comment les deux étudiants décident-ils de résoudre leur problème de budget pour le colloque ?",
    inlineAudio: {
      id: "aud-b2-19",
      title: "Préparation d'un colloque étudiant",
      context: "Dialogue entre deux membres du comité d'organisation",
      script: "Hugo : Avec la hausse des billets de train, le budget ne suffit plus pour financer le déplacement de nos quatre intervenants extérieurs. Léa : On pourrait réduire les frais de buffet, mais ça ne couvrira qu'une centaine d'euros. En revanche, le professeur Moreau m'a dit que le laboratoire d'accueil pouvait cofinancer deux billets si nous inscrivons son logo sur l'affiche. Hugo : Excellente piste, j'envoie la demande de cofinancement dès cet après-midi.",
      turns: [
        {
          speaker: "A",
          speakerName: "Hugo",
          text: "Avec la hausse des billets de train, le budget ne suffit plus pour financer le déplacement de nos quatre intervenants extérieurs."
        },
        {
          speaker: "B",
          speakerName: "Léa",
          text: "On pourrait réduire les frais de buffet, mais ça ne couvrira qu'une centaine d'euros. En revanche, le professeur Moreau m'a dit que le laboratoire d'accueil pouvait cofinancer deux billets si nous inscrivons son logo sur l'affiche."
        },
        {
          speaker: "A",
          speakerName: "Hugo",
          text: "Excellente piste, j'envoie la demande de cofinancement dès cet après-midi."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 27
    },
    options: [
      "En rendant l'entrée au colloque payante pour les étudiants.",
      "En supprimant complètement le buffet prévu pour les participants.",
      "En demandant aux intervenants de participer uniquement en visioconférence.",
      "En sollicitant un cofinancement du laboratoire en échange d'une visibilité sur l'affiche."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Réduire le buffet ne suffirait pas ; Hugo valide la proposition de Léa de demander un cofinancement de deux billets au laboratoire en échange de l'affichage de son logo."
  },
  {
    id: "b2-l-20",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Chronique académique",
    prompt: "Qu'est-ce qui explique le succès des « learning centres » décrits dans cette chronique ?",
    inlineAudio: {
      id: "aud-b2-20",
      title: "Chronique sur les nouveaux campus",
      context: "Extrait d'une émission radio sur l'enseignement supérieur",
      script: "Longtemps cantonnée au silence absolu des rayonnages, la bibliothèque universitaire se transforme. Les nouveaux « learning centres » misent sur la modularité : zones de silence strict à l'étage, cabines insonorisées pour les réunions en visioconférence, mais aussi espaces conviviaux où l'on peut débattre autour d'un café. Selon une enquête ministérielle, cette diversité d'ambiances a fait grimper la fréquentation de près de 30 % en cinq ans.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 27
    },
    options: [
      "L'interdiction totale des ordinateurs portables dans les salles.",
      "La suppression des livres imprimés au profit du tout-numérique.",
      "La variété d'espaces adaptés aussi bien au calme qu'au travail collaboratif.",
      "L'ouverture exclusive aux doctorants et aux enseignants-chercheurs."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "La chronique attribue la hausse de 30 % de fréquentation à la modularité et à la diversité d'ambiances (zones silencieuses, cabines visio, espaces conviviaux)."
  },
  {
    id: "b2-l-21",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Permanence de professeur",
    prompt: "Quelle conséquence aura l'absence justifiée de l'étudiante sur sa moyenne semestrielle ?",
    inlineAudio: {
      id: "aud-b2-21",
      title: "Discussion après un galop d'essai manqué",
      context: "Dialogue entre une étudiante et son chargé de TD",
      script: "Étudiante : Monsieur, j'ai déposé au secrétariat mon certificat d'hospitalisation pour le galop d'essai de lundi. Est-ce que je dois le repasser la semaine prochaine ? Chargé de TD : Non, nous n'organisons pas de session de rattrapage individuelle pour le contrôle continu intermédiaire. Comme votre absence est dûment justifiée, la note sera neutralisée : seule votre épreuve finale de janvier comptera pour l'évaluation du semestre.",
      turns: [
        {
          speaker: "A",
          speakerName: "Étudiante",
          text: "Monsieur, j'ai déposé au secrétariat mon certificat d'hospitalisation pour le galop d'essai de lundi. Est-ce que je dois le repasser la semaine prochaine ?"
        },
        {
          speaker: "B",
          speakerName: "Chargé de TD",
          text: "Non, nous n'organisons pas de session de rattrapage individuelle pour le contrôle continu intermédiaire. Comme votre absence est dûment justifiée, la note sera neutralisée : seule votre épreuve finale de janvier comptera pour l'évaluation du semestre."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 26
    },
    options: [
      "Elle recevra un zéro provisoire jusqu'à la session de juin.",
      "Elle devra rendre un devoir supplémentaire de dix pages.",
      "La note manquante sera neutralisée au profit de l'épreuve finale de janvier.",
      "Elle devra repasser le galop d'essai à l'oral la semaine suivante."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "L'absence étant justifiée, la note du galop d'essai est neutralisée et l'évaluation reposera uniquement sur l'examen final de janvier."
  },
  {
    id: "b2-l-22",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Annonce universitaire",
    prompt: "Quelle précaution le service informatique recommande-t-il aux étudiants ce week-end ?",
    inlineAudio: {
      id: "aud-b2-22",
      title: "Bulletin technique de la direction du numérique",
      context: "Message diffusé sur le portail vocal étudiant",
      script: "Attention : une opération de mise à jour sécuritaire rendra la plateforme pédagogique Moodle inaccessible ce samedi de 22 heures à dimanche 8 heures. Les boîtes de messagerie étudiantes resteront quant à elles fonctionnelles. Si vous devez déposer un devoir dont l'échéance tombe dimanche matin, nous vous invitons vivement à anticiper votre envoi dès samedi après-midi afin d'éviter tout blocage.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 25
    },
    options: [
      "De déposer leurs devoirs sur Moodle dès samedi après-midi.",
      "D'envoyer leurs devoirs par messagerie électronique dimanche à minuit.",
      "De changer immédiatement leur mot de passe avant vendredi soir.",
      "De ne pas consulter leur messagerie universitaire de tout le week-end."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Moodle étant indisponible de samedi 22 h à dimanche 8 h, le service conseille d'anticiper le dépôt des devoirs dès samedi après-midi."
  },
  {
    id: "b2-l-23",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Entretien de stage",
    prompt: "Que révèle la réponse de la candidate sur sa maîtrise du langage Python ?",
    inlineAudio: {
      id: "aud-b2-23",
      title: "Entretien technique pour un stage en analyse de données",
      context: "Dialogue entre un directeur technique et une étudiante en M2",
      script: "Directeur : Dans notre équipe cleantech, les scripts d'extraction tournent presque tous sous Python. Quel est votre niveau pratique sur ce langage ? Candidate : Je maîtrise très bien R et SQL, que j'ai utilisés pendant tout mon Master. Pour Python, j'ai suivi un module d'initiation et nettoyé des jeux de données simples, mais je n'ai pas encore déployé de scripts en production. Cela dit, la logique de programmation étant proche, je suis prête à monter en compétence très vite.",
      turns: [
        {
          speaker: "A",
          speakerName: "Directeur",
          text: "Dans notre équipe cleantech, les scripts d'extraction tournent presque tous sous Python. Quel est votre niveau pratique sur ce langage ?"
        },
        {
          speaker: "B",
          speakerName: "Candidate",
          text: "Je maîtrise très bien R et SQL, que j'ai utilisés pendant tout mon Master. Pour Python, j'ai suivi un module d'initiation et nettoyé des jeux de données simples, mais je n'ai pas encore déployé de scripts en production. Cela dit, la logique de programmation étant proche, je suis prête à monter en compétence très vite."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 29
    },
    options: [
      "Elle possède déjà une longue expérience de déploiement en production.",
      "Elle n'a jamais abordé la programmation durant son Master.",
      "Elle en possède des bases d'initiation, sans pratique encore en production.",
      "Elle préfère ne pas utiliser Python durant son stage."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "La candidate explique avec transparence qu'elle maîtrise R et SQL, mais qu'en Python elle n'a que des bases d'initiation et de nettoyage simple, sans déploiement en production."
  },
  {
    id: "b2-l-24",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Séminaire & méthodologie",
    prompt: "D'après ce cours de droit social, à partir de quelle durée un stage en France ouvre-t-il droit à une gratification obligatoire ?",
    inlineAudio: {
      id: "aud-b2-24",
      title: "Extrait de cours de droit du travail",
      context: "Cours magistral sur l'encadrement juridique des stages",
      script: "Rappel juridique indispensable avant vos recherches : un stagiaire n'est pas un salarié, on ne parle donc pas de salaire mais de gratification. En France, celle-ci devient strictement obligatoire dès que la durée du stage au sein d'un même organisme dépasse deux mois, consécutifs ou non, au cours d'une même année universitaire — soit plus de quarante-quatre jours de présence effective.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 25
    },
    options: [
      "Dès la première semaine de présence en entreprise.",
      "Uniquement pour les stages obligatoires de Master 2 durant six mois.",
      "Au-delà de deux mois de présence au cours d'une même année universitaire.",
      "Seulement lorsque l'entreprise compte plus de cinquante salariés."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "L'enseignant rappelle que la gratification est obligatoire dès que la durée dépasse deux mois (plus de 44 jours effectifs) dans un même organisme sur l'année universitaire."
  },
  {
    id: "b2-l-25",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Dialogue de scolarité",
    prompt: "Pourquoi l'étudiant ne pourra-t-il pas commencer son stage dès lundi prochain ?",
    inlineAudio: {
      id: "aud-b2-25",
      title: "Au bureau des conventions de stage",
      context: "Dialogue entre un étudiant et la gestionnaire des stages",
      script: "Étudiant : L'entreprise m'a dit que je pouvais démarrer lundi matin et que nous régulariserions la convention pendant la première semaine. Gestionnaire : Surtout pas ! En droit universitaire, aucune convention ne peut être signée rétroactivement. Tant que l'université, l'entreprise et vous-même n'avez pas apposé les trois signatures, vous n'êtes pas couvert en cas d'accident. Il faut compter cinq jours ouvrés de validation ; décalez votre entrée au lundi suivant.",
      turns: [
        {
          speaker: "A",
          speakerName: "Étudiant",
          text: "L'entreprise m'a dit que je pouvais démarrer lundi matin et que nous régulariserions la convention pendant la première semaine."
        },
        {
          speaker: "B",
          speakerName: "Gestionnaire",
          text: "Surtout pas ! En droit universitaire, aucune convention ne peut être signée rétroactivement. Tant que l'université, l'entreprise et vous-même n'avez pas apposé les trois signatures, vous n'êtes pas couvert en cas d'accident. Il faut compter cinq jours ouvrés de validation ; décalez votre entrée au lundi suivant."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 28
    },
    options: [
      "La convention tripartite doit obligatoirement être signée avant le début effectif du stage.",
      "L'entreprise a finalement annulé son offre de stage.",
      "Son assurance habitation ne couvre pas les déplacements professionnels.",
      "Son enseignant référent refuse la thématique du stage."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "La gestionnaire rappelle l'interdiction des signatures rétroactives et la nécessité des trois signatures avant le début du stage pour garantir la couverture accident."
  },
  {
    id: "b2-l-26",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Chronique académique",
    prompt: "Quelle réserve le chroniqueur formule-t-il malgré les bons résultats de l'alternance ?",
    inlineAudio: {
      id: "aud-b2-26",
      title: "Chronique économique — L'essor de l'alternance",
      context: "Journal économique sur l'insertion des jeunes diplômés",
      script: "Les chiffres de l'insertion professionnelle des apprentis de l'enseignement supérieur sont flatteurs : près de huit diplômés sur dix trouvent un emploi stable dans les six mois. Néanmoins, plusieurs économistes soulignent un angle mort : la sélection à l'entrée favorise souvent les étudiants disposant déjà d'un réseau professionnel, tandis que la charge de travail cumulée exige une grande autonomie qui peut fragiliser les profils moins préparés.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 27
    },
    options: [
      "Le dispositif profite davantage aux étudiants dotés d'un réseau et impose un rythme exigeant.",
      "Les entreprises refusent désormais de recruter des étudiants de Master.",
      "Les diplômés en alternance peinent à trouver un emploi stable.",
      "Les formations en alternance ne délivrent pas de diplôme reconnu par l'État."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Malgré un taux d'insertion élevé (8 sur 10), le chroniqueur pointe l'avantage donné à ceux qui possèdent un réseau et la difficulté de la double charge de travail."
  },
  {
    id: "b2-l-27",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Permanence de professeur",
    prompt: "Que recommande la directrice de recherche à propos des sources citées par Inès ?",
    inlineAudio: {
      id: "aud-b2-27",
      title: "Point d'étape sur un mémoire de Master 2",
      context: "Dialogue entre une étudiante et sa directrice de recherche",
      script: "Directrice : Inès, j'ai relu votre deuxième chapitre. L'argumentation progresse bien, mais vous vous appuyez encore trop sur des articles de presse généraliste pour étayer vos définitions économiques. Inès : Je pensais que cela rendait le propos plus actuel. Directrice : Pour illustrer un fait d'actualité, d'accord. Mais pour fonder vos concepts, il faut impérativement citer des revues scientifiques à comité de lecture et des rapports institutionnels.",
      turns: [
        {
          speaker: "A",
          speakerName: "Directrice",
          text: "Inès, j'ai relu votre deuxième chapitre. L'argumentation progresse bien, mais vous vous appuyez encore trop sur des articles de presse généraliste pour étayer vos définitions économiques."
        },
        {
          speaker: "B",
          speakerName: "Inès",
          text: "Je pensais que cela rendait le propos plus actuel."
        },
        {
          speaker: "A",
          speakerName: "Directrice",
          text: "Pour illustrer un fait d'actualité, d'accord. Mais pour fonder vos concepts, il faut impérativement citer des revues scientifiques à comité de lecture et des rapports institutionnels."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 28
    },
    options: [
      "D'appuyer ses concepts sur des revues scientifiques et des rapports institutionnels.",
      "De supprimer toute référence à l'actualité économique dans son mémoire.",
      "De traduire l'ensemble de sa bibliographie en anglais.",
      "De raccourcir son deuxième chapitre de moitié."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "La presse généraliste peut illustrer l'actualité, mais la directrice exige des revues à comité de lecture et des rapports institutionnels pour fonder les concepts."
  },
  {
    id: "b2-l-28",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Annonce universitaire",
    prompt: "Qui peut bénéficier d'une dispense d'assiduité aux travaux dirigés selon ce règlement ?",
    inlineAudio: {
      id: "aud-b2-28",
      title: "Réunion de rentrée — Modalités de contrôle des connaissances",
      context: "Explication du responsable de parcours",
      script: "Dans notre UFR, la présence aux travaux dirigés est obligatoire : au-delà de trois absences injustifiées, l'étudiant est déclaré défaillant. Une dispense d'assiduité — qui permet de basculer en contrôle terminal unique — peut toutefois être accordée sur justificatif aux étudiants salariés d'au moins dix heures par semaine, aux sportifs de haut niveau ainsi qu'aux étudiants chargés de famille.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 25
    },
    options: [
      "Tous les étudiants qui obtiennent plus de 14 sur 20 au premier semestre.",
      "Les étudiants justifiant d'un emploi d'au moins dix heures, d'un statut sportif de haut niveau ou de charges de famille.",
      "Uniquement les étudiants inscrits en formation à distance.",
      "Tout étudiant qui ne dépasse pas trois absences injustifiées."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "La dispense d'assiduité n'est délivrée que sur justificatif à des publics précis : salariés d'au moins 10 h/semaine, sportifs de haut niveau ou étudiants chargés de famille."
  },
  {
    id: "b2-l-29",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Vie étudiante",
    prompt: "De quelle partie de l'étude de cas Mehdi va-t-il finalement s'occuper ?",
    inlineAudio: {
      id: "aud-b2-29",
      title: "Réunion d'équipe pour un projet de marketing",
      context: "Dialogue entre trois étudiants préparant une soutenance",
      script: "Claire : On se répartit les trois axes du dossier : diagnostic concurrentiel, analyse financière et plan de communication. Mehdi, tu voulais les chiffres, non ? Mehdi : En fait, j'ai déjà fait le tableau financier pour un autre cours, je préférerais varier. Si personne ne veut du diagnostic concurrentiel, je le prends volontiers. Karim : Parfait, je prends les prévisions financières alors, et Claire se charge de la stratégie de communication. Claire : Ça marche pour moi !",
      turns: [
        {
          speaker: "A",
          speakerName: "Claire",
          text: "On se répartit les trois axes du dossier : diagnostic concurrentiel, analyse financière et plan de communication. Mehdi, tu voulais les chiffres, non ?"
        },
        {
          speaker: "B",
          speakerName: "Mehdi",
          text: "En fait, j'ai déjà fait le tableau financier pour un autre cours, je préférerais varier. Si personne ne veut du diagnostic concurrentiel, je le prends volontiers."
        },
        {
          speaker: "C",
          speakerName: "Karim",
          text: "Parfait, je prends les prévisions financières alors, et Claire se charge de la stratégie de communication."
        },
        {
          speaker: "A",
          speakerName: "Claire",
          text: "Ça marche pour moi !"
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 27
    },
    options: [
      "Des prévisions financières.",
      "Du diagnostic concurrentiel.",
      "De la stratégie de communication.",
      "De la mise en page finale uniquement."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Mehdi renonce à la partie financière (reprise par Karim) pour se charger du diagnostic concurrentiel, tandis que Claire assure la communication."
  },
  {
    id: "b2-l-30",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Entretien de stage",
    prompt: "Que demande le tuteur d'entreprise à la stagiaire avant leur réunion de jeudi ?",
    inlineAudio: {
      id: "aud-b2-30",
      title: "Message vocal d'un maître de stage",
      context: "Message laissé en vue du bilan de mi-stage",
      script: "Bonjour Sarah, c'est Julien. Je dois malheureusement déplacer notre point de mi-stage avec votre tutrice universitaire de demain après-midi à jeudi 10 heures, car j'ai une urgence client à Bordeaux. D'ici là, préparez une synthèse d'une page présentant vos trois principales réalisations et les compétences que vous souhaitez encore approfondir d'ici la fin du stage. Merci et à jeudi.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 25
    },
    options: [
      "D'annuler la venue de sa tutrice universitaire.",
      "De l'accompagner à Bordeaux pour rencontrer le client.",
      "De préparer une synthèse d'une page sur ses acquis et ses objectifs restants.",
      "De rédiger le rapport final complet avant jeudi 10 heures."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Julien reporte la réunion à jeudi 10 h et demande à Sarah une synthèse d'une page listant ses trois réalisations majeures et les compétences à approfondir."
  },
  {
    id: "b2-l-31",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Chronique académique",
    prompt: "Comment le chercheur définit-il le biais de confirmation dans ce podcast ?",
    inlineAudio: {
      id: "aud-b2-31",
      title: "Podcast universitaire — Esprit critique et données",
      context: "Extrait d'une émission de vulgarisation scientifique",
      script: "Même les analystes chevronnés n'échappent pas au biais de confirmation. Il ne s'agit pas de falsifier volontairement des résultats, mais d'une tendance cognitive inconsciente à retenir les indicateurs qui confortent notre hypothèse initiale tout en minimisant les signaux contradictoires. C'est pourquoi, en économie expérimentale, on encourage désormais le pré-enregistrement des protocoles avant toute collecte de données.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 26
    },
    options: [
      "La manipulation délibérée de statistiques pour plaire à un commanditaire.",
      "L'erreur de calcul due à un échantillon trop important.",
      "Le refus d'utiliser des logiciels informatiques lors d'une enquête.",
      "La propension inconsciente à privilégier les éléments qui valident son idée de départ."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Le chercheur précise qu'il ne s'agit pas de falsification volontaire, mais d'une tendance inconsciente à retenir ce qui conforte l'hypothèse initiale."
  },
  {
    id: "b2-l-32",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Dialogue de scolarité",
    prompt: "Quelle démarche l'étudiant doit-il accomplir pour bénéficier d'un tiers-temps aux examens ?",
    inlineAudio: {
      id: "aud-b2-32",
      title: "Entretien avec la référente handicap du campus",
      context: "Dialogue sur les aménagements d'épreuves",
      script: "Étudiant : J'avais un tiers-temps au lycée pour ma dyslexie. Est-ce que ce droit est reconduit automatiquement à l'université ? Référente : Non, le dossier scolaire ne suffit pas. Vous devez prendre rendez-vous avec le médecin du service de santé universitaire, qui rédigera un avis officiel. Ensuite, notre cellule transmettra la décision à votre UFR. Faites-le au plus tard un mois avant les partiels pour que les salles soient réservées à temps.",
      turns: [
        {
          speaker: "A",
          speakerName: "Étudiant",
          text: "J'avais un tiers-temps au lycée pour ma dyslexie. Est-ce que ce droit est reconduit automatiquement à l'université ?"
        },
        {
          speaker: "B",
          speakerName: "Référente",
          text: "Non, le dossier scolaire ne suffit pas. Vous devez prendre rendez-vous avec le médecin du service de santé universitaire, qui rédigera un avis officiel. Ensuite, notre cellule transmettra la décision à votre UFR. Faites-le au plus tard un mois avant les partiels pour que les salles soient réservées à temps."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 27
    },
    options: [
      "Remettre simplement son ancien dossier du lycée à ses professeurs.",
      "Consulter le médecin du service de santé universitaire au moins un mois avant les épreuves.",
      "Payer une inscription spécifique auprès de son UFR la veille des examens.",
      "Attendre le second semestre pour demander un aménagement."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Le droit du lycée n'est pas reconduit automatiquement : il faut consulter le médecin universitaire au plus tard un mois avant les partiels."
  },
  {
    id: "b2-l-33",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Entretien de stage",
    prompt: "Quelle activité complémentaire la directrice d'école doctorale propose-t-elle au candidat ?",
    inlineAudio: {
      id: "aud-b2-33",
      title: "Audition pour un contrat doctoral",
      context: "Échange entre la directrice d'un laboratoire et un candidat",
      script: "Directrice : Le contrat doctoral finance votre thèse pendant trois ans à temps plein. Souhaiteriez-vous également postuler pour une mission d'enseignement de soixante-quatre heures par an en Licence ? Candidat : Oui, cela m'intéresse beaucoup, car j'envisage une carrière de maître de conférences. Directrice : Très bien. C'est rémunéré en complément et très valorisé lors des concours de recrutement, même si cela exige une bonne organisation dès la première année.",
      turns: [
        {
          speaker: "A",
          speakerName: "Directrice",
          text: "Le contrat doctoral finance votre thèse pendant trois ans à temps plein. Souhaiteriez-vous également postuler pour une mission d'enseignement de soixante-quatre heures par an en Licence ?"
        },
        {
          speaker: "B",
          speakerName: "Candidat",
          text: "Oui, cela m'intéresse beaucoup, car j'envisage une carrière de maître de conférences."
        },
        {
          speaker: "A",
          speakerName: "Directrice",
          text: "Très bien. C'est rémunéré en complément et très valorisé lors des concours de recrutement, même si cela exige une bonne organisation dès la première année."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 27
    },
    options: [
      "Un séjour obligatoire de deux ans dans un laboratoire étranger.",
      "Un poste administratif à mi-temps au secrétariat de la faculté.",
      "La direction immédiate d'un séminaire de Master 2 bénévole.",
      "Une mission d'enseignement rémunérée de 64 heures par an en Licence."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "La directrice lui propose une mission d'enseignement complémentaire et rémunérée de 64 heures par an en Licence."
  },
  {
    id: "b2-l-34",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Bibliothèque & ressources",
    prompt: "Quel bénéfice concret la formatrice met-elle en avant pour inciter les étudiants à utiliser Zotero ?",
    inlineAudio: {
      id: "aud-b2-34",
      title: "Présentation de l'atelier bibliographique",
      context: "Annonce d'une conservatrice de bibliothèque devant des étudiants de Master",
      script: "Chaque année, des dizaines d'étudiants perdent des nuits entières à mettre en forme manuellement leurs notes de bas de page la veille du rendu de mémoire. Notre atelier Zotero de vendredi vous apprendra en deux heures à collecter vos références en un clic et à générer automatiquement une bibliographie conforme aux normes exigées par votre département. L'inscription est gratuite, mais limitée à vingt postes informatiques.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 26
    },
    options: [
      "Automatiser la mise en forme des références selon les normes du département.",
      "Traduire automatiquement les articles scientifiques en français.",
      "Détecter les fautes d'orthographe dans un mémoire de Master.",
      "Accéder gratuitement à des ouvrages payants sans carte de bibliothèque."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "La formatrice insiste sur le gain de temps grâce à la collecte en un clic et à la génération automatique d'une bibliographie aux normes du département."
  },
  {
    id: "b2-l-35",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Vie étudiante",
    prompt: "Pourquoi le dossier de subvention de l'association étudiante risque-t-il d'être ajourné ?",
    inlineAudio: {
      id: "aud-b2-35",
      title: "Rendez-vous au bureau de la vie étudiante",
      context: "Dialogue entre le trésorier d'une association et la responsable FSDIE",
      script: "Trésorier : Nous demandons 1 500 euros au titre du fonds d'initiatives étudiantes pour notre festival de courts-métrages. Responsable : Le projet culturel est très convaincant et ouvert à tout le campus. En revanche, votre budget prévisionnel ne mentionne aucun autre partenaire ni aucun autofinancement. Or la commission finance au maximum 70 % d'un projet ; il vous faut donc présenter des recettes complémentaires avant le passage en jury.",
      turns: [
        {
          speaker: "A",
          speakerName: "Trésorier",
          text: "Nous demandons 1 500 euros au titre du fonds d'initiatives étudiantes pour notre festival de courts-métrages."
        },
        {
          speaker: "B",
          speakerName: "Responsable",
          text: "Le projet culturel est très convaincant et ouvert à tout le campus. En revanche, votre budget prévisionnel ne mentionne aucun autre partenaire ni aucun autofinancement. Or la commission finance au maximum 70 % d'un projet ; il vous faut donc présenter des recettes complémentaires avant le passage en jury."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 27
    },
    options: [
      "Le projet n'est pas ouvert à l'ensemble des étudiants du campus.",
      "Le budget ne prévoit aucune source de financement complémentaire au FSDIE.",
      "La somme demandée dépasse le plafond absolu de 1 000 euros.",
      "L'association n'a pas encore réservé de salle de projection."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "La commission ne pouvant couvrir que 70 % maximum d'un projet, le budget doit obligatoirement intégrer de l'autofinancement ou d'autres partenaires."
  },
  {
    id: "b2-l-36",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Séminaire & méthodologie",
    prompt: "Quelle évolution des examens l'intervenant préconise-t-il face aux outils d'intelligence artificielle générative ?",
    inlineAudio: {
      id: "aud-b2-36",
      title: "Conférence d'ouverture sur la pédagogie universitaire",
      context: "Intervention d'un vice-président chargé de la formation",
      script: "Tenter d'interdire purement et simplement l'intelligence artificielle dans les travaux rendus à la maison est une bataille perdue d'avance, d'autant que les logiciels détecteurs restent peu fiables. Plutôt que de tout miser sur des devoirs standardisés à domicile, les universités doivent réhabiliter les soutenances orales, les études de cas en temps limité et l'analyse critique de sources primaires où l'étudiant défend son propre raisonnement.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 27
    },
    options: [
      "Généraliser les logiciels de détection automatique pour sanctionner les étudiants.",
      "Supprimer définitivement tous les travaux écrits à l'université.",
      "Privilégier les soutenances orales, les études de cas en temps limité et l'analyse critique.",
      "Remplacer les enseignants par des correcteurs automatisés."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "L'intervenant juge l'interdiction et les détecteurs inefficaces ; il recommande plutôt de renforcer les oraux, les études de cas encadrées et l'analyse critique."
  },

  // ===================== C1 (16 questions) =====================
  {
    id: "b2-l-37",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Implicite & pragmatique",
    prompt: "Que reproche implicitement le professeur au plan détaillé soumis par l'étudiante ?",
    inlineAudio: {
      id: "aud-b2-37",
      title: "Entretien d'encadrement en Master 2",
      context: "Dialogue entre un professeur et une étudiante préparant son mémoire",
      script: "Professeur : J'ai examiné votre plan détaillé avec attention, Camille. On sent un vrai travail de compilation : vous passez en revue tous les dispositifs publics d'aide aux start-up depuis vingt ans, sans omettre une seule loi. Camille : Vous pensez donc que je peux entamer la rédaction ? Professeur : Pas tout à fait. Un mémoire de recherche ne saurait se réduire à un catalogue chronologique, aussi exhaustif soit-il. Il me manque encore le fil conducteur critique qui met en tension vos deux parties.",
      turns: [
        {
          speaker: "A",
          speakerName: "Professeur",
          text: "J'ai examiné votre plan détaillé avec attention, Camille. On sent un vrai travail de compilation : vous passez en revue tous les dispositifs publics d'aide aux start-up depuis vingt ans, sans omettre une seule loi."
        },
        {
          speaker: "B",
          speakerName: "Camille",
          text: "Vous pensez donc que je peux entamer la rédaction ?"
        },
        {
          speaker: "A",
          speakerName: "Professeur",
          text: "Pas tout à fait. Un mémoire de recherche ne saurait se réduire à un catalogue chronologique, aussi exhaustif soit-il. Il me manque encore le fil conducteur critique qui met en tension vos deux parties."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 30
    },
    options: [
      "D'avoir oublié plusieurs textes législatifs majeurs.",
      "D'avoir déjà rédigé trop de pages sans son accord.",
      "De rester trop descriptif et de manquer d'une véritable problématique analytique.",
      "De défendre une thèse trop polémique sur les start-up."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Tout en reconnaissant l'exhaustivité du recensement, le professeur souligne qu'un « catalogue chronologique » sans « fil conducteur critique » reste descriptif et insuffisamment problématisé."
  },
  {
    id: "b2-l-38",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Séminaire & méthodologie",
    prompt: "Sur quel point précis les deux intervenants s'opposent-ils dans ce débat de séminaire ?",
    inlineAudio: {
      id: "aud-b2-38",
      title: "Débat en séminaire d'économie du travail",
      context: "Échange entre deux chercheurs sur le travail hybride",
      script: "Chercheuse : Les études empiriques montrent clairement que deux jours de télétravail par semaine n'entament pas la productivité individuelle sur les tâches autonomes, et réduisent même le taux de démission. Chercheur : Sur les tâches individuelles à court terme, je vous l'accorde volontiers. Mon inquiétude porte ailleurs : les échanges informels entre équipes différentes s'étiolent, ce qui ralentit la transmission des savoirs tacites aux recrues juniors et, à terme, l'innovation.",
      turns: [
        {
          speaker: "A",
          speakerName: "Chercheuse",
          text: "Les études empiriques montrent clairement que deux jours de télétravail par semaine n'entament pas la productivité individuelle sur les tâches autonomes, et réduisent même le taux de démission."
        },
        {
          speaker: "B",
          speakerName: "Chercheur",
          text: "Sur les tâches individuelles à court terme, je vous l'accorde volontiers. Mon inquiétude porte ailleurs : les échanges informels entre équipes différentes s'étiolent, ce qui ralentit la transmission des savoirs tacites aux recrues juniors et, à terme, l'innovation."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 30
    },
    options: [
      "L'augmentation du taux de démission dans les entreprises hybrides.",
      "La baisse immédiate de la productivité individuelle lors des tâches autonomes.",
      "Les effets à long terme du télétravail sur la coopération informelle et l'innovation.",
      "L'opportunité de supprimer totalement le travail à distance."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Le chercheur concède les gains individuels à court terme, mais soulève un risque sur les échanges informels, la formation des juniors et l'innovation à long terme."
  },
  {
    id: "b2-l-39",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Chronique académique",
    prompt: "Selon cette chronique, quel mécanisme éditorial alimente la « crise de reproductibilité » en sciences ?",
    inlineAudio: {
      id: "aud-b2-39",
      title: "Chronique scientifique — Reproduire pour prouver",
      context: "Extrait d'une émission radiophonique sur la recherche",
      script: "Depuis une dizaine d'années, la communauté scientifique s'alarme de la difficulté à reproduire certaines expériences pourtant publiées dans des revues prestigieuses. En cause, bien moins la fraude caractérisée qu'un biais de publication structurel : les revues privilégient massivement les découvertes spectaculaires et positives, laissant dans les tiroirs les études aux résultats nuls ou les simples réplications, pourtant indispensables à la solidité du savoir.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 28
    },
    options: [
      "La multiplication des fraudes financières au sein des laboratoires publics.",
      "La préférence des revues pour les résultats spectaculaires au détriment des études négatives ou de réplication.",
      "Le manque d'ordinateurs suffisamment puissants pour vérifier les calculs.",
      "Le refus des universités de publier des travaux en langue anglaise."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "La chronique met l'accent sur un biais de publication structurel : les revues favorisent les résultats spectaculaires et négligent les résultats nuls et les réplications."
  },
  {
    id: "b2-l-40",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Entretien de stage",
    prompt: "Comment le candidat justifie-t-il son changement d'orientation vers les politiques publiques ?",
    inlineAudio: {
      id: "aud-b2-40",
      title: "Oral d'admission en Master Affaires publiques",
      context: "Dialogue entre un membre du jury et un candidat issu d'école d'ingénieurs",
      script: "Jury : Votre parcours d'ingénieur agronome est très technique. Pourquoi bifurquer maintenant vers un Master d'affaires publiques plutôt que de poursuivre en recherche agronomique ? Candidat : Justement, lors de mon stage sur la gestion de l'eau en bassin versant, j'ai constaté que les solutions techniques existaient déjà. Le véritable goulet d'étranglement résidait dans l'arbitrage réglementaire et l'acceptabilité territoriale. Je ne renie pas ma formation initiale ; je veux acquérir la boîte à outils institutionnelle qui permet de traduire la science en décision publique.",
      turns: [
        {
          speaker: "A",
          speakerName: "Jury",
          text: "Votre parcours d'ingénieur agronome est très technique. Pourquoi bifurquer maintenant vers un Master d'affaires publiques plutôt que de poursuivre en recherche agronomique ?"
        },
        {
          speaker: "B",
          speakerName: "Candidat",
          text: "Justement, lors de mon stage sur la gestion de l'eau en bassin versant, j'ai constaté que les solutions techniques existaient déjà. Le véritable goulet d'étranglement résidait dans l'arbitrage réglementaire et l'acceptabilité territoriale. Je ne renie pas ma formation initiale ; je veux acquérir la boîte à outils institutionnelle qui permet de traduire la science en décision publique."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 32
    },
    options: [
      "Il estime que la recherche agronomique n'a pas encore trouvé de solutions techniques.",
      "Il souhaite abandonner définitivement les thématiques environnementales.",
      "Il a constaté que les obstacles principaux sont réglementaires et politiques plutôt que techniques.",
      "Il juge les débouchés d'ingénieur agronome trop peu rémunérateurs."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Le candidat explique que les solutions techniques existent déjà mais achoppent sur la réglementation et l'acceptabilité territoriale ; il veut donc relier science et décision publique."
  },
  {
    id: "b2-l-41",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Annonce universitaire",
    prompt: "Quel est l'objectif principal de la création des plateformes techniques mutualisées évoquée par la présidente ?",
    inlineAudio: {
      id: "aud-b2-41",
      title: "Discours de rentrée de la présidente d'université",
      context: "Intervention devant le conseil académique",
      script: "Face au renchérissement continu des équipements de pointe en imagerie et en calcul intensif, il n'est plus soutenable que chaque unité de recherche acquière et entretienne isolément son propre parc d'instruments. Notre schéma pluriannuel vise donc à regrouper ces investissements au sein de trois plateformes mutualisées, accessibles sur réservation à l'ensemble des laboratoires du site, ce qui libérera des crédits pour le recrutement de personnels d'appui.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 28
    },
    options: [
      "Réduire le nombre total de laboratoires de recherche sur le campus.",
      "Rationaliser les coûts d'équipements lourds afin de dégager des moyens pour des personnels d'appui.",
      "Externaliser la totalité des calculs scientifiques vers des entreprises privées.",
      "Réserver l'accès aux instruments de pointe aux seuls doctorants de troisième année."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Mutualiser les équipements coûteux évite les doublons entre unités et permet de redéployer les crédits économisés vers le recrutement de personnels d'appui."
  },
  {
    id: "b2-l-42",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Implicite & pragmatique",
    prompt: "Que pensent réellement les deux chercheurs de la prestation du conférencier ?",
    inlineAudio: {
      id: "aud-b2-42",
      title: "À la sortie d'une conférence plénière",
      context: "Échange informel entre deux universitaires",
      script: "Sophie : Eh bien, on ne peut pas dire que notre invité manque d'aisance oratoire ! Marc : Certes, ses formules faisaient mouche et son diaporama était irréprochable. Cela dit, j'ai trouvé fascinant l'art avec lequel il a répondu pendant dix minutes à la question de Paul sur ses données de panel... sans jamais mentionner sa marge d'erreur ni son taux de non-réponse. Sophie : Oui, c'était presque de la haute voltige diplomatique.",
      turns: [
        {
          speaker: "A",
          speakerName: "Sophie",
          text: "Eh bien, on ne peut pas dire que notre invité manque d'aisance oratoire !"
        },
        {
          speaker: "B",
          speakerName: "Marc",
          text: "Certes, ses formules faisaient mouche et son diaporama était irréprochable. Cela dit, j'ai trouvé fascinant l'art avec lequel il a répondu pendant dix minutes à la question de Paul sur ses données de panel... sans jamais mentionner sa marge d'erreur ni son taux de non-réponse."
        },
        {
          speaker: "A",
          speakerName: "Sophie",
          text: "Oui, c'était presque de la haute voltige diplomatique."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 29
    },
    options: [
      "Ils admirent la rigueur méthodologique de ses réponses aux questions.",
      "Ils estiment qu'il a brillamment esquivé les questions de fond sur sa méthodologie.",
      "Ils déplorent que son diaporama ait été confus et mal préparé.",
      "Ils regrettent que Paul ait posé une question hors sujet."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Sous couvert d'ironie (« art avec lequel il a répondu », « haute voltige diplomatique »), ils critiquent le fait que le conférencier ait éludé les questions méthodologiques précises."
  },
  {
    id: "b2-l-43",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Chronique académique",
    prompt: "Que démontre le paradoxe de Jevons évoqué dans cette chronique sur la sobriété numérique ?",
    inlineAudio: {
      id: "aud-b2-43",
      title: "Chronique transition écologique — L'effet rebond",
      context: "Extrait d'une émission sur l'économie de l'énergie",
      script: "On imagine spontanément que rendre nos serveurs universitaires deux fois plus sobres en énergie réduira mécaniquement la facture électrique de moitié. Or les économistes rappellent volontiers le paradoxe formulé dès le dix-neuvième siècle par William Stanley Jevons : lorsque l'efficacité énergétique d'une technologie progresse et en abaisse le coût d'usage, la demande tend à exploser — davantage de stockage, davantage de modèles entraînés — annulant parfois l'économie initialement escomptée.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 30
    },
    options: [
      "Les serveurs modernes consomment systématiquement plus d'électricité que les anciens à tâche égale.",
      "Les progrès d'efficacité énergétique peuvent stimuler les usages au point d'annuler les économies prévues.",
      "La baisse des coûts énergétiques décourage les universités d'investir dans le numérique.",
      "La sobriété technologique suffit à elle seule à diviser par deux les émissions globales."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Le paradoxe de Jevons (effet rebond) montre que l'amélioration de l'efficacité réduit le coût d'usage et provoque une hausse de la demande qui peut compenser les gains attendus."
  },
  {
    id: "b2-l-44",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Entretien de stage",
    prompt: "Que laisse entendre l'associée du cabinet d'avocats au sujet d'une éventuelle collaboration après le stage ?",
    inlineAudio: {
      id: "aud-b2-44",
      title: "Entretien final en cabinet de droit des affaires",
      context: "Dialogue entre une avocate associée et un élève-avocat",
      script: "Candidat : Ce stage final s'inscrit-il dans une perspective de pré-embauche au sein du département fusions-acquisitions ? Associée : Nous ne faisons jamais de promesse automatique avant d'avoir vu le stagiaire à l'œuvre sur des dossiers sous pression. Cela étant, deux de nos trois derniers collaborateurs ont commencé précisément à ce poste. Si votre autonomie rédactionnelle confirme l'excellente impression de votre dossier, une proposition aura toute sa place à l'issue des six mois.",
      turns: [
        {
          speaker: "A",
          speakerName: "Candidat",
          text: "Ce stage final s'inscrit-il dans une perspective de pré-embauche au sein du département fusions-acquisitions ?"
        },
        {
          speaker: "B",
          speakerName: "Associée",
          text: "Nous ne faisons jamais de promesse automatique avant d'avoir vu le stagiaire à l'œuvre sur des dossiers sous pression. Cela étant, deux de nos trois derniers collaborateurs ont commencé précisément à ce poste. Si votre autonomie rédactionnelle confirme l'excellente impression de votre dossier, une proposition aura toute sa place à l'issue des six mois."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 30
    },
    options: [
      "Le poste est garanti d'office dès la signature de la convention de stage.",
      "Une embauche est réaliste mais subordonnée aux performances démontrées pendant le stage.",
      "Le cabinet ne recrute jamais ses anciens stagiaires comme collaborateurs.",
      "Le candidat devra impérativement changer de spécialité pour rester au cabinet."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "L'associée refuse toute promesse automatique, mais l'exemple des anciens stagiaires recrutés montre que l'embauche reste ouverte si le candidat fait ses preuves."
  },
  {
    id: "b2-l-45",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Séminaire & méthodologie",
    prompt: "Quelle limite majeure l'urbaniste identifie-t-il au modèle de la « ville du quart d'heure » ?",
    inlineAudio: {
      id: "aud-b2-45",
      title: "Extrait d'un colloque d'aménagement du territoire",
      context: "Communication d'un chercheur en urbanisme",
      script: "Séduisant dans les centres métropolitains denses déjà bien dotés en commerces et en services publics, le concept de « ville du quart d'heure » révèle vite ses limites dès que l'on s'éloigne vers les couronnes périurbaines. Sans rééquilibrage massif des implantations d'emplois et sans refonte des transports collectifs de banlieue à banlieue, vouloir appliquer uniformément cette grille risque d'accentuer le sentiment de relégation des ménages contraints à la voiture individuelle.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 30
    },
    options: [
      "Il est inapplicable dans les centres-villes historiques très denses.",
      "Il repose uniquement sur le développement des voitures électriques.",
      "Il impose la suppression immédiate des commerces de proximité.",
      "Il se heurte aux réalités des zones périurbaines peu denses et dépendantes de la voiture."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Le chercheur explique que le concept fonctionne en centre dense mais risque, sans rééquilibrage des emplois et des transports, d'accentuer la relégation en couronne périurbaine."
  },
  {
    id: "b2-l-46",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Permanence de professeur",
    prompt: "Quelle est la décision du comité de rédaction concernant l'article soumis par le doctorant ?",
    inlineAudio: {
      id: "aud-b2-46",
      title: "Message vocal de la rédactrice en chef d'une revue scientifique",
      context: "Retour d'évaluation par les pairs sur un manuscrit",
      script: "Bonjour monsieur Lefèvre, ici Hélène Vasseur, pour la Revue d'études européennes. Les deux évaluateurs anonymes ont salué l'originalité de votre corpus d'archives. Toutefois, ils estiment que votre cadrage théorique doit être consolidé et que votre troisième section comporte des raccourcis discutables. Nous ne rejetons donc pas votre manuscrit : nous vous invitons à nous soumettre une version substantiellement remaniée sous huit semaines, qui fera l'objet d'une nouvelle lecture.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 30
    },
    options: [
      "L'article est accepté en l'état pour le prochain numéro.",
      "L'article pourra être réexaminé après une révision approfondie dans un délai de huit semaines.",
      "L'article est définitivement rejeté pour insuffisance d'archives.",
      "La revue demande au doctorant de réduire son article à une simple note de lecture."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Il s'agit d'une demande de révision majeure : l'article n'est pas rejeté, mais sa publication dépend d'une version remaniée à soumettre sous huit semaines pour réévaluation."
  },
  {
    id: "b2-l-47",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Dialogue de scolarité",
    prompt: "Que redoute le membre du conseil (intervenant B) si la capacité d'accueil du Master est réduite ?",
    inlineAudio: {
      id: "aud-b2-47",
      title: "Débat en commission de formation universitaire",
      context: "Échange entre deux enseignants-chercheurs sur la sélection en Master 1",
      script: "Intervenant A : Si nous ramenons la promotion de quatre-vingts à cinquante étudiants, nous pourrons assurer un suivi individualisé des mémoires et améliorer nettement le taux d'insertion professionnelle. Intervenant B : Je partage l'objectif qualitatif, mais soyons lucides : en durcissant le filtre uniquement sur les moyennes de Licence, nous risquons d'écarter des étudiants brillants qui ont travaillé à côté de leurs études pour se financer, et d'appauvrir la diversité sociale de notre filière.",
      turns: [
        {
          speaker: "A",
          speakerName: "Intervenant A",
          text: "Si nous ramenons la promotion de quatre-vingts à cinquante étudiants, nous pourrons assurer un suivi individualisé des mémoires et améliorer nettement le taux d'insertion professionnelle."
        },
        {
          speaker: "B",
          speakerName: "Intervenant B",
          text: "Je partage l'objectif qualitatif, mais soyons lucides : en durcissant le filtre uniquement sur les moyennes de Licence, nous risquons d'écarter des étudiants brillants qui ont travaillé à côté de leurs études pour se financer, et d'appauvrir la diversité sociale de notre filière."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 31
    },
    options: [
      "Une baisse de la qualité de l'encadrement des mémoires.",
      "Un manque de candidatures pour remplir les cinquante places.",
      "Une surcharge administrative pour les enseignants-chercheurs.",
      "Une diminution de la diversité sociale en pénalisant les étudiants salariés."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "L'intervenant B craint qu'une sélection fondée uniquement sur les notes ne pénalise les étudiants salariés et ne réduise la mixité sociale de la promotion."
  },
  {
    id: "b2-l-48",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Séminaire & méthodologie",
    prompt: "Comment le professeur distingue-t-il croissance extensive et croissance intensive ?",
    inlineAudio: {
      id: "aud-b2-48",
      title: "Cours d'histoire économique contemporaine",
      context: "Explication théorique en amphithéâtre de Licence 3",
      script: "Ne confondez jamais les deux moteurs de l'expansion économique. La croissance extensive résulte de l'augmentation quantitative des facteurs de production : davantage de main-d'œuvre, davantage d'usines ou de terres cultivées. À l'inverse, la croissance intensive repose sur les gains de productivité globale — innovations organisationnelles, progrès technique, montée en qualification — qui permettent de produire davantage de valeur avec une même quantité de ressources mobilisées.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 29
    },
    options: [
      "La croissance extensive dépend des exportations, tandis que la croissance intensive repose sur le marché intérieur.",
      "La croissance extensive accroît le volume des facteurs utilisés, alors que la croissance intensive tient aux gains de productivité.",
      "La croissance intensive ne concerne que le secteur agricole et industriel.",
      "La croissance extensive est impossible sans innovation technologique majeure."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "L'extensive vient de l'augmentation quantitative des facteurs (travail, capital), tandis que l'intensive provient de la productivité globale à ressources constantes."
  },
  {
    id: "b2-l-49",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Permanence de professeur",
    prompt: "Quel conseil réaliste le directeur de laboratoire donne-t-il à l'étudiante qui envisage une thèse ?",
    inlineAudio: {
      id: "aud-b2-49",
      title: "Entretien d'orientation vers le doctorat",
      context: "Dialogue entre une étudiante de M2 et un directeur de laboratoire",
      script: "Étudiante : J'aimerais faire une thèse en sciences cognitives, mais je m'inquiète du faible nombre de postes permanents à l'université. Directeur : Votre lucidité vous honore : les postes titulaires dans l'enseignement supérieur sont effectivement très disputés. Toutefois, le doctorat n'est plus une voie à sens unique vers l'académie. Si vous vous engagez, construisez dès la deuxième année un double profil — valorisation de données, gestion de projet ou convention CIFRE en entreprise — pour garder toutes les portes ouvertes.",
      turns: [
        {
          speaker: "A",
          speakerName: "Étudiante",
          text: "J'aimerais faire une thèse en sciences cognitives, mais je m'inquiète du faible nombre de postes permanents à l'université."
        },
        {
          speaker: "B",
          speakerName: "Directeur",
          text: "Votre lucidité vous honore : les postes titulaires dans l'enseignement supérieur sont effectivement très disputés. Toutefois, le doctorat n'est plus une voie à sens unique vers l'académie. Si vous vous engagez, construisez dès la deuxième année un double profil — valorisation de données, gestion de projet ou convention CIFRE en entreprise — pour garder toutes les portes ouvertes."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 32
    },
    options: [
      "De développer parallèlement des compétences transférables au secteur privé dès la deuxième année.",
      "De se concentrer exclusivement sur la publication d'articles théoriques pendant trois ans.",
      "De renoncer au doctorat en raison de la pénurie de postes universitaires.",
      "D'attendre d'avoir obtenu un poste titulaire avant de s'inscrire en thèse."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Tout en confirmant la rareté des postes académiques, le directeur conseille de bâtir un double profil valorisable hors université (données, gestion de projet, CIFRE)."
  },
  {
    id: "b2-l-50",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Chronique académique",
    prompt: "Quel paradoxe financier de l'édition scientifique la chronique dénonce-t-elle ?",
    inlineAudio: {
      id: "aud-b2-50",
      title: "Chronique médias & savoir — Les coulisses de la science ouverte",
      context: "Analyse du modèle économique des revues scientifiques",
      script: "Le circuit traditionnel de l'édition scientifique suscite un débat de plus en plus vif. Des chercheurs rémunérés sur fonds publics rédigent des articles et évaluent gratuitement ceux de leurs pairs, avant de céder leurs droits à de grands groupes éditoriaux qui revendent ensuite des abonnements très coûteux aux bibliothèques universitaires. Même le basculement vers l'accès ouvert ne règle pas tout lorsque certains éditeurs facturent désormais aux laboratoires plusieurs milliers d'euros par article publié.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 31
    },
    options: [
      "Les chercheurs exigent des droits d'auteur excessifs pour évaluer leurs pairs.",
      "L'accès ouvert a fait disparaître l'évaluation par les pairs.",
      "Les bibliothèques universitaires refusent de diffuser des articles gratuits.",
      "Les institutions publiques financent la recherche puis paient à nouveau fort cher pour la lire ou la publier en accès ouvert."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "La chronique souligne que les fonds publics paient la recherche et son évaluation, puis doivent encore régler soit de lourds abonnements, soit des frais de publication en accès ouvert."
  },
  {
    id: "b2-l-51",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Dialogue de scolarité",
    prompt: "Quelle condition précise conditionne le maintien de la bourse d'excellence en deuxième année de Master ?",
    inlineAudio: {
      id: "aud-b2-51",
      title: "Information sur une bourse de fondation universitaire",
      context: "Dialogue entre un étudiant lauréat et la responsable des bourses",
      script: "Étudiant : Ma bourse de la fondation couvre bien les deux années de Master, n'est-ce pas ? Responsable : Oui, elle est attribuée pour vingt-quatre mois en principe. Attention toutefois à la clause de reconduction figurant à l'article 4 de votre contrat : le renouvellement en M2 n'est pas automatique. Il suppose de valider le M1 en première session, sans recourir aux rattrapages, et d'obtenir une moyenne générale d'au moins 14 sur 20.",
      turns: [
        {
          speaker: "A",
          speakerName: "Étudiant",
          text: "Ma bourse de la fondation couvre bien les deux années de Master, n'est-ce pas ?"
        },
        {
          speaker: "B",
          speakerName: "Responsable",
          text: "Oui, elle est attribuée pour vingt-quatre mois en principe. Attention toutefois à la clause de reconduction figurant à l'article 4 de votre contrat : le renouvellement en M2 n'est pas automatique. Il suppose de valider le M1 en première session, sans recourir aux rattrapages, et d'obtenir une moyenne générale d'au moins 14 sur 20."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 29
    },
    options: [
      "Effectuer obligatoirement un stage non rémunéré à l'étranger.",
      "Valider le M1 dès la première session avec au moins 14 sur 20 de moyenne.",
      "Rembourser la première année en cas de changement d'option.",
      "Justifier d'une baisse des revenus familiaux entre le M1 et le M2."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "La reconduction en M2 exige deux conditions cumulatives : valider le M1 en première session (sans rattrapage) et atteindre au moins 14/20."
  },
  {
    id: "b2-l-52",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Séminaire & méthodologie",
    prompt: "Quelle distinction conceptuelle le conférencier établit-il à propos des concours sélectifs ?",
    inlineAudio: {
      id: "aud-b2-52",
      title: "Séminaire de philosophie politique et éducation",
      context: "Intervention sur la méritocratie dans l'enseignement supérieur",
      script: "L'anonymat des copies garantit certes une égalité formelle des chances : chaque candidat est jugé sur sa seule prestation le jour de l'épreuve. Cependant, confondre cette égalité procédurale avec une véritable équité substantielle relève d'une illusion optique, dès lors que l'accès à l'information sur les filières, à la préparation culturelle familiale et aux conditions matérielles de révision demeure profondément asymétrique en amont du concours.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 29
    },
    options: [
      "L'égalité procédurale le jour de l'épreuve ne suffit pas à compenser les inégalités sociales en amont.",
      "L'anonymat des copies est inutile et devrait être supprimé des concours.",
      "L'équité substantielle consiste à attribuer la même note à tous les candidats.",
      "Les conditions matérielles de révision n'ont qu'une influence marginale sur la réussite."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Le conférencier oppose égalité formelle (règles identiques le jour J) et équité substantielle, compromise par les asymétries culturelles et matérielles préalables."
  },

  // ===================== C2 (8 questions) =====================
  {
    id: "b2-l-53",
    type: "mcq",
    level: "C2",
    skill: "listening",
    topicTag: "Chronique académique",
    prompt: "Quelle critique de fond cette chronique adresse-t-elle aux classements internationaux des universités ?",
    inlineAudio: {
      id: "aud-b2-53",
      title: "Chronique épistémologique — La tyrannie des palmarès",
      context: "Éditorial radiophonique sur la gouvernance universitaire",
      script: "Chaque été, la publication des grands palmarès internationaux provoque son lot de commentaires alarmistes ou triomphalistes. Ce qui frappe pourtant, à l'examen de leurs pondérations, ce n'est pas tant leur biais anglophone que leur postulat implicite : en mesurant l'excellence presque exclusivement à l'aune du volume de publications dans quelques revues de sciences dures, ces classements finissent par dicter des stratégies de fusion institutionnelle qui n'améliorent en rien la qualité de l'encadrement pédagogique des étudiants de premier cycle.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 34
    },
    options: [
      "Ils empêchent les établissements de fusionner pour atteindre une taille critique.",
      "Ils accordent une place excessive à la satisfaction des étudiants de premier cycle.",
      "Ils favorisent injustement les sciences humaines et sociales francophones.",
      "Ils reposent sur des indicateurs bibliométriques réducteurs qui orientent les politiques universitaires au détriment de la pédagogie."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "L'éditorial critique la réduction de l'excellence à des indicateurs de publication qui induisent des fusions sans bénéfice pour la qualité pédagogique en premier cycle."
  },
  {
    id: "b2-l-54",
    type: "mcq",
    level: "C2",
    skill: "listening",
    topicTag: "Implicite & pragmatique",
    prompt: "Que signifie véritablement la réserve formulée par la présidente du jury de thèse ?",
    inlineAudio: {
      id: "aud-b2-54",
      title: "Délibération à huis clos après une soutenance",
      context: "Échange feutré entre deux membres d'un jury doctoral",
      script: "Rapporteur : Nous sommes d'accord pour décerner le grade de docteur sans hésitation ? Présidente : Naturellement, le dépouillement d'archives force le respect ; c'est un travail d'une érudition incontestable. Néanmoins, si je dois rédiger le rapport en toute probité, je nuancerai sur la prise de risque intellectuelle : le candidat reste légèrement timoré dès qu'il s'agit de discuter frontalement les thèses dominantes de sa discipline. Pour une publication chez un éditeur exigeant, il devra muscler son appareil critique.",
      turns: [
        {
          speaker: "A",
          speakerName: "Rapporteur",
          text: "Nous sommes d'accord pour décerner le grade de docteur sans hésitation ?"
        },
        {
          speaker: "B",
          speakerName: "Présidente",
          text: "Naturellement, le dépouillement d'archives force le respect ; c'est un travail d'une érudition incontestable. Néanmoins, si je dois rédiger le rapport en toute probité, je nuancerai sur la prise de risque intellectuelle : le candidat reste légèrement timoré dès qu'il s'agit de discuter frontalement les thèses dominantes de sa discipline. Pour une publication chez un éditeur exigeant, il devra muscler son appareil critique."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 34
    },
    options: [
      "Elle envisage de refuser le titre de docteur au candidat.",
      "Elle juge le travail d'archives insuffisant et lacunaire.",
      "Elle reconnaît la solidité documentaire, mais déplore un manque d'audace critique face aux théories établies.",
      "Elle déconseille formellement au candidat toute publication ultérieure."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Derrière des formulations mesurées (« légèrement timoré », « muscler son appareil critique »), elle valide la rigueur documentaire mais pointe un manque d'audace théorique."
  },
  {
    id: "b2-l-55",
    type: "mcq",
    level: "C2",
    skill: "listening",
    topicTag: "Séminaire & méthodologie",
    prompt: "Quel dilemme monétaire le professeur expose-t-il dans cet extrait de séminaire ?",
    inlineAudio: {
      id: "aud-b2-55",
      title: "Séminaire de macroéconomie avancée",
      context: "Exposé sur la crédibilité des banques centrales",
      script: "La conduite de la politique monétaire en période de choc d'offre s'apparente à une ligne de crête redoutable. Si la banque centrale relève ses taux directeurs trop tardivement, elle risque de désancrer les anticipations d'inflation et d'enclencher une spirale prix-salaires auto-entretenue. À l'inverse, un resserrement excessif et prolongé étouffe l'investissement productif et précipite un ralentissement conjoncturel dont le coût social se révèle durablement supérieur au bénéfice désinflationniste.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 32
    },
    options: [
      "Éviter à la fois un dérapage durable des anticipations d'inflation et un coup de frein excessif sur l'activité économique.",
      "Choisir entre supprimer complètement les taux d'intérêt et abandonner la monnaie unique.",
      "Stimuler la hausse des salaires tout en bloquant administrativement tous les prix.",
      "Privilégier l'investissement public au détriment de l'indépendance de la banque centrale."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Le dilemme oppose deux risques symétriques : agir trop tard (désancrage inflationniste) ou durcir trop fortement (étouffement de l'investissement et récession coûteuse)."
  },
  {
    id: "b2-l-56",
    type: "mcq",
    level: "C2",
    skill: "listening",
    topicTag: "Entretien de stage",
    prompt: "Quelle posture stratégique la candidate adopte-t-elle face à la question polarisée du recruteur ?",
    inlineAudio: {
      id: "aud-b2-56",
      title: "Entretien de recrutement — Analyste en affaires européennes",
      context: "Échange entre un chef d'unité et une candidate en fin de Master",
      script: "Recruteur : En matière de transition industrielle, pensez-vous que l'Union européenne doive assumer un protectionnisme assumé ou rester strictement fidèle au libre-échange ? Candidate : Poser le débat en termes binaires conduit selon moi à une impasse. L'ouverture commerciale demeure vitale pour nos chaînes de valeur, mais une naïveté réglementaire face à des concurrents massivement subventionnés fragiliserait notre base industrielle. L'enjeu n'est donc pas de fermer les frontières, mais d'instaurer une réciprocité environnementale et sociale ciblée sur les filières stratégiques.",
      turns: [
        {
          speaker: "A",
          speakerName: "Recruteur",
          text: "En matière de transition industrielle, pensez-vous que l'Union européenne doive assumer un protectionnisme assumé ou rester strictement fidèle au libre-échange ?"
        },
        {
          speaker: "B",
          speakerName: "Candidate",
          text: "Poser le débat en termes binaires conduit selon moi à une impasse. L'ouverture commerciale demeure vitale pour nos chaînes de valeur, mais une naïveté réglementaire face à des concurrents massivement subventionnés fragiliserait notre base industrielle. L'enjeu n'est donc pas de fermer les frontières, mais d'instaurer une réciprocité environnementale et sociale ciblée sur les filières stratégiques."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 35
    },
    options: [
      "Elle rejette l'alternative binaire et défend une ouverture conditionnée par une réciprocité ciblée.",
      "Elle plaide pour une fermeture complète des frontières européennes.",
      "Elle refuse de prendre position en invoquant un manque de compétence sur le sujet.",
      "Elle recommande d'abolir toute norme environnementale pour favoriser le libre-échange."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "La candidate déconstruit le faux dilemme entre protectionnisme absolu et libre-échange naïf en proposant une voie médiane fondée sur la réciprocité ciblée."
  },
  {
    id: "b2-l-57",
    type: "mcq",
    level: "C2",
    skill: "listening",
    topicTag: "Chronique académique",
    prompt: "Quelle tension juridique cette chronique met-elle en lumière à propos de l'entraînement des modèles d'IA ?",
    inlineAudio: {
      id: "aud-b2-57",
      title: "Chronique droit du numérique — Corpus et propriété intellectuelle",
      context: "Extrait d'un magazine juridique radiophonique",
      script: "L'essor des grands modèles de langage place le droit d'auteur européen face à un équilibre périlleux. D'un côté, l'exception de fouille de textes et de données a été conçue pour ne pas entraver la recherche scientifique publique ni l'innovation technologique ; de l'autre, l'aspiration industrielle de millions d'ouvrages protégés à des fins commerciales vide de sa substance la rémunération des auteurs, à moins de rendre véritablement opposable et vérifiable leur droit d'opposition.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 32
    },
    options: [
      "Le conflit entre le libre accès aux corpus pour la recherche et la protection économique effective des auteurs face aux usages commerciaux.",
      "L'interdiction totale pour les universités publiques de recourir à la fouille de données.",
      "L'absence de toute législation européenne sur la propriété intellectuelle avant 2030.",
      "La suppression prochaine du droit d'auteur pour les ouvrages scientifiques."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "La chronique oppose l'exception de fouille de textes (utile à la recherche) à son détournement industriel sans rémunération ni exercice effectif du droit d'opposition des auteurs."
  },
  {
    id: "b2-l-58",
    type: "mcq",
    level: "C2",
    skill: "listening",
    topicTag: "Implicite & pragmatique",
    prompt: "Malgré le ton courtois de l'échange, quelle crainte majeure la représentante étudiante exprime-t-elle ?",
    inlineAudio: {
      id: "aud-b2-58",
      title: "Concertation sur la réforme des maquettes de Licence",
      context: "Dialogue entre un doyen de faculté et une élue étudiante",
      script: "Doyen : Cette modularisation accrue des parcours vise avant tout à offrir une agilité inédite aux étudiants qui souhaitent personnaliser leur cursus selon les besoins évolutifs du marché. Élue étudiante : Nous entendons parfaitement la volonté d'assouplissement que vous portez, monsieur le Doyen. Permettez-nous toutefois de rester circonspects : à force de fragmenter les diplômes nationaux en micro-certifications à la carte, ne risque-t-on pas d'en diluer la lisibilité auprès des employeurs et de transférer sur l'étudiant toute la responsabilité d'une cohérence pédagogique qui incombait jusqu'ici à l'université ?",
      turns: [
        {
          speaker: "A",
          speakerName: "Doyen",
          text: "Cette modularisation accrue des parcours vise avant tout à offrir une agilité inédite aux étudiants qui souhaitent personnaliser leur cursus selon les besoins évolutifs du marché."
        },
        {
          speaker: "B",
          speakerName: "Élue étudiante",
          text: "Nous entendons parfaitement la volonté d'assouplissement que vous portez, monsieur le Doyen. Permettez-nous toutefois de rester circonspects : à force de fragmenter les diplômes nationaux en micro-certifications à la carte, ne risque-t-on pas d'en diluer la lisibilité auprès des employeurs et de transférer sur l'étudiant toute la responsabilité d'une cohérence pédagogique qui incombait jusqu'ici à l'université ?"
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 36
    },
    options: [
      "Que la réforme impose des parcours trop rigides et uniformes à tous les inscrits.",
      "Que le coût des inscriptions double dès la rentrée prochaine.",
      "Que les employeurs refusent désormais tout diplôme délivré par l'université publique.",
      "Que la fragmentation en modules affaiblisse la valeur lisible du diplôme et reporte la charge de la cohérence sur les étudiants."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Derrière sa politesse (« rester circonspects »), elle redoute que l'éclatement en micro-certifications ne nuise à la lisibilité des diplômes nationaux et ne décharge l'université de son rôle de cohérence."
  },
  {
    id: "b2-l-59",
    type: "mcq",
    level: "C2",
    skill: "listening",
    topicTag: "Séminaire & méthodologie",
    prompt: "Pourquoi l'oratrice s'oppose-t-elle au pilotage exclusif de la recherche par des retombées applicatives rapides ?",
    inlineAudio: {
      id: "aud-b2-59",
      title: "Leçon inaugurale — Le temps long de la découverte",
      context: "Conférence d'une sociologue des sciences",
      script: "Conditionner la quasi-totalité des crédits publics à la promesse d'un livrable industriel à horizon de trente-six mois procède d'une méconnaissance profonde de l'histoire des sciences. Des technologies aujourd'hui omniprésentes — du laser aux vaccins à ARN messager — sont nées de travaux fondamentaux longtemps jugés spéculatifs, voire dépourvus d'utilité immédiate. À vouloir tout subordonner au rendement à court terme, on tarit précisément le vivier d'où jaillissent les ruptures de demain.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 32
    },
    options: [
      "Parce que les industriels refusent de collaborer avec les laboratoires publics.",
      "Parce que les projets de trente-six mois empêchent les chercheurs de publier leurs résultats.",
      "Parce que la recherche fondamentale coûte systématiquement moins cher que la recherche appliquée.",
      "Parce que les grandes innovations de rupture découlent souvent de recherches fondamentales sans application immédiate prévisible."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "S'appuyant sur le laser et l'ARN messager, elle démontre que sacrifier la recherche fondamentale de temps long à la rentabilité immédiate assèche la source des futures découvertes."
  },
  {
    id: "b2-l-60",
    type: "mcq",
    level: "C2",
    skill: "listening",
    topicTag: "Chronique académique",
    prompt: "Selon l'essayiste, quel écueil menace une vulgarisation scientifique trop simplificatrice ?",
    inlineAudio: {
      id: "aud-b2-60",
      title: "Chronique des idées — Transmettre sans affadir",
      context: "Entretien radiophonique avec un essayiste universitaire",
      script: "Rendre intelligible un concept ardu devant un public non averti est une exigence démocratique admirable, à condition de ne pas confondre clarté et facilité. Dès lors que la vulgarisation gomme toute aspérité méthodologique et évacue l'incertitude inhérente à la démarche savante, elle cesse d'instruire : elle flatte chez l'auditeur une illusion de maîtrise immédiate qui le rend paradoxalement plus vulnérable aux discours simplistes et aux fausses évidences.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 32
    },
    options: [
      "Elle dissuade le grand public de s'intéresser aux débats scientifiques.",
      "Elle crée une fausse impression de compréhension qui fragilise l'esprit critique face aux simplifications abusives.",
      "Elle oblige les chercheurs à employer un jargon incompréhensible.",
      "Elle prouve que les concepts complexes ne peuvent jamais être transmis hors de l'université."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "En gommant les nuances et l'incertitude scientifique, une vulgarisation trop facile procure une « illusion de maîtrise » qui rend le public plus perméable aux fausses évidences."
  }
];

export const brightExam2: ExamDefinition = {
  id: "bright-sim-2",
  code: "BRIGHT-02",
  family: "bright",
  title: "Bright Language — Simulation 2 (Parcours Université & B2/C1)",
  subtitle: "120 questions (60 écrites + 60 audio TTS) · Ciblé admission universitaire (3,5+ / 5)",
  badge: "Parcours Université · B2/C1",
  levels: ["B1", "B2", "C1", "C2"],
  primaryLevel: "B2",
  totalDurationMinutes: 60,
  scoringSystem: "bright_5",
  passingNote: "Objectif admission Licence/Master : ≥ 3,5 / 5 (B2)",
  description:
    "Seconde simulation complète au format officiel Bright Language, spécifiquement ancrée dans la vie universitaire, académique et professionnelle francophone (inscriptions, bourses CROUS, bibliothèques, mémoires, conventions de stage, colloques et débats économiques). Calibrée de B1 à C2 pour viser sereinement la barre d'admission de 3,5/5 (B2) ou 4,0/5 (C1).",
  officialFormatSummary: [
    "Section 1 — 60 questions écrites de grammaire, syntaxe et lexique universitaire (30 minutes, sans retour en arrière en mode Examen).",
    "Section 2 — 60 questions de compréhension orale TTS (annonces de campus, permanences, entretiens de stage, séminaires, chroniques — 30 minutes, 2 écoutes maximum).",
    "Score officiel sur l'échelle Bright 0 à 5 avec correspondance CECRL (3,5/5 = B2, 4,0/5 = C1)."
  ],
  sections: [
    {
      id: "bright2-written",
      title: "Section 1 — Structures écrites, syntaxe & lexique universitaire",
      shortTitle: "1. Écrit & Syntaxe",
      skill: "structure",
      durationMinutes: 30,
      pointsTotal: 60,
      instructions:
        "Complétez chaque phrase par l'unique proposition grammaticalement et lexicalement exacte. En mode Examen, le retour à la question précédente est désactivé comme lors du test Bright officiel.",
      allowBacktrackInExamMode: false,
      items: bright2WrittenQuestions
    },
    {
      id: "bright2-listening",
      title: "Section 2 — Compréhension orale universitaire & professionnelle (Audio TTS)",
      shortTitle: "2. Audio TTS",
      skill: "listening",
      durationMinutes: 30,
      pointsTotal: 60,
      instructions:
        "Écoutez attentivement chaque extrait sonore (annonces de campus, dialogues de scolarité, permanences de professeurs, entretiens de stage, séminaires et chroniques) puis choisissez la réponse exacte. En mode Examen, chaque extrait est limité à 2 écoutes sans retour en arrière.",
      allowBacktrackInExamMode: false,
      items: bright2ListeningQuestions
    }
  ]
};

// ============================================================================
// DRILL 1 : PIÈGES D'EXAMEN — ACCORD DU PARTICIPE PASSÉ (15 MCQs)
// ============================================================================

const drillParticipePasseQuestions: MCQQuestion[] = [
  {
    id: "d-pp-01",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Les recommandations méthodologiques que notre tuteur nous a ______ se sont révélées précieuses.",
    options: [
      "donné",
      "donnés",
      "données",
      "donnée"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Avec l'auxiliaire « avoir », le participe passé s'accorde avec le COD « les recommandations méthodologiques » (féminin pluriel) placé avant le verbe via le pronom relatif « que »."
  },
  {
    id: "d-pp-02",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Ces deux candidates brillantes, le jury de Master leur a ______ les félicitations à l'unanimité.",
    options: [
      "accordées",
      "accordés",
      "accordée",
      "accordé"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Le pronom « leur » est COI (« accorder à ») et le COD (« les félicitations ») est placé après le verbe : le participe passé reste donc invariable (« accordé »)."
  },
  {
    id: "d-pp-03",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Les étudiantes en échange se sont ______ dès l'ouverture du portail des options linguistiques.",
    options: [
      "inscrit",
      "inscrits",
      "inscrite",
      "inscrites"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Dans « s'inscrire », le pronom réfléchi « se » est COD (on inscrit quelqu'un) et représente « les étudiantes » (féminin pluriel) : le participe passé s'accorde (« inscrites »)."
  },
  {
    id: "d-pp-04",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Avant d'entrer dans le laboratoire stérile, les biologistes se sont soigneusement ______ les mains.",
    options: [
      "lavées",
      "lavé",
      "lavés",
      "lavée"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Le COD (« les mains ») est placé après le verbe et « se » a valeur de COI (« à elles-mêmes ») : le participe passé reste invariable (« lavé »)."
  },
  {
    id: "d-pp-05",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Les quatre directrices qui se sont ______ à la tête de l'institut ont toutes renforcé la recherche.",
    options: [
      "succédé",
      "succédées",
      "succédés",
      "succédée"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "« Succéder à » est un verbe transitif indirect qui n'admet jamais de COD : le participe passé de « se succéder » est toujours invariable (« se sont succédé »)."
  },
  {
    id: "d-pp-06",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Elle s'est ______ compte au dernier moment qu'elle avait oublié de joindre son relevé de notes.",
    options: [
      "rendue",
      "rendu",
      "rendus",
      "rendues"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Dans la locution « se rendre compte », le COD est le nom « compte » placé après le verbe (« rendre compte à soi-même ») : le participe passé « rendu » reste toujours invariable."
  },
  {
    id: "d-pp-07",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Les deux chercheuses se sont immédiatement ______ de cette nouvelle base d'archives numériques.",
    options: [
      "emparé",
      "emparées",
      "emparés",
      "emparée"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "« S'emparer » est un verbe essentiellement pronominal : son participe passé s'accorde en genre et en nombre avec le sujet (« les deux chercheuses » -> « emparées »)."
  },
  {
    id: "d-pp-08",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Voici les pièces justificatives officielles que la candidate a ______ traduire par un expert assermenté.",
    options: [
      "fait",
      "faite",
      "faits",
      "faites"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Le participe passé du verbe « faire » suivi immédiatement d'un infinitif est toujours invariable, quel que soit le COD antéposé (« a fait traduire »)."
  },
  {
    id: "d-pp-09",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "La conférencière que nous avons ______ défendre cette thèse hier soir maîtrisait parfaitement son sujet.",
    options: [
      "entendu",
      "entendus",
      "entendues",
      "entendue"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Suivi d'un infinitif, le participe passé d'un verbe de perception (« entendre ») s'accorde avec le COD antéposé lorsque celui-ci accomplit l'action de l'infinitif (c'est la conférencière qui défend)."
  },
  {
    id: "d-pp-10",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "La sonate pour violoncelle que nous avons ______ jouer lors du concert de rentrée était superbe.",
    options: [
      "entendues",
      "entendue",
      "entendu",
      "entendus"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "La sonate ne fait pas l'action de jouer, elle la subit (elle est jouée par un musicien) : le participe passé suivi de l'infinitif reste donc invariable (« entendu jouer »)."
  },
  {
    id: "d-pp-11",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Des candidatures de très haut niveau, la commission de sélection en a ______ près de deux cents cette année.",
    options: [
      "reçues",
      "reçus",
      "reçu",
      "reçue"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Lorsque le pronom « en » joue seul le rôle de COD devant l'auxiliaire « avoir », le participe passé reste invariable (« en a reçu »)."
  },
  {
    id: "d-pp-12",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Toutes les autorisations préfectorales qu'il a ______ réunir ont retardé l'ouverture du colloque.",
    options: [
      "fallu",
      "fallues",
      "fallue",
      "fallus"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Le participe passé d'un verbe impersonnel (« il a fallu », « il a fait ») est toujours invariable."
  },
  {
    id: "d-pp-13",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "L'épreuve de synthèse s'est révélée beaucoup plus accessible que les candidats ne l'avaient ______.",
    options: [
      "redoutée",
      "redouté",
      "redoutées",
      "redoutés"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Le pronom neutre « l' » reprend toute une proposition (« qu'elle serait accessible » = cela) et non le nom féminin « l'épreuve » : le participe passé demeure invariable (« redouté »)."
  },
  {
    id: "d-pp-14",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "Les prérogatives budgétaires que ces responsables se sont ______ excèdent le cadre fixé par les statuts.",
    options: [
      "arrogé",
      "arrogés",
      "arrogées",
      "arrogée"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Bien qu'essentiellement pronominal, « s'arroger » (= s'attribuer à soi-même) s'accorde avec son COD lorsqu'il est placé avant le verbe (« les prérogatives » -> « arrogées »)."
  },
  {
    id: "d-pp-15",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Accord du participe passé",
    prompt: "La satisfaction légitime que ces diplômées en ont ______ compense largement leurs mois d'efforts.",
    options: [
      "retirée",
      "retirés",
      "retirées",
      "retiré"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Ici, « en » est COI (= de cette réussite), tandis que « que » reprend le véritable COD antéposé « la satisfaction légitime » (féminin singulier) : le participe passé s'accorde (« retirée »)."
  }
];

// ============================================================================
// DRILL 2 : PIÈGES D'EXAMEN — SUBJONCTIF, INDICATIF & CONCORDANCE (15 MCQs)
// ============================================================================

const drillSubjonctifQuestions: MCQQuestion[] = [
  {
    id: "d-subj-01",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Il faut impérativement que vous ______ les dates exactes de rattrapage avant de réserver votre billet retour.",
    options: [
      "savez",
      "saurez",
      "sachiez",
      "saviez"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "La tournure impersonnelle d'obligation « il faut que » exige le subjonctif ; le subjonctif présent de « savoir » à la 2e personne du pluriel est « sachiez »."
  },
  {
    id: "d-subj-02",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "J'espère sincèrement que ton dossier de candidature en Master ______ retenu dès la première phase.",
    options: [
      "soit",
      "fût",
      "sera",
      "serait"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Piège classique : à la forme affirmative, « espérer que » se construit toujours avec l'indicatif (« sera »), contrairement à « souhaiter que » qui appelle le subjonctif."
  },
  {
    id: "d-subj-03",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Alors que la plupart des étudiants ______ déjà déposé leur rapport, trois dossiers restent en attente.",
    options: [
      "aient",
      "auraient",
      "eussent",
      "ont"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Contrairement à « bien que », la conjonction d'opposition « alors que » se construit toujours avec l'indicatif (« ont déposé »)."
  },
  {
    id: "d-subj-04",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Le conseil scientifique souhaite que chaque équipe de recherche ______ un bilan chiffré de ses publications.",
    options: [
      "établit",
      "établisse",
      "établira",
      "établissait"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Le verbe de souhait « souhaiter que » impose le subjonctif présent (« établisse »)."
  },
  {
    id: "d-subj-05",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Ne explétif",
    prompt: "Sauvegardez vos supports de cours avant que l'ancienne plateforme pédagogique ne ______ définitivement fermée.",
    options: [
      "soit",
      "sera",
      "est",
      "serait"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "La conjonction « avant que » est toujours suivie du subjonctif (« soit »), souvent accompagné en langue soignée d'un « ne » explétif."
  },
  {
    id: "d-subj-06",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Après que la commission paritaire ______ son avis consultatif, le doyen a signé l'arrêté d'ouverture.",
    options: [
      "ait rendu",
      "rende",
      "a rendu",
      "eût rendu"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "En français normatif, « après que » évoque un fait accompli et commande l'indicatif (« a rendu »), et non le subjonctif."
  },
  {
    id: "d-subj-07",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Il me semble que cette modélisation économique ______ un facteur démographique pourtant déterminant.",
    options: [
      "omet",
      "omette",
      "omît",
      "eût omis"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Tandis que « il semble que » (impersonnel) appelle le subjonctif, « il me semble que » exprime un avis personnel proche de « je crois que » et s'emploie à l'indicatif (« omet »)."
  },
  {
    id: "d-subj-08",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Hypothèse & condition",
    prompt: "Même si la consigne de l'épreuve ______ limpide au premier abord, relisez chaque terme avec prudence.",
    options: [
      "paraisse",
      "paraît",
      "paraîtra",
      "paraîtrait"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "La locution concessive « même si » se construit toujours avec l'indicatif (jamais avec le subjonctif, ni avec le futur ou le conditionnel juste après « si »)."
  },
  {
    id: "d-subj-09",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Concordance des temps",
    prompt: "Si nous avions consulté le calendrier actualisé hier soir, nous ne nous ______ pas déplacés pour rien ce matin.",
    options: [
      "sommes",
      "serons",
      "soyons",
      "serions"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Dans une hypothèse irréelle du passé, « si + plus-que-parfait » (« avions consulté ») entraîne le conditionnel passé (« ne nous serions pas déplacés »)."
  },
  {
    id: "d-subj-10",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "La modification des coefficients a été votée sans que les représentants étudiants ______ préalablement consultés.",
    options: [
      "n'aient pas été",
      "ont été",
      "aient été",
      "seront"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "« Sans que » appelle le subjonctif et porte déjà un sens négatif : il ne s'accompagne jamais de « pas » (ni de « ne » explétif)."
  },
  {
    id: "d-subj-11",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Ne explétif",
    prompt: "Le conservateur craint vivement que ce manuscrit du XVIIe siècle ______ altéré par l'humidité ambiante.",
    options: [
      "n'est",
      "ne soit",
      "ne sera",
      "ne soit pas"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Après « craindre que » à la forme affirmative, on emploie le subjonctif précédé du « ne » explétif (sans « pas », qui inverserait le sens en « craindre qu'il ne soit pas altéré »)."
  },
  {
    id: "d-subj-12",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Le juriste a clarifié l'ensemble des annexes, de manière que la convention ______ immédiatement applicable dès hier.",
    options: [
      "soit",
      "fût",
      "serait",
      "a été"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "L'indice temporel « dès hier » indique une conséquence effectivement réalisée : « de manière que » exige donc l'indicatif (« a été »), et non le subjonctif réservé au but."
  },
  {
    id: "d-subj-13",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Hypothèse & condition",
    prompt: "Votre demande de dispense sera réexaminée ______ vous fournissiez une attestation d'employeur avant vendredi.",
    options: [
      "au cas où",
      "à condition que",
      "si",
      "dès lors que"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Le verbe « fournissiez » est au subjonctif présent : seule la locution conjonctive « à condition que » appelle le subjonctif (« au cas où » demande le conditionnel, « si » et « dès lors que » l'indicatif)."
  },
  {
    id: "d-subj-14",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Subjonctif & indicatif",
    prompt: "Croyez-vous sérieusement qu'une simple circulaire ministérielle ______ résoudre en six mois un déficit structurel ?",
    options: [
      "puisse",
      "pourra",
      "peut",
      "pouvait"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Un verbe d'opinion (« croire ») employé à la forme interrogative avec inversion du sujet exprime un doute marqué et appelle le subjonctif (« puisse »)."
  },
  {
    id: "d-subj-15",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Concordance des temps",
    prompt: "La démonstration globale emporte l'adhésion, encore que le troisième tableau statistique ______ une note explicative.",
    options: [
      "requière",
      "requiert",
      "requerra",
      "requérait"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "La locution concessive soutenue « encore que » (= bien que) gouverne obligatoirement le subjonctif (« requière »)."
  }
];

// ============================================================================
// DRILL 3 : PIÈGES D'EXAMEN — PRONOMS RELATIFS & PRÉPOSITIONS (15 MCQs)
// ============================================================================

const drillPronomsPrepositionsQuestions: MCQQuestion[] = [
  {
    id: "d-pron-01",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "Voici le manuel de statistiques appliquées ______ notre chargé de TD nous a longuement parlé.",
    options: [
      "que",
      "auquel",
      "dont",
      "où"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "On « parle de » quelque chose : le complément introduit par « de » est repris par le pronom relatif « dont »."
  },
  {
    id: "d-pron-02",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Prépositions de temps",
    prompt: "Grâce à une organisation rigoureuse, elle a relu et corrigé l'intégralité de son mémoire ______ trois jours.",
    options: [
      "dans",
      "d'ici",
      "depuis",
      "en"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "La préposition « en » indique le temps nécessaire pour mener à terme une action achevée (« corriger en trois jours »), alors que « dans » situe un point de départ futur."
  },
  {
    id: "d-pron-03",
    type: "mcq",
    level: "B1",
    skill: "structure",
    topicTag: "Prépositions & régimes",
    prompt: "Les membres du jury sont désormais ______ recevoir la dernière candidate de la journée.",
    options: [
      "près de",
      "près à",
      "prêts à",
      "prêt de"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "L'adjectif « prêt à » (= disposé à) s'accorde avec le sujet pluriel (« prêts à ») ; ne pas le confondre avec la locution invariable « près de » (= sur le point de, à proximité de)."
  },
  {
    id: "d-pron-04",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "Les contraintes budgétaires ______ notre laboratoire s'est heurté ont freiné l'achat du microscope.",
    options: [
      "auxquelles",
      "dont",
      "auxquels",
      "desquelles"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "On « se heurte à » quelque chose ; l'antécédent « les contraintes » étant féminin pluriel, le pronom relatif composé est « auxquelles »."
  },
  {
    id: "d-pron-05",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "Dis-moi franchement ______ t'inquiète le plus avant de passer ton oral d'admission en Master.",
    options: [
      "ce qui",
      "ce dont",
      "ce que",
      "ce à quoi"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Le pronom relatif est sujet du verbe « inquiète » : il faut donc employer « ce qui » (et non « ce que », réservé à la fonction COD)."
  },
  {
    id: "d-pron-06",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Prépositions & régimes",
    prompt: "Je me ______ parfaitement la conférence inaugurale sur le financement des universités européennes.",
    options: [
      "rappelle de",
      "souviens",
      "rappelle",
      "remémore de"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "« Se rappeler » est transitif direct (« je me rappelle cette conférence », jamais « se rappeler de »), alors que « se souvenir » exige « de »."
  },
  {
    id: "d-pron-07",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Prépositions & régimes",
    prompt: "______ cette bourse de mobilité internationale, il a pu suivre un semestre entier à l'université de Genève.",
    options: [
      "À cause de",
      "Grâce à",
      "Faute de",
      "À force de"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "« Grâce à » introduit une cause ayant une conséquence positive, tandis que « à cause de » renvoie généralement à un effet négatif et que « faute de » exprime l'absence."
  },
  {
    id: "d-pron-08",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "Un retrait soudain du principal financeur : c'est précisément ______ l'équipe dirigeante ne s'attendait pas.",
    options: [
      "ce dont",
      "ce à quoi",
      "ce que",
      "ce qui"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Le verbe « s'attendre à » exige la préposition « à » ; avec un antécédent neutre, on obtient « ce à quoi »."
  },
  {
    id: "d-pron-09",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "La conférence ministérielle en marge ______ cet accord universitaire a été signé s'est tenue à Bruxelles.",
    options: [
      "dont",
      "de laquelle",
      "duquel",
      "à laquelle"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Après une locution prépositive terminée par « de » (« en marge de »), « dont » est impossible ; « conférence » étant féminin singulier, on emploie « de laquelle »."
  },
  {
    id: "d-pron-10",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "Choisissez la formulation grammaticalement correcte :",
    options: [
      "C'est une revue scientifique dont je consulte régulièrement le site.",
      "C'est une revue scientifique que je consulte régulièrement le site.",
      "C'est une revue scientifique dont je consulte régulièrement son site.",
      "C'est une revue scientifique duquel je consulte régulièrement le site."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Le pronom « dont » contient déjà le rapport possessif (« le site de cette revue ») : ajouter un déterminant possessif (« son site ») constituerait un pléonasme fautif."
  },
  {
    id: "d-pron-11",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "La métropole universitaire ______ il revient après deux années d'échange lui a laissé un souvenir marquant.",
    options: [
      "dont",
      "par où",
      "où",
      "d'où"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Pour marquer la provenance géographique concrète avec un verbe de mouvement (« revenir de »), on emploie « d'où » plutôt que « dont »."
  },
  {
    id: "d-pron-12",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Prépositions & régimes",
    prompt: "Pour ______ ces dysfonctionnements récurrents lors des inscriptions, la scolarité a ouvert un guichet unique.",
    options: [
      "remédier à",
      "remédier",
      "résoudre à",
      "pallier à"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "« Remédier à » est transitif indirect (alors que « pallier » et « résoudre » sont transitifs directs et ne prennent jamais « à »)."
  },
  {
    id: "d-pron-13",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Prépositions & régimes",
    prompt: "______ l'indemnisation des stages de courte durée, le décret d'application n'a pas encore été publié.",
    options: [
      "Quand à",
      "Qu'en",
      "Quant à",
      "Quand"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "La locution prépositive « quant à » (= en ce qui concerne) s'écrit toujours avec un « t » et ne doit pas être confondue avec la conjonction temporelle « quand »."
  },
  {
    id: "d-pron-14",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Pronoms relatifs",
    prompt: "Votre hypothèse est séduisante, mais il n'existe encore aucun élément probant ______ fonder une telle conclusion.",
    options: [
      "dont",
      "sur quoi",
      "ce sur quoi",
      "où"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "On « fonde une conclusion sur quelque chose ». Sans antécédent défini (ou après une tournure indéfinie suivie d'un infinitif), le relatif neutre prépositionnel est « sur quoi »."
  },
  {
    id: "d-pron-15",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Prépositions & régimes",
    prompt: "______ des universités nordiques, plusieurs établissements français généralisent désormais le tutorat entre pairs.",
    options: [
      "À l'issue",
      "Au détriment",
      "À défaut",
      "À l'instar"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "La locution prépositive soutenue « à l'instar de » signifie « à l'exemple de, sur le modèle de »."
  }
];

// ============================================================================
// DRILL 4 : PARONYMES, CONNECTEURS & IMPLICITE ORAL (8 écrits + 7 TTS audio)
// ============================================================================

const drillLexiqueWrittenQuestions: MCQQuestion[] = [
  {
    id: "d-lex-01",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Paronymes & nuances",
    prompt: "Lors de son allocution, la rectrice a fait une discrète ______ aux futurs budgets sans en dévoiler le montant.",
    options: [
      "illusion",
      "élision",
      "collusion",
      "allusion"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "Faire « allusion à » signifie évoquer indirectement un fait ou une personne sans le nommer explicitement (à ne pas confondre avec « illusion », fausse apparence)."
  },
  {
    id: "d-lex-02",
    type: "mcq",
    level: "B2",
    skill: "structure",
    topicTag: "Connecteurs logiques",
    prompt: "Les droits d'inscription demeurent encadrés dans les universités publiques ; ______, le coût du logement étudiant pèse toujours plus lourd.",
    options: [
      "en effet",
      "en revanche",
      "par conséquent",
      "de surcroît"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "« En revanche » introduit une opposition équilibrée ou une contrepartie défavorable par rapport à l'élément positif qui précède."
  },
  {
    id: "d-lex-03",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Paronymes & nuances",
    prompt: "L'______ rapide des outils génératifs dans les pratiques étudiantes contraint les facultés à réviser leurs épreuves.",
    options: [
      "irruption",
      "éruption",
      "interruption",
      "corruption"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Une « irruption » est une entrée brusque et soudaine dans un espace ou un domaine ; une « éruption » renvoie à un volcan ou à la peau."
  },
  {
    id: "d-lex-04",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Paronymes & nuances",
    prompt: "Le règlement des examens ______ rigoureusement la possession de tout appareil connecté, même éteint, sur la table.",
    options: [
      "proscrit",
      "prescrit",
      "souscrit",
      "transcrit"
    ],
    correctIndex: 0,
    points: 1,
    explanation: "« Proscrire » signifie interdire formellement ou bannir, à l'opposé de « prescrire » qui signifie ordonner ou recommander."
  },
  {
    id: "d-lex-05",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Paronymes & nuances",
    prompt: "Après deux mois de convalescence, le directeur du département a pleinement ______ la santé et reprendra son cours lundi.",
    options: [
      "recouvert",
      "découvert",
      "recouvré",
      "couvert"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "« Recouvrer » (participe passé « recouvré ») signifie retrouver ce que l'on avait perdu (la santé, la liberté, une créance), à distinguer de « recouvrir » (couvrir entièrement)."
  },
  {
    id: "d-lex-06",
    type: "mcq",
    level: "C1",
    skill: "structure",
    topicTag: "Connecteurs logiques",
    prompt: "Les archives retrouvées restent fragmentaires ; ______, elles suffisent déjà à invalider la chronologie admise jusqu'ici.",
    options: [
      "dès lors",
      "néanmoins",
      "qui plus est",
      "aussi"
    ],
    correctIndex: 1,
    points: 1,
    explanation: "« Néanmoins » marque une concession/restriction forte malgré l'obstacle évoqué dans la première proposition."
  },
  {
    id: "d-lex-07",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Paronymes & nuances",
    prompt: "Ce programme de bourses entend ______ la longue tradition d'accueil des chercheurs exilés instaurée au siècle dernier.",
    options: [
      "perpétrer",
      "péricliter",
      "persécuter",
      "perpétuer"
    ],
    correctIndex: 3,
    points: 1,
    explanation: "« Perpétuer » signifie faire durer, transmettre dans le temps ; « perpétrer » signifie commettre un acte grave ou un crime."
  },
  {
    id: "d-lex-08",
    type: "mcq",
    level: "C2",
    skill: "structure",
    topicTag: "Paronymes & nuances",
    prompt: "Dans son audit, la Cour des comptes a pointé des dépenses ______ sans rapport avec les missions scientifiques de l'institut.",
    options: [
      "statutaires",
      "somptueuses",
      "somptuaires",
      "subsidiaires"
    ],
    correctIndex: 2,
    points: 1,
    explanation: "En langue administrative et économique, des « dépenses somptuaires » désignent des dépenses de pur luxe ou d'apparat jugées superflues."
  }
];

const drillImpliciteOralQuestions: MCQQuestion[] = [
  {
    id: "d-lex-09",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Implicite & pragmatique",
    prompt: "Quelle est la véritable position du maître de stage face à la demande de congés ?",
    inlineAudio: {
      id: "aud-d-lex-09",
      title: "Demande de congés en période de bouclage",
      context: "Échange entre un stagiaire et son responsable d'équipe",
      script: "Stagiaire : Je voulais savoir si je pouvais poser trois jours de congé la semaine du 18 mai pour assister au mariage de mon cousin. Responsable : Écoutez, réglementairement, vous disposez bien de jours acquis. Cela dit, c'est exactement la semaine où nous livrons l'audit annuel à notre plus gros client, et Claire est déjà absente. Je vois franchement mal comment l'équipe tiendrait sans vous, mais c'est vous qui voyez si vous souhaitez maintenir la demande.",
      turns: [
        {
          speaker: "A",
          speakerName: "Stagiaire",
          text: "Je voulais savoir si je pouvais poser trois jours de congé la semaine du 18 mai pour assister au mariage de mon cousin."
        },
        {
          speaker: "B",
          speakerName: "Responsable",
          text: "Écoutez, réglementairement, vous disposez bien de jours acquis. Cela dit, c'est exactement la semaine où nous livrons l'audit annuel à notre plus gros client, et Claire est déjà absente. Je vois franchement mal comment l'équipe tiendrait sans vous, mais c'est vous qui voyez si vous souhaitez maintenir la demande."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 27
    },
    options: [
      "Il encourage chaleureusement le stagiaire à prendre ses trois jours de congé.",
      "Il dissuade fermement le stagiaire de s'absenter cette semaine-là malgré une formule polie.",
      "Il propose de décaler la livraison de l'audit annuel à la semaine suivante.",
      "Il indique que le stagiaire n'a pas encore acquis suffisamment de jours."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Sous une apparente liberté laissée au stagiaire (« c'est vous qui voyez »), le responsable fait clairement comprendre que son absence mettrait l'équipe en difficulté."
  },
  {
    id: "d-lex-10",
    type: "mcq",
    level: "B2",
    skill: "listening",
    topicTag: "Implicite & pragmatique",
    prompt: "Quel sentiment l'étudiante exprime-t-elle par sa dernière phrase ?",
    inlineAudio: {
      id: "aud-d-lex-10",
      title: "Incident lors des inscriptions pédagogiques",
      context: "Message vocal envoyé par une étudiante à une amie",
      script: "Devine ce qui vient de m'arriver sur le nouveau portail d'inscription ! J'ai patienté deux heures dans la file d'attente virtuelle, j'ai rempli six pages de formulaire et, au moment de cliquer sur « Valider », une fenêtre m'a annoncé que ma session avait expiré et que tout était effacé. Franchement, chapeau aux développeurs : on frôle la perfection absolue !",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 24
    },
    options: [
      "Une réelle admiration pour la fiabilité du nouveau portail.",
      "De la gratitude envers le service informatique de la faculté.",
      "Une vive exaspération exprimée par antiphrase ironique.",
      "Du soulagement d'avoir enfin terminé son inscription."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "« Chapeau aux développeurs : on frôle la perfection absolue » est une antiphrase ironique traduisant son exaspération après la perte de son formulaire."
  },
  {
    id: "d-lex-11",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Implicite & pragmatique",
    prompt: "Quel avertissement implicite la responsable de Master adresse-t-elle à l'étudiant ?",
    inlineAudio: {
      id: "aud-d-lex-11",
      title: "Entretien de suivi semestriel",
      context: "Dialogue entre la directrice de Master et un étudiant",
      script: "Directrice : Vos interventions en séminaire sont souvent très fines, Romain, et votre exposé sur la fiscalité verte était brillant. En revanche, j'ai remarqué trois remises de dossiers hors délai ce mois-ci et plusieurs arrivées en cours après la pause. Je préfère vous le dire maintenant : en Master 2 comme dans les cabinets qui recrutent nos diplômés, la brillance ponctuelle ne rachète pas longtemps le manque de fiabilité.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 28
    },
    options: [
      "Ses analyses en séminaire manquent cruellement de profondeur.",
      "Il est déjà exclu de la promotion de Master 2.",
      "Il doit changer de sujet de mémoire sur la fiscalité verte.",
      "Ses retards répétés risquent de compromettre sa réussite et son recrutement malgré ses qualités intellectuelles."
    ],
    correctIndex: 3,
    points: 1,
    explanation: "La formule « la brillance ponctuelle ne rachète pas longtemps le manque de fiabilité » avertit clairement Romain que ses retards finiront par lui coûter cher."
  },
  {
    id: "d-lex-12",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Implicite & pragmatique",
    prompt: "Que souhaite réellement obtenir la chercheuse (intervenante B) dans cet échange ?",
    inlineAudio: {
      id: "aud-d-lex-12",
      title: "Relecture d'un article avant soumission",
      context: "Dialogue entre deux co-auteurs d'un article scientifique",
      script: "Co-auteur : On envoie le manuscrit dès demain soir pour viser le numéro spécial de printemps ? Co-auteure : Écoute, si tu tiens absolument à respecter l'échéance de demain, je ne vais pas m'y opposer frontalement. Je m'interroge simplement : nos tableaux d'annexes comportent encore des incohérences d'unités, et cette revue rejette sans appel au moindre défaut de forme. Ne vaudrait-il pas mieux viser la session de juin avec un texte irréprochable ?",
      turns: [
        {
          speaker: "A",
          speakerName: "Co-auteur",
          text: "On envoie le manuscrit dès demain soir pour viser le numéro spécial de printemps ?"
        },
        {
          speaker: "B",
          speakerName: "Co-auteure",
          text: "Écoute, si tu tiens absolument à respecter l'échéance de demain, je ne vais pas m'y opposer frontalement. Je m'interroge simplement : nos tableaux d'annexes comportent encore des incohérences d'unités, et cette revue rejette sans appel au moindre défaut de forme. Ne vaudrait-il pas mieux viser la session de juin avec un texte irréprochable ?"
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 29
    },
    options: [
      "Convaincre son collègue de différer la soumission à juin pour corriger les annexes.",
      "Retirer définitivement l'article de cette revue scientifique.",
      "Soumettre immédiatement l'article pour le numéro de printemps.",
      "Supprimer tous les tableaux statistiques du manuscrit."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Tout en évitant le conflit direct, elle fait valoir le risque de rejet immédiat pour persuader son co-auteur de reporter l'envoi à la session de juin."
  },
  {
    id: "d-lex-13",
    type: "mcq",
    level: "C1",
    skill: "listening",
    topicTag: "Implicite & pragmatique",
    prompt: "Quelle est l'intention pragmatique principale de ce message vocal ?",
    inlineAudio: {
      id: "aud-d-lex-13",
      title: "Message d'un partenaire financier de chaire universitaire",
      context: "Relance téléphonique adressée à un directeur de laboratoire",
      script: "Bonjour professeur, ici Antoine Mercier de la direction des partenariats. Sans vouloir nullement vous presser, je me permets de vous rappeler que la convention de mécénat que nous vous avons transmise il y a trois semaines attend toujours votre paraphe. Je préfère vous signaler en toute transparence que notre comité d'engagement clôture définitivement l'enveloppe de l'exercice jeudi à 17 heures. Bien cordialement.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 28
    },
    options: [
      "Annoncer que la convention de mécénat a déjà été annulée.",
      "Proposer une augmentation de l'enveloppe budgétaire pour l'année suivante.",
      "Adresser un ultimatum poli afin d'obtenir la signature avant jeudi 17 heures sous peine de perdre le financement.",
      "Demander un délai supplémentaire de trois semaines pour rédiger la convention."
    ],
    correctIndex: 2,
    points: 1,
    explanation: "Derrière la formule atténuée (« sans vouloir nullement vous presser »), le rappel de la clôture jeudi à 17 h constitue un ultimatum diplomatique : sans signature, les crédits seront perdus."
  },
  {
    id: "d-lex-14",
    type: "mcq",
    level: "C2",
    skill: "listening",
    topicTag: "Implicite & pragmatique",
    prompt: "Quel jugement l'économiste porte-t-il sur le plan d'investissement universitaire annoncé ?",
    inlineAudio: {
      id: "aud-d-lex-14",
      title: "Débat radiophonique sur le budget de l'enseignement supérieur",
      context: "Réaction d'un économiste à l'annonce d'un plan pluriannuel",
      script: "Journaliste : Ce plan promet de hisser cinq universités françaises dans le top vingt mondial tout en rénovant la moitié des campus en quatre ans. Vous semblez dubitatif ? Économiste : Dubitatif serait presque excessif ; disons plutôt que les ambitions affichées dans le communiqué témoignent d'un lyrisme que les lignes budgétaires votées en loi de finances peinent encore, très modestement, à égaler.",
      turns: [
        {
          speaker: "A",
          speakerName: "Journaliste",
          text: "Ce plan promet de hisser cinq universités françaises dans le top vingt mondial tout en rénovant la moitié des campus en quatre ans. Vous semblez dubitatif ?"
        },
        {
          speaker: "B",
          speakerName: "Économiste",
          text: "Dubitatif serait presque excessif ; disons plutôt que les ambitions affichées dans le communiqué témoignent d'un lyrisme que les lignes budgétaires votées en loi de finances peinent encore, très modestement, à égaler."
        }
      ],
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 28
    },
    options: [
      "Il juge que les crédits votés dépassent largement les besoins réels des campus.",
      "Il estime que les budgets votés sont nettement insuffisants par rapport aux promesses annoncées.",
      "Il approuve sans réserve le calendrier de quatre ans retenu par le gouvernement.",
      "Il considère que la loi de finances n'a aucun lien avec les classements universitaires."
    ],
    correctIndex: 1,
    points: 1,
    explanation: "Par une litote caustique (« un lyrisme que les lignes budgétaires peinent encore, très modestement, à égaler »), l'économiste dénonce un décalage flagrant entre les annonces et les moyens réels."
  },
  {
    id: "d-lex-15",
    type: "mcq",
    level: "C2",
    skill: "listening",
    topicTag: "Implicite & pragmatique",
    prompt: "Quelle faiblesse la membre du jury pointe-t-elle sous ses compliments initiaux ?",
    inlineAudio: {
      id: "aud-d-lex-15",
      title: "Débriefing après une étude de cas en entretien final",
      context: "Échange entre une directrice de stratégie et un candidat",
      script: "Directrice : Votre présentation était remarquablement structurée et votre aisance devant le tableau est indéniable. Toutefois, votre scénario repose intégralement sur une croissance continue de 8 % par an pendant cinq ans. J'aurais été curieuse de voir comment tient votre modèle économique le jour où le marché se contracte ne serait-ce que de deux points.",
      maxPlaysExam: 2,
      pauseBetweenPlaysSec: 5,
      estimatedDurationSec: 27
    },
    options: [
      "Le modèle financier présenté est trop optimiste et n'a pas été testé face à un scénario dégradé.",
      "Le candidat a manqué d'assurance et de clarté à l'oral.",
      "La présentation aurait dû éviter toute projection chiffrée sur cinq ans.",
      "La directrice estime qu'une croissance de 8 % par an est trop prudente."
    ],
    correctIndex: 0,
    points: 1,
    explanation: "Après avoir salué la forme, la directrice souligne que le modèle repose sur des hypothèses trop optimistes et manque d'analyse de résistance en cas de retournement du marché."
  }
];

export const brightDrills: ExamDefinition[] = [
  {
    id: "drill-participe-passe",
    code: "DRILL-PP",
    family: "drill",
    title: "Pièges d'examen : Accord du participe passé",
    subtitle: "15 pièges ciblés (B1–C2) · COD antéposé, pronominaux, infinitifs et « en »",
    badge: "Drill intensif · 15 Q",
    levels: ["B1", "B2", "C1", "C2"],
    primaryLevel: "B2",
    totalDurationMinutes: 12,
    scoringSystem: "percent",
    passingNote: "Objectif maîtrise sans faille : ≥ 85 % (13/15)",
    description:
      "Module d'entraînement haute précision consacré aux accords du participe passé les plus fréquemment testés dans Bright Language, le TCF et le TEF : COD placé avant « avoir », verbes pronominaux réfléchis et réciproques, « faire » ou verbes de perception suivis d'un infinitif, pronom « en », verbes impersonnels et « l' » neutre.",
    officialFormatSummary: [
      "15 questions ciblées graduées de B1 à C2 (12 minutes).",
      "Explication grammaticale rigoureuse après correction pour éliminer durablement les réflexes erronés."
    ],
    sections: [
      {
        id: "drill-pp-sec",
        title: "Accord du participe passé — Tous cas piégeux",
        shortTitle: "Participe passé",
        skill: "structure",
        durationMinutes: 12,
        pointsTotal: 15,
        instructions:
          "Sélectionnez l'unique forme correctement accordée selon la norme académique du français contemporain.",
        allowBacktrackInExamMode: true,
        items: drillParticipePasseQuestions
      }
    ]
  },
  {
    id: "drill-subjonctif",
    code: "DRILL-SUBJ",
    family: "drill",
    title: "Pièges d'examen : Subjonctif, Indicatif & Concordance",
    subtitle: "15 pièges ciblés (B1–C2) · Bien que/alors que, après que, espérer, hypothèses et ne explétif",
    badge: "Drill intensif · 15 Q",
    levels: ["B1", "B2", "C1", "C2"],
    primaryLevel: "B2",
    totalDurationMinutes: 12,
    scoringSystem: "percent",
    passingNote: "Objectif maîtrise sans faille : ≥ 85 % (13/15)",
    description:
      "Entraînement ciblé sur le choix modal et la concordance des temps, première source d'erreurs au seuil B2/C1 : opposition « bien que / alors que », « après que » + indicatif, « espérer que » vs « souhaiter que », « il semble que » vs « il me semble que », hypothèses avec « si + plus-que-parfait », « sans que » et emploi du « ne » explétif.",
    officialFormatSummary: [
      "15 questions ciblées graduées de B1 à C2 (12 minutes).",
      "Couvre les conjonctions piégeuses, les nuances de conséquence/but et les tournures soutenues."
    ],
    sections: [
      {
        id: "drill-subj-sec",
        title: "Subjonctif, Indicatif & Concordance des temps",
        shortTitle: "Subjonctif & Modes",
        skill: "structure",
        durationMinutes: 12,
        pointsTotal: 15,
        instructions:
          "Choisissez le mode, le temps ou la conjonction exacte en tenant compte du sens (fait accompli, but, doute, hypothèse) et du registre.",
        allowBacktrackInExamMode: true,
        items: drillSubjonctifQuestions
      }
    ]
  },
  {
    id: "drill-pronoms-prepositions",
    code: "DRILL-PRON",
    family: "drill",
    title: "Pièges d'examen : Pronoms relatifs & Prépositions",
    subtitle: "15 pièges ciblés (B1–C2) · Dont/duquel/auquel, ce dont/ce qui et régimes verbaux",
    badge: "Drill intensif · 15 Q",
    levels: ["B1", "B2", "C1", "C2"],
    primaryLevel: "B2",
    totalDurationMinutes: 10,
    scoringSystem: "percent",
    passingNote: "Objectif maîtrise sans faille : ≥ 85 % (13/15)",
    description:
      "Série d'exercices intensifs sur les pronoms relatifs simples et composés (« dont », « duquel », « de laquelle », « auxquelles », « d'où », « sur quoi »), les constructions avec « ce qui / ce que / ce dont / ce à quoi », les régimes verbaux piégeux (« se rappeler », « pallier », « remédier à ») et les prépositions de temps ou de manière.",
    officialFormatSummary: [
      "15 questions ciblées graduées de B1 à C2 (10 minutes).",
      "Idéal pour sécuriser les points de syntaxe rapide dans la section écrite de Bright."
    ],
    sections: [
      {
        id: "drill-pron-sec",
        title: "Pronoms relatifs & Prépositions complexes",
        shortTitle: "Relatifs & Prépositions",
        skill: "structure",
        durationMinutes: 10,
        pointsTotal: 15,
        instructions:
          "Repérez la construction exacte du verbe ou de la locution prépositive avant de sélectionner le pronom relatif ou la préposition appropriée.",
        allowBacktrackInExamMode: true,
        items: drillPronomsPrepositionsQuestions
      }
    ]
  },
  {
    id: "drill-lexique-implicite-oral",
    code: "DRILL-LEX",
    family: "drill",
    title: "Pièges d'examen : Paronymes, Connecteurs & Implicite oral",
    subtitle: "15 pièges ciblés (B2–C2) · 8 questions de précision lexicale + 7 écoutes TTS d'implicite",
    badge: "Drill B2–C2 · Écrit + TTS",
    levels: ["B2", "C1", "C2"],
    primaryLevel: "C1",
    totalDurationMinutes: 15,
    scoringSystem: "percent",
    passingNote: "Objectif maîtrise avancée : ≥ 80 % (12/15)",
    description:
      "Module avancé conçu pour franchir le cap C1/C2 : d'une part les paronymes classiques qui piègent même les locuteurs confirmés (« allusion/illusion », « irruption/éruption », « proscrire/prescrire », « recouvrer/recouvrir », « perpétuer/perpétrer », « somptuaire ») et les connecteurs logiques nuancés ; d'autre part le décodage de l'implicite, de l'ironie, des litotes et des refus diplomatiques à l'oral.",
    officialFormatSummary: [
      "Partie 1 — 8 questions écrites sur les paronymes et connecteurs soutenus (7 minutes).",
      "Partie 2 — 7 écoutes TTS ciblées sur l'implicite, l'ironie et les sous-entendus professionnels ou universitaires (8 minutes, 2 écoutes max)."
    ],
    sections: [
      {
        id: "drill-lex-written",
        title: "Partie 1 — Paronymes & Connecteurs logiques",
        shortTitle: "1. Paronymes & Connecteurs",
        skill: "structure",
        durationMinutes: 7,
        pointsTotal: 8,
        instructions:
          "Choisissez le terme exact en prêtant une attention particulière aux paronymes proches et à la valeur logique des connecteurs.",
        allowBacktrackInExamMode: true,
        items: drillLexiqueWrittenQuestions
      },
      {
        id: "drill-lex-listening",
        title: "Partie 2 — Implicite, Ironie & Sous-entendus à l'oral (Audio TTS)",
        shortTitle: "2. Implicite oral TTS",
        skill: "listening",
        durationMinutes: 8,
        pointsTotal: 7,
        instructions:
          "Écoutez chaque extrait attentivement pour identifier ce que le locuteur sous-entend réellement au-delà du sens littéral (refus poli, antiphrase, avertissement voilé, litote).",
        allowBacktrackInExamMode: true,
        items: drillImpliciteOralQuestions
      }
    ]
  }
];
