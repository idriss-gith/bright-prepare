import type { ExamDefinition } from "../types/exam";

export const delfB1Exam: ExamDefinition = {
  id: "delf-b1",
  code: "DELF-B1",
  family: "delf",
  title: "DELF B1 — Diplôme d'études en langue française",
  subtitle: "Niveau seuil • Format officiel Réforme 2020 (QCM intégral)",
  levels: ["B1"],
  primaryLevel: "B1",
  totalDurationMinutes: 115,
  scoringSystem: "delf_100",
  passingNote: "Seuil de réussite : 50 / 100 (éliminatoire < 5 / 25 par épreuve)",
  description:
    "Examen complet conforme au format Réforme 2020 de France Éducation International. Évalue l'autonomie linguistique dans les situations de la vie quotidienne, étudiante et professionnelle à travers quatre épreuves de 25 points.",
  officialFormatSummary: [
    "Compréhension de l'oral : 25 min • 3 documents (2 écoutes) • 18 QCM • 25 pts",
    "Compréhension des écrits : 45 min • 3 documents variés • 18 QCM • 25 pts",
    "Production écrite : 45 min • 1 essai argumenté (160 mots min.) • 25 pts",
    "Production orale : 25 min (10 min prép. + 15 min passation) • 3 parties • 25 pts",
  ],
  sections: [
    {
      id: "delf-b1-co",
      title: "Compréhension de l'oral",
      shortTitle: "Oral",
      skill: "listening",
      durationMinutes: 25,
      pointsTotal: 25,
      instructions:
        "Vous allez entendre trois documents sonores correspondant à des situations différentes. Pour chaque document, vous bénéficiez de deux écoutes (30 secondes de lecture préalable, 30 secondes de pause entre les deux écoutes et 1 minute pour vérifier vos réponses). Choisissez l'unique bonne réponse parmi les trois propositions.",
      allowBacktrackInExamMode: true,
      audioDocs: [
        {
          id: "b1-co-doc1",
          title: "Document 1 • Discussion sur la colocation étudiante",
          context:
            "Vous écoutez une conversation entre deux amis étudiants, Camille et Hugo, dans un café à Lyon.",
          maxPlaysExam: 2,
          pauseBetweenPlaysSec: 30,
          estimatedDurationSec: 125,
          turns: [
            {
              speaker: "A",
              speakerName: "Camille",
              text: "Alors Hugo, tu as enfin trouvé un logement pour la rentrée universitaire ?",
            },
            {
              speaker: "B",
              speakerName: "Hugo",
              text: "Pas encore, et ça commence à me stresser ! Je dois quitter mon studio fin juin parce que mon propriétaire a décidé de le vendre. Au début, je voulais reprendre un petit appartement seul, mais les loyers ont tellement augmenté que j'envisage sérieusement la colocation.",
            },
            {
              speaker: "A",
              speakerName: "Camille",
              text: "Franchement, je te le conseille. Ça fait deux ans que je partage un appartement rue Gambetta avec deux autres étudiantes, et je ne regrette pas du tout. Pourtant, avant d'emménager, j'avais très peur de manquer d'intimité et de ne jamais pouvoir travailler au calme.",
            },
            {
              speaker: "B",
              speakerName: "Hugo",
              text: "Justement, c'est un peu ce qui m'inquiète. J'ai sélectionné deux annonces intéressantes cette semaine. La première concerne un appartement récent tout près du campus de la Doua : le quartier est un peu excentré le soir, mais il y a un tramway direct devant l'immeuble. La seconde se trouve à la Croix-Rousse, un quartier super vivant que j'adore, mais l'appartement est au quatrième étage sans ascenseur et coûte quatre-vingts euros de plus par mois.",
            },
            {
              speaker: "A",
              speakerName: "Camille",
              text: "Si tu as beaucoup de cours sur le campus, la première option semble plus raisonnable pour ton budget. Mais quel que soit ton choix, le plus important reste l'entente avec les colocataires. Mon conseil, c'est d'établir dès le premier jour un tableau clair pour le ménage et les achats communs, comme les produits d'entretien ou l'abonnement internet. Si on laisse tout au hasard, les petits reproches arrivent vite.",
            },
            {
              speaker: "B",
              speakerName: "Hugo",
              text: "Tu as raison, je n'y avais pas pensé en détail. Samedi matin à dix heures, je visite l'appartement près du campus. Je vais rencontrer les deux occupants actuels : un étudiant en architecture et une interne en médecine.",
            },
            {
              speaker: "A",
              speakerName: "Camille",
              text: "Ça a l'air sérieux ! Si tu veux, passe dîner chez moi vendredi soir : tu pourras discuter avec mes colocataires et on préparera ensemble une liste de questions précises à poser lors de ta visite.",
            },
          ],
          script:
            "Camille : Alors Hugo, tu as enfin trouvé un logement pour la rentrée universitaire ? Hugo : Pas encore, et ça commence à me stresser ! Je dois quitter mon studio fin juin parce que mon propriétaire a décidé de le vendre. Au début, je voulais reprendre un petit appartement seul, mais les loyers ont tellement augmenté que j'envisage sérieusement la colocation. Camille : Franchement, je te le conseille. Ça fait deux ans que je partage un appartement rue Gambetta avec deux autres étudiantes, et je ne regrette pas du tout. Pourtant, avant d'emménager, j'avais très peur de manquer d'intimité et de ne jamais pouvoir travailler au calme. Hugo : Justement, c'est un peu ce qui m'inquiète. J'ai sélectionné deux annonces intéressantes cette semaine. La première concerne un appartement récent tout près du campus de la Doua : le quartier est un peu excentré le soir, mais il y a un tramway direct devant l'immeuble. La seconde se trouve à la Croix-Rousse, un quartier super vivant que j'adore, mais l'appartement est au quatrième étage sans ascenseur et coûte quatre-vingts euros de plus par mois. Camille : Si tu as beaucoup de cours sur le campus, la première option semble plus raisonnable pour ton budget. Mais quel que soit ton choix, le plus important reste l'entente avec les colocataires. Mon conseil, c'est d'établir dès le premier jour un tableau clair pour le ménage et les achats communs, comme les produits d'entretien ou l'abonnement internet. Si on laisse tout au hasard, les petits reproches arrivent vite. Hugo : Tu as raison, je n'y avais pas pensé en détail. Samedi matin à dix heures, je visite l'appartement près du campus. Je vais rencontrer les deux occupants actuels : un étudiant en architecture et une interne en médecine. Camille : Ça a l'air sérieux ! Si tu veux, passe dîner chez moi vendredi soir : tu pourras discuter avec mes colocataires et on préparera ensemble une liste de questions précises à poser lors de ta visite.",
        },
        {
          id: "b1-co-doc2",
          title: "Document 2 • Reportage radio : le développement du vélo en ville",
          context:
            "Vous écoutez un reportage sur une radio locale consacré au bilan du plan vélo dans l'agglomération nantaise.",
          maxPlaysExam: 2,
          pauseBetweenPlaysSec: 30,
          estimatedDurationSec: 150,
          turns: [
            {
              speaker: "A",
              speakerName: "Journaliste",
              text: "Trois ans après le lancement de son grand plan vélo, la métropole nantaise publie aujourd'hui son bilan. Premier chiffre marquant : le nombre de déplacements sur les pistes cyclables a progressé de trente-huit pour cent. Pour comprendre ce succès, nous avons rencontré Claire Moreau, responsable des mobilités douces à la mairie.",
            },
            {
              speaker: "B",
              speakerName: "Claire Moreau",
              text: "Notre priorité absolue a été de construire de véritables pistes séparées des voitures afin de relier les quartiers périphériques au centre-ville. Lors de nos consultations publiques, la peur de circuler au milieu du trafic automobile arrivait largement en tête des raisons qui empêchaient les habitants de prendre le vélo. En parallèle, nous proposons une subvention pouvant aller jusqu'à trois cents euros pour acheter un vélo à assistance électrique, réservée aux foyers dont les revenus ne dépassent pas un certain seuil.",
            },
            {
              speaker: "A",
              speakerName: "Journaliste",
              text: "Parmi les nouveaux convertis, Julien, trente-quatre ans, infirmier, pédale chaque jour depuis un an entre son domicile et l'hôpital.",
            },
            {
              speaker: "C",
              speakerName: "Julien",
              text: "Avant, aux heures de pointe, il me fallait quarante minutes en voiture, sans compter le temps perdu à chercher une place. Aujourd'hui, je mets vingt minutes porte à porte, même quand il pleut un peu. Le seul vrai point noir, c'est le vol : deux de mes collègues se sont fait voler leur vélo cet hiver, et dans mon immeuble ancien, il n'y a toujours aucun local fermé pour le ranger la nuit.",
            },
            {
              speaker: "B",
              speakerName: "Claire Moreau",
              text: "Nous avons bien entendu cette inquiétude. D'ici l'automne, cinq cents places de stationnement sécurisées seront installées près de la gare et des principaux arrêts de tramway, et nous aidons les copropriétés qui souhaitent aménager des abris fermés. Enfin, contrairement aux craintes initiales de certains commerçants, notre dernière enquête montre que les cyclistes dépensent globalement autant que les automobilistes en centre-ville : leur panier moyen est plus petit, mais ils s'arrêtent dans les boutiques beaucoup plus souvent dans la semaine.",
            },
          ],
          script:
            "Journaliste : Trois ans après le lancement de son grand plan vélo, la métropole nantaise publie aujourd'hui son bilan. Premier chiffre marquant : le nombre de déplacements sur les pistes cyclables a progressé de trente-huit pour cent. Pour comprendre ce succès, nous avons rencontré Claire Moreau, responsable des mobilités douces à la mairie. Claire Moreau : Notre priorité absolue a été de construire de véritables pistes séparées des voitures afin de relier les quartiers périphériques au centre-ville. Lors de nos consultations publiques, la peur de circuler au milieu du trafic automobile arrivait largement en tête des raisons qui empêchaient les habitants de prendre le vélo. En parallèle, nous proposons une subvention pouvant aller jusqu'à trois cents euros pour acheter un vélo à assistance électrique, réservée aux foyers dont les revenus ne dépassent pas un certain seuil. Journaliste : Parmi les nouveaux convertis, Julien, trente-quatre ans, infirmier, pédale chaque jour depuis un an entre son domicile et l'hôpital. Julien : Avant, aux heures de pointe, il me fallait quarante minutes en voiture, sans compter le temps perdu à chercher une place. Aujourd'hui, je mets vingt minutes porte à porte, même quand il pleut un peu. Le seul vrai point noir, c'est le vol : deux de mes collègues se sont fait voler leur vélo cet hiver, et dans mon immeuble ancien, il n'y a toujours aucun local fermé pour le ranger la nuit. Claire Moreau : Nous avons bien entendu cette inquiétude. D'ici l'automne, cinq cents places de stationnement sécurisées seront installées près de la gare et des principaux arrêts de tramway, et nous aidons les copropriétés qui souhaitent aménager des abris fermés. Enfin, contrairement aux craintes initiales de certains commerçants, notre dernière enquête montre que les cyclistes dépensent globalement autant que les automobilistes en centre-ville : leur panier moyen est plus petit, mais ils s'arrêtent dans les boutiques beaucoup plus souvent dans la semaine.",
        },
        {
          id: "b1-co-doc3",
          title: "Document 3 • Entretien avec une conseillère d'orientation universitaire",
          context:
            "Vous écoutez un entretien radio avec Nadia Benali, conseillère au Service universitaire d'information et d'orientation (SUIO).",
          maxPlaysExam: 2,
          pauseBetweenPlaysSec: 30,
          estimatedDurationSec: 160,
          turns: [
            {
              speaker: "A",
              speakerName: "Animateur",
              text: "Bonjour Nadia Benali. Vous accompagnez des étudiants depuis douze ans au service d'orientation universitaire. Est-il fréquent que les nouveaux bacheliers doutent de leur choix dès les premiers mois ?",
            },
            {
              speaker: "B",
              speakerName: "Nadia Benali",
              text: "Très fréquent ! Dès le mois de novembre, environ un tiers des étudiants de première année viennent nous voir parce qu'ils ne se sentent pas à leur place dans leur filière. L'erreur la plus courante consiste à choisir une licence uniquement pour son prestige ou pour rassurer ses parents, sans avoir pris le temps de consulter le programme détaillé des cours.",
            },
            {
              speaker: "A",
              speakerName: "Animateur",
              text: "Pourtant, beaucoup d'étudiants hésitent à changer de voie par peur de perdre une année entière.",
            },
            {
              speaker: "B",
              speakerName: "Nadia Benali",
              text: "C'est une idée reçue qu'il faut absolument corriger. Se réorienter n'est pas un échec, bien au contraire : la plupart des universités proposent désormais des passerelles dès le mois de janvier. On peut ainsi basculer vers une discipline voisine dès le second semestre et valider son année sans repartir de zéro.",
            },
            {
              speaker: "A",
              speakerName: "Animateur",
              text: "Que pensez-vous de l'année de césure, de plus en plus demandée entre la licence et le master ?",
            },
            {
              speaker: "B",
              speakerName: "Nadia Benali",
              text: "C'est une excellente expérience, à une condition précise : préparer un projet construit avant de partir, qu'il s'agisse d'un stage en entreprise, d'un service civique ou d'un séjour linguistique. En revanche, prendre une pause sans objectif défini rend souvent la reprise des études beaucoup plus difficile.",
            },
            {
              speaker: "A",
              speakerName: "Animateur",
              text: "Pour terminer, quels conseils donnez-vous aux étudiants qui s'inquiètent de leur future insertion professionnelle ?",
            },
            {
              speaker: "B",
              speakerName: "Nadia Benali",
              text: "Je leur rappelle qu'un diplôme spécialisé ne fait pas tout. Les recruteurs recherchent de plus en plus des compétences transversales : savoir coopérer en équipe, faire preuve d'esprit critique et maîtriser des langues étrangères. Et surtout, n'attendez pas la fin du master pour pousser la porte de notre service : nous organisons gratuitement toute l'année des ateliers CV et des simulations d'entretiens individuels sur simple rendez-vous.",
            },
          ],
          script:
            "Animateur : Bonjour Nadia Benali. Vous accompagnez des étudiants depuis douze ans au service d'orientation universitaire. Est-il fréquent que les nouveaux bacheliers doutent de leur choix dès les premiers mois ? Nadia Benali : Très fréquent ! Dès le mois de novembre, environ un tiers des étudiants de première année viennent nous voir parce qu'ils ne se sentent pas à leur place dans leur filière. L'erreur la plus courante consiste à choisir une licence uniquement pour son prestige ou pour rassurer ses parents, sans avoir pris le temps de consulter le programme détaillé des cours. Animateur : Pourtant, beaucoup d'étudiants hésitent à changer de voie par peur de perdre une année entière. Nadia Benali : C'est une idée reçue qu'il faut absolument corriger. Se réorienter n'est pas un échec, bien au contraire : la plupart des universités proposent désormais des passerelles dès le mois de janvier. On peut ainsi basculer vers une discipline voisine dès le second semestre et valider son année sans repartir de zéro. Animateur : Que pensez-vous de l'année de césure, de plus en plus demandée entre la licence et le master ? Nadia Benali : C'est une excellente expérience, à une condition précise : préparer un projet construit avant de partir, qu'il s'agisse d'un stage en entreprise, d'un service civique ou d'un séjour linguistique. En revanche, prendre une pause sans objectif défini rend souvent la reprise des études beaucoup plus difficile. Animateur : Pour terminer, quels conseils donnez-vous aux étudiants qui s'inquiètent de leur future insertion professionnelle ? Nadia Benali : Je leur rappelle qu'un diplôme spécialisé ne fait pas tout. Les recruteurs recherchent de plus en plus des compétences transversales : savoir coopérer en équipe, faire preuve d'esprit critique et maîtriser des langues étrangères. Et surtout, n'attendez pas la fin du master pour pousser la porte de notre service : nous organisons gratuitement toute l'année des ateliers CV et des simulations d'entretiens individuels sur simple rendez-vous.",
        },
      ],
      items: [
        {
          id: "b1-co-q1",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc1",
          topicTag: "Compréhension globale",
          prompt: "Pourquoi Hugo doit-il quitter son studio à la fin du mois de juin ?",
          options: [
            "Son loyer a augmenté de façon trop importante.",
            "Son propriétaire souhaite mettre le logement en vente.",
            "Il change d'université pour poursuivre ses études.",
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Hugo explique explicitement : « Je dois quitter mon studio fin juin parce que mon propriétaire a décidé de le vendre. » La hausse des loyers concerne les nouveaux appartements qu'il consulte.",
        },
        {
          id: "b1-co-q2",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc1",
          topicTag: "Sentiments et appréhensions",
          prompt: "Quelle crainte Camille avait-elle avant de s'installer en colocation ?",
          options: [
            "Ne pas disposer d'assez de calme et d'intimité.",
            "Ne pas s'entendre sur le partage des repas.",
            "Devoir payer des charges trop élevées.",
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Camille précise : « avant d'emménager, j'avais très peur de manquer d'intimité et de ne jamais pouvoir travailler au calme. »",
        },
        {
          id: "b1-co-q3",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc1",
          topicTag: "Compréhension détaillée",
          prompt: "Quels inconvénients présente l'appartement situé dans le quartier de la Croix-Rousse ?",
          options: [
            "Il est trop éloigné des commerces et des animations.",
            "Il est trop petit pour accueillir trois étudiants.",
            "Il est plus cher et ne dispose pas d'ascenseur.",
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Hugo indique que cet appartement est « au quatrième étage sans ascenseur et coûte quatre-vingts euros de plus par mois ».",
        },
        {
          id: "b1-co-q4",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc1",
          topicTag: "Compréhension détaillée",
          prompt: "Quel avantage pratique offre l'appartement proche du campus de la Doua ?",
          options: [
            "Il est directement desservi par une ligne de tramway.",
            "Il se situe dans un quartier très animé le soir.",
            "Les charges d'internet sont comprises dans le loyer.",
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Hugo mentionne que malgré son éloignement du centre le soir, « il y a un tramway direct devant l'immeuble ».",
        },
        {
          id: "b1-co-q5",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc1",
          topicTag: "Conseil et recommandation",
          prompt: "Que conseille Camille pour maintenir une bonne ambiance entre colocataires ?",
          options: [
            "Choisir des colocataires inscrits dans la même faculté.",
            "Fixer dès le départ une organisation précise pour le ménage et les frais communs.",
            "Éviter d'inviter des amis dans l'appartement pendant la semaine.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Camille recommande « d'établir dès le premier jour un tableau clair pour le ménage et les achats communs » afin d'éviter les petits reproches.",
        },
        {
          id: "b1-co-q6",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc1",
          topicTag: "Projets et propositions",
          prompt: "Que propose Camille à Hugo pour l'aider avant sa visite de samedi ?",
          options: [
            "De l'accompagner samedi matin pour visiter le logement.",
            "De lui prêter de l'argent pour la caution.",
            "De venir dîner vendredi soir afin de préparer des questions avec ses colocataires.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "À la fin du dialogue, Camille l'invite à dîner vendredi soir pour échanger avec ses propres colocataires et dresser « une liste de questions précises à poser lors de ta visite ».",
        },
        {
          id: "b1-co-q7",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc2",
          topicTag: "Données chiffrées",
          prompt: "Quel bilan chiffré le reportage présente-t-il après trois ans de plan vélo ?",
          options: [
            "Les trajets sur les pistes cyclables ont augmenté de près de 40 %.",
            "Le trafic automobile en centre-ville a diminué de 38 %.",
            "Près de 38 % des habitants possèdent désormais un vélo électrique.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Le journaliste annonce que « le nombre de déplacements sur les pistes cyclables a progressé de trente-huit pour cent ».",
        },
        {
          id: "b1-co-q8",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc2",
          topicTag: "Cause et motivation",
          prompt: "Pourquoi la municipalité a-t-elle aménagé en priorité des pistes séparées des voitures ?",
          options: [
            "Pour réduire les coûts d'entretien de la chaussée.",
            "Pour permettre aux cyclistes de rouler plus vite aux heures de pointe.",
            "Pour répondre à l'appréhension des habitants face au trafic automobile.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Claire Moreau explique que « la peur de circuler au milieu du trafic automobile arrivait largement en tête des raisons qui empêchaient les habitants de prendre le vélo ».",
        },
        {
          id: "b1-co-q9",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc2",
          topicTag: "Conditions et règles",
          prompt: "À qui s'adresse la subvention de 300 euros pour l'achat d'un vélo électrique ?",
          options: [
            "Uniquement aux étudiants et au personnel hospitalier.",
            "Aux ménages dont les ressources restent inférieures à un plafond.",
            "À tous les résidents de la métropole sans aucune condition.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Claire Moreau précise que l'aide est « réservée aux foyers dont les revenus ne dépassent pas un certain seuil ».",
        },
        {
          id: "b1-co-q10",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc2",
          topicTag: "Témoignage personnel",
          prompt: "Quel bénéfice concret Julien tire-t-il de ses trajets quotidiens à vélo ?",
          options: [
            "Il divise par deux son temps de parcours aux heures de pointe.",
            "Il réalise d'importantes économies sur son abonnement de tramway.",
            "Il évite complètement les déplacements par temps de pluie.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Julien passe de quarante minutes en voiture à vingt minutes à vélo porte à porte, même sous une légère pluie.",
        },
        {
          id: "b1-co-q11",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc2",
          topicTag: "Problème identifié",
          prompt: "Quelle difficulté majeure Julien relève-t-il dans son témoignage ?",
          options: [
            "L'état dégradé des pistes cyclables dans les quartiers périphériques.",
            "Le manque d'éclairage sur le trajet menant à l'hôpital.",
            "Les vols fréquents et l'absence de local sécurisé dans les immeubles anciens.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Julien souligne que « le seul vrai point noir, c'est le vol » et déplore l'absence de local fermé dans son immeuble ancien.",
        },
        {
          id: "b1-co-q12",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc2",
          topicTag: "Résultats d'enquête",
          prompt: "Que révèle l'étude municipale concernant les commerces du centre-ville ?",
          options: [
            "Les cyclistes dépensent davantage à chaque passage en caisse.",
            "Les cyclistes achètent moins à chaque visite mais reviennent plus régulièrement.",
            "Les commerçants enregistrent une légère baisse de fréquentation en semaine.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Claire Moreau explique que le panier moyen des cyclistes est plus petit, « mais ils s'arrêtent dans les boutiques beaucoup plus souvent dans la semaine », ce qui équivaut aux dépenses des automobilistes.",
        },
        {
          id: "b1-co-q13",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc3",
          topicTag: "Compréhension globale",
          prompt: "Que constate Nadia Benali dès le mois de novembre auprès des étudiants de première année ?",
          options: [
            "La majorité d'entre eux abandonnent l'université avant Noël.",
            "Environ un tiers remettent en question leur choix d'orientation.",
            "Très peu osent consulter le service d'orientation avant le master.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Elle indique que « dès le mois de novembre, environ un tiers des étudiants de première année viennent nous voir parce qu'ils ne se sentent pas à leur place dans leur filière ».",
        },
        {
          id: "b1-co-q14",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc3",
          topicTag: "Cause et analyse",
          prompt: "Quelle est, selon la conseillère, l'erreur la plus fréquente des bacheliers ?",
          options: [
            "Choisir une filière par prestige ou pression familiale sans vérifier le contenu des cours.",
            "S'inscrire dans la même université que leurs anciens camarades de lycée.",
            "Privilégier des études trop courtes au détriment d'un master.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Nadia Benali précise qu'ils choisissent souvent une licence « uniquement pour son prestige ou pour rassurer ses parents, sans avoir pris le temps de consulter le programme détaillé des cours ».",
        },
        {
          id: "b1-co-q15",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc3",
          topicTag: "Point de vue et opinion",
          prompt: "Comment Nadia Benali présente-t-elle la réorientation en cours de première année ?",
          options: [
            "Comme une solution réservée aux meilleurs dossiers universitaires.",
            "Comme une démarche qui oblige malheureusement à redoubler son année.",
            "Comme une opportunité positive permettant de changer de voie dès janvier sans perdre d'année.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Elle affirme que se réorienter n'est pas un échec et que les passerelles de janvier permettent de « basculer vers une discipline voisine dès le second semestre et valider son année sans repartir de zéro ».",
        },
        {
          id: "b1-co-q16",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc3",
          topicTag: "Conditions et nuances",
          prompt: "À quelle condition la conseillère encourage-t-elle une année de césure ?",
          options: [
            "Uniquement si l'étudiant part travailler dans un pays anglophone.",
            "Si l'étudiant définit à l'avance un projet précis et structuré.",
            "Seulement après l'obtention complète du diplôme de master.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Elle approuve l'année de césure « à une condition précise : préparer un projet construit avant de partir », faute de quoi la reprise des études devient plus difficile.",
        },
        {
          id: "b1-co-q17",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc3",
          topicTag: "Conseil professionnel",
          prompt: "En plus des connaissances disciplinaires, que conseille Nadia Benali pour réussir son insertion professionnelle ?",
          options: [
            "Développer des qualités polyvalentes comme la coopération, l'esprit critique et les langues.",
            "Cumuler deux diplômes spécialisés en même temps dès la licence.",
            "Effectuer au moins trois stages longs avant la fin de la deuxième année.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Elle souligne que les recruteurs attendent des « compétences transversales : savoir coopérer en équipe, faire preuve d'esprit critique et maîtriser des langues étrangères ».",
        },
        {
          id: "b1-co-q18",
          type: "mcq",
          level: "B1",
          skill: "listening",
          audioDocId: "b1-co-doc3",
          topicTag: "Information pratique",
          prompt: "Quel accompagnement gratuit le SUIO met-il à la disposition des étudiants ?",
          options: [
            "Des cours intensifs de langues étrangères pendant l'été.",
            "Le financement direct des séjours universitaires à l'étranger.",
            "Des ateliers de rédaction de CV et des entraînements individuels aux entretiens.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Nadia Benali conclut en rappelant que le service propose gratuitement « des ateliers CV et des simulations d'entretiens individuels sur simple rendez-vous ».",
        },
      ],
    },
    {
      id: "delf-b1-ce",
      title: "Compréhension des écrits",
      shortTitle: "Écrits",
      skill: "reading",
      durationMinutes: 45,
      pointsTotal: 25,
      instructions:
        "Lisez attentivement les trois documents suivants, puis répondez aux 18 questions à choix multiple en sélectionnant l'unique réponse correcte. Gérez votre temps pour traiter l'ensemble des trois exercices en 45 minutes.",
      allowBacktrackInExamMode: true,
      readingDocs: [
        {
          id: "b1-ce-doc1",
          label: "Document 1 • Guide de la vie étudiante",
          source: "Portail Étudiant de l'Université Lumière • Rentrée universitaire",
          title: "S'engager sur le campus : quatre associations et missions étudiantes",
          paragraphs: [
            "1. ÉcoCampus — Association dédiée au potager partagé et à la réduction des déchets sur le campus. Les bénévoles se retrouvent chaque mercredi après-midi de 14 h à 16 h pour entretenir les parcelles et animer des ateliers de sensibilisation au tri sélectif. L'adhésion est ouverte à tous les étudiants, quel que soit leur niveau d'études, sans aucune expérience préalable. La participation est bénévole (non rémunérée), mais les membres actifs profitent chaque semaine de paniers de légumes biologiques à tarif réduit et reçoivent une attestation d'engagement valorisable dans les dossiers universitaires.",
            "2. Radio Fac 98.4 — La webradio étudiante diffuse des débats culturels, des chroniques de musique indépendante et toute l'actualité des facultés. Les membres assurent des permanences en soirée, du lundi au jeudi (quatre heures par semaine minimum). Un niveau B1 en français ainsi qu'une bonne aisance à l'oral sont demandés ; en revanche, aucune compétence technique préalable n'est exigée car l'équipe offre deux semaines de formation gratuite au studio d'enregistrement et au montage audio. Les animateurs les plus investis accèdent en priorité à des stages d'été dans des radios locales partenaires.",
            "3. Solidarité Tutorat — Ce programme organise du soutien scolaire en mathématiques, en sciences et en français auprès de collégiens issus de quartiers prioritaires. Les séances ont lieu les mardis et jeudis de 17 h à 19 h dans deux collèges situés à quinze minutes du campus en métro. Afin de garantir un encadrement solide, le dispositif est réservé aux étudiants inscrits au minimum en deuxième année de licence (L2). Il s'agit d'un contrat d'emploi étudiant universitaire indemnisé douze euros de l'heure.",
            "4. Atelier Ciné-Monde — Chaque dernier vendredi du mois en soirée, cette association programme un film étranger en version originale sous-titrée suivi d'une rencontre avec un réalisateur ou un critique. L'organisation (communication sur les réseaux sociaux, choix de la programmation, accueil du public) se prépare de manière souple, en grande partie à distance. Aucun savoir-faire technique n'est nécessaire, mais la maîtrise de l'anglais ou de l'espagnol est appréciée pour échanger avec les invités internationaux. Les bénévoles bénéficient d'une carte d'entrée gratuite dans trois cinémas partenaires du centre-ville.",
          ],
        },
        {
          id: "b1-ce-doc2",
          label: "Document 2 • Article de presse (éducation et société)",
          source: "Le Journal de l'Éducation • Rubrique Vie scolaire",
          title: "La « pause numérique » dans les lycées français : un premier bilan contrasté",
          paragraphs: [
            "Depuis la dernière rentrée scolaire, plus d'une centaine de collèges et de lycées volontaires en France expérimentent la « pause numérique ». Concrètement, dès leur arrivée le matin, les élèves doivent déposer leur téléphone portable éteint dans un casier individuel sécurisé ou dans une pochette magnétique verrouillée qu'ils ne peuvent rouvrir qu'à la sortie des cours. Cette mesure vise à aller plus loin que la loi de 2018, qui interdisait déjà l'usage du smartphone dans les écoles et les collèges mais restait difficile à faire respecter au quotidien.",
            "Pour les chefs d'établissement engagés dans le dispositif, l'objectif est double. Il s'agit d'abord de restaurer la capacité de concentration des adolescents en classe, régulièrement perturbée par les vibrations et les notifications incessantes. Mais les équipes éducatives espèrent aussi faire reculer les phénomènes de cyberharcèlement qui se déclenchent souvent dans la cour pendant les récréations, à travers des photos prises à l'insu d'un camarade ou des messages diffusés sur les réseaux sociaux.",
            "Après six mois d'expérimentation, les premiers retours des enseignants sont largement positifs. Dans la plupart des établissements pilotes, les professeurs constatent un climat scolaire plus serein et une baisse notable des incidents disciplinaires. Le changement le plus visible s'observe toutefois à la pause déjeuner : privés d'écrans, les élèves discutent davantage entre eux, fréquentent plus volontiers le centre de documentation et remettent au goût du jour les jeux de société ou la lecture de bandes dessinées.",
            "Du côté des lycéens, l'accueil demeure beaucoup plus nuancé. Si plusieurs élèves reconnaissent avec surprise se sentir moins tendus lorsqu'ils sont coupés des notifications pendant quelques heures, une grande partie d'entre eux critiquent une règle jugée trop stricte. À dix-sept ans, estiment-ils, confisquer le téléphone revient à les traiter comme des enfants plutôt que de les éduquer à une utilisation autonome et raisonnée. Quelques professeurs de langues et de sciences regrettent également de ne plus pouvoir recourir ponctuellement à des applications de quiz interactifs ou à des dictionnaires en ligne pendant leurs séances.",
            "Les chercheurs en sciences de l'éducation invitent quant à eux à ne pas attendre de miracle de cette seule initiative. Selon leurs enquêtes, l'essentiel du temps passé par les adolescents devant les smartphones se concentre le soir à la maison, parfois tard dans la nuit, au détriment du sommeil. Sans un véritable dialogue avec les parents et des règles partagées au sein des familles, la « pause numérique » scolaire risque de n'offrir qu'un répit temporaire.",
          ],
        },
        {
          id: "b1-ce-doc3",
          label: "Document 3 • Portrait journalistique",
          source: "Horizons Régions • Portraits d'entrepreneurs",
          title: "Mélina Karimi, celle qui redonne une seconde vie aux textiles oubliés",
          paragraphs: [
            "Dans une ancienne filature de briques rouges à Roubaix, près de Lille, le ronronnement des machines à coudre résonne à nouveau. C'est ici que Mélina Karimi, vingt-sept ans, a fondé il y a deux ans « Fil Second », un atelier spécialisé dans la transformation de tissus usagés. Diplômée d'une école de commerce, la jeune femme avait d'abord exercé pendant trois ans au service marketing d'une grande enseigne de prêt-à-porter. Peu à peu, elle s'est sentie en désaccord avec un secteur fondé sur le renouvellement permanent des collections et la destruction ou le bradage massif des invendus.",
            "L'idée de son projet lui est venue en visitant un centre de tri associatif dans le Nord. Frappée par les tonnes de jeans déchirés, de nappes épaisses et de rideaux démodés destinés à être exportés à l'autre bout du monde ou incinérés, elle a imaginé un circuit entièrement local. L'atelier récupère ces matières solides auprès d'associations de la métropole lilloise, les nettoie soigneusement, puis les découpe pour confectionner des sacs à dos, des housses d'ordinateur et des tabliers conçus pour durer des années.",
            "Le lancement n'a pourtant rien eu d'un long fleuve tranquille. Jugeant son modèle économique trop incertain face aux géants du textile à bas prix, trois banques successives lui ont refusé un crédit professionnel. Loin de se décourager, Mélina Karimi a lancé une campagne de financement participatif sur internet : en cinq semaines, près de quatre cents particuliers ont précommandé ses premiers sacs. Ce soutien citoyen, complété par une bourse régionale dédiée à l'économie circulaire, lui a permis d'acheter ses premières machines industrielles.",
            "Aujourd'hui, « Fil Second » ne se limite pas à une démarche écologique. L'entreprise travaille en partenariat étroit avec un atelier d'insertion professionnelle qui accompagne douze couturiers et couturières éloignés de l'emploi. Chaque sac sortant de l'atelier est une pièce unique, munie d'une petite étiquette indiquant la provenance du tissu recyclé ainsi que le prénom de la personne qui l'a assemblé. Pour Mélina, cette transparence redonne un visage humain à des objets du quotidien devenus trop anonymes.",
            "Consciente qu'elle ne pourra jamais s'aligner sur les tarifs dérisoires de la mode rapide, l'entrepreneuse préfère convaincre les clients d'acheter moins mais mieux. Chaque samedi matin, elle ouvre gratuitement les portes de son atelier pour des séances d'initiation à la couture : les habitants du quartier viennent y apprendre à poser un bouton, réparer une fermeture éclair ou recoudre un ourlet, prolongeant ainsi de plusieurs années la vie de leurs vêtements préférés.",
          ],
        },
      ],
      items: [
        {
          id: "b1-ce-q1",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc1",
          topicTag: "Identification d'un besoin",
          prompt:
            "Un étudiant de deuxième année de licence cherche une activité rémunérée en fin d'après-midi pour financer ses études. Quelle offre lui convient ?",
          options: ["ÉcoCampus", "Solidarité Tutorat", "Radio Fac 98.4"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Solidarité Tutorat est la seule mission rémunérée (12 €/h), accessible à partir de la L2, avec des séances de 17 h à 19 h.",
        },
        {
          id: "b1-ce-q2",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc1",
          topicTag: "Identification d'un besoin",
          prompt:
            "Une étudiante de première année, libre uniquement le mercredi après-midi et passionnée par l'écologie, souhaite s'engager sans expérience préalable. Quelle association choisir ?",
          options: ["ÉcoCampus", "Atelier Ciné-Monde", "Solidarité Tutorat"],
          correctIndex: 0,
          points: 1,
          explanation:
            "ÉcoCampus se réunit chaque mercredi de 14 h à 16 h, est ouverte à tous les niveaux sans expérience préalable et porte sur le potager partagé et le tri sélectif.",
        },
        {
          id: "b1-ce-q3",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc1",
          topicTag: "Compréhension détaillée",
          prompt:
            "Quelle proposition inclut une formation gratuite à du matériel technique avant de participer pleinement ?",
          options: ["ÉcoCampus", "Atelier Ciné-Monde", "Radio Fac 98.4"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Radio Fac 98.4 propose « deux semaines de formation gratuite au studio d'enregistrement et au montage audio ».",
        },
        {
          id: "b1-ce-q4",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc1",
          topicTag: "Identification d'un besoin",
          prompt:
            "Quelle association correspond le mieux à un étudiant parlant espagnol qui a besoin d'horaires flexibles et peut travailler à distance ?",
          options: ["Radio Fac 98.4", "Atelier Ciné-Monde", "Solidarité Tutorat"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Atelier Ciné-Monde précise que la préparation se fait « de manière souple, en grande partie à distance » et que « la maîtrise de l'anglais ou de l'espagnol est appréciée ».",
        },
        {
          id: "b1-ce-q5",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc1",
          topicTag: "Avantages proposés",
          prompt:
            "Parmi ces offres, laquelle permet aux participants de profiter gratuitement de sorties culturelles dans la ville ?",
          options: ["ÉcoCampus", "Radio Fac 98.4", "Atelier Ciné-Monde"],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Les bénévoles de l'Atelier Ciné-Monde reçoivent « une carte d'entrée gratuite dans trois cinémas partenaires du centre-ville ».",
        },
        {
          id: "b1-ce-q6",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc1",
          topicTag: "Conditions d'accès",
          prompt: "Pourquoi un étudiant de première année (L1) ne peut-il pas rejoindre Solidarité Tutorat ?",
          options: [
            "La mission exige d'être inscrit au moins en deuxième année de licence.",
            "Les séances ont lieu pendant les cours obligatoires de première année.",
            "Il faut posséder une voiture pour se rendre dans les collèges.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Le texte indique que « le dispositif est réservé aux étudiants inscrits au minimum en deuxième année de licence (L2) ».",
        },
        {
          id: "b1-ce-q7",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc2",
          topicTag: "Compréhension détaillée",
          prompt: "Comment fonctionne concrètement la « pause numérique » dans les établissements pilotes ?",
          options: [
            "Les élèves doivent laisser leur téléphone portable chez eux toute la semaine.",
            "Les élèves rangent leur téléphone éteint dans un casier ou une pochette fermée en arrivant.",
            "Les professeurs ramassent les téléphones uniquement pendant les évaluations écrites.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Le premier paragraphe explique que dès leur arrivée, les élèves déposent leur téléphone éteint « dans un casier individuel sécurisé ou dans une pochette magnétique verrouillée ».",
        },
        {
          id: "b1-ce-q8",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc2",
          topicTag: "Objectifs d'une mesure",
          prompt: "Outre l'amélioration de la concentration en cours, quel autre objectif vise ce dispositif ?",
          options: [
            "Diminuer les situations de cyberharcèlement durant les pauses scolaires.",
            "Réduire la facture d'électricité liée à la recharge des appareils.",
            "Encourager les établissements à acheter davantage d'ordinateurs portables.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Le deuxième paragraphe souligne que les équipes éducatives espèrent « faire reculer les phénomènes de cyberharcèlement qui se déclenchent souvent dans la cour pendant les récréations ».",
        },
        {
          id: "b1-ce-q9",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc2",
          topicTag: "Bilan et observations",
          prompt: "Quelle évolution les enseignants observent-ils surtout au moment de la pause déjeuner ?",
          options: [
            "Les élèves quittent davantage l'établissement pour déjeuner en ville.",
            "Les élèves profitent de cette pause pour rattraper leurs devoirs en classe.",
            "Les élèves échangent plus entre eux et s'adonnent à la lecture ou aux jeux de société.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Le troisième paragraphe note que, privés d'écrans, « les élèves discutent davantage entre eux, fréquentent plus volontiers le centre de documentation et remettent au goût du jour les jeux de société ou la lecture ».",
        },
        {
          id: "b1-ce-q10",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc2",
          topicTag: "Point de vue et critique",
          prompt: "Quel reproche principal de nombreux lycéens adressent-ils à cette mesure ?",
          options: [
            "Elle retarde trop l'entrée dans les salles de classe le matin.",
            "Elle les infantilise au lieu de leur apprendre à réguler eux-mêmes leur usage du téléphone.",
            "Elle les empêche totalement de contacter leurs parents en cas d'urgence médicale.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Selon le quatrième paragraphe, beaucoup estiment que confisquer le téléphone à 17 ans « revient à les traiter comme des enfants plutôt que de les éduquer à une utilisation autonome et raisonnée ».",
        },
        {
          id: "b1-ce-q11",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc2",
          topicTag: "Nuances et limites",
          prompt: "Quelle réserve quelques professeurs expriment-ils au sujet de cette interdiction ?",
          options: [
            "Ils ne peuvent plus utiliser ponctuellement certains outils pédagogiques numériques en cours.",
            "Ils consacrent trop de temps à réparer les pochettes magnétiques abîmées.",
            "Ils estiment que les résultats scolaires n'ont pas du tout progressé.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Certains professeurs de langues et de sciences « regrettent également de ne plus pouvoir recourir ponctuellement à des applications de quiz interactifs ou à des dictionnaires en ligne ».",
        },
        {
          id: "b1-ce-q12",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc2",
          topicTag: "Conclusion et recommandation",
          prompt: "Pourquoi les chercheurs jugent-ils que la « pause numérique » à l'école ne suffit pas ?",
          options: [
            "Parce que les établissements privés refusent majoritairement d'y participer.",
            "Parce que les adolescents contournent facilement les casiers verrouillés.",
            "Parce que l'usage excessif des smartphones se poursuit surtout le soir à la maison.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Le dernier paragraphe indique que « l'essentiel du temps passé par les adolescents devant les smartphones se concentre le soir à la maison », rendant indispensable l'implication des parents.",
        },
        {
          id: "b1-ce-q13",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc3",
          topicTag: "Parcours et motivation",
          prompt: "Pourquoi Mélina Karimi a-t-elle quitté son poste dans le prêt-à-porter ?",
          options: [
            "Elle souhaitait retourner vivre dans sa ville natale près de Lille.",
            "Son entreprise a fermé son service marketing pour des raisons financières.",
            "Elle ne se reconnaissait plus dans la surproduction et le gaspillage de cette industrie.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Le premier paragraphe précise qu'elle s'est sentie « en désaccord avec un secteur fondé sur le renouvellement permanent des collections et la destruction ou le bradage massif des invendus ».",
        },
        {
          id: "b1-ce-q14",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc3",
          topicTag: "Concept et fonctionnement",
          prompt: "Quelle est l'originalité de l'atelier « Fil Second » dans le recyclage textile ?",
          options: [
            "Il récupère et transforme localement des tissus usagés en accessoires durables.",
            "Il achète des vêtements neufs invendus pour les revendre à prix réduit.",
            "Il exporte des tissus triés vers des usines partenaires spécialisées.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Au lieu d'exporter ou d'incinérer les textiles usagés, l'atelier a mis en place « un circuit entièrement local » pour fabriquer des sacs, housses et tabliers solides.",
        },
        {
          id: "b1-ce-q15",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc3",
          topicTag: "Obstacles et solutions",
          prompt: "Comment Mélina Karimi a-t-elle finalement réussi à financer son projet ?",
          options: [
            "En convainquant une troisième banque grâce à ses économies personnelles.",
            "Grâce à une collecte en ligne auprès de particuliers et à une bourse régionale.",
            "En s'associant financièrement avec son ancien employeur du prêt-à-porter.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Après trois refus bancaires, elle a combiné « une campagne de financement participatif sur internet » (400 particuliers) et « une bourse régionale dédiée à l'économie circulaire ».",
        },
        {
          id: "b1-ce-q16",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc3",
          topicTag: "Dimension sociale",
          prompt: "Quelle dimension sociale complète la démarche écologique de « Fil Second » ?",
          options: [
            "L'entreprise collabore avec un atelier aidant des personnes à retrouver un emploi.",
            "Une partie des sacs fabriqués est offerte aux collégiens de Roubaix.",
            "L'atelier recrute exclusivement d'anciens élèves d'écoles de commerce.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Le quatrième paragraphe explique que l'entreprise collabore avec « un atelier d'insertion professionnelle qui accompagne douze couturiers et couturières éloignés de l'emploi ».",
        },
        {
          id: "b1-ce-q17",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc3",
          topicTag: "Compréhension détaillée",
          prompt: "Quelle information particulière figure sur l'étiquette de chaque article produit ?",
          options: [
            "Le poids exact de textile économisé grâce au recyclage.",
            "Les conseils de lavage et le nom du magasin de vente.",
            "L'origine du tissu récupéré et le prénom de la personne qui l'a fabriqué.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Chaque pièce porte une étiquette « indiquant la provenance du tissu recyclé ainsi que le prénom de la personne qui l'a assemblé ».",
        },
        {
          id: "b1-ce-q18",
          type: "mcq",
          level: "B1",
          skill: "reading",
          readingDocId: "b1-ce-doc3",
          topicTag: "Engagement et vision",
          prompt: "Quel est l'objectif des ateliers gratuits organisés par Mélina Karimi le samedi matin ?",
          options: [
            "Recruter de nouveaux couturiers pour agrandir son entreprise.",
            "Apprendre aux habitants à réparer leurs habits pour les conserver plus longtemps.",
            "Permettre aux clients de fabriquer leur propre sac à dos sur mesure.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Le dernier paragraphe explique que les habitants viennent y apprendre des gestes simples de couture (bouton, fermeture éclair, ourlet), « prolongeant ainsi de plusieurs années la vie de leurs vêtements préférés ».",
        },
      ],
    },
    {
      id: "delf-b1-pe",
      title: "Production écrite",
      shortTitle: "Écrit",
      skill: "writing",
      durationMinutes: 45,
      pointsTotal: 25,
      instructions:
        "Vous devez rédiger un texte construit et cohérent d'au moins 160 mots pour exprimer et justifier votre point de vue personnel sur un sujet général. Veillez à organiser votre contribution en paragraphes et à illustrer vos arguments par des exemples précis.",
      allowBacktrackInExamMode: true,
      items: [
        {
          id: "b1-pe-task1",
          type: "writing",
          level: "B1",
          skill: "writing",
          title: "Contribution sur un forum universitaire",
          taskType: "Message argumenté sur un forum (160 mots minimum)",
          prompt:
            "Sur le forum du portail étudiant VieCampus.fr, un débat vient d'être ouvert à la suite de la proposition d'un président d'université : « Faut-il rendre obligatoire un semestre à l'étranger durant les études supérieures ? ». Vous décidez de participer à la discussion. Vous donnez votre avis de manière argumentée en présentant les avantages et les limites éventuelles d'une telle mesure, et vous appuyez votre opinion sur des exemples concrets. (160 mots minimum)",
          minWords: 160,
          points: 25,
          rubric: [
            {
              id: "b1-pe-consigne",
              label: "Respect de la consigne",
              description:
                "Respect du genre demandé (contribution sur un forum), de la thématique et de la longueur minimale (160 mots).",
              maxPoints: 2,
            },
            {
              id: "b1-pe-idees",
              label: "Capacité à présenter des faits et exprimer sa pensée",
              description:
                "Clarté de la prise de position, pertinence des arguments (avantages et limites) et présence d'exemples concrets.",
              maxPoints: 8,
            },
            {
              id: "b1-pe-coherence",
              label: "Cohérence et cohésion",
              description:
                "Organisation logique en paragraphes distincts et emploi approprié de connecteurs simples et variés.",
              maxPoints: 3,
            },
            {
              id: "b1-pe-lexique",
              label: "Compétence lexicale et orthographe",
              description:
                "Étendue et précision du vocabulaire lié aux études et à la mobilité, maîtrise de l'orthographe lexicale.",
              maxPoints: 6,
            },
            {
              id: "b1-pe-grammaire",
              label: "Compétence morphosyntaxique",
              description:
                "Correction des accords, choix pertinent des temps et modes (présent, passé, conditionnel, subjonctif simple) et variété des phrases.",
              maxPoints: 6,
            },
          ],
          modelAnswer:
            "Bonjour à toutes et à tous,\n\nLa proposition de rendre obligatoire un semestre à l'étranger suscite de nombreuses réactions, et je souhaite partager un avis nuancé sur cette question.\n\nTout d'abord, je suis convaincu qu'un séjour universitaire hors de son pays représente une chance formidable. Sur le plan linguistique, vivre quelques mois dans une autre culture permet de progresser bien plus rapidement qu'en suivant uniquement des cours en amphithéâtre. De plus, cette expérience développe l'autonomie, l'ouverture d'esprit et l'adaptabilité, des qualités très recherchées par les employeurs. Mon cousin, par exemple, a effectué un semestre en Allemagne en troisième année de licence : il en est revenu beaucoup plus confiant et a trouvé son premier stage grâce à ce parcours.\n\nCependant, rendre ce départ obligatoire me semble risqué et injuste pour certains étudiants. En effet, même avec des bourses comme Erasmus+, un séjour à l'étranger coûte cher et tout le monde ne dispose pas du soutien financier de sa famille. Par ailleurs, certains jeunes ont un emploi étudiant indispensable ou doivent s'occuper d'un proche, ce qui rend un départ de six mois très difficile.\n\nEn conclusion, les universités devraient fortement encourager et mieux financer la mobilité internationale, mais elle doit selon moi rester un choix et non une obligation.",
          keyTips: [
            "Commencez par une courte formule adaptée au forum (« Bonjour à toutes et à tous ») et annoncez clairement votre position dès l'introduction.",
            "Structurez votre texte en quatre paragraphes visibles : introduction, arguments favorables, limites ou nuances, conclusion personnelle.",
            "Utilisez des connecteurs logiques variés : « Tout d'abord », « De plus », « Cependant », « En effet », « Par ailleurs », « En conclusion ».",
            "Illustrez toujours au moins un argument par un exemple concret (expérience personnelle, proche, cas étudiant réaliste).",
            "Visez entre 180 et 220 mots afin de dépasser confortablement le seuil de 160 mots sans multiplier les fautes d'inattention.",
          ],
        },
      ],
    },
    {
      id: "delf-b1-po",
      title: "Production orale",
      shortTitle: "Oral (Prod.)",
      skill: "speaking",
      durationMinutes: 25,
      pointsTotal: 25,
      instructions:
        "L'épreuve de production orale du DELF B1 comporte trois parties enchaînées : un entretien dirigé (sans préparation), un exercice en interaction (sans préparation) et l'expression d'un point de vue personnel à partir d'un document déclencheur (préparé pendant 10 minutes avant l'entretien). Évaluez-vous à l'aide de la grille officielle après avoir réalisé chaque tâche à voix haute.",
      allowBacktrackInExamMode: true,
      items: [
        {
          id: "b1-po-part1",
          type: "speaking",
          level: "B1",
          skill: "speaking",
          title: "Entretien dirigé",
          partLabel: "Partie 1 • Entretien dirigé (2 à 3 min)",
          prepMinutes: 0,
          speakMinutes: 3,
          prompt:
            "Présentez-vous à l'examinateur : parlez de votre parcours actuel (études ou travail), de votre ville ou de votre lieu de vie, de vos centres d'intérêt, d'une expérience marquante récente ainsi que de vos projets pour les prochaines années. Répondez ensuite spontanément aux questions complémentaires du jury.",
          guidedQuestions: [
            "Pouvez-vous me parler de vos études actuelles ou de votre activité professionnelle ?",
            "Qu'est-ce que vous appréciez particulièrement dans votre ville ou votre quartier ?",
            "Quelle activité pratiquez-vous durant votre temps libre pour vous détendre ?",
            "Pouvez-vous me raconter un voyage ou une expérience récente qui vous a marqué(e) ?",
            "Quels sont vos projets professionnels ou personnels après l'obtention du DELF B1 ?",
          ],
          points: 6,
          rubric: [
            {
              id: "b1-po-p1-contenu",
              label: "Capacité à parler de soi et de son parcours",
              description:
                "Présentation claire d'expériences passées, présentes et de projets futurs avec des détails pertinents.",
              maxPoints: 2,
            },
            {
              id: "b1-po-p1-interaction",
              label: "Réactivité aux questions de l'examinateur",
              description:
                "Compréhension immédiate des relances et capacité à développer ses réponses sans se limiter à « oui » ou « non ».",
              maxPoints: 2,
            },
            {
              id: "b1-po-p1-langue",
              label: "Correction linguistique et prononciation",
              description:
                "Emploi correct des temps du passé, du présent et du futur ; prononciation claire malgré quelques hésitations.",
              maxPoints: 2,
            },
          ],
          modelOutline:
            "1. Identité et situation actuelle : prénom, âge, ville d'origine, études ou emploi actuel en expliquant ce qui vous motive.\n2. Vie quotidienne et loisirs : un ou deux centres d'intérêt précis (sport, cuisine, cinéma) avec une anecdote brève.\n3. Expérience passée (passé composé / imparfait) : un stage, un voyage ou un projet réussi récemment.\n4. Projets d'avenir (futur simple / conditionnel) : objectif d'études en France ou évolution professionnelle grâce au français.",
        },
        {
          id: "b1-po-part2",
          type: "speaking",
          level: "B1",
          skill: "speaking",
          title: "Exercice en interaction (jeu de rôle)",
          partLabel: "Partie 2 • Exercice en interaction (3 à 4 min)",
          prepMinutes: 0,
          speakMinutes: 4,
          prompt:
            "Situation : Vous partagez depuis la rentrée un appartement avec un(e) colocataire francophone (rôle joué par l'examinateur). Depuis trois semaines, il/elle invite fréquemment des amis tard le soir en semaine et oublie régulièrement de participer au ménage des pièces communes. Or, vous préparez des examens importants le mois prochain et vous manquez de sommeil. Vous engagez la conversation pour exprimer calmement votre mécontentement, écouter ses explications et négocier des règles de vie communes acceptables pour tous les deux.",
          guidedQuestions: [
            "Comment allez-vous aborder le sujet sans braquer votre colocataire dès la première phrase ?",
            "Quels faits précis allez-vous évoquer pour justifier votre demande de calme ?",
            "Comment réagirez-vous s'il/elle vous répond que c'est son anniversaire ou qu'il/elle ne s'est pas rendu compte du bruit ?",
            "Quelles solutions concrètes pouvez-vous proposer pour le ménage et les soirées (calendrier, prévenir à l'avance, week-end) ?",
          ],
          points: 9,
          rubric: [
            {
              id: "b1-po-p2-negociation",
              label: "Capacité à faire face à une situation inhabituelle et négocier",
              description:
                "Expression claire du problème, réaction adaptée aux objections de l'interlocuteur et recherche active d'un compromis.",
              maxPoints: 3,
            },
            {
              id: "b1-po-p2-socio",
              label: "Adéquation sociolinguistique",
              description:
                "Emploi cohérent du tutoiement, formules polies de reproche diplomatique et ton respectueux.",
              maxPoints: 2,
            },
            {
              id: "b1-po-p2-langue",
              label: "Compétence lexicale et morphosyntaxique",
              description:
                "Vocabulaire précis de la vie quotidienne et du logement, utilisation du conditionnel de politesse et d'expressions de proposition.",
              maxPoints: 2,
            },
            {
              id: "b1-po-p2-phono",
              label: "Fluidité et intelligibilité",
              description:
                "Débit naturel en interaction, intonation expressive marquant la politesse ou l'insistance.",
              maxPoints: 2,
            },
          ],
          modelOutline:
            "1. Ouverture diplomatique : « Salut, tu as cinq minutes ? J'aimerais qu'on discute calmement de l'organisation de l'appartement. »\n2. Exposé des faits sans agressivité : rappeler les examens qui approchent, mentionner les soirées bruyantes en semaine et le ménage non fait.\n3. Écoute et réfutation souple : accueillir ses excuses (« Je comprends que tu aies envie de voir tes amis, mais... »).\n4. Négociation de compromis : proposer de réserver les soirées au vendredi ou samedi, prévenir 48 heures à l'avance et afficher un planning hebdomadaire pour la cuisine et la salle de bain.\n5. Clôture positive : valider l'accord commun et remercier son colocataire.",
        },
        {
          id: "b1-po-part3",
          type: "speaking",
          level: "B1",
          skill: "speaking",
          title: "Expression d'un point de vue personnel",
          partLabel: "Partie 3 • Point de vue personnel (5 à 7 min)",
          prepMinutes: 10,
          speakMinutes: 7,
          prompt:
            "Vous disposez de 10 minutes de préparation avant le début de l'épreuve. À partir du document déclencheur ci-dessous, dégagez le thème principal, puis présentez votre point de vue personnel de manière structurée pendant 3 à 4 minutes en vous appuyant sur des exemples précis. L'examinateur engagera ensuite une brève discussion avec vous (2 à 3 minutes).",
          triggerDocument: {
            id: "b1-po-trigger1",
            label: "Document déclencheur • Extrait de presse",
            source: "Culture & Société • Enquête lecture",
            title: "Les jeunes tournent-ils vraiment le dos à la lecture ?",
            paragraphs: [
              "On entend souvent dire que les quinze-vingt-cinq ans ne lisent plus à cause des réseaux sociaux et des plateformes vidéo. Pourtant, une enquête récente du Centre national du livre nuance largement ce constat : si le temps consacré aux romans papier traditionnels a légèrement baissé, les pratiques de lecture se sont surtout diversifiées. Bandes dessinées, mangas, livres audio écoutés dans les transports et romans recommandés sur les réseaux sociaux littéraires rencontrent un immense succès auprès des lycéens et des étudiants.",
              "De nombreux libraires constatent ainsi un retour en force d'un public jeune dans leurs rayons, attiré par des recommandations partagées en ligne par d'autres lecteurs. Reste une question qui divise enseignants et parents : toutes les formes de lecture se valent-elles, ou faut-il continuer à encourager en priorité la lecture longue sur support papier ?",
            ],
          },
          guidedQuestions: [
            "Quelle place occupe la lecture dans votre quotidien et sous quel format préférez-vous lire ?",
            "Pensez-vous que les recommandations de livres sur les réseaux sociaux soient une bonne chose ?",
            "Selon vous, écouter un livre audio procure-t-il les mêmes bénéfices que lire un livre papier ?",
            "Comment l'école ou l'université pourrait-elle davantage donner le goût de lire aux jeunes ?",
          ],
          points: 10,
          rubric: [
            {
              id: "b1-po-p3-structure",
              label: "Dégagement du thème et organisation du monologue",
              description:
                "Présentation concise du sujet issu du document (sans le réciter) et annonce d'un plan clair.",
              maxPoints: 3,
            },
            {
              id: "b1-po-p3-arguments",
              label: "Pertinence de l'argumentation et des exemples",
              description:
                "Point de vue personnel justifié par au moins deux ou trois arguments distincts et des exemples concrets.",
              maxPoints: 3,
            },
            {
              id: "b1-po-p3-echange",
              label: "Réaction lors de l'échange avec l'examinateur",
              description:
                "Capacité à préciser sa pensée, à nuancer son propos et à répondre avec aisance aux questions de relance.",
              maxPoints: 2,
            },
            {
              id: "b1-po-p3-langue",
              label: "Maîtrise linguistique et phonologique",
              description:
                "Emploi correct des articulateurs du discours, richesse lexicale satisfaisante et prononciation compréhensible.",
              maxPoints: 2,
            },
          ],
          modelOutline:
            "Introduction : Présenter brièvement le document (source, thème : l'évolution des habitudes de lecture chez les jeunes) et poser la question directrice : « Les nouveaux formats de lecture sont-ils une chance ou une menace pour la lecture traditionnelle ? »\n\nPartie 1 — Les atouts des nouveaux supports et des réseaux littéraires :\n• Les mangas, livres audio et vidéos de conseils rendent la lecture plus accessible et ludique.\n• Exemple personnel : écouter un livre audio dans les transports ou découvrir un roman grâce à une recommandation en ligne.\n\nPartie 2 — L'intérêt durable du livre papier et de la lecture longue :\n• Le livre papier favorise une concentration profonde sans distractions numériques et enrichit le vocabulaire.\n• Risque de ne lire que des textes très courts si l'on abandonne complètement les romans.\n\nConclusion : Les différents formats sont complémentaires plutôt qu'opposés ; l'essentiel est de préserver le plaisir de lire et d'offrir aux jeunes une grande liberté de choix.",
        },
      ],
    },
  ],
};

export const delfB2Exam: ExamDefinition = {
  id: "delf-b2",
  code: "DELF-B2",
  family: "delf",
  title: "DELF B2 — Diplôme d'études en langue française",
  subtitle: "Niveau utilisateur indépendant avancé • Réforme 2020 (QCM intégral)",
  badge: "OBJECTIF UNIVERSITÉ",
  levels: ["B2"],
  primaryLevel: "B2",
  totalDurationMinutes: 150,
  scoringSystem: "delf_100",
  passingNote:
    "Requis pour l'admission universitaire en France : ≥ 50 / 100 (≥ 5 / 25 par épreuve)",
  description:
    "Examen officiel de référence pour l'accès aux universités françaises (dispense de test linguistique DAP / Campus France). Conformément à la Réforme 2020 de France Éducation International, les épreuves de réception reposent sur des QCM à 3 choix privilégiant la reformulation fine et la compréhension de l'implicite.",
  officialFormatSummary: [
    "Compréhension de l'oral : 30 min • 2 docs (2 écoutes) + 1 doc (1 seule écoute) • 20 QCM • 25 pts",
    "Compréhension des écrits : 60 min • 2 textes analytiques + 1 comparaison de 3 avis • 20 QCM • 25 pts",
    "Production écrite : 60 min • 1 lettre formelle argumentée (250 mots min.) • 25 pts",
    "Production orale : 50 min (30 min prép. + 20 min passation) • Exposé + Débat • 25 pts",
  ],
  sections: [
    {
      id: "delf-b2-co",
      title: "Compréhension de l'oral",
      shortTitle: "Oral",
      skill: "listening",
      durationMinutes: 30,
      pointsTotal: 25,
      instructions:
        "Vous allez entendre trois documents radiophoniques authentiques. Les documents 1 et 2 font l'objet de deux écoutes ; attention, le document 3 (bulletin d'information) n'est diffusé qu'UNE SEULE FOIS, conformément à la Réforme 2020. Méfiez-vous des mots isolés repris dans les distracteurs : la bonne réponse reformule fidèlement l'idée exprimée.",
      allowBacktrackInExamMode: true,
      audioDocs: [
        {
          id: "b2-co-doc1",
          title: "Document 1 • Entretien avec une sociologue : solidarités numériques et engagement citoyen",
          context:
            "Vous écoutez une émission de radio consacrée aux nouvelles formes de solidarité citoyenne. Le journaliste Marc Delacroix interroge Hélène Vasseur, sociologue au CNRS.",
          maxPlaysExam: 2,
          pauseBetweenPlaysSec: 30,
          estimatedDurationSec: 195,
          turns: [
            {
              speaker: "A",
              speakerName: "Marc Delacroix",
              text: "Hélène Vasseur, on reproche volontiers aux réseaux sociaux de réduire l'engagement citoyen à un simple clic sur une pétition en ligne, sans lendemain réel. Vos travaux de terrain confirment-ils ce diagnostic sévère ?",
            },
            {
              speaker: "B",
              speakerName: "Hélène Vasseur",
              text: "Pas entièrement, et c'est précisément ce qui rend le phénomène passionnant. Bien sûr, l'indignation éphémère existe : aimer une publication engagée ne suffit pas à transformer la société. Mais nos enquêtes menées dans quinze villes françaises montrent que, parallèlement, des milliers d'habitants utilisent des messageries locales et des plateformes collaboratives pour organiser des actions très tangibles : des achats groupés de produits agricoles, des maraudes alimentaires ou encore de l'aide aux devoirs entre voisins.",
            },
            {
              speaker: "A",
              speakerName: "Marc Delacroix",
              text: "On imagine spontanément que ces collectifs rassemblent surtout des jeunes très connectés...",
            },
            {
              speaker: "B",
              speakerName: "Hélène Vasseur",
              text: "Eh bien, nos données démentent largement ce cliché ! Dès que les interfaces sont simples et relayées par des associations de quartier, les retraités figurent parmi les contributeurs les plus assidus. Ils disposent de temps libre et jouent souvent un rôle de lien entre générations.",
            },
            {
              speaker: "A",
              speakerName: "Marc Delacroix",
              text: "Qu'est-ce que le numérique apporte véritablement par rapport au tissu associatif classique ?",
            },
            {
              speaker: "B",
              speakerName: "Hélène Vasseur",
              text: "Une rapidité de coordination impressionnante et une barrière d'entrée beaucoup plus basse. Il n'est plus nécessaire de louer une salle ni d'imprimer des centaines de tracts pour mobiliser quarante personnes en deux heures. Cela dit, ces réseaux comportent une fragilité récurrente : l'animation repose fréquemment sur les épaules de trois ou quatre bénévoles qui finissent par s'épuiser, et leur visibilité dépend entièrement d'algorithmes gérés par des entreprises privées dont les règles changent sans préavis.",
            },
            {
              speaker: "A",
              speakerName: "Marc Delacroix",
              text: "Vous évoquez dans votre livre les inondations récentes dans le nord de la France, où des groupes citoyens ont secouru des sinistrés en quelques heures.",
            },
            {
              speaker: "B",
              speakerName: "Hélène Vasseur",
              text: "Absolument. Dans l'urgence climatique, cette entraide horizontale est précieuse parce qu'elle repère immédiatement les personnes isolées. Mais attention à ne pas en faire un alibi : ces collectifs complètent l'action des services publics, ils ne peuvent en aucun cas remplacer des infrastructures financées et durables.",
            },
            {
              speaker: "A",
              speakerName: "Marc Delacroix",
              text: "Qu'est-ce qui permet à un groupe né en ligne de durer au-delà d'une crise ponctuelle ?",
            },
            {
              speaker: "B",
              speakerName: "Hélène Vasseur",
              text: "Sans hésitation, le passage au réel. Les collectifs qui survivent au bout de deux ans sont presque toujours ceux qui instaurent des rendez-vous physiques réguliers, autour d'un café ou d'un chantier commun. En somme, le numérique n'invente pas la solidarité à partir de rien : il amplifie et facilite des liens sociaux qui existaient déjà à l'état latent dans un territoire.",
            },
          ],
          script:
            "Marc Delacroix : Hélène Vasseur, on reproche volontiers aux réseaux sociaux de réduire l'engagement citoyen à un simple clic sur une pétition en ligne, sans lendemain réel. Vos travaux de terrain confirment-ils ce diagnostic sévère ? Hélène Vasseur : Pas entièrement, et c'est précisément ce qui rend le phénomène passionnant. Bien sûr, l'indignation éphémère existe : aimer une publication engagée ne suffit pas à transformer la société. Mais nos enquêtes menées dans quinze villes françaises montrent que, parallèlement, des milliers d'habitants utilisent des messageries locales et des plateformes collaboratives pour organiser des actions très tangibles : des achats groupés de produits agricoles, des maraudes alimentaires ou encore de l'aide aux devoirs entre voisins. Marc Delacroix : On imagine spontanément que ces collectifs rassemblent surtout des jeunes très connectés... Hélène Vasseur : Eh bien, nos données démentent largement ce cliché ! Dès que les interfaces sont simples et relayées par des associations de quartier, les retraités figurent parmi les contributeurs les plus assidus. Ils disposent de temps libre et jouent souvent un rôle de lien entre générations. Marc Delacroix : Qu'est-ce que le numérique apporte véritablement par rapport au tissu associatif classique ? Hélène Vasseur : Une rapidité de coordination impressionnante et une barrière d'entrée beaucoup plus basse. Il n'est plus nécessaire de louer une salle ni d'imprimer des centaines de tracts pour mobiliser quarante personnes en deux heures. Cela dit, ces réseaux comportent une fragilité récurrente : l'animation repose fréquemment sur les épaules de trois ou quatre bénévoles qui finissent par s'épuiser, et leur visibilité dépend entièrement d'algorithmes gérés par des entreprises privées dont les règles changent sans préavis. Marc Delacroix : Vous évoquez dans votre livre les inondations récentes dans le nord de la France, où des groupes citoyens ont secouru des sinistrés en quelques heures. Hélène Vasseur : Absolument. Dans l'urgence climatique, cette entraide horizontale est précieuse parce qu'elle repère immédiatement les personnes isolées. Mais attention à ne pas en faire un alibi : ces collectifs complètent l'action des services publics, ils ne peuvent en aucun cas remplacer des infrastructures financées et durables. Marc Delacroix : Qu'est-ce qui permet à un groupe né en ligne de durer au-delà d'une crise ponctuelle ? Hélène Vasseur : Sans hésitation, le passage au réel. Les collectifs qui survivent au bout de deux ans sont presque toujours ceux qui instaurent des rendez-vous physiques réguliers, autour d'un café ou d'un chantier commun. En somme, le numérique n'invente pas la solidarité à partir de rien : il amplifie et facilite des liens sociaux qui existaient déjà à l'état latent dans un territoire.",
        },
        {
          id: "b2-co-doc2",
          title: "Document 2 • Chronique universitaire : l'intelligence artificielle générative dans le supérieur",
          context:
            "Dans une émission consacrée à l'éducation, Sofia Lemaitre reçoit Antoine Girard, professeur en sciences de l'éducation à l'université de Bordeaux, à propos de l'essor des intelligences artificielles génératives sur les campus.",
          maxPlaysExam: 2,
          pauseBetweenPlaysSec: 30,
          estimatedDurationSec: 195,
          turns: [
            {
              speaker: "A",
              speakerName: "Sofia Lemaitre",
              text: "Professeur Girard, face à l'usage massif des intelligences artificielles génératives par les étudiants, certains établissements ont d'abord tenté de les bannir purement et simplement. Cette stratégie a-t-elle porté ses fruits ?",
            },
            {
              speaker: "B",
              speakerName: "Antoine Girard",
              text: "Clairement non, et nous en mesurons aujourd'hui l'impasse. Les outils censés détecter automatiquement les textes rédigés par une machine produisent encore beaucoup trop de faux positifs, notamment envers les étudiants non francophones dont la syntaxe est très académique. Accuser à tort un étudiant honnête détruit la relation pédagogique. Plutôt que de mener une guerre perdue d'avance, il vaut mieux repenser en profondeur notre manière d'évaluer.",
            },
            {
              speaker: "A",
              speakerName: "Sofia Lemaitre",
              text: "Concrètement, à quoi ressembleraient ces nouvelles évaluations ?",
            },
            {
              speaker: "B",
              speakerName: "Antoine Girard",
              text: "Il s'agit de ne plus noter uniquement un devoir final rédigé chez soi, mais d'évaluer le cheminement intellectuel : des brouillons commentés, des soutenances orales courtes où l'étudiant défend ses choix, ou encore des exercices consistant à vérifier et critiquer un texte produit par une IA, qui invente encore fréquemment de fausses références bibliographiques.",
            },
            {
              speaker: "A",
              speakerName: "Sofia Lemaitre",
              text: "Malgré ces adaptations, exprimez-vous des craintes particulières sur le plan cognitif ?",
            },
            {
              speaker: "B",
              speakerName: "Antoine Girard",
              text: "Oui, surtout en première et deuxième années de licence. Apprendre à structurer une argumentation ou à synthétiser trois articles contradictoires demande un effort intellectuel indispensable. Si un étudiant délègue systématiquement cette étape à un algorithme avant d'avoir acquis ses propres bases méthodologiques, il devient incapable de repérer les erreurs subtiles que la machine lui soumet. Par ailleurs, je m'inquiète d'une fracture entre les établissements : certaines grandes écoles investissent massivement dans la formation continue de leurs professeurs, tandis que des universités publiques déjà surchargées manquent cruellement de temps et de moyens pour accompagner cette transition.",
            },
            {
              speaker: "A",
              speakerName: "Sofia Lemaitre",
              text: "Voyez-vous malgré tout des apports positifs à ces outils dans l'apprentissage ?",
            },
            {
              speaker: "B",
              speakerName: "Antoine Girard",
              text: "Indéniablement. Utilisée intelligemment, l'IA agit comme un tuteur disponible à toute heure : elle peut reformuler un concept juridique abstrait avec d'autres exemples, proposer des exercices progressifs en langues étrangères ou aider un étudiant dyslexique à relire son orthographe. Pour encadrer tout cela sans hypocrisie, nous travaillons à Bordeaux sur une charte élaborée conjointement avec les représentants étudiants : elle fixe précisément les usages autorisés et impose de déclarer en toute transparence la part d'assistance numérique dans chaque travail. Former à l'esprit critique reste infiniment plus efficace que la censure.",
            },
          ],
          script:
            "Sofia Lemaitre : Professeur Girard, face à l'usage massif des intelligences artificielles génératives par les étudiants, certains établissements ont d'abord tenté de les bannir purement et simplement. Cette stratégie a-t-elle porté ses fruits ? Antoine Girard : Clairement non, et nous en mesurons aujourd'hui l'impasse. Les outils censés détecter automatiquement les textes rédigés par une machine produisent encore beaucoup trop de faux positifs, notamment envers les étudiants non francophones dont la syntaxe est très académique. Accuser à tort un étudiant honnête détruit la relation pédagogique. Plutôt que de mener une guerre perdue d'avance, il vaut mieux repenser en profondeur notre manière d'évaluer. Sofia Lemaitre : Concrètement, à quoi ressembleraient ces nouvelles évaluations ? Antoine Girard : Il s'agit de ne plus noter uniquement un devoir final rédigé chez soi, mais d'évaluer le cheminement intellectuel : des brouillons commentés, des soutenances orales courtes où l'étudiant défend ses choix, ou encore des exercices consistant à vérifier et critiquer un texte produit par une IA, qui invente encore fréquemment de fausses références bibliographiques. Sofia Lemaitre : Malgré ces adaptations, exprimez-vous des craintes particulières sur le plan cognitif ? Antoine Girard : Oui, surtout en première et deuxième années de licence. Apprendre à structurer une argumentation ou à synthétiser trois articles contradictoires demande un effort intellectuel indispensable. Si un étudiant délègue systématiquement cette étape à un algorithme avant d'avoir acquis ses propres bases méthodologiques, il devient incapable de repérer les erreurs subtiles que la machine lui soumet. Par ailleurs, je m'inquiète d'une fracture entre les établissements : certaines grandes écoles investissent massivement dans la formation continue de leurs professeurs, tandis que des universités publiques déjà surchargées manquent cruellement de temps et de moyens pour accompagner cette transition. Sofia Lemaitre : Voyez-vous malgré tout des apports positifs à ces outils dans l'apprentissage ? Antoine Girard : Indéniablement. Utilisée intelligemment, l'IA agit comme un tuteur disponible à toute heure : elle peut reformuler un concept juridique abstrait avec d'autres exemples, proposer des exercices progressifs en langues étrangères ou aider un étudiant dyslexique à relire son orthographe. Pour encadrer tout cela sans hypocrisie, nous travaillons à Bordeaux sur une charte élaborée conjointement avec les représentants étudiants : elle fixe précisément les usages autorisés et impose de déclarer en toute transparence la part d'assistance numérique dans chaque travail. Former à l'esprit critique reste infiniment plus efficace que la censure.",
        },
        {
          id: "b2-co-doc3",
          title: "Document 3 • Bulletin d'information : la gratuité des transports urbains (1 seule écoute)",
          context:
            "Attention : vous n'entendrez ce document qu'UNE SEULE FOIS. Vous écoutez une chronique d'actualité dans le journal de 8 heures sur la gratuité des transports en commun dans les villes françaises.",
          maxPlaysExam: 1,
          estimatedDurationSec: 115,
          script:
            "De Dunkerque à Niort, et plus récemment à Montpellier, près d'une quarantaine d'agglomérations françaises ont désormais opté pour la gratuité totale des bus et des tramways pour leurs résidents. Les premiers bilans publiés cette semaine par l'Observatoire des mobilités confirment un effet spectaculaire sur la fréquentation : dans la plupart des réseaux concernés, le nombre de voyages a bondi de trente à quarante pour cent en deux ans. Toutefois, les chercheurs tempèrent l'enthousiasme écologique des municipalités. Si les rames se remplissent, le report modal provient majoritairement d'anciens piétons ou cyclistes qui prennent le bus sur de courtes distances, alors que les automobilistes vivant en grande couronne continuent majoritairement d'utiliser leur voiture faute de liaisons directes. Sur le plan financier, les villes compensent la disparition des recettes de billetterie en s'appuyant sur le versement mobilité, une contribution acquittée par les entreprises locales de plus de onze salariés, ainsi que sur la réduction des coûts de contrôle. Les maires favorables à la mesure défendent avant tout son impact social : elle redonne plusieurs centaines d'euros de pouvoir d'achat par an aux ménages modestes et ramène des clients dans les commerces de centre-ville. À l'inverse, plusieurs spécialistes de l'aménagement urbain préviennent que l'argent consacré à la gratuité risque de manquer pour renouveler les flottes, accroître la fréquence aux heures de pointe ou prolonger les lignes vers les banlieues. C'est d'ailleurs la raison pour laquelle les très grandes métropoles, comme Lyon ou Lille, écartent pour l'instant la gratuité universelle et lui préfèrent une tarification solidaire ciblée selon l'âge ou le niveau de ressources.",
        },
      ],
      items: [
        {
          id: "b2-co-q1",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc1",
          topicTag: "Point de vue et nuance",
          prompt:
            "Comment Hélène Vasseur se positionne-t-elle face à la critique d'un engagement en ligne purement superficiel ?",
          options: [
            "Elle la rejette en bloc, affirmant que les pétitions en ligne suffisent à faire évoluer les lois.",
            "Elle la nuance en distinguant les gestes symboliques éphémères d'initiatives concrètes coordonnées grâce au numérique.",
            "Elle la confirme entièrement en constatant le déclin des actions de terrain dans quinze villes.",
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "La sociologue reconnaît l'existence d'une indignation éphémère (« aimer une publication engagée ne suffit pas »), mais montre qu'en parallèle le numérique permet d'organiser « des actions très tangibles » (maraudes, achats groupés, soutien scolaire).",
        },
        {
          id: "b2-co-q2",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc1",
          topicTag: "Idée reçue démentie",
          prompt: "Quelle idée préconçue les enquêtes d'Hélène Vasseur remettent-elles en cause ?",
          options: [
            "La croyance selon laquelle les personnes âgées participeraient peu aux réseaux d'entraide numérique.",
            "Le fait que les étudiants manqueraient de temps pour s'engager dans leur quartier.",
            "L'hypothèse que les associations traditionnelles refuseraient d'utiliser internet.",
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Lorsque le journaliste suppose que ces collectifs concernent surtout les jeunes, elle répond que ses données « démentent largement ce cliché » et que « les retraités figurent parmi les contributeurs les plus assidus ».",
        },
        {
          id: "b2-co-q3",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc1",
          topicTag: "Comparaison et analyse",
          prompt:
            "Quel atout principal les outils numériques procurent-ils aux mobilisations citoyennes selon la chercheuse ?",
          options: [
            "Ils garantissent une protection juridique équivalente à celle d'une association déclarée.",
            "Ils permettent de récolter automatiquement des financements auprès des municipalités.",
            "Ils rendent la coordination plus rapide tout en réduisant les obstacles matériels de départ.",
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Elle met en avant « une rapidité de coordination impressionnante et une barrière d'entrée beaucoup plus basse » (pas besoin de louer une salle ni d'imprimer des tracts).",
        },
        {
          id: "b2-co-q4",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc1",
          topicTag: "Limites et risques",
          prompt: "Quelle double fragilité menace fréquemment les groupes d'entraide nés sur les réseaux sociaux ?",
          options: [
            "Le manque d'intérêt des médias locaux et le coût élevé des abonnements téléphoniques.",
            "L'épuisement d'un petit groupe d'animateurs et la dépendance aux algorithmes d'acteurs privés.",
            "Les conflits politiques internes et la concurrence directe avec les commerçants du quartier.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Hélène Vasseur relève deux faiblesses : l'animation repose sur « trois ou quatre bénévoles qui finissent par s'épuiser » et la visibilité dépend « d'algorithmes gérés par des entreprises privées ».",
        },
        {
          id: "b2-co-q5",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc1",
          topicTag: "Implicite et mise en garde",
          prompt:
            "Quelle réserve exprime la sociologue à propos des élans de solidarité numérique lors des catastrophes climatiques ?",
          options: [
            "Ils ne doivent pas servir de prétexte pour dispenser les pouvoirs publics de leurs missions pérennes.",
            "Ils interviennent généralement trop tard pour venir en aide aux habitants isolés.",
            "Ils risquent de gêner le travail des secours professionnels sur le terrain.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Elle met en garde : « attention à ne pas en faire un alibi : ces collectifs complètent l'action des services publics, ils ne peuvent en aucun cas remplacer des infrastructures financées et durables ».",
        },
        {
          id: "b2-co-q6",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc1",
          topicTag: "Condition de pérennité",
          prompt: "Quel facteur conditionne la survie d'un collectif citoyen né en ligne au-delà d'une crise ponctuelle ?",
          options: [
            "Sa transformation rapide en entreprise sociale employant des salariés.",
            "L'élargissement constant de sa communauté à l'échelle nationale.",
            "L'organisation de rencontres régulières en présentiel entre ses membres.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Elle cite sans hésitation « le passage au réel » : les collectifs qui durent « instaurent des rendez-vous physiques réguliers, autour d'un café ou d'un chantier commun ».",
        },
        {
          id: "b2-co-q7",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc1",
          topicTag: "Synthèse globale",
          prompt: "Quelle idée résume le mieux la conclusion d'Hélène Vasseur sur le rôle du numérique ?",
          options: [
            "Il a profondément affaibli l'entraide traditionnelle au profit de relations purement virtuelles.",
            "Il sert surtout de catalyseur à des liens de proximité déjà présents dans la société.",
            "Il permettra à terme de créer des solidarités durables même dans des quartiers sans vie locale.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Elle conclut : « le numérique n'invente pas la solidarité à partir de rien : il amplifie et facilite des liens sociaux qui existaient déjà à l'état latent dans un territoire ».",
        },
        {
          id: "b2-co-q8",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc2",
          topicTag: "Cause et argumentation",
          prompt:
            "Pourquoi le professeur Girard considère-t-il l'interdiction pure et simple de l'IA comme une impasse ?",
          options: [
            "Parce que les universités n'ont pas le droit légal de réglementer les devoirs réalisés à domicile.",
            "Parce que la majorité des enseignants refusent d'appliquer des sanctions disciplinaires.",
            "Parce que les logiciels de détection commettent des erreurs susceptibles de pénaliser des étudiants innocents.",
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Il explique que les détecteurs « produisent encore beaucoup trop de faux positifs, notamment envers les étudiants non francophones », ce qui risque d'accuser à tort un étudiant honnête.",
        },
        {
          id: "b2-co-q9",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc2",
          topicTag: "Propositions pédagogiques",
          prompt: "Vers quel type d'évaluation Antoine Girard souhaite-t-il voir évoluer l'enseignement supérieur ?",
          options: [
            "Des dispositifs appréciant le processus de réflexion, l'oral et la vérification critique de sources.",
            "Un retour exclusif aux examens écrits sur table sans aucun accès à internet.",
            "La suppression définitive des mémoires et des travaux de synthèse bibliographique.",
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Il préconise d'évaluer « le cheminement intellectuel : des brouillons commentés, des soutenances orales courtes » ainsi que la critique de textes générés par IA.",
        },
        {
          id: "b2-co-q10",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc2",
          topicTag: "Risques cognitifs",
          prompt:
            "Quelle inquiétude spécifique l'intervenant formule-t-il au sujet des étudiants de début de licence ?",
          options: [
            "Qu'ils perdent toute motivation pour assister aux cours magistraux en amphithéâtre.",
            "Qu'ils renoncent à acquérir des méthodes d'analyse personnelles et ne sachent plus déceler les erreurs de la machine.",
            "Qu'ils dépensent une part trop importante de leur budget dans des abonnements logiciels payants.",
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Si un étudiant délègue systématiquement la synthèse avant d'avoir acquis ses bases méthodologiques, il devient « incapable de repérer les erreurs subtiles que la machine lui soumet ».",
        },
        {
          id: "b2-co-q11",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc2",
          topicTag: "Enjeux institutionnels",
          prompt: "Quelle inégalité entre établissements d'enseignement supérieur souligne le professeur Girard ?",
          options: [
            "Un décalage dans les ressources disponibles pour former les enseignants à ces nouveaux outils.",
            "Une différence d'accès aux serveurs informatiques rapides selon les régions.",
            "Un traitement disciplinaire plus sévère dans les grandes écoles que dans les universités publiques.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Il évoque une fracture entre « certaines grandes écoles » qui investissent dans la formation continue de leurs professeurs et « des universités publiques déjà surchargées » qui manquent de temps et de moyens.",
        },
        {
          id: "b2-co-q12",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc2",
          topicTag: "Apports reconnus",
          prompt: "Dans quel usage Antoine Girard reconnaît-il une réelle valeur ajoutée pédagogique à l'IA ?",
          options: [
            "La correction automatisée des copies afin d'alléger la charge des professeurs.",
            "La rédaction rapide des introductions de mémoires dans les disciplines juridiques.",
            "Un accompagnement individualisé pour clarifier des notions, s'exercer en langues ou soutenir certains troubles.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Il compare l'IA à « un tuteur disponible à toute heure » capable de reformuler un concept abstrait, de proposer des exercices en langues ou d'aider un étudiant dyslexique à relire son orthographe.",
        },
        {
          id: "b2-co-q13",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc2",
          topicTag: "Gouvernance universitaire",
          prompt: "Quelle caractéristique distingue la charte actuellement préparée à l'université de Bordeaux ?",
          options: [
            "Elle interdit tout recours à l'IA durant les deux premières années de licence.",
            "Elle est construite avec les étudiants et impose de signaler explicitement l'aide numérique reçue.",
            "Elle confie exclusivement aux doyens de faculté le contrôle des références bibliographiques.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "La charte est « élaborée conjointement avec les représentants étudiants » et impose « de déclarer en toute transparence la part d'assistance numérique dans chaque travail ».",
        },
        {
          id: "b2-co-q14",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc2",
          topicTag: "Attitude globale",
          prompt: "Quelle posture globale caractérise le discours d'Antoine Girard tout au long de l'entretien ?",
          options: [
            "Un réalisme mesuré qui privilégie l'éducation au sens critique plutôt que l'interdiction.",
            "Un enthousiasme sans réserve pour la modernisation technologique des campus.",
            "Un pessimisme marqué quant à l'avenir des diplômes universitaires traditionnels.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Il pointe lucidement les risques cognitifs et institutionnels tout en rejetant l'interdiction et en concluant que « former à l'esprit critique reste infiniment plus efficace que la censure ».",
        },
        {
          id: "b2-co-q15",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc3",
          topicTag: "Bilan chiffré (écoute unique)",
          prompt: "Quel constat principal ressort des bilans de fréquentation dans les villes passées à la gratuité ?",
          options: [
            "La fréquentation a augmenté modérément, surtout pendant la saison touristique.",
            "Le volume de trajets en bus et en tramway a connu une hausse spectaculaire de 30 à 40 %.",
            "Seules les villes côtières comme Dunkerque ont enregistré une progression durable.",
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le bulletin indique que « dans la plupart des réseaux concernés, le nombre de voyages a bondi de trente à quarante pour cent en deux ans ».",
        },
        {
          id: "b2-co-q16",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc3",
          topicTag: "Nuance écologique (écoute unique)",
          prompt: "Pourquoi les chercheurs relativisent-ils l'impact écologique de la gratuité des transports ?",
          options: [
            "Parce que l'augmentation du nombre de bus alourdit la pollution atmosphérique.",
            "Parce que les habitants effectuent davantage de déplacements inutiles le week-end.",
            "Parce que les nouveaux usagers remplaçaient surtout la marche ou le vélo plutôt que la voiture périurbaine.",
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le report modal provient « majoritairement d'anciens piétons ou cyclistes », tandis que les automobilistes de grande couronne gardent leur voiture faute de liaisons directes.",
        },
        {
          id: "b2-co-q17",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc3",
          topicTag: "Financement public (écoute unique)",
          prompt: "Comment ces agglomérations financent-elles principalement la perte liée à la fin des billets payants ?",
          options: [
            "Grâce à une contribution payée par les entreprises locales et à la baisse des frais de contrôle.",
            "Par une augmentation directe des impôts locaux demandés à tous les propriétaires.",
            "Grâce à une subvention exceptionnelle versée par l'État pour dix ans.",
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le texte précise que les villes s'appuient sur « le versement mobilité, une contribution acquittée par les entreprises locales de plus de onze salariés, ainsi que sur la réduction des coûts de contrôle ».",
        },
        {
          id: "b2-co-q18",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc3",
          topicTag: "Arguments politiques (écoute unique)",
          prompt: "Quel bénéfice les élus favorables à la gratuité mettent-ils prioritairement en avant ?",
          options: [
            "La diminution rapide des embouteillages aux entrées d'autoroute.",
            "Le gain de pouvoir d'achat pour les familles modestes et l'attractivité des commerces centraux.",
            "La baisse du nombre d'incidents entre voyageurs et contrôleurs.",
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Les maires insistent sur l'impact social : « elle redonne plusieurs centaines d'euros de pouvoir d'achat par an aux ménages modestes et ramène des clients dans les commerces de centre-ville ».",
        },
        {
          id: "b2-co-q19",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc3",
          topicTag: "Point de vue critique (écoute unique)",
          prompt: "Quelle inquiétude soulèvent plusieurs spécialistes de l'aménagement urbain ?",
          options: [
            "La surcharge permanente des rames provoquant une fuite des abonnés réguliers.",
            "Le risque que les entreprises quittent les villes appliquant le versement mobilité.",
            "Le manque de crédits disponibles pour moderniser le matériel et développer la desserte des banlieues.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Les spécialistes craignent que « l'argent consacré à la gratuité risque de manquer pour renouveler les flottes, accroître la fréquence aux heures de pointe ou prolonger les lignes vers les banlieues ».",
        },
        {
          id: "b2-co-q20",
          type: "mcq",
          level: "B2",
          skill: "listening",
          audioDocId: "b2-co-doc3",
          topicTag: "Orientation stratégique (écoute unique)",
          prompt: "Quelle approche les très grandes métropoles comme Lyon ou Lille privilégient-elles actuellement ?",
          options: [
            "Des tarifs réduits ou gratuits réservés à certaines catégories selon l'âge ou les revenus.",
            "Une gratuité totale limitée uniquement aux soirées et aux week-ends.",
            "Le maintien d'un tarif unique afin de financer la construction de nouvelles lignes de métro.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Le bulletin conclut que ces métropoles « écartent pour l'instant la gratuité universelle et lui préfèrent une tarification solidaire ciblée selon l'âge ou le niveau de ressources ».",
        },
      ],
    },
    {
      id: "delf-b2-ce",
      title: "Compréhension des écrits",
      shortTitle: "Écrits",
      skill: "reading",
      durationMinutes: 60,
      pointsTotal: 25,
      instructions:
        "Cette épreuve comprend trois documents : deux textes informatifs et argumentatifs suivis d'un dossier confrontant trois points de vue citoyens. Répondez aux 20 questions QCM en sélectionnant l'unique réponse exacte. Accordez une attention particulière aux nuances, aux reformulations et aux attitudes des auteurs.",
      allowBacktrackInExamMode: true,
      readingDocs: [
        {
          id: "b2-ce-doc1",
          label: "Document 1 • Article de presse (analyse sociologique)",
          source: "Le Courrier des Idées • Dossier Travail & Société",
          title: "Télétravail : l'illusion d'une autonomie sans limites",
          paragraphs: [
            "Longtemps cantonné à une poignée de cadres dirigeants ou d'informaticiens, le travail à distance s'est imposé en quelques années comme l'une des mutations les plus profondes du salariat contemporain. Salué à ses débuts comme une conquête émancipatrice, il promettait de libérer les actifs de la tyrannie des transports quotidiens, de réduire la fatigue chronique et de favoriser une conciliation enfin harmonieuse entre obligations professionnelles et vie personnelle. Pourtant, une fois passée l'euphorie des débuts, de nombreuses enquêtes sociologiques mettent au jour un paradoxe troublant : loin d'alléger systématiquement la pression, cette liberté apparente engendre souvent de nouvelles formes d'emprise.",
            "Le premier écueil tient à la nature poreuse de la frontière entre l'espace domestique et le bureau. Lorsque l'ordinateur professionnel demeure allumé sur la table du salon, la journée de travail ne se referme plus par un geste symbolique comme celui de franchir la porte de l'entreprise. À cette confusion spatiale s'ajoute ce que les chercheurs appellent le « contrôle invisible » : privés de la présence physique de leurs équipes, certains responsables multiplient les points d'étape en visioconférence et attendent implicitement une réponse quasi instantanée sur les messageries internes. Soucieux de prouver qu'ils travaillent sérieusement depuis chez eux, beaucoup de salariés s'imposent alors une disponibilité permanente, répondant à des courriels tard le soir ou durant leur pause déjeuner.",
            "L'érosion silencieuse du collectif constitue un deuxième angle mort de cette organisation. En entreprise, une part essentielle de l'apprentissage et de la solidarité ne passe pas par les réunions formelles, mais par les échanges fortuits devant la machine à café ou les conseils glissés entre deux bureaux. Or, la généralisation des journées isolées fragilise tout particulièrement les jeunes recrues et les salariés récemment embauchés. Privés de repères informels, parfois contraints de travailler dans des studios exigus sans véritable poste ergonomique, ils peinent à s'approprier la culture de leur organisation et ressentent plus durement la solitude professionnelle que leurs aînés déjà intégrés.",
            "Face à ces dérives, plusieurs grands groupes ont récemment opéré un virage brutal en imposant un retour massif, voire intégral, au présentiel. Cette marche arrière autoritaire suscite toutefois une vive incompréhension parmi les équipes. Forcer les collaborateurs à revenir cinq jours par semaine dans des bureaux ouverts bruyants pour y passer des heures en visioconférence avec des collègues situés sur d'autres sites paraît absurde. Loin de restaurer la cohésion perdue, ces injonctions unilatérales alimentent la défiance et donnent le sentiment que le management confond toujours présence visible et efficacité réelle.",
            "Dès lors, le télétravail n'apparaît ni comme une panacée universelle ni comme une expérience ratée. Sa réussite dépend moins du nombre de jours accordés que de la qualité du dialogue social qui l'encadre. Pour tenir sa promesse d'autonomie sans verser dans l'épuisement, il exige des accords collectifs garantissant un droit effectif à la déconnexion, une évaluation recentrée sur la clarté des objectifs plutôt que sur la surveillance du temps connecté, ainsi que des temps de présence au bureau véritablement pensés pour la coopération et l'intelligence collective.",
          ],
        },
        {
          id: "b2-ce-doc2",
          label: "Document 2 • Article argumentatif (économie et société)",
          source: "Regards Économiques • Tribune mensuelle",
          title: "La semaine de quatre jours : avancée sociale ou miroir aux alouettes ?",
          paragraphs: [
            "Popularisée par des expérimentations très médiatisées en Islande puis au Royaume-Uni, la semaine de quatre jours suscite en France un engouement grandissant chez les salariés comme chez certains dirigeants en quête d'attractivité. Cependant, le débat public entretient fréquemment une confusion majeure en regroupant sous une même étiquette deux modèles radicalement différents. D'un côté, la semaine dite « compressée » consiste à maintenir trente-cinq heures de travail hebdomadaires en allongeant considérablement les quatre journées travaillées ; de l'autre, la véritable réduction du temps de travail ramène la durée hebdomadaire autour de trente-deux heures sans diminution de salaire.",
            "Dans les entreprises ayant opté pour la seconde formule et pris le soin de repenser leur fonctionnement interne, les résultats observés se révèlent souvent encourageants. Loin de faire chuter la production, la perspective d'une journée libérée incite les équipes à éliminer les tâches superflues, à raccourcir les réunions interminables et à limiter les interruptions incessantes. Plusieurs directions rapportent ainsi un recul sensible de l'absentéisme, une baisse du renouvellement du personnel et un regain d'attractivité lors des recrutements, sans oublier la réduction mécanique des trajets domicile-travail qui allège le bilan carbone collectif.",
            "Le tableau s'assombrit nettement lorsqu'il s'agit de la semaine compressée. De nombreux médecins du travail et représentants syndicaux alertent sur les conséquences physiques et psychiques de journées dépassant neuf heures effectives. L'accumulation de fatigue en fin de journée accroît le risque d'erreurs et de troubles musculo-squelettiques, particulièrement dans les métiers manuels. Par ailleurs, des horaires aussi étendus compliquent singulièrement l'articulation avec la vie familiale, rendant presque impossible pour de nombreux parents d'aller chercher leurs enfants à la sortie de l'école ou d'accompagner leurs activités périscolaires.",
            "Sur le plan économique, la prudence domine également chez les petites et moyennes entreprises, ainsi que dans les secteurs où l'activité ne se comprime pas aisément. Dans l'hôtellerie, la santé, le commerce de détail ou le transport, assurer la continuité du service sept jours sur sept suppose une présence humaine incompressible. Sans embauches supplémentaires — coûteuses pour des structures aux marges étroites —, passer à trente-deux heures payées trente-cinq reste hors de portée pour bon nombre d'employeurs, à moins que des gains de productivité réels ne viennent compenser la cinquième journée non travaillée.",
            "Aussi séduisante soit-elle sur le papier, la semaine de quatre jours ne saurait donc être décrétée de manière uniforme par la loi sans risquer d'aggraver une fracture sociale déjà palpable. Si elle demeurait l'apanage des seuls cadres et professions de bureau pendant que les travailleurs de première ligne restent soumis à des horaires rigides, l'innovation se transformerait vite en nouveau privilège. La plupart des économistes du travail plaident plutôt pour des négociations adaptées à chaque branche professionnelle, combinant plusieurs formes de souplesse choisie plutôt qu'un modèle unique imposé d'en haut.",
          ],
        },
        {
          id: "b2-ce-doc3",
          label: "Document 3 • Comparaison de points de vue citoyens",
          source: "La Gazette Urbaine • Courrier des lecteurs",
          title: "Trois points de vue citoyens sur la piétonnisation des centres-villes",
          paragraphs: [
            "Alors que de nombreuses municipalités étendent les zones piétonnes et réduisent le stationnement automobile en centre-ville, le débat reste vif parmi les usagers. Trois habitants aux réalités quotidiennes très différentes nous livrent leur analyse nuancée.",
            "Point de vue A — Claire D., libraire indépendante en centre-ville : « Lorsque la mairie a annoncé la fermeture de notre rue aux voitures il y a deux ans, j'étais franchement inquiète : j'avais peur de perdre une partie de ma clientèle habituée à se garer juste devant la vitrine. Avec le recul, je reconnais m'être trompée sur ce point : le samedi et en fin de journée, les promeneurs flânent beaucoup plus tranquillement et poussent volontiers la porte de la librairie. En revanche, notre quotidien logistique s'est nettement compliqué. Les créneaux autorisés pour les livraisons de cartons de livres sont trop courts le matin, et les bornes d'accès tombent souvent en panne. Plus grave encore à mes yeux : la valorisation du quartier a fait flamber les loyers commerciaux, au risque de chasser les petits artisans indépendants au profit de grandes chaînes standardisées. »",
            "Point de vue B — Karim M., urbaniste et père de deux enfants : « Pour une famille qui vit dans le centre ancien, la disparition du trafic de transit représente un soulagement immense. L'air est objectivement moins pollué, le vacarme permanent des moteurs a laissé place aux conversations et mes enfants peuvent enfin marcher jusqu'à l'école sans que je craigne un accident à chaque carrefour. Néanmoins, piétonniser une rue ne se résume pas à installer quelques poteaux métalliques et à supprimer des places de parking. Si la ville veut que cet espace apaisé profite véritablement à tous, notamment aux personnes âgées ou à mobilité réduite, elle doit l'équiper de bancs réguliers, de zones d'ombre contre les canicules et surtout renforcer la fréquence des bus en soirée. »",
            "Point de vue C — Martine L., aide-soignante résidant en périphérie : « J'ai parfois l'impression que ces projets sont conçus exclusivement pour des habitants aisés du centre qui peuvent tout faire à pied ou à vélo. J'habite à douze kilomètres, dans une commune mal desservie, et mes horaires décalés à la clinique — je commence souvent à six heures ou je finis à vingt-deux heures — rendent les transports en commun inutilisables. Me voir désignée comme une pollueuse alors que je n'ai aucune alternative crédible est profondément décourageant. Je ne suis pourtant pas hostile à un centre-ville plus respirable : je laisserais volontiers ma voiture à l'entrée de l'agglomération si la mairie créait des parkings relais gratuits, bien éclairés et reliés au centre par des navettes tardives fiables. »",
          ],
        },
      ],
      items: [
        {
          id: "b2-ce-q1",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc1",
          topicTag: "Compréhension globale",
          prompt: "Quel paradoxe majeur constitue la thèse centrale de cet article ?",
          options: [
            "Les salariés rejettent désormais le télétravail alors que les directions souhaitent le généraliser.",
            "Une organisation présentée comme source de liberté peut en réalité engendrer de nouvelles contraintes professionnelles.",
            "Le travail à distance améliore la cohésion des équipes mais diminue fortement la productivité individuelle.",
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le premier paragraphe formule ce paradoxe : « loin d'alléger systématiquement la pression, cette liberté apparente engendre souvent de nouvelles formes d'emprise ».",
        },
        {
          id: "b2-ce-q2",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc1",
          topicTag: "Reformulation fine",
          prompt: "Selon le deuxième paragraphe, comment se traduit le « contrôle invisible » en télétravail ?",
          options: [
            "Par la multiplication des réunions à distance et l'attente implicite d'une réactivité permanente.",
            "Par l'installation obligatoire de logiciels espions mesurant les frappes au clavier.",
            "Par des visites surprises effectuées par les responsables au domicile des employés.",
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le texte définit ce contrôle par la multiplication des « points d'étape en visioconférence » et l'attente implicite d'« une réponse quasi instantanée sur les messageries internes ».",
        },
        {
          id: "b2-ce-q3",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc1",
          topicTag: "Analyse d'un public ciblé",
          prompt:
            "Quelle catégorie de travailleurs pâtit le plus de l'affaiblissement des relations informelles au bureau ?",
          options: [
            "Les cadres expérimentés qui encadrent des équipes réparties sur plusieurs sites.",
            "Les salariés proches de la retraite qui maîtrisent mal les outils de messagerie.",
            "Les nouveaux arrivants, souvent moins bien logés et privés de repères pour s'intégrer.",
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le troisième paragraphe précise que l'isolement « fragilise tout particulièrement les jeunes recrues et les salariés récemment embauchés », privés de repères informels et travaillant parfois dans « des studios exigus ».",
        },
        {
          id: "b2-ce-q4",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc1",
          topicTag: "Critique managériale",
          prompt:
            "Que reproche l'auteur aux entreprises qui décident un retour autoritaire au présentiel intégral ?",
          options: [
            "De provoquer une hausse brutale des frais immobiliers pour les salariés.",
            "De nourrir la méfiance en imposant une présence physique souvent dépourvue de véritable sens collectif.",
            "De contrevenir aux accords européens sur la réduction des trajets domicile-travail.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "L'auteur juge absurde de forcer les équipes à revenir en open space bruyant pour faire des visioconférences ; ces injonctions « alimentent la défiance » sans recréer de cohésion.",
        },
        {
          id: "b2-ce-q5",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc1",
          topicTag: "Lexique en contexte",
          prompt:
            "Dans le deuxième paragraphe, que signifie le fait que la frontière entre sphère privée et travail soit « poreuse » ?",
          options: [
            "Que les deux domaines se mélangent et empiètent continuellement l'un sur l'autre.",
            "Que cette séparation est désormais strictement encadrée par le droit du travail.",
            "Que les salariés parviennent facilement à isoler leurs tâches professionnelles le soir.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Dans ce contexte, une frontière « poreuse » laisse passer les sollicitations d'un domaine à l'autre : le travail envahit l'espace et le temps domestiques.",
        },
        {
          id: "b2-ce-q6",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc1",
          topicTag: "Conditions de réussite",
          prompt:
            "Selon la conclusion, à quelles conditions le télétravail peut-il devenir réellement bénéfique ?",
          options: [
            "En limitant légalement le travail à distance à un maximum d'une journée par semaine.",
            "En remplaçant définitivement tous les bureaux physiques par des espaces de coworking locaux.",
            "En instaurant un vrai droit à la déconnexion, une évaluation par objectifs et des moments utiles en présentiel.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Le cinquième paragraphe énumère trois conditions : « un droit effectif à la déconnexion », « une évaluation recentrée sur la clarté des objectifs » et « des temps de présence au bureau véritablement pensés pour la coopération ».",
        },
        {
          id: "b2-ce-q7",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc1",
          topicTag: "Ton et intention de l'auteur",
          prompt: "Comment peut-on qualifier la tonalité générale de cet article ?",
          options: [
            "Polémique et résolument hostile à toute forme de travail à distance.",
            "Nuancée et analytique, mettant en balance les promesses et les dérives observées.",
            "Ironique, cherchant à tourner en dérision les revendications des jeunes salariés.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "L'auteur affirme que le télétravail n'est « ni une panacée universelle ni une expérience ratée » et examine rigoureusement ses paradoxes comme ses conditions de réussite.",
        },
        {
          id: "b2-ce-q8",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc2",
          topicTag: "Distinction conceptuelle",
          prompt:
            "Quelle confusion fréquente l'auteur cherche-t-il à clarifier dès le premier paragraphe ?",
          options: [
            "L'amalgame entre répartir le même nombre d'heures sur quatre jours et diminuer effectivement le temps de travail.",
            "L'erreur consistant à croire que la semaine de quatre jours a été inventée en France.",
            "Le mélange entre le temps partiel choisi par le salarié et les congés payés annuels.",
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'auteur distingue deux modèles opposés : la semaine « compressée » (35 heures sur 4 jours) et la véritable réduction du temps de travail (autour de 32 heures sans perte de salaire).",
        },
        {
          id: "b2-ce-q9",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc2",
          topicTag: "Facteurs d'efficacité",
          prompt:
            "Dans les entreprises où la réduction du temps de travail a réussi, comment la productivité a-t-elle été maintenue ?",
          options: [
            "En recourant massivement à l'automatisation pour supprimer les emplois administratifs.",
            "En demandant aux salariés de rester joignables par téléphone durant leur cinquième jour.",
            "En repensant les méthodes collectives, notamment en réduisant les réunions et tâches peu utiles.",
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le deuxième paragraphe indique que les équipes ont pu « éliminer les tâches superflues, raccourcir les réunions interminables et limiter les interruptions incessantes ».",
        },
        {
          id: "b2-ce-q10",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc2",
          topicTag: "Santé et vie familiale",
          prompt:
            "Pourquoi les médecins du travail et les syndicats émettent-ils de sérieuses réserves sur la semaine compressée ?",
          options: [
            "Parce qu'elle entraîne automatiquement une diminution proportionnelle des salaires mensuels.",
            "Parce que des journées très longues accroissent l'épuisement et entravent la gestion de la vie familiale.",
            "Parce qu'elle oblige les salariés à travailler un samedi sur deux par roulement.",
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Des journées de plus de neuf heures favorisent la fatigue, les erreurs et les troubles musculo-squelettiques, tout en compliquant la prise en charge des enfants après l'école.",
        },
        {
          id: "b2-ce-q11",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc2",
          topicTag: "Contraintes économiques",
          prompt:
            "Quel obstacle économique freine l'adoption de la semaine de 32 heures dans des secteurs comme l'hôtellerie ou la santé ?",
          options: [
            "L'impossibilité d'assurer la continuité du service sans embauches coûteuses pour des marges réduites.",
            "L'opposition systématique des clients à des horaires d'ouverture aménagés.",
            "L'absence totale d'aides fiscales prévues pour les entreprises de plus de cinquante salariés.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Le quatrième paragraphe explique que ces métiers exigent « une présence humaine incompressible », rendant la mesure difficile sans recrutements coûteux faute de gains de productivité compensatoires.",
        },
        {
          id: "b2-ce-q12",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc2",
          topicTag: "Enjeu social",
          prompt:
            "Quel risque sociétal l'auteur redoute-t-il si la semaine de quatre jours ne bénéficie qu'à certains métiers ?",
          options: [
            "Une baisse durable des cotisations finançant le système public de retraite.",
            "La disparition progressive des petits commerces de proximité en centre-ville.",
            "L'accentuation des inégalités entre emplois de bureau et professions de terrain aux horaires rigides.",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Le dernier paragraphe avertit que si la mesure restait « l'apanage des seuls cadres et professions de bureau », elle aggraverait « une fracture sociale déjà palpable » face aux travailleurs de première ligne.",
        },
        {
          id: "b2-ce-q13",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc2",
          topicTag: "Expression idiomatique",
          prompt:
            "Dans le titre de l'article, que désigne l'expression « miroir aux alouettes » ?",
          options: [
            "Une réforme expérimentée avec succès dans plusieurs pays voisins.",
            "Une proposition très attrayante en apparence mais susceptible de se révéler illusoire ou trompeuse.",
            "Une mesure ancienne remise au goût du jour par les partenaires sociaux.",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "L'expression idiomatique « miroir aux alouettes » désigne un piège séduisant, une promesse trompeuse — ce qui fait écho aux risques de la semaine compressée ou des inégalités sectorielles.",
        },
        {
          id: "b2-ce-q14",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc2",
          topicTag: "Recommandation finale",
          prompt:
            "Quelle voie les économistes du travail cités en conclusion privilégient-ils ?",
          options: [
            "Des accords négociés secteur par secteur afin d'offrir des aménagements adaptés à chaque métier.",
            "L'adoption rapide d'une loi nationale imposant la semaine de 32 heures à toutes les entreprises.",
            "Le gel de toute expérimentation tant que la productivité nationale n'aura pas augmenté.",
          ],
          correctIndex: 0,
          points: 1.5,
          explanation:
            "Les économistes « plaident plutôt pour des négociations adaptées à chaque branche professionnelle » plutôt que pour « un modèle unique imposé d'en haut ».",
        },
        {
          id: "b2-ce-q15",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc3",
          topicTag: "Comparaison d'opinions",
          prompt:
            "Quel intervenant admet avoir révisé ses craintes initiales sur l'affluence, tout en déplorant des contraintes matérielles quotidiennes ?",
          options: [
            "Claire D. (Point de vue A)",
            "Karim M. (Point de vue B)",
            "Martine L. (Point de vue C)",
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Claire D. reconnaît s'être trompée sur la perte de clientèle grâce aux promeneurs du samedi, mais souligne que « notre quotidien logistique s'est nettement compliqué » (créneaux de livraison, bornes en panne).",
        },
        {
          id: "b2-ce-q16",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc3",
          topicTag: "Comparaison d'opinions",
          prompt:
            "Quel intervenant a le sentiment que la politique municipale néglige les salariés aux horaires atypiques habitant hors du centre ?",
          options: [
            "Claire D. (Point de vue A)",
            "Karim M. (Point de vue B)",
            "Martine L. (Point de vue C)",
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Martine L., aide-soignante vivant à douze kilomètres, estime que ces projets semblent pensés pour des résidents aisés du centre et oublient ses « horaires décalés à la clinique ».",
        },
        {
          id: "b2-ce-q17",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc3",
          topicTag: "Comparaison d'opinions",
          prompt:
            "Quel intervenant insiste sur l'amélioration de la qualité de l'air et la sécurité des trajets scolaires ?",
          options: [
            "Claire D. (Point de vue A)",
            "Karim M. (Point de vue B)",
            "Martine L. (Point de vue C)",
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Karim M. salue un air « objectivement moins pollué », la baisse du bruit et le fait que ses enfants « peuvent enfin marcher jusqu'à l'école sans que je craigne un accident ».",
        },
        {
          id: "b2-ce-q18",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc3",
          topicTag: "Comparaison d'opinions",
          prompt:
            "Quel intervenant redoute un effet indirect de la piétonnisation sur la diversité des boutiques indépendantes ?",
          options: [
            "Claire D. (Point de vue A)",
            "Karim M. (Point de vue B)",
            "Martine L. (Point de vue C)",
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Claire D. s'inquiète de la hausse des loyers commerciaux qui risque « de chasser les petits artisans indépendants au profit de grandes chaînes standardisées ».",
        },
        {
          id: "b2-ce-q19",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc3",
          topicTag: "Comparaison d'opinions",
          prompt:
            "Quel intervenant réclame des aménagements urbains adaptés aux personnes âgées ainsi que davantage de bus en soirée ?",
          options: [
            "Claire D. (Point de vue A)",
            "Karim M. (Point de vue B)",
            "Martine L. (Point de vue C)",
          ],
          correctIndex: 1,
          points: 1.5,
          explanation:
            "Karim M. précise que pour inclure les personnes âgées ou à mobilité réduite, la ville doit installer « des bancs réguliers, des zones d'ombre » et « renforcer la fréquence des bus en soirée ».",
        },
        {
          id: "b2-ce-q20",
          type: "mcq",
          level: "B2",
          skill: "reading",
          readingDocId: "b2-ce-doc3",
          topicTag: "Comparaison d'opinions",
          prompt:
            "Quel intervenant accepterait volontiers de ne plus entrer en voiture dans le centre à condition de disposer de parkings relais et de navettes tardives ?",
          options: [
            "Claire D. (Point de vue A)",
            "Karim M. (Point de vue B)",
            "Martine L. (Point de vue C)",
          ],
          correctIndex: 2,
          points: 1.5,
          explanation:
            "Martine L. affirme qu'elle n'est pas opposée à un centre-ville plus respirable et laisserait volontiers sa voiture si existaient « des parkings relais gratuits, bien éclairés et reliés au centre par des navettes tardives fiables ».",
        },
      ],
    },
    {
      id: "delf-b2-pe",
      title: "Production écrite",
      shortTitle: "Écrit",
      skill: "writing",
      durationMinutes: 60,
      pointsTotal: 25,
      instructions:
        "Vous devez rédiger une lettre formelle argumentée d'au moins 250 mots en respectant les codes de la correspondance administrative française (objet, formule d'appel, registre soutenu, formule de politesse). Développez une argumentation structurée, nuancée et étayée par des exemples concrets.",
      allowBacktrackInExamMode: true,
      items: [
        {
          id: "b2-pe-task1",
          type: "writing",
          level: "B2",
          skill: "writing",
          title: "Lettre formelle argumentée au Maire",
          taskType: "Lettre formelle de prise de position (250 mots minimum)",
          prompt:
            "La municipalité de votre ville vient d'annoncer un projet de piétonnisation intégrale du centre-ville accompagné de la suppression de la majorité des places de stationnement en surface dès l'automne prochain. En tant que résident(e) et membre d'une association de quartier, vous écrivez au Maire de votre ville pour lui faire part de vos réserves nuancées face à ce calendrier, analyser les conséquences de cette décision pour les différents usagers (habitants, commerçants, travailleurs périphériques) et formuler des propositions concrètes d'accompagnement. (250 mots minimum)",
          minWords: 250,
          points: 25,
          rubric: [
            {
              id: "b2-pe-consigne",
              label: "Respect de la consigne et codes sociolinguistiques",
              description:
                "Respect de la longueur minimale (≥ 250 mots), présentation d'une lettre formelle (objet, appel, politesse) et registre soutenu constant.",
              maxPoints: 2,
            },
            {
              id: "b2-pe-argumentation",
              label: "Capacité à argumenter",
              description:
                "Défense d'un point de vue nuancé : concession initiale, analyse précise des conséquences pour plusieurs publics et propositions concrètes réalistes.",
              maxPoints: 7,
            },
            {
              id: "b2-pe-coherence",
              label: "Cohérence et cohésion",
              description:
                "Progression logique maîtrisée, paragraphes équilibrés, articulateurs complexes (toutefois, en outre, par conséquent, afin que).",
              maxPoints: 4,
            },
            {
              id: "b2-pe-lexique",
              label: "Compétence lexicale et orthographe",
              description:
                "Vocabulaire précis et varié lié à l'urbanisme, à la mobilité et à la vie citoyenne ; maîtrise sûre de l'orthographe.",
              maxPoints: 6,
            },
            {
              id: "b2-pe-grammaire",
              label: "Compétence grammaticale",
              description:
                "Phrases complexes bien construites, maîtrise du subjonctif, du conditionnel, des pronoms relatifs composés et des accords.",
              maxPoints: 6,
            },
          ],
          modelAnswer:
            "Objet : Projet de piétonnisation intégrale du centre-ville et suppression du stationnement en surface\n\nMonsieur le Maire,\n\nRésident du quartier Saint-Jean et membre actif de l'association « Vivre ensemble en centre-ville », je me permets de vous écrire au sujet de votre récente annonce prévoyant la piétonnisation intégrale du cœur de ville ainsi que la suppression de la majorité des places de stationnement en surface dès l'automne prochain.\n\nCertes, notre association partage pleinement l'ambition écologique qui sous-tend cette démarche. Réduire la pollution atmosphérique, limiter les nuisances sonores et sécuriser les déplacements des piétons constituent des objectifs légitimes auxquels nous souscrivons. Toutefois, la rapidité du calendrier retenu et l'ampleur des suppressions de stationnement soulèvent de vives inquiétudes parmi de nombreux administrés.\n\nEn premier lieu, une mise en œuvre aussi brutale risquerait de fragiliser l'équilibre économique des petits commerçants et artisans indépendants, qui redoutent des difficultés d'approvisionnement quotidiennes ainsi qu'une désaffection de leur clientèle venue des communes voisines. En outre, cette décision pénaliserait lourdement les personnes à mobilité réduite, les personnes âgées et les salariés travaillant en horaires décalés, pour lesquels les transports en commun actuels n'offrent pas encore d'alternative fiable tôt le matin ou tard le soir.\n\nC'est pourquoi nous souhaitons vous soumettre trois propositions constructives afin que cette transition demeure socialement équitable. Tout d'abord, il nous paraîtrait indispensable d'aménager préalablement des parkings relais gratuits en périphérie, reliés au centre par des navettes électriques fréquentes jusqu'à minuit. Par ailleurs, le maintien de places réservées aux résidents, aux soignants à domicile et aux livraisons matinales permettrait d'éviter toute rupture de service. Enfin, une phase d'expérimentation progressive limitée aux week-ends offrirait l'occasion d'évaluer objectivement les effets de la mesure en concertation avec les habitants.\n\nEspérant que ces observations retiendront toute votre attention, je vous prie d'agréer, Monsieur le Maire, l'expression de ma haute considération.\n\nCamille Laurent\nMembre de l'association « Vivre ensemble en centre-ville »",
          keyTips: [
            "Soignez impérativement l'encadrement protocolaire : ligne « Objet : ... », formule d'appel (« Monsieur le Maire, » ou « Madame la Maire, ») et formule de congé cohérente reprenant exactement le même titre.",
            "Adoptez une stratégie d'argumentation B2 classique en trois temps : concession mesurée (« Certes... Toutefois... »), analyse structurée des impacts négatifs, puis propositions concrètes constructives.",
            "Employez des modes verbaux valorisants au niveau B2 : conditionnel d'atténuation (« risquerait », « il nous paraîtrait indispensable ») et subjonctif après des conjonctions complexes (« afin que cette transition demeure »).",
            "Évitez les répétitions de « aussi » ou « mais » en mobilisant des connecteurs soutenus : « En premier lieu », « En outre », « Par ailleurs », « C'est pourquoi ».",
            "Relisez systématiquement les accords du participe passé, les accents et la ponctuation, puis vérifiez que vous dépassez confortablement les 250 mots (idéalement 280 à 330 mots).",
          ],
        },
      ],
    },
    {
      id: "delf-b2-po",
      title: "Production orale",
      shortTitle: "Oral (Prod.)",
      skill: "speaking",
      durationMinutes: 50,
      pointsTotal: 25,
      instructions:
        "Vous disposez de 30 minutes de préparation à partir du document déclencheur ci-dessous. L'épreuve se déroule ensuite en deux temps pendant 20 minutes : un monologue suivi argumenté (5 à 7 minutes) au cours duquel vous dégagez la problématique et défendez un point de vue structuré, suivi d'un débat interactif avec les examinateurs (10 à 13 minutes) destiné à approfondir et nuancer votre position.",
      allowBacktrackInExamMode: true,
      items: [
        {
          id: "b2-po-task1",
          type: "speaking",
          level: "B2",
          skill: "speaking",
          title: "Exposé argumenté et débat : le smartphone à l'université",
          partLabel: "Monologue suivi (5 à 7 min) + Débat avec le jury (10 à 13 min)",
          prepMinutes: 30,
          speakMinutes: 20,
          prompt:
            "À partir du court article de presse ci-dessous, dégagez la problématique soulevée, puis présentez un exposé structuré et nuancé défendant votre point de vue personnel à l'aide d'exemples précis (5 à 7 minutes). Vous répondrez ensuite aux objections et questions de relance du jury lors du débat (10 à 13 minutes).",
          triggerDocument: {
            id: "b2-po-trigger1",
            label: "Document déclencheur • Article de presse",
            source: "L'Observatoire Universitaire • Débat de rentrée",
            title: "Faut-il interdire les téléphones portables dans les amphithéâtres universitaires ?",
            paragraphs: [
              "Après les écoles et les collèges, le débat sur la place du smartphone gagne désormais l'enseignement supérieur. Face à la multiplication des écrans allumés pendant les cours magistraux, plusieurs conseils de faculté envisagent d'interdire formellement l'usage des téléphones portables dans les amphithéâtres. Les enseignants favorables à cette mesure invoquent des études en sciences cognitives montrant que la simple proximité d'un téléphone dégrade l'attention, fragmente la prise de notes et nuit aussi aux étudiants assis à proximité.",
              "À l'inverse, de nombreux représentants étudiants et pédagogues s'opposent à une interdiction jugée paternaliste. Ils rappellent que les étudiants sont de jeunes adultes appelés à développer leur propre autodiscipline numérique, et soulignent que le smartphone sert régulièrement d'outil de travail : consultation de lexiques bilingues par les étudiants internationaux, participation à des sondages pédagogiques en direct ou accès à des dispositifs d'accessibilité pour les personnes en situation de handicap.",
            ],
          },
          guidedQuestions: [
            "Ne pensez-vous pas que la liberté individuelle d'un étudiant s'arrête là où son écran distrait ses voisins d'amphithéâtre ?",
            "Pourquoi l'université devrait-elle interdire le smartphone si les ordinateurs portables, qui permettent eux aussi d'aller sur les réseaux sociaux, restent autorisés ?",
            "Pensez-vous que l'ennui ou le format trop descendant de certains cours magistraux explique aussi le réflexe de consulter son téléphone ?",
            "Si un enseignant interdit les téléphones dans son cours, comment pourrait-il concrètement faire respecter cette règle devant trois cents étudiants ?",
            "Dans le monde professionnel, l'hyperconnexion est permanente : ne faut-il pas justement entraîner les futurs diplômés à gérer eux-mêmes ces distractions ?",
            "Quelles mesures concrètes privilégieriez-vous entre une interdiction générale et un laisser-faire total ?",
          ],
          points: 25,
          rubric: [
            {
              id: "b2-po-monologue",
              label: "Monologue suivi : problématique et défense d'un point de vue",
              description:
                "Dégagement clair de la problématique sans paraphraser le texte, exposé méthodique avec arguments hiérarchisés, exemples précis et conclusion nuancée.",
              maxPoints: 6,
            },
            {
              id: "b2-po-debat",
              label: "Exercice en interaction : débat avec le jury",
              description:
                "Capacité à réagir avec aisance aux contre-arguments, à reformuler, à concéder ou réfuter avec diplomatie et à maintenir un échange naturel.",
              maxPoints: 6,
            },
            {
              id: "b2-po-lexique",
              label: "Étendue et maîtrise du lexique",
              description:
                "Vocabulaire riche, précis et nuancé autour de l'éducation, de l'attention et du numérique ; peu de répétitions et capacité à contourner un mot manquant.",
              maxPoints: 5,
            },
            {
              id: "b2-po-grammaire",
              label: "Maîtrise morphosyntaxique",
              description:
                "Bon contrôle des structures complexes (subjonctif, hypothèses, concession, pronoms relatifs), erreurs rares ne gênant pas la compréhension et capacité d'autocorrection.",
              maxPoints: 5,
            },
            {
              id: "b2-po-phonologie",
              label: "Maîtrise du système phonologique",
              description:
                "Prononciation claire et naturelle, intonation expressive mettant en relief les nuances argumentatives, débit fluide.",
              maxPoints: 3,
            },
          ],
          modelOutline:
            "I. Introduction (1 min)\n• Accroche et présentation rapide du document : article issu de L'Observatoire Universitaire sur le projet d'interdiction des smartphones en amphithéâtre.\n• Problématique : Comment préserver la qualité de l'attention et du travail collectif à l'université sans infantiliser de jeunes adultes ni se priver des apports utiles du numérique ?\n• Annonce du plan : examiner d'abord les raisons légitimes qui poussent certains enseignants à vouloir encadrer strictement le smartphone, puis montrer les limites d'une interdiction absolue avant de proposer une voie médiane responsable.\n\nII. Développement — Partie 1 : Des préoccupations pédagogiques légitimes (2 min)\n• Effet avéré sur la concentration : même posé sur la table, le smartphone fragmente l'écoute et empêche la mémorisation profonde.\n• Impact collectif : consulter des vidéos ou des messageries perturbe visuellement les voisins et dégrade la qualité de l'échange avec l'enseignant.\n• Exemple : études universitaires comparant la réussite aux examens entre étudiants prenant des notes sans écran et étudiants exposés aux notifications.\n\nIII. Développement — Partie 2 : Les limites d'une interdiction stricte et la nécessité de responsabiliser (2 min)\n• Incohérence pratique : difficile à contrôler devant un amphithéâtre de trois cents personnes, et paradoxal tant que les ordinateurs portables restent ouverts.\n• Usages légitimes et inclusifs : dictionnaires bilingues pour les étudiants internationaux, outils d'accessibilité (transcription, agrandissement), quiz interactifs.\n• Rôle formateur de l'université : préparer les étudiants à l'autodiscipline numérique exigée dans la vie professionnelle plutôt que d'imposer une tutelle scolaire.\n\nIV. Conclusion et ouverture (1 min)\n• Synthèse nuancée : préférer une charte claire (mode silencieux obligatoire, rangement hors de vue sauf usage pédagogique ou aménagement spécifique) et rendre les cours magistraux plus interactifs.\n• Ouverture : repenser plus largement le format pédagogique de l'amphithéâtre à l'ère numérique.\n\nExpressions clés utiles pour le débat avec le jury :\n• Pour concéder puis nuancer : « Je comprends tout à fait votre objection ; cependant, il convient de distinguer... »\n• Pour préciser sa pensée : « Ce que je souhaite souligner, c'est moins l'outil en lui-même que le cadre collectif dans lequel on l'utilise. »\n• Pour réagir à une question piège : « C'est précisément ce paradoxe qui montre qu'une règle purement répressive resterait inefficace. »",
        },
      ],
    },
  ],
};
