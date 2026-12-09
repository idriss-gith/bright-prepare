import type { ExamDefinition } from "../types/exam";

export const brightExam1: ExamDefinition = {
  id: "bright-sim-1",
  code: "BRIGHT-01",
  family: "bright",
  title: "Bright Language — Simulation Officielle 1",
  subtitle: "120 questions (60 écrites + 60 audio TTS) · Barème officiel 0 à 5 · A1 à C2",
  badge: "PRIORITAIRE",
  levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
  primaryLevel: "B2",
  totalDurationMinutes: 60,
  scoringSystem: "bright_5",
  passingNote: "Seuil Université : 3,5 / 5 (B2) · Sélectif : 4,0+ (C1)",
  description:
    "Simulation complète calibrée sur le test officiel Bright Language (Français Langue Étrangère). Évalue la maîtrise grammaticale, lexicale et la compréhension orale en contexte professionnel et universitaire, du niveau A1 au niveau C2.",
  officialFormatSummary: [
    "Partie 1 — Écrit & Grammaire : 60 QCM en 30 minutes (syntaxe, conjugaison, lexique professionnel et académique).",
    "Partie 2 — Compréhension orale : 60 QCM en 30 minutes (annonces, messages vocaux, dialogues et synthèses audio, 2 écoutes maximum).",
    "Navigation strictement linéaire en mode examen (sans retour en arrière), conforme au protocole Bright Language.",
    "Score officiel converti sur l'échelle Bright de 0 à 5 avec équivalence CECRL (A1 à C2)."
  ],
  sections: [
    {
      id: "bright1-written",
      title: "Partie 1 — Compréhension écrite, grammaire et lexique",
      shortTitle: "1. Écrit & Grammaire",
      skill: "structure",
      durationMinutes: 30,
      pointsTotal: 60,
      instructions:
        "Complétez chaque phrase en choisissant l'unique réponse correcte parmi les quatre propositions. Vous disposez de 30 minutes pour répondre aux 60 questions. En mode examen, il n'est pas possible de revenir sur une question validée.",
      allowBacktrackInExamMode: false,
      items: [
        // ============================================================
        // A1 : Q1 à Q10
        // ============================================================
        {
          id: "b1-w-01",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Prépositions et régimes verbaux",
          prompt: "Chaque été, notre équipe commerciale organise un séminaire _____ Portugal.",
          options: ["au", "à", "dans le", "en"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Devant un nom de pays masculin singulier commençant par une consonne (le Portugal), on utilise la préposition contractée « au »."
        },
        {
          id: "b1-w-02",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Vocabulaire professionnel",
          prompt: "Bonjour, j'ai un _____ à 14 heures avec la conseillère pédagogique.",
          options: ["horaire", "rendez-vous", "escalier", "dossier"],
          correctIndex: 1,
          points: 1,
          explanation:
            "« Avoir un rendez-vous avec quelqu'un » est l'expression correcte pour indiquer une rencontre planifiée à une heure précise."
        },
        {
          id: "b1-w-03",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Concordance des temps",
          prompt: "Tous les matins, mes collègues _____ le train de 8 h 15 pour venir au bureau.",
          options: ["prennent", "prenons", "prend", "prends"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le sujet « mes collègues » correspond à la troisième personne du pluriel ; au présent de l'indicatif, le verbe « prendre » se conjugue « ils prennent »."
        },
        {
          id: "b1-w-04",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Prépositions et régimes verbaux",
          prompt: "Il n'y a plus _____ papier dans l'imprimante du deuxième étage.",
          options: ["de la", "du", "des", "de"],
          correctIndex: 3,
          points: 1,
          explanation:
            "À la forme négative (« ne ... plus »), l'article partitif (« du papier ») se transforme en « de »."
        },
        {
          id: "b1-w-05",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Concordance des temps",
          prompt: "Dépêchez-vous, la conférence d'accueil _____ commencer dans cinq minutes.",
          options: ["fait", "a", "va", "est"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le futur proche se forme avec le verbe « aller » conjugué au présent suivi de l'infinitif : « la conférence va commencer »."
        },
        {
          id: "b1-w-06",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Accord du participe passé",
          prompt: "Hier soir, Camille et Nadia sont _____ très tard de la bibliothèque.",
          options: ["rentrées", "rentré", "rentrée", "rentrés"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Avec l'auxiliaire « être », le participe passé s'accorde en genre et en nombre avec le sujet. « Camille et Nadia » étant féminin pluriel, on écrit « rentrées »."
        },
        {
          id: "b1-w-07",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Prépositions et régimes verbaux",
          prompt: "Pour aller à la faculté, Thomas préfère se déplacer _____ métro.",
          options: ["à", "par", "au", "en"],
          correctIndex: 3,
          points: 1,
          explanation:
            "On emploie la préposition « en » devant un moyen de transport fermé dans lequel on entre (« en métro », « en train », « en bus »)."
        },
        {
          id: "b1-w-08",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Vocabulaire professionnel",
          prompt: "Excusez-moi, où se trouve la _____ de réunion numéro 4, s'il vous plaît ?",
          options: ["chaise", "table", "fenêtre", "salle"],
          correctIndex: 3,
          points: 1,
          explanation:
            "En contexte professionnel ou universitaire, l'espace dédié aux rencontres s'appelle une « salle de réunion »."
        },
        {
          id: "b1-w-09",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Connecteurs logiques",
          prompt: "Julien ne vient pas au déjeuner aujourd'hui _____ son train a trente minutes de retard.",
          options: ["pourtant", "parce que", "donc", "mais"],
          correctIndex: 1,
          points: 1,
          explanation:
            "La locution conjonctive « parce que » introduit une cause qui explique pourquoi Julien ne vient pas."
        },
        {
          id: "b1-w-10",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Concordance des temps",
          prompt: "La semaine dernière, nous _____ notre inscription administrative en ligne.",
          options: ["avons fait", "avons fais", "sommes fait", "faisions"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Pour une action achevée située à un moment précis du passé (« la semaine dernière »), on emploie le passé composé : « nous avons fait »."
        },

        // ============================================================
        // A2 : Q11 à Q20
        // ============================================================
        {
          id: "b1-w-11",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Concordance des temps",
          prompt: "Je _____ mes courriels quand le téléphone du secrétariat a sonné.",
          options: ["lirai", "lise", "ai lu", "lisais"],
          correctIndex: 3,
          points: 1,
          explanation:
            "L'imparfait (« je lisais ») exprime une action en cours dans le passé, interrompue par un événement ponctuel au passé composé (« a sonné »)."
        },
        {
          id: "b1-w-12",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Prépositions et régimes verbaux",
          prompt: "Le client attend toujours notre devis : peux-tu _____ envoyer le document avant midi ?",
          options: ["le", "leur", "y", "lui"],
          correctIndex: 3,
          points: 1,
          explanation:
            "On dit « envoyer quelque chose à quelqu'un ». Pour remplacer « au client » (COI singulier), on utilise le pronom « lui »."
        },
        {
          id: "b1-w-13",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Vocabulaire professionnel",
          prompt: "Veuillez trouver en _____ jointe la facture correspondant à votre commande.",
          options: ["page", "pièce", "carte", "feuille"],
          correctIndex: 1,
          points: 1,
          explanation:
            "« En pièce jointe » est l'expression standard utilisée dans les courriels pour désigner un fichier annexé au message."
        },
        {
          id: "b1-w-14",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Prépositions et régimes verbaux",
          prompt: "Claire travaille au service des ressources humaines _____ cinq ans.",
          options: ["depuis", "il y a", "dans", "pendant"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Avec un verbe au présent, « depuis » indique le point de départ ou la durée d'une action commencée dans le passé et toujours en cours."
        },
        {
          id: "b1-w-15",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Connecteurs logiques",
          prompt: "Ce nouveau logiciel de comptabilité fonctionne beaucoup _____ que l'ancien.",
          options: ["plus bon", "plus bien", "mieux", "meilleur"],
          correctIndex: 2,
          points: 1,
          explanation:
            "« Mieux » est le comparatif de supériorité de l'adverbe « bien », qui modifie ici le verbe « fonctionne » (« meilleur » modifie un nom)."
        },
        {
          id: "b1-w-16",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Prépositions et régimes verbaux",
          prompt: "Tu connais le nouveau centre de conférences à Lyon ? Oui, j'_____ suis allé le mois dernier.",
          options: ["le", "en", "y", "lui"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le pronom adverbial « y » remplace un complément de lieu introduit par « à » (« aller au centre de conférences » → « y aller »)."
        },
        {
          id: "b1-w-17",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Prépositions et régimes verbaux",
          prompt: "Reste-t-il des exemplaires du catalogue ? Oui, il _____ reste une vingtaine dans la réserve.",
          options: ["leur", "les", "y", "en"],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le pronom « en » remplace un nom introduit par un article indéfini ou partitif dans une expression de quantité (« il reste une vingtaine d'exemplaires » → « il en reste une vingtaine »)."
        },
        {
          id: "b1-w-18",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Concordance des temps",
          prompt: "Dès la rentrée prochaine, l'université _____ une nouvelle filière en gestion internationale.",
          options: ["ouvrira", "ouvrait", "avait ouvert", "a ouvert"],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'indicateur temporel « dès la rentrée prochaine » situe l'action dans l'avenir et appelle le futur simple : « ouvrira »."
        },
        {
          id: "b1-w-19",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Vocabulaire professionnel",
          prompt: "Je reste à votre entière _____ pour tout renseignement complémentaire.",
          options: ["proposition", "exposition", "disposition", "position"],
          correctIndex: 2,
          points: 1,
          explanation:
            "« Rester à l'entière disposition de quelqu'un » est une formule de politesse consacrée dans la correspondance professionnelle."
        },
        {
          id: "b1-w-20",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Connecteurs logiques",
          prompt: "Nous avons réservé la salle de conférence, _____ le vidéoprojecteur est malheureusement en panne.",
          options: ["car", "mais", "donc", "alors"],
          correctIndex: 1,
          points: 1,
          explanation:
            "La conjonction de coordination « mais » introduit une opposition ou une restriction par rapport à la première proposition."
        },

        // ============================================================
        // B1 : Q21 à Q32
        // ============================================================
        {
          id: "b1-w-21",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Pronoms relatifs",
          prompt: "C'est un projet _____ nous avons longuement discuté lors du comité de direction.",
          options: ["dont", "où", "auquel", "que"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le verbe « discuter » se construit avec la préposition « de » (« discuter d'un projet »). Le pronom relatif correspondant est « dont »."
        },
        {
          id: "b1-w-22",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Pronoms relatifs",
          prompt: "Voici la formation universitaire _____ je souhaite m'inscrire l'année prochaine.",
          options: ["dont", "auquel", "où", "à laquelle"],
          correctIndex: 3,
          points: 1,
          explanation:
            "On dit « s'inscrire à une formation ». L'antécédent « formation » étant féminin singulier, on emploie le pronom relatif composé « à laquelle »."
        },
        {
          id: "b1-w-23",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Concordance des temps",
          prompt: "Si l'agence disposait d'un budget plus important, elle _____ deux nouveaux ingénieurs.",
          options: ["a recruté", "recrutera", "recrute", "recruterait"],
          correctIndex: 3,
          points: 1,
          explanation:
            "Pour exprimer une hypothèse irréelle dans le présent, la structure est « Si + imparfait, conditionnel présent » : « si elle disposait..., elle recruterait »."
        },
        {
          id: "b1-w-24",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Concordance des temps",
          prompt: "Dès que vous _____ le contrat, merci de nous en transmettre une copie numérisée.",
          options: ["aurez signé", "avez signé", "signiez", "auriez signé"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Après « dès que », pour indiquer une action future qui devra être achevée avant une autre action, on utilise le futur antérieur : « dès que vous aurez signé »."
        },
        {
          id: "b1-w-25",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Concordance des temps",
          prompt: "En janvier dernier, la responsable a annoncé que les résultats _____ publiés le vendredi suivant.",
          options: ["soient", "auront été", "seraient", "sont"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Au discours indirect introduit par un verbe au passé (« a annoncé »), le futur simple du discours direct devient un conditionnel présent (futur dans le passé) : « seraient publiés »."
        },
        {
          id: "b1-w-26",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Prépositions et régimes verbaux",
          prompt: "Après plusieurs heures de négociation, les deux partenaires ont réussi _____ trouver un compromis.",
          options: ["de", "à", "pour", "en"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le verbe « réussir » suivi d'un infinitif se construit obligatoirement avec la préposition « à » (« réussir à faire quelque chose »)."
        },
        {
          id: "b1-w-27",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Prépositions et régimes verbaux",
          prompt: "Face à la hausse de la demande, la direction a décidé _____ prolonger les horaires d'ouverture.",
          options: ["par", "pour", "à", "de"],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le verbe « décider » est suivi de la préposition « de » devant un infinitif (« décider de faire »), contrairement à la forme pronominale « se décider à »."
        },
        {
          id: "b1-w-28",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Pronoms relatifs",
          prompt: "Expliquez-moi exactement _____ vous avez besoin pour finaliser cette commande.",
          options: ["ce que", "ce dont", "ce qui", "ce où"],
          correctIndex: 1,
          points: 1,
          explanation:
            "L'expression « avoir besoin de » appelle le pronom relatif « dont » précédé de l'antécédent neutre « ce » : « ce dont vous avez besoin »."
        },
        {
          id: "b1-w-29",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Vocabulaire professionnel",
          prompt: "En raison d'un retard imprévu, la réunion de cet après-midi doit être _____ à demain matin.",
          options: ["remplacée", "retardée", "reportée", "annulée"],
          correctIndex: 2,
          points: 1,
          explanation:
            "« Reporter une réunion à une date ultérieure » signifie la déplacer dans le temps. « Annuler » implique une suppression définitive et ne s'emploie pas avec « à demain matin »."
        },
        {
          id: "b1-w-30",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Connecteurs logiques",
          prompt: "La livraison du matériel informatique a pris du retard _____ la fermeture temporaire de l'entrepôt.",
          options: ["grâce à", "malgré", "à cause de", "afin de"],
          correctIndex: 2,
          points: 1,
          explanation:
            "La locution prépositive « à cause de » introduit une cause ayant une conséquence négative (un retard), contrairement à « grâce à » qui introduit une cause positive."
        },
        {
          id: "b1-w-31",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Vocabulaire professionnel",
          prompt: "Avant de lancer les travaux de rénovation, nous souhaitons recevoir un _____ détaillé indiquant le coût estimé.",
          options: ["devis", "reçu", "salaire", "bilan"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Un « devis » est un document écrit estimant le prix détaillé d'une prestation avant son exécution."
        },
        {
          id: "b1-w-32",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Subjonctif et indicatif",
          prompt: "Il faut absolument que tu _____ ton mémoire de master avant le 15 juin.",
          options: ["rends", "rendes", "rendras", "rendrais"],
          correctIndex: 1,
          points: 1,
          explanation:
            "La tournure impersonnelle d'obligation « il faut que » impose le subjonctif présent : « que tu rendes »."
        },

        // ============================================================
        // B2 : Q33 à Q46
        // ============================================================
        {
          id: "b1-w-33",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Accord du participe passé",
          prompt: "Les notes que le directeur a _____ ce matin sont excellentes.",
          options: ["signée", "signés", "signé", "signées"],
          correctIndex: 3,
          points: 1,
          explanation:
            "Avec l'auxiliaire « avoir », le participe passé s'accorde avec le COD placé avant le verbe. Ici, « que » représente « les notes » (féminin pluriel) : on écrit « signées »."
        },
        {
          id: "b1-w-34",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Accord du participe passé",
          prompt: "Les deux chefs de projet se sont _____ toute la matinée pour régler ce litige.",
          options: ["téléphonées", "téléphoné", "téléphonés", "téléphonée"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le verbe « téléphoner à quelqu'un » est transitif indirect : le pronom réfléchi « se » est COI. Le participe passé d'un verbe pronominal sans COD antéposé reste donc invariable (« téléphoné »)."
        },
        {
          id: "b1-w-35",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Accord du participe passé",
          prompt: "Les membres du jury se sont _____ plusieurs questions sur la faisabilité du budget.",
          options: ["posé", "posée", "posés", "posées"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Ils ont posé « plusieurs questions » (COD placé après le verbe) à « eux-mêmes » (« se » = COI). Le COD étant postposé, le participe passé « posé » demeure invariable."
        },
        {
          id: "b1-w-36",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Subjonctif et indicatif",
          prompt: "Il est indispensable que le dossier _____ avant la fin de la semaine.",
          options: ["est finalisé", "sera finalisé", "aurait été finalisé", "soit finalisé"],
          correctIndex: 3,
          points: 1,
          explanation:
            "L'expression de nécessité « il est indispensable que » exige le subjonctif. À la voix passive, le subjonctif présent se forme avec « soit » + participe passé : « soit finalisé »."
        },
        {
          id: "b1-w-37",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Subjonctif et indicatif",
          prompt: "Nous devons vérifier l'ensemble des annexes avant que le rapport ne _____ imprimé.",
          options: ["sera", "était", "est", "soit"],
          correctIndex: 3,
          points: 1,
          explanation:
            "La locution conjonctive temporelle « avant que » est toujours suivie du subjonctif (« avant que le rapport ne soit imprimé »)."
        },
        {
          id: "b1-w-38",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Concordance des temps",
          prompt: "Si nous avions anticipé cette hausse des prix, nous _____ notre stratégie commerciale.",
          options: ["modifierions", "avions modifié", "aurions modifié", "modifierons"],
          correctIndex: 2,
          points: 1,
          explanation:
            "L'hypothèse irréelle dans le passé associe « Si + plus-que-parfait » dans la subordonnée et le conditionnel passé dans la principale : « nous aurions modifié »."
        },
        {
          id: "b1-w-39",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Subjonctif et indicatif",
          prompt: "La direction espère vivement que la nouvelle politique de télétravail _____ aux salariés.",
          options: ["eût convenu", "ait convenu", "conviendra", "convienne"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Piège classique : contrairement aux verbes de souhait comme « souhaiter que », le verbe « espérer que » (à la forme affirmative) se construit avec l'indicatif : « conviendra »."
        },
        {
          id: "b1-w-40",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Subjonctif et indicatif",
          prompt: "Je ne pense pas que ce prestataire _____ en mesure de respecter des délais aussi courts.",
          options: ["sera", "est", "était", "soit"],
          correctIndex: 3,
          points: 1,
          explanation:
            "Les verbes d'opinion (« penser », « croire ») employés à la forme négative introduisent un doute et entraînent l'usage du subjonctif : « soit »."
        },
        {
          id: "b1-w-41",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Connecteurs logiques",
          prompt: "Le secrétariat a envoyé un rappel à tous les étudiants _____ chacun puisse valider son inscription à temps.",
          options: ["en vue de", "afin que", "de manière à", "afin de"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Les sujets des deux propositions étant distincts (« le secrétariat » et « chacun »), il faut utiliser la conjonction « afin que » suivie du subjonctif, et non une locution prépositive suivie de l'infinitif."
        },
        {
          id: "b1-w-42",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Concordance des temps",
          prompt: "Toutes les demandes de remboursement déposées en avril _____ traitées d'ici vendredi soir.",
          options: ["seront été", "auront été", "aient été", "avaient été"],
          correctIndex: 1,
          points: 1,
          explanation:
            "À la voix passive, le futur antérieur (« auront été traitées ») exprime qu'une action sera achevée avant une échéance future (« d'ici vendredi soir »)."
        },
        {
          id: "b1-w-43",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Pronoms relatifs",
          prompt: "Le colloque au cours _____ cette réforme a été présentée a réuni deux cents chercheurs.",
          options: ["de lequel", "dont", "duquel", "auquel"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Après la locution prépositive « au cours de », le pronom relatif masculin singulier se contracte obligatoirement : « de + lequel » donne « duquel »."
        },
        {
          id: "b1-w-44",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Vocabulaire professionnel",
          prompt: "Nous vous remercions par avance de bien vouloir _____ réception de ce courrier recommandé.",
          options: ["accuser", "signaler", "notifier", "prononcer"],
          correctIndex: 0,
          points: 1,
          explanation:
            "En français administratif et juridique, « accuser réception d'un document » signifie confirmer formellement qu'on l'a bien reçu."
        },
        {
          id: "b1-w-45",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Vocabulaire professionnel",
          prompt: "Pour modifier le salaire ou les horaires d'un contrat de travail déjà signé, l'employeur doit rédiger un _____.",
          options: ["avis", "avenant", "arrêté", "acompte"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Un « avenant » est un document juridique annexé à un contrat existant afin d'en modifier ou d'en compléter certaines clauses."
        },
        {
          id: "b1-w-46",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Subjonctif et indicatif",
          prompt: "La banque acceptera de financer votre projet, à condition que vous _____ un apport personnel suffisant.",
          options: ["fournissiez", "fournirez", "fournissez", "fourniriez"],
          correctIndex: 0,
          points: 1,
          explanation:
            "La locution conjonctive « à condition que » exige le subjonctif présent. Pour un verbe du deuxième groupe (« fournir »), la deuxième personne du pluriel au subjonctif présent est « vous fournissiez »."
        },

        // ============================================================
        // C1 : Q47 à Q54
        // ============================================================
        {
          id: "b1-w-47",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Connecteurs logiques",
          prompt: "_____ les difficultés économiques actuelles, l'entreprise a réussi à augmenter son chiffre d'affaires.",
          options: ["Encore que", "Malgré", "Quoique", "Bien que"],
          correctIndex: 1,
          points: 1,
          explanation:
            "« Malgré » est une préposition qui introduit un groupe nominal (« les difficultés économiques actuelles »). « Bien que », « quoique » et « encore que » sont des conjonctions qui exigent un verbe conjugué au subjonctif."
        },
        {
          id: "b1-w-48",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Subjonctif et indicatif",
          prompt: "_____ l'on puisse penser de cette réforme fiscale, ses premiers effets budgétaires sont indéniables.",
          options: ["Quoique", "Bien que", "Pourtant", "Quoi que"],
          correctIndex: 3,
          points: 1,
          explanation:
            "« Quoi que » (en deux mots) signifie « quelle que soit la chose que » et occupe ici la fonction COD du verbe « penser ». « Quoique » (en un mot) équivaut à « bien que » et ne peut être complément d'objet."
        },
        {
          id: "b1-w-49",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Syntaxe soutenue",
          prompt: "Nous maintiendrons le lancement du produit en octobre, à moins qu'un imprévu majeur _____ vienne bouleverser le calendrier.",
          options: ["ne pas", "ne", "point", "pas"],
          correctIndex: 1,
          points: 1,
          explanation:
            "En registre soutenu, la locution « à moins que » s'accompagne d'un « ne » explétif (sans valeur négative) placé devant le verbe au subjonctif."
        },
        {
          id: "b1-w-50",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Syntaxe soutenue",
          prompt: "Les coûts de production ont chuté cette année ; aussi _____ dégager une marge bénéficiaire record.",
          options: ["la filiale a-t-elle pu", "la filiale a pu", "a pu la filiale", "pouvait-elle la filiale"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Placé en tête de proposition au sens consécutif de « c'est pourquoi », l'adverbe « aussi » impose l'inversion complexe avec un sujet nominal : « aussi la filiale a-t-elle pu »."
        },
        {
          id: "b1-w-51",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Vocabulaire professionnel",
          prompt: "Compte tenu de la _____ économique internationale incertaine, le conseil d'administration privilégie la prudence.",
          options: ["couverture", "joncture", "conjoncture", "conjecture"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Attention aux paronymes : la « conjoncture » désigne l'état d'une situation économique ou politique à un moment donné, tandis qu'une « conjecture » est une supposition ou une hypothèse."
        },
        {
          id: "b1-w-52",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Vocabulaire professionnel",
          prompt: "L'université a invité un _____ spécialiste du droit européen pour inaugurer le cycle de conférences.",
          options: ["permanent", "imminent", "pertinent", "éminent"],
          correctIndex: 3,
          points: 1,
          explanation:
            "« Éminent » qualifie une personne remarquable par son savoir ou son prestige. Son paronyme « imminent » signifie « qui est sur le point d'arriver »."
        },
        {
          id: "b1-w-53",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Connecteurs logiques",
          prompt: "Le contrat prévoyait une livraison le 10 mars ; _____, aucun colis n'était encore arrivé à la fin du mois.",
          options: ["or", "de surcroît", "par conséquent", "en outre"],
          correctIndex: 0,
          points: 1,
          explanation:
            "« Or » introduit un élément nouveau qui s'oppose au fait précédemment énoncé et fait progresser l'argumentation. Les trois autres connecteurs expriment l'addition ou la conséquence."
        },
        {
          id: "b1-w-54",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Accord du participe passé",
          prompt: "Les experts que nous avons _____ intervenir lors du colloque ont convaincu l'auditoire.",
          options: ["entendu", "entendue", "entendus", "entendues"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le participe passé d'un verbe de perception suivi d'un infinitif s'accorde avec le COD antéposé lorsque celui-ci fait l'action exprimée par l'infinitif. Ici, ce sont bien « les experts » qui interviennent : « entendus »."
        },

        // ============================================================
        // C2 : Q55 à Q60
        // ============================================================
        {
          id: "b1-w-55",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Subjonctif et indicatif",
          prompt: "Bien que le conseil scientifique _____ de sérieuses réserves l'an dernier, le ministère maintient aujourd'hui son calendrier initial.",
          options: ["aura formulé", "formulait", "ait formulé", "formule"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Après « bien que », le subjonctif est obligatoire. Pour marquer l'antériorité d'un fait accompli l'an dernier par rapport à la principale au présent, on utilise le subjonctif passé : « ait formulé »."
        },
        {
          id: "b1-w-56",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Subjonctif et indicatif",
          prompt: "_____ l'intervention décisive du médiateur, les négociations auraient définitivement échoué.",
          options: ["N'eût été", "N'aurait été", "N'était pas", "Ne soit"],
          correctIndex: 0,
          points: 1,
          explanation:
            "La tournure soutenue « N'eût été + groupe nominal » (au plus-que-parfait du subjonctif) équivaut à « Sans... » dans une hypothèse irréelle du passé."
        },
        {
          id: "b1-w-57",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Syntaxe soutenue",
          prompt: "_____ rigoureuse que puisse paraître cette méthodologie, elle présente néanmoins certains biais statistiques.",
          options: ["Tant", "Autant", "Pour", "Malgré"],
          correctIndex: 2,
          points: 1,
          explanation:
            "En français académique et littéraire, la structure « Pour + adjectif + que + subjonctif » exprime une concession de haut degré (« aussi rigoureuse qu'elle puisse paraître »)."
        },
        {
          id: "b1-w-58",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Syntaxe soutenue",
          prompt: "_____ soient les conclusions de l'audit interne, la direction s'engage à les rendre publiques.",
          options: ["Quelques", "Quelque", "Quelles que", "Quels que"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Devant le verbe « être » au subjonctif, on écrit « quel que » en deux mots et l'adjectif « quel » s'accorde avec le sujet (« les conclusions », féminin pluriel) : « Quelles que soient »."
        },
        {
          id: "b1-w-59",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Vocabulaire professionnel",
          prompt: "Les candidats devront joindre une attestation de niveau linguistique et, _____, une lettre de recommandation académique.",
          options: ["en pure perte", "le cas échéant", "à brûle-pourpoint", "à l'insu de"],
          correctIndex: 1,
          points: 1,
          explanation:
            "La locution formelle « le cas échéant » signifie « si le cas se présente » ou « s'il y a lieu ». Elle est très usitée dans les règlements universitaires et administratifs."
        },
        {
          id: "b1-w-60",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Syntaxe soutenue",
          prompt: "Cette étude ouvre des pistes prometteuses ; elle ne répond pas pour autant à toutes les interrogations, _____.",
          options: ["à plus forte raison", "tant s'en faut", "quoi qu'il en coûte", "de bon aloi"],
          correctIndex: 1,
          points: 1,
          explanation:
            "La locution idiomatique soutenue « tant s'en faut » signifie « loin de là, il s'en manque de beaucoup » et renforce une affirmation négative."
        }
      ]
    },
    {
      id: "bright1-listening",
      title: "Partie 2 — Compréhension orale",
      shortTitle: "2. Compréhension orale",
      skill: "listening",
      durationMinutes: 30,
      pointsTotal: 60,
      instructions:
        "Écoutez attentivement chaque extrait sonore, puis sélectionnez l'unique réponse correcte. En mode examen, chaque enregistrement peut être écouté 2 fois maximum et le retour en arrière n'est pas autorisé.",
      allowBacktrackInExamMode: false,
      items: [
        // ============================================================
        // A1 : Q61 à Q70 (b1-l-01 à b1-l-10)
        // ============================================================
        {
          id: "b1-l-01",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Annonces et horaires",
          prompt: "À quelle heure la bibliothèque universitaire ferme-t-elle le samedi ?",
          inlineAudio: {
            id: "b1-aud-01",
            title: "Horaires de la bibliothèque universitaire",
            context: "Vous écoutez le message d'accueil téléphonique d'une bibliothèque universitaire.",
            script:
              "Bienvenue à la bibliothèque universitaire Saint-Michel. Nos salles sont ouvertes du lundi au vendredi de 8 h 30 à 20 heures, et le samedi de 9 h 30 à 17 heures. La bibliothèque est fermée le dimanche.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 13
          },
          options: ["À 20 heures", "À 17 heures", "À 9 h 30", "À 19 heures"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le message indique que le samedi la bibliothèque est ouverte « de 9 h 30 à 17 heures » (20 heures correspond à la fermeture en semaine)."
        },
        {
          id: "b1-l-02",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Quel numéro faut-il composer pour joindre le secrétariat ?",
          inlineAudio: {
            id: "b1-aud-02",
            title: "Numéro du secrétariat",
            context: "Vous écoutez un message laissé sur votre répondeur professionnel.",
            script:
              "Bonjour, c'est Hélène du service comptabilité. Pour toute question sur votre contrat, merci d'appeler directement notre secrétariat au 01 44 28 76 19, du lundi au vendredi.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 12
          },
          options: ["01 44 28 66 19", "01 44 28 96 19", "01 44 38 76 19", "01 44 28 76 19"],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le numéro annoncé est « 01 44 28 76 19 » (soixante-seize, à ne pas confondre avec soixante-six ou quatre-vingt-seize)."
        },
        {
          id: "b1-l-03",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Annonces et horaires",
          prompt: "Où a lieu finalement le cours d'économie de 14 heures ?",
          inlineAudio: {
            id: "b1-aud-03",
            title: "Changement de salle sur le campus",
            context: "Vous entendez cette annonce dans le hall de votre faculté.",
            script:
              "Attention, mesdames et messieurs les étudiants : le cours d'économie de 14 heures, initialement prévu en salle B12, aura lieu exceptionnellement dans l'amphithéâtre C4 au rez-de-chaussée.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 12
          },
          options: ["Dans l'amphithéâtre C12", "Dans l'amphithéâtre C4", "En salle B4", "En salle B12"],
          correctIndex: 1,
          points: 1,
          explanation:
            "La salle B12 était la salle initiale ; l'annonce précise que le cours aura lieu exceptionnellement « dans l'amphithéâtre C4 »."
        },
        {
          id: "b1-l-04",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Quel jour aura lieu le nouveau rendez-vous ?",
          inlineAudio: {
            id: "b1-aud-04",
            title: "Report de rendez-vous",
            context: "Un conseiller pédagogique laisse un message sur votre messagerie vocale.",
            script:
              "Bonjour, c'est monsieur Garnier. Je suis désolé, je dois déplacer notre rendez-vous du mardi 12 mars. Je vous propose de nous voir le jeudi 14 mars à 10 heures dans mon bureau.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 12
          },
          options: ["Le mercredi 13 mars", "Le mardi 12 mars", "Le jeudi 14 mars", "Le vendredi 15 mars"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Monsieur Garnier déplace le rendez-vous du mardi 12 mars au « jeudi 14 mars à 10 heures »."
        },
        {
          id: "b1-l-05",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Annonces et horaires",
          prompt: "Jusqu'à quelle heure peut-on déjeuner à la cafétéria ?",
          inlineAudio: {
            id: "b1-aud-05",
            title: "Annonce à la cafétéria d'entreprise",
            context: "Vous entendez une annonce dans les locaux de votre entreprise.",
            script:
              "Chers collègues, aujourd'hui la cafétéria vous propose du saumon grillé accompagné de légumes de saison et une tarte aux pommes. Nous vous rappelons que le service du midi se termine à 14 h 15.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 12
          },
          options: ["Jusqu'à 14 h 15", "Jusqu'à 15 heures", "Jusqu'à 14 h 30", "Jusqu'à 13 h 45"],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'annonce rappelle clairement que « le service du midi se termine à 14 h 15 »."
        },
        {
          id: "b1-l-06",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Dialogues quotidiens",
          prompt: "Qu'est-ce que Julie apporte pour la pause du matin ?",
          inlineAudio: {
            id: "b1-aud-06",
            title: "Message vocal d'une collègue",
            context: "Une collègue vous laisse un message vocal avant d'arriver au bureau.",
            script:
              "Salut, c'est Julie ! Je passe devant la boulangerie, donc j'apporte des croissants pour la pause de 10 heures. Est-ce que tu pourras préparer le café en attendant ? À tout de suite !",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 11
          },
          options: ["Du café", "Des croissants", "Du jus d'orange", "Des gâteaux au chocolat"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Julie dit « j'apporte des croissants » et demande à son collègue de préparer le café."
        },
        {
          id: "b1-l-07",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Annonces et horaires",
          prompt: "Que doivent présenter les visiteurs pour recevoir un badge ?",
          inlineAudio: {
            id: "b1-aud-07",
            title: "Consigne à l'accueil d'un immeuble",
            context: "Vous entendez cette consigne à l'entrée d'un immeuble de bureaux.",
            script:
              "Bienvenue au siège social d'EuroTech. Tous les visiteurs doivent retirer un badge à l'accueil du rez-de-chaussée en présentant une pièce d'identité en cours de validité.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 11
          },
          options: ["Une pièce d'identité", "Une carte bancaire", "Une photo récente", "Une invitation écrite"],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'annonce demande aux visiteurs de présenter « une pièce d'identité en cours de validité »."
        },
        {
          id: "b1-l-08",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Quel jour la librairie est-elle fermée ?",
          inlineAudio: {
            id: "b1-aud-08",
            title: "Message d'une librairie universitaire",
            context: "Une librairie vous appelle au sujet d'un livre que vous avez commandé.",
            script:
              "Bonjour, ici la librairie du Campus. Le manuel de droit que vous avez commandé vient d'arriver. Vous pouvez venir le chercher dès demain entre 9 heures et 18 h 30. Attention, nous sommes fermés le lundi.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 13
          },
          options: ["Le lundi", "Le mardi", "Le samedi", "Le dimanche uniquement"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le libraire précise à la fin du message : « Attention, nous sommes fermés le lundi »."
        },
        {
          id: "b1-l-09",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Annonces et horaires",
          prompt: "Que doivent faire les visiteurs maintenant ?",
          inlineAudio: {
            id: "b1-aud-09",
            title: "Fermeture d'un musée",
            context: "Vous entendez cette annonce dans les salles d'exposition d'un musée.",
            script:
              "Mesdames et messieurs, votre attention s'il vous plaît. Le musée va fermer ses portes dans quinze minutes. Nous vous prions de bien vouloir vous diriger calmement vers la sortie principale.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 11
          },
          options: [
            "Rejoindre la visite guidée",
            "Se diriger vers la sortie principale",
            "Attendre quinze minutes dans le hall",
            "Acheter un billet à la caisse"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le musée ferme dans quinze minutes et demande aux visiteurs de « se diriger calmement vers la sortie principale »."
        },
        {
          id: "b1-l-10",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Quand le livreur doit-il passer au bureau ?",
          inlineAudio: {
            id: "b1-aud-10",
            title: "Confirmation de livraison",
            context: "Un transporteur laisse un message pour la livraison d'un colis.",
            script:
              "Bonjour, société Rapide Express. Nous vous informons que votre colis de fournitures de bureau sera livré demain matin entre 9 heures et 11 heures. Merci d'assurer une présence à l'accueil.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 12
          },
          options: [
            "Demain après-midi à partir de 14 heures",
            "Demain matin entre 9 heures et 11 heures",
            "Aujourd'hui avant midi",
            "En fin de semaine prochaine"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le message précise explicitement que la livraison aura lieu « demain matin entre 9 heures et 11 heures »."
        },

        // ============================================================
        // A2 : Q71 à Q80 (b1-l-11 à b1-l-20)
        // ============================================================
        {
          id: "b1-l-11",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Annonces et horaires",
          prompt: "Quelle est la cause du retard du TGV à destination de Marseille ?",
          inlineAudio: {
            id: "b1-aud-11",
            title: "Annonce SNCF en gare",
            context: "Vous êtes sur le quai d'une grande gare française.",
            script:
              "Votre attention, s'il vous plaît. En raison d'un incident technique sur la signalisation, le TGV numéro 6214 à destination de Marseille Saint-Charles est annoncé avec un retard d'environ vingt-cinq minutes. Le départ s'effectuera voie H.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 15
          },
          options: [
            "Un problème technique sur la signalisation",
            "Une grève du personnel de bord",
            "Un changement de quai de dernière minute",
            "De mauvaises conditions météorologiques"
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'annonce indique que le retard est dû à « un incident technique sur la signalisation »."
        },
        {
          id: "b1-l-12",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Annonces et horaires",
          prompt: "Quels passagers sont invités à embarquer juste après les passagers prioritaires ?",
          inlineAudio: {
            id: "b1-aud-12",
            title: "Annonce d'embarquement à l'aéroport",
            context: "Vous attendez votre vol en salle d'embarquement.",
            script:
              "Mesdames et messieurs, nous allons commencer l'embarquement du vol 1480 à destination de Genève, porte B22. Nous invitons d'abord les passagers prioritaires à se présenter, suivis immédiatement des voyageurs installés aux rangées 20 à 35.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 16
          },
          options: [
            "Les familles avec enfants",
            "Les passagers des rangées 1 à 19",
            "Tous les passagers sans bagage en soute",
            "Les passagers des rangées 20 à 35"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Les passagers prioritaires sont suivis immédiatement des « voyageurs installés aux rangées 20 à 35 »."
        },
        {
          id: "b1-l-13",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Comment peut-on prolonger la durée d'emprunt des livres ?",
          inlineAudio: {
            id: "b1-aud-13",
            title: "Rappel de la médiathèque",
            context: "La bibliothèque municipale vous laisse un message automatique.",
            script:
              "Bonjour, la médiathèque centrale vous rappelle que vos deux ouvrages doivent être rapportés avant samedi. Si vous souhaitez prolonger votre prêt de deux semaines, vous pouvez le faire directement depuis votre espace en ligne, sauf si un autre lecteur a réservé ces titres.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 17
          },
          options: [
            "Uniquement en venant sur place avant vendredi",
            "En payant un supplément de deux euros",
            "En passant par son espace personnel sur Internet",
            "En envoyant un courrier postal au directeur"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le message précise qu'on peut prolonger le prêt « directement depuis votre espace en ligne »."
        },
        {
          id: "b1-l-14",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Dialogues quotidiens",
          prompt: "Quand Paul et Sophie décident-ils de se réunir ?",
          inlineAudio: {
            id: "b1-aud-14",
            title: "Planification d'une réunion",
            context: "Deux collègues fixent la date d'un point de travail.",
            script:
              "Paul : Salut Sophie, est-ce qu'on pourrait faire le point sur le dossier client mercredi matin ? Sophie : Mercredi, ça va être compliqué, je suis en déplacement à Nantes toute la journée. Jeudi à 15 heures, tu serais libre ? Paul : Parfait pour jeudi 15 heures, je réserve la petite salle.",
            turns: [
              {
                speaker: "A",
                speakerName: "Paul",
                text: "Salut Sophie, est-ce qu'on pourrait faire le point sur le dossier client mercredi matin ?"
              },
              {
                speaker: "B",
                speakerName: "Sophie",
                text: "Mercredi, ça va être compliqué, je suis en déplacement à Nantes toute la journée. Jeudi à 15 heures, tu serais libre ?"
              },
              {
                speaker: "A",
                speakerName: "Paul",
                text: "Parfait pour jeudi 15 heures, je réserve la petite salle."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 18
          },
          options: ["Jeudi à 15 heures", "Mercredi matin", "Mercredi à 15 heures", "Jeudi matin à Nantes"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Sophie est absente mercredi ; elle propose jeudi à 15 heures et Paul valide cet horaire."
        },
        {
          id: "b1-l-15",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Que doivent faire les employés avant de quitter le bureau ce soir ?",
          inlineAudio: {
            id: "b1-aud-15",
            title: "Maintenance informatique",
            context: "Vous écoutez un message du service informatique de votre entreprise.",
            script:
              "Bonjour à toutes et à tous. Une mise à jour importante du réseau aura lieu ce soir à partir de 20 heures. Avant de partir, merci de bien sauvegarder vos fichiers sur le serveur et d'éteindre complètement votre ordinateur.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 15
          },
          options: [
            "Enregistrer leurs documents et éteindre leur poste",
            "Travailler depuis chez eux dès 18 heures",
            "Changer immédiatement leur mot de passe",
            "Laisser leur ordinateur allumé toute la nuit"
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le service informatique demande de « sauvegarder vos fichiers sur le serveur » et « d'éteindre complètement votre ordinateur »."
        },
        {
          id: "b1-l-16",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Dialogues quotidiens",
          prompt: "Que doit faire l'étudiant pour obtenir une nouvelle clé de chambre ?",
          inlineAudio: {
            id: "b1-aud-16",
            title: "Perte de clé en résidence universitaire",
            context: "Un étudiant s'adresse à la gardienne de sa résidence.",
            script:
              "Étudiant : Bonjour madame, je suis désolé, j'ai perdu la clé de ma chambre ce matin. Gardienne : Ce n'est pas grave, je vais vous ouvrir avec le passe. Par contre, pour en refaire une nouvelle, vous devrez passer au bureau administratif et régler quinze euros.",
            turns: [
              {
                speaker: "A",
                speakerName: "Étudiant",
                text: "Bonjour madame, je suis désolé, j'ai perdu la clé de ma chambre ce matin."
              },
              {
                speaker: "B",
                speakerName: "Gardienne",
                text: "Ce n'est pas grave, je vais vous ouvrir avec le passe. Par contre, pour en refaire une nouvelle, vous devrez passer au bureau administratif et régler quinze euros."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 17
          },
          options: [
            "Remplir un formulaire à la police",
            "Se rendre au bureau administratif et payer quinze euros",
            "Aller chez un serrurier en ville",
            "Payer quinze euros directement à la gardienne"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "La gardienne lui ouvre provisoirement, mais lui précise qu'il doit « passer au bureau administratif et régler quinze euros » pour refaire la clé."
        },
        {
          id: "b1-l-17",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Annonces et horaires",
          prompt: "Pourquoi le métro ne s'arrête-t-il pas à la station Châtelet ?",
          inlineAudio: {
            id: "b1-aud-17",
            title: "Annonce dans le métro",
            context: "Vous entendez cette annonce sonore dans une rame de métro.",
            script:
              "Mesdames et messieurs, en raison d'un bagage oublié sur le quai, la station Châtelet n'est actuellement pas desservie sur la ligne 4. Nous vous invitons à descendre aux stations Les Halles ou Cité.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 14
          },
          options: [
            "À cause d'une affluence trop importante",
            "À cause d'une coupure d'électricité",
            "À cause de travaux sur les escalators",
            "À cause d'un bagage laissé sans surveillance"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "L'annonce indique que la station n'est pas desservie « en raison d'un bagage oublié sur le quai »."
        },
        {
          id: "b1-l-18",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Quels frais le voyageur devra-t-il régler directement à l'hôtel ?",
          inlineAudio: {
            id: "b1-aud-18",
            title: "Confirmation d'hôtel pour un déplacement",
            context: "L'agence de voyages de votre entreprise confirme votre réservation.",
            script:
              "Bonjour, votre réservation à l'hôtel Mercure près de la gare de Lyon Part-Dieu est confirmée pour les nuits de mardi et mercredi. La chambre et le petit-déjeuner sont déjà pris en charge par votre société, mais la taxe de séjour reste à régler sur place.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 17
          },
          options: [
            "La taxe de séjour",
            "Les petits-déjeuners des deux matins",
            "La deuxième nuit d'hôtel",
            "Le billet de train pour Lyon"
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "La chambre et le petit-déjeuner sont payés par l'entreprise, « mais la taxe de séjour reste à régler sur place »."
        },
        {
          id: "b1-l-19",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Dialogues quotidiens",
          prompt: "Que reste-t-il à faire pour Mehdi avant l'exposé ?",
          inlineAudio: {
            id: "b1-aud-19",
            title: "Préparation d'un exposé universitaire",
            context: "Deux étudiants vérifient l'avancement de leur présentation orale.",
            script:
              "Léa : J'ai terminé les diapositives et j'ai corrigé les fautes d'orthographe. Et toi, où en es-tu ? Mehdi : J'ai fini mon texte hier soir, mais je dois encore imprimer nos fiches et réserver le vidéoprojecteur auprès du secrétariat.",
            turns: [
              {
                speaker: "A",
                speakerName: "Léa",
                text: "J'ai terminé les diapositives et j'ai corrigé les fautes d'orthographe. Et toi, où en es-tu ?"
              },
              {
                speaker: "B",
                speakerName: "Mehdi",
                text: "J'ai fini mon texte hier soir, mais je dois encore imprimer nos fiches et réserver le vidéoprojecteur auprès du secrétariat."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 17
          },
          options: [
            "Rédiger son texte d'intervention",
            "Corriger les fautes d'orthographe",
            "Terminer les diapositives",
            "Imprimer les fiches et réserver le projecteur"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Mehdi a déjà fini son texte, mais il doit « encore imprimer nos fiches et réserver le vidéoprojecteur »."
        },
        {
          id: "b1-l-20",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Annonces et horaires",
          prompt: "Où les visiteurs doivent-ils aller pour s'inscrire aux ateliers CV ?",
          inlineAudio: {
            id: "b1-aud-20",
            title: "Annonce dans un salon étudiant",
            context: "Vous visitez un forum des métiers et des stages.",
            script:
              "Bienvenue au forum annuel de l'emploi étudiant. La conférence sur les stages à l'étranger débutera à 11 heures dans le hall Nord. Pour participer aux ateliers de relecture de CV cet après-midi, inscrivez-vous dès maintenant au stand numéro 8.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 16
          },
          options: [
            "Dans le hall Nord",
            "Au stand numéro 8",
            "À l'entrée principale du forum",
            "Au stand numéro 11"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le hall Nord accueille la conférence de 11 heures ; les inscriptions aux ateliers CV se font « au stand numéro 8 »."
        },

        // ============================================================
        // B1 : Q81 à Q92 (b1-l-21 à b1-l-32)
        // ============================================================
        {
          id: "b1-l-21",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Quel document manque-t-il pour compléter le dossier de candidature ?",
          inlineAudio: {
            id: "b1-aud-21",
            title: "Appel du service des admissions",
            context: "Le service de la scolarité d'une université vous laisse un message vocal.",
            script:
              "Bonjour, ici le bureau des admissions en Master 1. Nous avons bien reçu votre lettre de motivation et votre attestation de niveau de français, mais votre dossier reste incomplet : il nous manque la traduction certifiée de votre relevé de notes. Merci de la déposer sur la plateforme avant vendredi 17 heures.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 20
          },
          options: [
            "La traduction officielle du relevé de notes",
            "Une copie du passeport en cours de validité",
            "La lettre de motivation signée",
            "L'attestation de niveau de français"
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "La lettre de motivation et l'attestation de français ont bien été reçues ; il manque « la traduction certifiée de votre relevé de notes »."
        },
        {
          id: "b1-l-22",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Dialogues quotidiens",
          prompt: "Quelle décision Claire et Nicolas prennent-ils finalement ?",
          inlineAudio: {
            id: "b1-aud-22",
            title: "Choix d'un imprimeur",
            context: "Deux collègues comparent des fournisseurs pour les brochures d'un salon.",
            script:
              "Claire : Franchement, les tarifs de ChronoPrint ont encore augmenté de dix pour cent cette année, je trouve ça excessif. Nicolas : C'est vrai, mais ce sont les seuls qui garantissent une livraison en vingt-quatre heures sans faute d'impression. Claire : Oui, mais on a deux semaines d'avance cette fois. Nicolas : D'accord, demandons deux autres devis dès aujourd'hui pour comparer sérieusement.",
            turns: [
              {
                speaker: "A",
                speakerName: "Claire",
                text: "Franchement, les tarifs de ChronoPrint ont encore augmenté de dix pour cent cette année, je trouve ça excessif."
              },
              {
                speaker: "B",
                speakerName: "Nicolas",
                text: "C'est vrai, mais ce sont les seuls qui garantissent une livraison en vingt-quatre heures sans faute d'impression."
              },
              {
                speaker: "A",
                speakerName: "Claire",
                text: "Oui, mais on a deux semaines d'avance cette fois."
              },
              {
                speaker: "B",
                speakerName: "Nicolas",
                text: "D'accord, demandons deux autres devis dès aujourd'hui pour comparer sérieusement."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 24
          },
          options: [
            "Imprimer les brochures directement au bureau",
            "Demander des devis à d'autres prestataires",
            "Rester immédiatement chez ChronoPrint sans comparer",
            "Reporter le salon de deux semaines"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Comme ils disposent de deux semaines d'avance, ils décident de « demander deux autres devis dès aujourd'hui pour comparer »."
        },
        {
          id: "b1-l-23",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Dialogues quotidiens",
          prompt: "À quelle condition la responsable accepte-t-elle les jours de congé de Karim ?",
          inlineAudio: {
            id: "b1-aud-23",
            title: "Demande de congé",
            context: "Un employé parle à sa responsable hiérarchique.",
            script:
              "Karim : Bonjour madame, j'aimerais poser le jeudi 28 et le vendredi 29 mai pour le mariage de ma sœur. Responsable : C'est une période assez chargée avec la clôture mensuelle, mais je comprends. Je valide tes deux jours, à condition que tu formes Camille sur le tableau de suivi client avant ton départ.",
            turns: [
              {
                speaker: "A",
                speakerName: "Karim",
                text: "Bonjour madame, j'aimerais poser le jeudi 28 et le vendredi 29 mai pour le mariage de ma sœur."
              },
              {
                speaker: "B",
                speakerName: "Responsable",
                text: "C'est une période assez chargée avec la clôture mensuelle, mais je comprends. Je valide tes deux jours, à condition que tu formes Camille sur le tableau de suivi client avant ton départ."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 21
          },
          options: [
            "Qu'il reste joignable par téléphone pendant le mariage",
            "Qu'il termine seul la clôture mensuelle avant de partir",
            "Qu'il explique le fonctionnement du suivi client à sa collègue",
            "Qu'il rattrape ses heures le samedi suivant"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "La responsable accepte la demande à condition que Karim « forme Camille sur le tableau de suivi client avant son départ »."
        },
        {
          id: "b1-l-24",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Pourquoi le garagiste demande-t-il qu'on le rappelle avant 16 heures ?",
          inlineAudio: {
            id: "b1-aud-24",
            title: "Appel du garage automobile",
            context: "Un mécanicien vous laisse un message au sujet d'un véhicule de fonction.",
            script:
              "Bonjour, garage Moreau à l'appareil. La révision et le changement des plaquettes de frein sur votre véhicule de société sont terminés. En revanche, nous avons constaté que les deux pneus avant sont très usés. Rappelez-nous avant 16 heures pour nous dire si vous nous autorisez à les remplacer aujourd'hui.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 20
          },
          options: [
            "Pour donner son accord au changement des pneus avant",
            "Pour fixer un nouveau rendez-vous la semaine prochaine",
            "Pour venir récupérer la voiture avant la fermeture",
            "Pour confirmer la réparation des freins"
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Les freins sont déjà terminés ; le garage attend l'accord du client avant 16 heures pour remplacer « les deux pneus avant »."
        },
        {
          id: "b1-l-25",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Dialogues quotidiens",
          prompt: "Pourquoi Élodie et Antoine écartent-ils l'idée du château à la campagne ?",
          inlineAudio: {
            id: "b1-aud-25",
            title: "Organisation d'un séminaire d'équipe",
            context: "Deux chargés de communication choisissent le lieu d'un séminaire.",
            script:
              "Élodie : J'ai repéré un superbe château en pleine nature pour le séminaire d'automne, et les tarifs restent raisonnables. Antoine : Le cadre a l'air idéal, mais pense aux équipes qui arrivent en train de Lille et de Bordeaux : il n'y a aucune navette directe depuis la gare. Élodie : Tu as raison, ça va décourager tout le monde. Cherchons plutôt un hôtel moderne à dix minutes à pied de la gare.",
            turns: [
              {
                speaker: "A",
                speakerName: "Élodie",
                text: "J'ai repéré un superbe château en pleine nature pour le séminaire d'automne, et les tarifs restent raisonnables."
              },
              {
                speaker: "B",
                speakerName: "Antoine",
                text: "Le cadre a l'air idéal, mais pense aux équipes qui arrivent en train de Lille et de Bordeaux : il n'y a aucune navette directe depuis la gare."
              },
              {
                speaker: "A",
                speakerName: "Élodie",
                text: "Tu as raison, ça va décourager tout le monde. Cherchons plutôt un hôtel moderne à dix minutes à pied de la gare."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 25
          },
          options: [
            "Parce qu'il n'y a pas assez de salles de réunion",
            "Parce qu'il est déjà complet pour l'automne",
            "Parce que le prix dépasse le budget autorisé",
            "Parce qu'il est mal desservi pour les collègues venant en train"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Les tarifs sont raisonnables, mais Antoine souligne qu'il n'y a « aucune navette directe depuis la gare » pour les équipes venant en train."
        },
        {
          id: "b1-l-26",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Dialogues quotidiens",
          prompt: "Qu'apprend l'étudiante à propos du financement de son trajet ?",
          inlineAudio: {
            id: "b1-aud-26",
            title: "Renseignement sur une bourse de mobilité",
            context: "Une étudiante se renseigne au bureau des relations internationales.",
            script:
              "Étudiante : Bonjour, est-ce que la bourse Erasmus rembourse séparément mon billet d'avion pour Berlin ? Conseillère : Non, vous recevez une allocation mensuelle forfaitaire qui couvre l'ensemble de vos frais. En revanche, si vous choisissez de voyager en train plutôt qu'en avion, vous pouvez bénéficier d'un complément spécifique pour mobilité écoresponsable.",
            turns: [
              {
                speaker: "A",
                speakerName: "Étudiante",
                text: "Bonjour, est-ce que la bourse Erasmus rembourse séparément mon billet d'avion pour Berlin ?"
              },
              {
                speaker: "B",
                speakerName: "Conseillère",
                text: "Non, vous recevez une allocation mensuelle forfaitaire qui couvre l'ensemble de vos frais. En revanche, si vous choisissez de voyager en train plutôt qu'en avion, vous pouvez bénéficier d'un complément spécifique pour mobilité écoresponsable."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 23
          },
          options: [
            "Une aide supplémentaire est accordée si elle voyage en train",
            "Le billet d'avion est intégralement remboursé sur facture",
            "La bourse ne s'applique pas aux séjours en Allemagne",
            "Elle doit avancer tous les frais et attendre son retour"
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "La conseillère explique que l'avion n'est pas remboursé à part, mais qu'un « complément spécifique » existe pour un trajet écoresponsable en train."
        },
        {
          id: "b1-l-27",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Quelle démarche permet d'activer la nouvelle carte bancaire ?",
          inlineAudio: {
            id: "b1-aud-27",
            title: "Message d'une banque professionnelle",
            context: "Votre conseiller bancaire laisse un message sur votre répondeur.",
            script:
              "Bonjour, c'est monsieur Lefèvre de votre agence bancaire. Votre nouvelle carte professionnelle est arrivée et vous attend au guichet. Par mesure de sécurité, après l'avoir récupérée, il faudra effectuer un premier retrait au distributeur avec le code confidentiel envoyé par courrier séparé pour l'activer.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 21
          },
          options: [
            "Signer un accusé de réception sur l'application mobile",
            "Effectuer un premier paiement sans contact en magasin",
            "Appeler un serveur vocal dans les 24 heures",
            "Faire un premier retrait au distributeur avec le code reçu"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le conseiller précise que l'activation nécessite « un premier retrait au distributeur avec le code confidentiel envoyé par courrier séparé »."
        },
        {
          id: "b1-l-28",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Dialogues quotidiens",
          prompt: "Quelle est la véritable origine de la panne rencontrée par l'employé ?",
          inlineAudio: {
            id: "b1-aud-28",
            title: "Appel au support informatique",
            context: "Un salarié en télétravail appelle l'assistance technique.",
            script:
              "Salarié : Bonjour, impossible de me connecter au réseau interne depuis ce matin ; je crois que ma box Internet a un souci. Technicien : J'ai vérifié votre compte : votre connexion fonctionne très bien, mais votre mot de passe d'accès a expiré hier soir. Je vous envoie tout de suite un lien de réinitialisation par SMS.",
            turns: [
              {
                speaker: "A",
                speakerName: "Salarié",
                text: "Bonjour, impossible de me connecter au réseau interne depuis ce matin ; je crois que ma box Internet a un souci."
              },
              {
                speaker: "B",
                speakerName: "Technicien",
                text: "J'ai vérifié votre compte : votre connexion fonctionne très bien, mais votre mot de passe d'accès a expiré hier soir. Je vous envoie tout de suite un lien de réinitialisation par SMS."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 21
          },
          options: [
            "L'expiration de son mot de passe d'accès",
            "Un défaut technique de sa box Internet",
            "Une panne générale du serveur de l'entreprise",
            "Un ordinateur trop ancien pour le réseau interne"
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le salarié soupçonnait sa box Internet, mais le technicien identifie la vraie cause : « votre mot de passe d'accès a expiré hier soir »."
        },
        {
          id: "b1-l-29",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Dialogues quotidiens",
          prompt: "Quel point Thomas suggère-t-il d'améliorer pour la prochaine présentation ?",
          inlineAudio: {
            id: "b1-aud-29",
            title: "Retour sur une répétition de présentation",
            context: "Deux collègues font le bilan d'une répétition avant un rendez-vous client.",
            script:
              "Sonia : Alors, sois franc : j'ai eu l'impression de parler beaucoup trop vite pendant la deuxième partie. Thomas : Honnêtement, ton débit était très clair et dynamique. Ce qui m'a plutôt gêné, ce sont les trois tableaux financiers sur la cinquième diapositive : il y a trop de chiffres, on perd le fil. Il faudrait les alléger.",
            turns: [
              {
                speaker: "A",
                speakerName: "Sonia",
                text: "Alors, sois franc : j'ai eu l'impression de parler beaucoup trop vite pendant la deuxième partie."
              },
              {
                speaker: "B",
                speakerName: "Thomas",
                text: "Honnêtement, ton débit était très clair et dynamique. Ce qui m'a plutôt gêné, ce sont les trois tableaux financiers sur la cinquième diapositive : il y a trop de chiffres, on perd le fil. Il faudrait les alléger."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 23
          },
          options: [
            "Raccourcir l'introduction de cinq minutes",
            "Supprimer complètement les diapositives chiffrées",
            "Simplifier les tableaux financiers trop denses",
            "Ralentir le rythme de parole dans la deuxième partie"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Thomas juge le débit clair, mais conseille d'alléger « les trois tableaux financiers sur la cinquième diapositive » qui contiennent trop de chiffres."
        },
        {
          id: "b1-l-30",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "À quel moment chaque salarié doit-il remplir son bilan d'auto-évaluation ?",
          inlineAudio: {
            id: "b1-aud-30",
            title: "Campagne d'entretiens annuels",
            context: "La direction des ressources humaines diffuse un message vocal interne.",
            script:
              "Bonjour à tous. La campagne des entretiens annuels d'évaluation s'ouvre lundi prochain pour une durée de trois semaines. Afin de préparer au mieux l'échange avec votre manager, nous vous demandons de compléter votre grille d'auto-évaluation sur le portail RH au moins quarante-huit heures avant votre rendez-vous.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 20
          },
          options: [
            "Pendant l'entretien, en présence du manager",
            "Dans les quarante-huit heures qui suivent l'entretien",
            "Au minimum deux jours avant l'entretien",
            "Au plus tard à la fin de la troisième semaine"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le message précise qu'il faut remplir la grille « au moins quarante-huit heures avant votre rendez-vous », soit au minimum deux jours avant."
        },
        {
          id: "b1-l-31",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Dialogues quotidiens",
          prompt: "Quelle méthode les trois étudiants retiennent-ils pour mener leur enquête ?",
          inlineAudio: {
            id: "b1-aud-31",
            title: "Préparation d'une enquête de terrain",
            context: "Trois étudiants en sociologie organisent leur questionnaire.",
            script:
              "Lucas : Pour l'enquête de quartier, on pourrait distribuer des questionnaires papier sur le marché. Amira : Ça va nous prendre un temps fou à saisir ; un formulaire en ligne serait bien plus rapide à analyser. Hugo : Oui, mais notre étude cible aussi les retraités, et beaucoup n'utilisent pas Internet. Utilisons les deux supports pour ne biaiser aucun résultat. Lucas : Excellente idée, faisons comme ça.",
            turns: [
              {
                speaker: "A",
                speakerName: "Lucas",
                text: "Pour l'enquête de quartier, on pourrait distribuer des questionnaires papier sur le marché."
              },
              {
                speaker: "B",
                speakerName: "Amira",
                text: "Ça va nous prendre un temps fou à saisir ; un formulaire en ligne serait bien plus rapide à analyser."
              },
              {
                speaker: "C",
                speakerName: "Hugo",
                text: "Oui, mais notre étude cible aussi les retraités, et beaucoup n'utilisent pas Internet. Utilisons les deux supports pour ne biaiser aucun résultat."
              },
              {
                speaker: "A",
                speakerName: "Lucas",
                text: "Excellente idée, faisons comme ça."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 26
          },
          options: [
            "Exclusivement un sondage numérique",
            "Une combinaison du format papier et du format en ligne",
            "Des entretiens téléphoniques réservés aux retraités",
            "Uniquement des questionnaires papier sur le marché"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Pour inclure les retraités tout en facilitant l'analyse, ils adoptent la proposition d'Hugo : « Utilisons les deux supports »."
        },
        {
          id: "b1-l-32",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Dialogues quotidiens",
          prompt: "Que propose le traiteur pour remédier à son erreur ?",
          inlineAudio: {
            id: "b1-aud-32",
            title: "Réclamation auprès d'un traiteur",
            context: "Une organisatrice d'événement appelle son prestataire avant un déjeuner.",
            script:
              "Organisatrice : Bonjour, nous venons de recevoir la commande pour le séminaire de 12 h 30, mais il manque les six plateaux végétariens prévus sur le bon. Traiteur : Toutes mes excuses, madame, ils sont restés dans notre chambre froide. Un livreur part à l'instant, il sera chez vous dans vingt minutes maximum, et bien entendu nous appliquerons une remise sur votre facture.",
            turns: [
              {
                speaker: "A",
                speakerName: "Organisatrice",
                text: "Bonjour, nous venons de recevoir la commande pour le séminaire de 12 h 30, mais il manque les six plateaux végétariens prévus sur le bon."
              },
              {
                speaker: "B",
                speakerName: "Traiteur",
                text: "Toutes mes excuses, madame, ils sont restés dans notre chambre froide. Un livreur part à l'instant, il sera chez vous dans vingt minutes maximum, et bien entendu nous appliquerons une remise sur votre facture."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 25
          },
          options: [
            "D'annuler toute la commande et de rembourser intégralement",
            "De livrer les plateaux manquants le lendemain matin",
            "D'envoyer immédiatement les plateaux manquants avec une réduction tarifaire",
            "De remplacer les plateaux manquants par des desserts"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le traiteur envoie un livreur immédiatement (« dans vingt minutes maximum ») et annonce « une remise sur votre facture »."
        },
        // ============================================================
        // B2 : Q93 à Q106 (b1-l-33 à b1-l-46)
        // ============================================================
        {
          id: "b1-l-33",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Quel est l'objet principal du message laissé par Marc Dubois ?",
          inlineAudio: {
            id: "b1-aud-33",
            title: "Message vocal de Marc Dubois — Renégociation contractuelle",
            context: "Marc Dubois, directeur des achats, laisse un message vocal à son prestataire.",
            script:
              "Bonjour, c'est Marc Dubois de la direction des achats. Je viens de relire attentivement votre projet de contrat de maintenance annuelle avant notre signature prévue jeudi. Deux clauses posent encore difficulté : les pénalités en cas d'interruption de service nous semblent insuffisantes, et le préavis de résiliation de six mois est trop rigide ; nous souhaiterions le ramener à trois mois. Rappelez-moi dès que possible pour que nous trouvions un terrain d'entente avant de parapher l'accord.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 29
          },
          options: [
            "Renégocier certaines clauses du contrat avant sa signature",
            "Contester le montant de la facture annuelle de maintenance",
            "Demander un report de six mois pour la signature de l'accord",
            "Rompre immédiatement le contrat de maintenance en cours"
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Marc Dubois souhaite revoir deux points précis (les pénalités de retard et le délai de préavis de résiliation) avant la signature prévue jeudi."
        },
        {
          id: "b1-l-34",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "Que laisse entendre la responsable technique à son collègue ?",
          inlineAudio: {
            id: "b1-aud-34",
            title: "Échéance d'une mise en ligne",
            context: "Un chef de produit interroge la responsable technique sur le calendrier d'un projet.",
            script:
              "Chef de produit : Dis-moi, on maintient bien le lancement public de l'application vendredi matin comme promis au comité ? Responsable technique : Écoute, l'équipe travaille d'arrache-pied, vraiment. Mais à l'heure actuelle, les tests de sécurité n'ont même pas commencé, et je ne suis pas certaine que nous ayons intérêt à essuyer une panne en direct devant les investisseurs.",
            turns: [
              {
                speaker: "A",
                speakerName: "Chef de produit",
                text: "Dis-moi, on maintient bien le lancement public de l'application vendredi matin comme promis au comité ?"
              },
              {
                speaker: "B",
                speakerName: "Responsable technique",
                text: "Écoute, l'équipe travaille d'arrache-pied, vraiment. Mais à l'heure actuelle, les tests de sécurité n'ont même pas commencé, et je ne suis pas certaine que nous ayons intérêt à essuyer une panne en direct devant les investisseurs."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 24
          },
          options: [
            "Que les investisseurs ont demandé d'annuler les tests de sécurité",
            "Que le lancement de vendredi aura lieu sans difficulté majeure",
            "Que l'équipe technique manque de motivation sur ce projet",
            "Qu'il serait plus prudent de décaler la mise en ligne"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Sans dire « non » frontalement, elle souligne que les tests de sécurité n'ont pas démarré et évoque le risque d'une panne devant les investisseurs : elle plaide implicitement pour un report."
        },
        {
          id: "b1-l-35",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Synthèse orale avancée",
          prompt: "Quel constat dresse l'urbaniste à propos de la piétonnisation des centres-villes ?",
          inlineAudio: {
            id: "b1-aud-35",
            title: "Interview radio — Aménagement urbain",
            context: "Vous écoutez un extrait d'émission de radio consacrée à l'urbanisme.",
            script:
              "À chaque fois qu'une municipalité envisage de piétonniser une artère commerçante, on observe le même scénario : une vive inquiétude des boutiquiers, persuadés de perdre leur clientèle motorisée. Or, les études menées cinq ans après les travaux dans quinze villes européennes montrent presque systématiquement l'inverse : des rues apaisées retiennent davantage les promeneurs et finissent par dynamiser le chiffre d'affaires des commerces de proximité.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 27
          },
          options: [
            "Elle ne produit des effets positifs que dans les capitales européennes",
            "Elle est soutenue dès le départ par la majorité des commerçants",
            "Malgré les craintes initiales, elle stimule généralement l'activité commerciale",
            "Elle entraîne une baisse durable du chiffre d'affaires des boutiques locales"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "L'urbaniste oppose les inquiétudes initiales des commerçants aux bilans à cinq ans, qui montrent que les zones piétonnes « finissent par dynamiser le chiffre d'affaires des commerces de proximité »."
        },
        {
          id: "b1-l-36",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "Quelle réserve exprime le second recruteur à l'égard du candidat ?",
          inlineAudio: {
            id: "b1-aud-36",
            title: "Débriefing d'un entretien d'embauche",
            context: "Deux membres d'un jury échangent après un entretien de recrutement.",
            script:
              "Recruteuse : Je dois avouer que son parcours académique et ses résultats chez son précédent employeur sont impressionnants. Recruteur : C'est indéniable sur le papier. Toutefois, as-tu remarqué qu'à chaque fois que nous l'avons interrogé sur le travail collectif ou sur un projet qui avait mal tourné, il a systématiquement détourné la conversation vers ses réussites individuelles ?",
            turns: [
              {
                speaker: "A",
                speakerName: "Recruteuse",
                text: "Je dois avouer que son parcours académique et ses résultats chez son précédent employeur sont impressionnants."
              },
              {
                speaker: "B",
                speakerName: "Recruteur",
                text: "C'est indéniable sur le papier. Toutefois, as-tu remarqué qu'à chaque fois que nous l'avons interrogé sur le travail collectif ou sur un projet qui avait mal tourné, il a systématiquement détourné la conversation vers ses réussites individuelles ?"
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 25
          },
          options: [
            "Il s'interroge sur son esprit d'équipe et sa capacité à reconnaître ses erreurs",
            "Il doute de l'authenticité des diplômes figurant sur le CV",
            "Il estime que le candidat manque d'expérience technique",
            "Il juge que ses prétentions salariales sont trop élevées"
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le recruteur relève que le candidat a esquivé toutes les questions sur le travail collectif et les échecs, mettant en doute sa capacité à collaborer et à se remettre en question."
        },
        {
          id: "b1-l-37",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Quelle consigne prioritaire la directrice donne-t-elle pour réajuster le budget ?",
          inlineAudio: {
            id: "b1-aud-37",
            title: "Message d'une directrice de laboratoire",
            context: "La directrice d'un laboratoire universitaire laisse une note vocale à son gestionnaire.",
            script:
              "Bonjour Olivier, bonne nouvelle : notre financement européen vient d'être officiellement validé. En revanche, la commission a réduit de quinze pour cent l'enveloppe prévue pour le matériel scientifique. Il va donc falloir revoir notre plan de dépenses d'ici lundi, mais j'insiste : nous ne touchons sous aucun prétexte aux deux contrats doctoraux, qui restent notre priorité absolue.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 25
          },
          options: [
            "Réduire de quinze pour cent les salaires de l'ensemble du laboratoire",
            "Préserver intégralement les deux financements de doctorants",
            "Reporter l'achat de matériel jusqu'à l'année prochaine sans modifier le budget",
            "Refuser la subvention européenne jugée insuffisante"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Elle indique clairement qu'on ne touche « sous aucun prétexte aux deux contrats doctoraux, qui restent notre priorité absolue »."
        },
        {
          id: "b1-l-38",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "Pourquoi le directeur tempère-t-il l'enthousiasme du responsable commercial ?",
          inlineAudio: {
            id: "b1-aud-38",
            title: "Bilan commercial trimestriel",
            context: "Un responsable commercial présente les chiffres de mars à son directeur financier.",
            script:
              "Commercial : Regardez ces chiffres : nos volumes de commandes ont bondi de vingt pour cent en mars ! C'est notre meilleur mois depuis deux ans. Directeur : En volume, c'est effectivement remarquable. Cela dit, quand j'examine le détail, près des deux tiers de ces contrats ont été conclus avec des remises exceptionnelles qui ont sérieusement érodé notre marge nette.",
            turns: [
              {
                speaker: "A",
                speakerName: "Commercial",
                text: "Regardez ces chiffres : nos volumes de commandes ont bondi de vingt pour cent en mars ! C'est notre meilleur mois depuis deux ans."
              },
              {
                speaker: "B",
                speakerName: "Directeur",
                text: "En volume, c'est effectivement remarquable. Cela dit, quand j'examine le détail, près des deux tiers de ces contrats ont été conclus avec des remises exceptionnelles qui ont sérieusement érodé notre marge nette."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 24
          },
          options: [
            "Parce que le volume de commandes a en réalité baissé",
            "Parce que plusieurs clients n'ont pas encore réglé leurs factures",
            "Parce que les chiffres de mars n'ont pas été vérifiés par la comptabilité",
            "Parce que les rabais accordés ont diminué la rentabilité réelle des ventes"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le directeur souligne que la hausse des volumes s'est faite au prix de « remises exceptionnelles qui ont sérieusement érodé notre marge nette »."
        },
        {
          id: "b1-l-39",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Que recommande l'avocat à son client ?",
          inlineAudio: {
            id: "b1-aud-39",
            title: "Conseil juridique sur un bail commercial",
            context: "Un avocat d'affaires laisse un message vocal à un dirigeant d'entreprise.",
            script:
              "Bonjour monsieur Delacroix, maître Vasseur à l'appareil. J'ai parcouru le projet de bail pour vos nouveaux bureaux. Deux dispositions méritent toute notre vigilance : la formule d'indexation annuelle du loyer est très défavorable, et les grosses réparations de toiture sont transférées au locataire, ce qui est inhabituel. Ne signez surtout rien avant notre échange téléphonique demain à 9 heures.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 25
          },
          options: [
            "De porter plainte immédiatement contre le propriétaire",
            "De suspendre toute signature jusqu'à leur entretien du lendemain",
            "D'accepter de payer les travaux de toiture en échange d'un loyer fixe",
            "De signer rapidement le bail pour ne pas perdre les locaux"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "L'avocat relève deux clauses problématiques et conclut : « Ne signez surtout rien avant notre échange téléphonique demain à 9 heures »."
        },
        {
          id: "b1-l-40",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "Que critique implicitement le second collègue au sujet de la charte de télétravail ?",
          inlineAudio: {
            id: "b1-aud-40",
            title: "Réaction à une nouvelle charte interne",
            context: "Deux salariés commentent l'annonce de la nouvelle politique de télétravail.",
            script:
              "Collègue 1 : Tu as vu la note de la direction ? On passe officiellement à trois jours de télétravail par semaine dès le mois prochain, c'est une belle avancée ! Collègue 2 : Magnifique sur le papier, oui. Tu as juste remarqué que toutes les réunions de service déclarées obligatoires en présentiel tombent curieusement le lundi, le mercredi et le vendredi ?",
            turns: [
              {
                speaker: "A",
                speakerName: "Collègue 1",
                text: "Tu as vu la note de la direction ? On passe officiellement à trois jours de télétravail par semaine dès le mois prochain, c'est une belle avancée !"
              },
              {
                speaker: "B",
                speakerName: "Collègue 2",
                text: "Magnifique sur le papier, oui. Tu as juste remarqué que toutes les réunions de service déclarées obligatoires en présentiel tombent curieusement le lundi, le mercredi et le vendredi ?"
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 23
          },
          options: [
            "Le manque d'équipement informatique pour travailler à domicile",
            "Le fait que la charte ne concerne pas les nouveaux embauchés",
            "La suppression totale des réunions d'équipe en présentiel",
            "L'impossibilité concrète de profiter des trois jours promis à cause des réunions obligatoires"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Si trois jours sur cinq (lundi, mercredi, vendredi) comportent des réunions obligatoires au bureau, il ne reste au maximum que deux jours télétravaillables : la mesure est vidée de sa substance."
        },
        {
          id: "b1-l-41",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Synthèse orale avancée",
          prompt: "Quelle limite de la semaine de quatre jours la chronique économique souligne-t-elle ?",
          inlineAudio: {
            id: "b1-aud-41",
            title: "Chronique économique — Semaine de quatre jours",
            context: "Vous écoutez une chronique économique sur une radio nationale.",
            script:
              "Plusieurs PME françaises ayant expérimenté la semaine de quatre jours sans baisse de salaire dressent un bilan encourageant : recul de l'absentéisme, meilleure attractivité au recrutement et productivité globalement maintenue. Néanmoins, les retours de terrain pointent une difficulté majeure : concentrer la même charge sur quatre journées intensifie nettement le rythme quotidien et se révèle difficilement transposable aux services assurant un accueil continu du public.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 28
          },
          options: [
            "Une baisse automatique des salaires imposée dans toutes les PME",
            "Un refus systématique des salariés de participer à l'expérimentation",
            "Une forte hausse de l'absentéisme et une chute brutale de la productivité",
            "Une intensification des journées et une adaptation délicate aux postes d'accueil continu"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "La chronique met en avant deux limites : le rythme quotidien s'intensifie et le dispositif convient mal « aux services assurant un accueil continu du public »."
        },
        {
          id: "b1-l-42",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "Quel conseil le directeur de thèse donne-t-il à la doctorante ?",
          inlineAudio: {
            id: "b1-aud-42",
            title: "Suivi de thèse universitaire",
            context: "Une doctorante discute du plan final de sa thèse avec son directeur de recherche.",
            script:
              "Doctorante : J'envisage d'ajouter un quatrième chapitre comparant le cas français au modèle canadien avant ma soutenance en septembre. Directeur : Votre curiosité intellectuelle vous honore, mais il nous reste quatre mois. Un mémoire resserré, rigoureux et parfaitement abouti convaincra infiniment plus le jury qu'une comparaison ambitieuse traitée à la hâte.",
            turns: [
              {
                speaker: "A",
                speakerName: "Doctorante",
                text: "J'envisage d'ajouter un quatrième chapitre comparant le cas français au modèle canadien avant ma soutenance en septembre."
              },
              {
                speaker: "B",
                speakerName: "Directeur",
                text: "Votre curiosité intellectuelle vous honore, mais il nous reste quatre mois. Un mémoire resserré, rigoureux et parfaitement abouti convaincra infiniment plus le jury qu'une comparaison ambitieuse traitée à la hâte."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 24
          },
          options: [
            "De repousser sa soutenance d'un an pour étudier le modèle canadien",
            "De remplacer le cas français par une étude exclusive du Canada",
            "De privilégier la qualité et la précision des chapitres existants plutôt que d'en ajouter un nouveau",
            "De raccourcir les trois premiers chapitres pour inclure rapidement le quatrième"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le directeur déconseille avec tact l'ajout d'un quatrième chapitre faute de temps, recommandant un travail « resserré, rigoureux et parfaitement abouti »."
        },
        {
          id: "b1-l-43",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Messages professionnels",
          prompt: "Quelle priorité justifie le choix du sous-traitant polonais ?",
          inlineAudio: {
            id: "b1-aud-43",
            title: "Consigne d'un directeur industriel",
            context: "Un directeur d'usine s'adresse à ses chefs d'équipe lors d'un point d'urgence.",
            script:
              "Suite à l'incendie survenu chez notre fournisseur habituel de composants électroniques, nos stocks ne tiendront que dix jours. J'ai donc décidé de basculer temporairement nos commandes vers un sous-traitant polonais. Certes, cela va peser sur nos coûts ce trimestre, mais notre priorité absolue est d'éviter toute rupture de livraison auprès de nos clients historiques.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 24
          },
          options: [
            "Maintenir la continuité des livraisons pour les clients fidèles",
            "Remplacer définitivement le fournisseur habituel jugé trop cher",
            "Doubler les volumes de production dès ce trimestre",
            "Réduire durablement les coûts d'approvisionnement de l'usine"
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Malgré un surcoût temporaire, le directeur agit pour « éviter toute rupture de livraison auprès de nos clients historiques »."
        },
        {
          id: "b1-l-44",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "Quelle stratégie le troisième intervenant défend-il face à la polémique ?",
          inlineAudio: {
            id: "b1-aud-44",
            title: "Réunion de communication de crise",
            context: "Trois cadres marketing réagissent à une polémique autour d'une campagne publicitaire.",
            script:
              "Cadre A : Les critiques explosent sur les réseaux sociaux depuis ce matin, il faut retirer l'affiche dans l'heure ! Cadre B : Si on recule dans la panique, on va donner l'impression d'un aveu de culpabilité et amplifier le débat. Cadre C : Ne cédons ni à la précipitation ni au déni. Publiions aujourd'hui une mise au point factuelle et transparente, puis faisons évoluer le visuel dès la semaine prochaine en tenant compte des retours.",
            turns: [
              {
                speaker: "A",
                speakerName: "Cadre A",
                text: "Les critiques explosent sur les réseaux sociaux depuis ce matin, il faut retirer l'affiche dans l'heure !"
              },
              {
                speaker: "B",
                speakerName: "Cadre B",
                text: "Si on recule dans la panique, on va donner l'impression d'un aveu de culpabilité et amplifier le débat."
              },
              {
                speaker: "C",
                speakerName: "Cadre C",
                text: "Ne cédons ni à la précipitation ni au déni. Publiions aujourd'hui une mise au point factuelle et transparente, puis faisons évoluer le visuel dès la semaine prochaine en tenant compte des retours."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 27
          },
          options: [
            "Supprimer immédiatement la campagne sans donner d'explication",
            "Répondre de façon transparente tout en ajustant le visuel dans un second temps",
            "Ignorer complètement les critiques en attendant que la polémique retombe",
            "Porter plainte contre les internautes à l'origine des critiques"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le troisième intervenant choisit une voie médiane : publier « une mise au point factuelle et transparente » puis « faire évoluer le visuel dès la semaine prochaine »."
        },
        {
          id: "b1-l-45",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Synthèse orale avancée",
          prompt: "Quelle position adopte l'intervenante sur l'usage de l'intelligence artificielle à l'université ?",
          inlineAudio: {
            id: "b1-aud-45",
            title: "Podcast universitaire — Pédagogie et IA",
            context: "Une spécialiste des sciences de l'éducation intervient dans un podcast universitaire.",
            script:
              "Le débat sur l'intelligence artificielle générative à l'université reste trop souvent enfermé dans une alternative stérile : tout interdire au risque d'être contourné, ou tout autoriser sans discernement. À mon sens, le véritable défi pédagogique consiste à transformer nos méthodes d'évaluation en accordant une place accrue aux soutenances orales, aux projets encadrés et à l'analyse critique des sources.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 26
          },
          options: [
            "Autoriser l'usage libre de l'IA sans modifier les épreuves écrites",
            "Remplacer les enseignants par des logiciels d'évaluation automatisés",
            "Interdire strictement tout outil numérique dans les établissements",
            "Adapter les modalités d'examen en valorisant l'oral et l'esprit critique"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Elle refuse l'opposition binaire interdire/autoriser et plaide pour une évolution des évaluations vers « les soutenances orales, les projets encadrés et l'analyse critique »."
        },
        {
          id: "b1-l-46",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "Que suggère implicitement la seconde responsable RH à propos des formations en ligne obligatoires ?",
          inlineAudio: {
            id: "b1-aud-46",
            title: "Évaluation d'un plan de formation",
            context: "Deux responsables des ressources humaines préparent le plan de formation annuel.",
            script:
              "RH 1 : Pour la sensibilisation à la cybersécurité, rendons simplement obligatoire un module vidéo de quarante-cinq minutes sur l'intranet ; le précédent avait atteint quatre-vingt-quinze pour cent de complétion ! RH 2 : C'est vrai que l'indicateur faisait très bien dans le rapport annuel... En pratique, la moitié des équipes laissait tourner la vidéo en sourdine tout en traitant ses courriels, et cliquait au hasard sur le quiz final.",
            turns: [
              {
                speaker: "A",
                speakerName: "RH 1",
                text: "Pour la sensibilisation à la cybersécurité, rendons simplement obligatoire un module vidéo de quarante-cinq minutes sur l'intranet ; le précédent avait atteint quatre-vingt-quinze pour cent de complétion !"
              },
              {
                speaker: "B",
                speakerName: "RH 2",
                text: "C'est vrai que l'indicateur faisait très bien dans le rapport annuel... En pratique, la moitié des équipes laissait tourner la vidéo en sourdine tout en traitant ses courriels, et cliquait au hasard sur le quiz final."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 28
          },
          options: [
            "Qu'un fort taux de complétion ne garantit pas un apprentissage réel",
            "Que les salariés refusent de se connecter à l'intranet",
            "Qu'il faudrait allonger la durée de la vidéo à deux heures",
            "Que la cybersécurité ne nécessite aucune formation particulière"
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "En décrivant l'attention superficielle des salariés devant la vidéo, elle montre qu'un chiffre flatteur dans un rapport masque une faible efficacité pédagogique."
        },

        // ============================================================
        // C1 : Q107 à Q114 (b1-l-47 à b1-l-54)
        // ============================================================
        {
          id: "b1-l-47",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "Quelle est l'attitude réelle du second membre du comité envers la proposition ?",
          inlineAudio: {
            id: "b1-aud-47",
            title: "Comité de sélection budgétaire",
            context: "Deux membres d'un comité commentent une proposition de réforme ambitieuse.",
            script:
              "Membre A : Je trouve ce projet d'une originalité tout à fait rafraîchissante ; il rompt enfin avec nos réflexes conservateurs. Membre B : J'admire votre enthousiasme communicatif, vraiment. Je m'interroge simplement sur un menu détail : le montage financier repose sur l'hypothèse, pour le moins audacieuse, que nos recettes fiscales doublent par enchantement dès le prochain exercice.",
            turns: [
              {
                speaker: "A",
                speakerName: "Membre A",
                text: "Je trouve ce projet d'une originalité tout à fait rafraîchissante ; il rompt enfin avec nos réflexes conservateurs."
              },
              {
                speaker: "B",
                speakerName: "Membre B",
                text: "J'admire votre enthousiasme communicatif, vraiment. Je m'interroge simplement sur un menu détail : le montage financier repose sur l'hypothèse, pour le moins audacieuse, que nos recettes fiscales doublent par enchantement dès le prochain exercice."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 25
          },
          options: [
            "Il propose d'augmenter immédiatement les impôts pour financer le projet",
            "Il juge avec ironie le financement du projet totalement irréaliste",
            "Il reconnaît ne pas avoir eu le temps d'étudier le volet budgétaire",
            "Il soutient pleinement la réforme malgré quelques ajustements mineurs"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Sous des formules courtoises et ironiques (« un menu détail », « par enchantement »), le second intervenant dénonce le caractère irréaliste des hypothèses financières."
        },
        {
          id: "b1-l-48",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Synthèse orale avancée",
          prompt: "Selon l'intervenant, quel est le principal frein au déploiement de l'hydrogène décarboné ?",
          inlineAudio: {
            id: "b1-aud-48",
            title: "Briefing de politique énergétique",
            context: "Un haut fonctionnaire présente un rapport devant une commission parlementaire.",
            script:
              "On répète souvent que l'essor de l'hydrogène décarboné buterait avant tout sur un verrou technologique. En réalité, les électrolyseurs existent et progressent rapidement. Le véritable goulot d'étranglement réside dans la synchronisation : il faut déployer simultanément des capacités électriques renouvelables massives, des réseaux de transport dédiés et des engagements fermes de la part des industriels acheteurs, sans quoi chaque maillon attend que l'autre prenne le risque en premier.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 30
          },
          options: [
            "L'absence totale de technologie fiable pour produire de l'hydrogène",
            "Le refus définitif des industriels d'utiliser des énergies propres",
            "La difficulté de coordonner en même temps production électrique, infrastructures et demande",
            "L'interdiction réglementaire de transporter de l'hydrogène en Europe"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "L'intervenant écarte l'idée d'un simple verrou technologique et situe le blocage dans « la synchronisation » entre production électrique, réseaux de transport et engagements des acheteurs."
        },
        {
          id: "b1-l-49",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "Que fait comprendre l'auditeur à la directrice financière malgré son ton mesuré ?",
          inlineAudio: {
            id: "b1-aud-49",
            title: "Entretien d'audit financier",
            context: "Un auditeur externe s'entretient avec la directrice financière d'un groupe.",
            script:
              "Auditeur : Nous avons relevé une légère divergence d'interprétation quant à la comptabilisation de vos contrats pluriannuels dès la première année. Directrice : Nous appliquons pourtant une méthode courante dans notre secteur, validée en interne depuis trois ans. Auditeur : J'en prends bonne note ; toutefois, en l'état actuel des normes, je crains fort que le commissaire aux comptes ne puisse certifier le bilan sans un retraitement préalable.",
            turns: [
              {
                speaker: "A",
                speakerName: "Auditeur",
                text: "Nous avons relevé une légère divergence d'interprétation quant à la comptabilisation de vos contrats pluriannuels dès la première année."
              },
              {
                speaker: "B",
                speakerName: "Directrice",
                text: "Nous appliquons pourtant une méthode courante dans notre secteur, validée en interne depuis trois ans."
              },
              {
                speaker: "A",
                speakerName: "Auditeur",
                text: "J'en prends bonne note ; toutefois, en l'état actuel des normes, je crains fort que le commissaire aux comptes ne puisse certifier le bilan sans un retraitement préalable."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 28
          },
          options: [
            "Que le commissaire aux comptes acceptera exceptionnellement la méthode cette année",
            "Que l'audit est suspendu pendant trois ans",
            "Que les comptes devront obligatoirement être corrigés pour être validés",
            "Que la pratique interne de l'entreprise est parfaitement conforme aux normes"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Derrière l'euphémisme « légère divergence » et la formule polie « je crains fort », l'auditeur pose un avertissement ferme : sans retraitement comptable, le bilan ne sera pas certifié."
        },
        {
          id: "b1-l-50",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Synthèse orale avancée",
          prompt: "Sur quel point porte essentiellement l'inquiétude exprimée par la sociologue ?",
          inlineAudio: {
            id: "b1-aud-50",
            title: "Débat radiophonique — Télétravail et société",
            context: "Une sociologue et un économiste débattent des effets durables du télétravail.",
            script:
              "Économiste : Le travail à distance permet tout de même de rééquilibrer le territoire en redonnant de l'attractivité aux villes moyennes longtemps délaissées. Sociologue : Je ne nie pas cet effet géographique, mais il masque une ligne de fracture sociale silencieuse : l'écart se creuse chaque jour davantage entre des cadres autonomes maîtres de leur emploi du temps et des métiers essentiels de terrain soumis à des horaires contraints, sans aucune possibilité d'aménagement.",
            turns: [
              {
                speaker: "A",
                speakerName: "Économiste",
                text: "Le travail à distance permet tout de même de rééquilibrer le territoire en redonnant de l'attractivité aux villes moyennes longtemps délaissées."
              },
              {
                speaker: "B",
                speakerName: "Sociologue",
                text: "Je ne nie pas cet effet géographique, mais il masque une ligne de fracture sociale silencieuse : l'écart se creuse chaque jour davantage entre des cadres autonomes maîtres de leur emploi du temps et des métiers essentiels de terrain soumis à des horaires contraints, sans aucune possibilité d'aménagement."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 29
          },
          options: [
            "Le déclin démographique des grandes métropoles",
            "L'aggravation des inégalités de conditions de travail entre catégories professionnelles",
            "La hausse des prix de l'immobilier dans les campagnes",
            "La baisse de productivité des cadres travaillant depuis chez eux"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "La sociologue met l'accent sur « une ligne de fracture sociale silencieuse » entre cadres bénéficiant d'autonomie et travailleurs de terrain soumis à des horaires rigides."
        },
        {
          id: "b1-l-51",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Synthèse orale avancée",
          prompt: "Contre quelle dérive le doyen met-il en garde lors de son allocution ?",
          inlineAudio: {
            id: "b1-aud-51",
            title: "Allocution d'un doyen d'université",
            context: "Un doyen s'exprime lors d'un colloque sur l'enseignement supérieur international.",
            script:
              "L'ouverture internationale de nos universités est une richesse que nul ne songe à contester. Prenons garde, cependant, à ce que la quête obsessionnelle de visibilité dans les classements mondiaux ne nous conduise à standardiser intégralement nos cursus en anglais. Ce serait appauvrir la pluralité des traditions scientifiques et distendre le lien fécond qui unit nos laboratoires au tissu économique et culturel de leur territoire.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 28
          },
          options: [
            "Le manque de financement public consacré à la recherche fondamentale",
            "La suppression totale des échanges universitaires internationaux",
            "Une uniformisation des formations dictée par les classements au détriment de la diversité",
            "Le refus des étudiants étrangers de suivre des cours en français"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le doyen craint que la course aux classements n'entraîne une standardisation en anglais qui affaiblirait la diversité scientifique et l'ancrage territorial."
        },
        {
          id: "b1-l-52",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "Que reproche la seconde négociatrice au projet d'accord commercial ?",
          inlineAudio: {
            id: "b1-aud-52",
            title: "Négociation d'un accord commercial",
            context: "Deux négociateurs évaluent un projet de texte avant une séance plénière.",
            script:
              "Négociateur : Convenons tout de même que cette version révisée constitue un socle constructif qui témoigne de la bonne volonté des deux délégations. Négociatrice : La bonne volonté est toujours louable dans un préambule. Mais un accord dépourvu du moindre mécanisme de règlement des différends contraignant risque fort de rester lettre morte dès la première tension tarifaire.",
            turns: [
              {
                speaker: "A",
                speakerName: "Négociateur",
                text: "Convenons tout de même que cette version révisée constitue un socle constructif qui témoigne de la bonne volonté des deux délégations."
              },
              {
                speaker: "B",
                speakerName: "Négociatrice",
                text: "La bonne volonté est toujours louable dans un préambule. Mais un accord dépourvu du moindre mécanisme de règlement des différends contraignant risque fort de rester lettre morte dès la première tension tarifaire."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 25
          },
          options: [
            "De prévoir des droits de douane excessivement élevés",
            "D'avoir été rédigé sans consulter sa délégation",
            "De ne comporter aucun dispositif obligatoire garantissant son application en cas de litige",
            "D'être formulé dans un langage juridique trop complexe"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "L'expression « rester lettre morte » indique que, sans mécanisme contraignant de règlement des différends, le texte ne sera pas respecté dès qu'un conflit surviendra."
        },
        {
          id: "b1-l-53",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "En quoi la position du troisième intervenant se démarque-t-elle des deux autres ?",
          inlineAudio: {
            id: "b1-aud-53",
            title: "Table ronde sur la régulation numérique",
            context: "Trois experts débattent de l'encadrement des grandes plateformes numériques.",
            script:
              "Expert A : Une réglementation trop lourde étoufferait l'innovation ; laissons les acteurs élaborer leurs propres codes de bonne conduite. Expert B : L'histoire de la dernière décennie a amplement prouvé l'impuissance de l'autorégulation ; seul un cadre législatif strict et sanctionné protège les citoyens. Expert C : Plutôt que d'opposer loi rigide et libre marché, instaurons une corégulation évolutive associant autorités indépendantes, chercheurs et ingénieurs des plateformes, avec des audits vérifiables.",
            turns: [
              {
                speaker: "A",
                speakerName: "Expert A",
                text: "Une réglementation trop lourde étoufferait l'innovation ; laissons les acteurs élaborer leurs propres codes de bonne conduite."
              },
              {
                speaker: "B",
                speakerName: "Expert B",
                text: "L'histoire de la dernière décennie a amplement prouvé l'impuissance de l'autorégulation ; seul un cadre législatif strict et sanctionné protège les citoyens."
              },
              {
                speaker: "C",
                speakerName: "Expert C",
                text: "Plutôt que d'opposer loi rigide et libre marché, instaurons une corégulation évolutive associant autorités indépendantes, chercheurs et ingénieurs des plateformes, avec des audits vérifiables."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 32
          },
          options: [
            "Il rejoint totalement l'avis du premier intervenant en faveur de la seule autorégulation",
            "Il souhaite confier l'ensemble des sanctions uniquement aux chercheurs universitaires",
            "Il estime qu'il est inutile d'encadrer les plateformes tant que la technologie évolue",
            "Il défend une gouvernance partagée et contrôlée plutôt qu'un choix exclusif entre loi stricte et autorégulation"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le troisième expert dépasse le clivage entre autorégulation (A) et loi rigide (B) en proposant une « corégulation évolutive » appuyée sur des audits vérifiables."
        },
        {
          id: "b1-l-54",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Synthèse orale avancée",
          prompt: "Quelle contradiction le chroniqueur met-il en évidence dans les entreprises ?",
          inlineAudio: {
            id: "b1-aud-54",
            title: "Chronique sur la sobriété numérique",
            context: "Un journaliste analyse les pratiques environnementales des grandes entreprises.",
            script:
              "Jamais les rapports annuels n'ont autant vanté la sobriété numérique, à grand renfort de conseils invitant les salariés à vider leur boîte de réception. Pourtant, dans le même temps, nombre de ces organisations continuent de renouveler intégralement leur parc informatique tous les trois ans alors que la fabrication des terminaux représente l'essentiel de l'empreinte carbone, tout en accumulant des copies redondantes de données sur des serveurs distants.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 29
          },
          options: [
            "Les salariés refusent d'appliquer les consignes de tri de leurs courriels",
            "Le discours écologique officiel coexiste avec un renouvellement matériel fréquent et un stockage excessif",
            "Les serveurs distants consomment désormais moins d'énergie que les ordinateurs portables",
            "Les entreprises ont cessé de publier des rapports environnementaux annuels"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le chroniqueur pointe l'écart entre des gestes symboliques mis en avant (vider ses mails) et des pratiques matérielles lourdes (renouvellement tous les trois ans et stockage redondant)."
        },

        // ============================================================
        // C2 : Q115 à Q120 (b1-l-55 à b1-l-60)
        // ============================================================
        {
          id: "b1-l-55",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Synthèse orale avancée",
          prompt: "Quelle thèse le conférencier défend-il au sujet de la transparence ?",
          inlineAudio: {
            id: "b1-aud-55",
            title: "Conférence de philosophie politique",
            context: "Vous écoutez l'extrait d'une conférence sur la gouvernance démocratique.",
            script:
              "Il importe de ne pas confondre la transparence institutionnelle — qui demeure la condition légitime de la reddition des comptes en démocratie — avec l'injonction contemporaine à une visibilité intégrale et instantanée. Loin de restaurer la confiance civique, cette exposition permanente de chaque hésitation transforme l'espace délibératif en tribunal médiatique, nourrit un soupçon généralisé et finit par décourager toute prise de parole nuancée.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 30
          },
          options: [
            "Seule une exposition permanente en temps réel permet de restaurer la confiance démocratique",
            "Les citoyens se désintéressent désormais complètement de la transparence publique",
            "Si la reddition des comptes est nécessaire, l'exigence de visibilité totale nuit à la sérénité du débat",
            "La transparence institutionnelle doit être supprimée pour protéger la vie privée des élus"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le conférencier opère une distinction fine : il légitime la transparence institutionnelle mais critique l'excès de visibilité permanente qui alimente le soupçon et paralyse la délibération."
        },
        {
          id: "b1-l-56",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Synthèse orale avancée",
          prompt: "Quelle idée reçue la chercheuse remet-elle en question ?",
          inlineAudio: {
            id: "b1-aud-56",
            title: "Colloque d'histoire économique",
            context: "Une historienne de l'économie intervient lors d'un colloque international.",
            script:
              "Nous avons tendance à appréhender l'économie numérique sous le prisme d'une rupture anthropologique sans précédent. Or, le regard de l'historien invite à davantage de sobriété : qu'il s'agisse des chemins de fer au dix-neuvième siècle ou du télégraphe, chaque innovation de réseau a engendré des dynamiques étonnamment semblables de concentration monopolistique du capital, suivies, avec un temps de latence politique, d'un réajustement réglementaire.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 30
          },
          options: [
            "L'existence d'un phénomène de concentration économique dans le secteur numérique",
            "Le rôle historique des chemins de fer dans l'industrialisation européenne",
            "La capacité des États à adopter des réglementations économiques",
            "Le caractère radicalement inédit des dynamiques engendrées par la révolution numérique"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "La chercheuse nuance l'idée d'une « rupture sans précédent » en montrant que le numérique reproduit des cycles historiques classiques de concentration suivis de régulation différée."
        },
        {
          id: "b1-l-57",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "Quelle critique méthodologique le second chercheur formule-t-il de manière implicite ?",
          inlineAudio: {
            id: "b1-aud-57",
            title: "Séminaire de recherche en économétrie",
            context: "Deux économistes échangent à l'issue d'une présentation académique.",
            script:
              "Chercheur A : Comme vous l'avez constaté, notre modèle économétrique établit une relation causale particulièrement robuste entre flexibilité salariale et reprise de l'emploi. Chercheur B : Je salue volontiers l'élégance formelle de votre démonstration. Je m'étonne toutefois qu'en écartant de votre échantillon les années 2020 à 2022 au motif de chocs exogènes, le modèle ne s'épargne précisément l'épreuve qui aurait permis d'en mesurer la solidité réelle.",
            turns: [
              {
                speaker: "A",
                speakerName: "Chercheur A",
                text: "Comme vous l'avez constaté, notre modèle économétrique établit une relation causale particulièrement robuste entre flexibilité salariale et reprise de l'emploi."
              },
              {
                speaker: "B",
                speakerName: "Chercheur B",
                text: "Je salue volontiers l'élégance formelle de votre démonstration. Je m'étonne toutefois qu'en écartant de votre échantillon les années 2020 à 2022 au motif de chocs exogènes, le modèle ne s'épargne précisément l'épreuve qui aurait permis d'en mesurer la solidité réelle."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 32
          },
          options: [
            "Que la flexibilité salariale n'a aucun lien théorique avec l'emploi",
            "Que les données antérieures à 2020 ne devraient jamais être utilisées en économétrie",
            "Que la présentation manque de rigueur mathématique sur le plan formel",
            "Que l'exclusion de la période de crise empêche de vérifier véritablement la fiabilité du modèle"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Derrière un éloge académique courtois (« l'élégance formelle »), B reproche au modèle d'écarter les années de crise qui constituaient justement le test décisif de sa robustesse."
        },
        {
          id: "b1-l-58",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Synthèse orale avancée",
          prompt: "Quel effet paradoxal de l'inflation normative le juriste dénonce-t-il ?",
          inlineAudio: {
            id: "b1-aud-58",
            title: "Leçon inaugurale en droit public",
            context: "Un professeur de droit public prononce une leçon inaugurale devant un amphithéâtre.",
            script:
              "La prolifération contemporaine des textes réglementaires procède presque toujours d'une intention louable : offrir aux acteurs économiques une sécurité juridique accrue en prévoyant chaque cas de figure. Mais à force de vouloir tout anticiper, le droit devient opaque et instable ; loin de protéger les plus fragiles, cette complexité profite paradoxalement aux acteurs dotés des services juridiques capables d'en exploiter les interstices.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 31
          },
          options: [
            "Elle empêche les grandes entreprises de recourir à des conseillers juridiques",
            "Elle réduit fortement le nombre de contentieux devant les tribunaux",
            "Elle rend la règle illisible et avantage ceux qui ont les moyens d'en contourner les failles",
            "Elle supprime toute intention de protection des acteurs économiques"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Conçue pour sécuriser le droit, la surabondance de normes le rend opaque et favorise en réalité les acteurs puissants capables « d'en exploiter les interstices »."
        },
        {
          id: "b1-l-59",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Implicite professionnel",
          prompt: "Comment l'architecte envisage-t-elle le lien entre patrimoine ancien et création contemporaine ?",
          inlineAudio: {
            id: "b1-aud-59",
            title: "Entretien culturel — Architecture et patrimoine",
            context: "Un journaliste culturel interroge une architecte renommée sur une radio publique.",
            script:
              "Journaliste : Ne craignez-vous pas que le culte de la préservation patrimoniale finisse par muséifier nos villes et brider l'audace des architectes contemporains ? Architecte : Je récuse cette opposition commode. L'audace ne consiste pas à faire table rase du passé pour imposer un geste spectaculaire, pas plus que le respect du patrimoine n'exige un pastiche servile. La véritable inventivité naît du dialogue exigeant avec la mémoire matérielle d'un lieu.",
            turns: [
              {
                speaker: "A",
                speakerName: "Journaliste",
                text: "Ne craignez-vous pas que le culte de la préservation patrimoniale finisse par muséifier nos villes et brider l'audace des architectes contemporains ?"
              },
              {
                speaker: "B",
                speakerName: "Architecte",
                text: "Je récuse cette opposition commode. L'audace ne consiste pas à faire table rase du passé pour imposer un geste spectaculaire, pas plus que le respect du patrimoine n'exige un pastiche servile. La véritable inventivité naît du dialogue exigeant avec la mémoire matérielle d'un lieu."
              }
            ],
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 31
          },
          options: [
            "Elle estime que la protection du patrimoine rend toute architecture moderne impossible",
            "Elle recommande de reproduire à l'identique les styles architecturaux du passé",
            "Elle conçoit l'innovation comme une interaction maîtrisée avec l'histoire du site, sans imitation servile",
            "Elle privilégie la démolition des bâtiments anciens pour libérer la créativité"
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "L'architecte rejette à la fois la « table rase » et le « pastiche servile », affirmant que la créativité surgit d'un « dialogue exigeant avec la mémoire matérielle d'un lieu »."
        },
        {
          id: "b1-l-60",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Synthèse orale avancée",
          prompt: "À quoi le biologiste attribue-t-il principalement la défiance contemporaine envers les experts scientifiques ?",
          inlineAudio: {
            id: "b1-aud-60",
            title: "Conférence sur l'éthique et la vulgarisation scientifique",
            context: "Un biologiste s'exprime sur les relations entre science et opinion publique.",
            script:
              "On attribue volontiers la défiance envers la parole experte à une montée de l'irrationalité. L'explication me paraît courte : le malaise tient surtout à un profond malentendu sur la nature même de la science. L'opinion publique exige des vérités définitives et rassurantes, alors que la démarche scientifique progresse précisément par réfutations successives, révisions de protocoles et marges d'incertitude assumées — ce qui, mal expliqué, est perçu à tort comme de l'incompétence.",
            maxPlaysExam: 2,
            pauseBetweenPlaysSec: 5,
            estimatedDurationSec: 33
          },
          options: [
            "Au refus généralisé de la population de s'intéresser aux découvertes scientifiques",
            "À l'absence totale de consensus parmi les chercheurs contemporains",
            "À la disparition des émissions de vulgarisation dans les médias publics",
            "Au décalage entre le besoin de certitudes absolues du public et le caractère évolutif de la méthode scientifique"
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le biologiste diagnostique un « malentendu sur la nature même de la science » : le public attend des certitudes définitives là où la science avance par révisions et incertitudes assumées."
        }
      ]
    }
  ]
};
