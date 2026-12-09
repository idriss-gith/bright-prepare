import type { ExamDefinition } from "../types/exam";

export const tcfDapExam: ExamDefinition = {
  id: "tcf-dap-1",
  code: "TCF-DAP",
  family: "tcf",
  title: "TCF DAP — Demande d'Admission Préalable",
  subtitle: "Épreuves obligatoires progressives (76 QCM A1–C2) et Expression écrite DAP",
  badge: "FEI Officiel · 0–699",
  levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
  primaryLevel: "B2",
  totalDurationMinutes: 175,
  scoringSystem: "tcf_699",
  passingNote: "Admission universitaire DAP : ≥ 400 / 699 (B2) + ≥ 10 / 20 en Expression écrite",
  description:
    "Simulation fidèle du Test de Connaissance du Français pour la Demande d'Admission Préalable (TCF DAP), conçu par France Éducation International pour l'inscription en première année de licence (L1) ou en école nationale supérieure d'architecture en France.",
  officialFormatSummary: [
    "Compréhension orale : 29 QCM progressifs (A1 à C2), 25 minutes, écoute unique stricte sans retour arrière.",
    "Maîtrise des structures de la langue : 18 QCM progressifs (A1 à C2), 15 minutes, grammaire et lexique en contexte.",
    "Compréhension écrite : 29 QCM progressifs (A1 à C2), 45 minutes, documents authentiques quotidiens, journalistiques et académiques.",
    "Expression écrite DAP : 2 tâches en 90 minutes (analyse d'un document chiffré sur 8 pts + essai argumenté sur 12 pts)."
  ],
  sections: [
    {
      id: "tcf-co",
      title: "Compréhension orale",
      shortTitle: "1. Oral (29)",
      skill: "listening",
      durationMinutes: 25,
      pointsTotal: 29,
      instructions:
        "Vous allez entendre 29 documents sonores classés par difficulté croissante (du niveau A1 au niveau C2). En mode Examen, chaque enregistrement n'est diffusé qu'une seule fois et vous ne pouvez pas revenir aux questions précédentes. Choisissez l'unique bonne réponse parmi les quatre propositions.",
      allowBacktrackInExamMode: false,
      items: [
        {
          id: "tcf-co-1",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Vie quotidienne · Achats",
          prompt: "Que choisit finalement la cliente à la boulangerie ?",
          inlineAudio: {
            id: "tcf-co-aud-1",
            title: "À la boulangerie",
            context: "Une cliente achète du pain et des viennoiseries dans une boulangerie de quartier.",
            script:
              "Boulanger : Bonjour madame, qu'est-ce que je vous sers ? Cliente : Bonjour ! Je voudrais une baguette bien cuite et deux croissants, s'il vous plaît. Boulanger : Ah, je suis désolé, je n'ai plus de croissants ce matin. Il me reste des pains au chocolat ou des brioches aux raisins. Cliente : Alors je vais prendre deux pains au chocolat avec ma baguette, merci.",
            turns: [
              { speaker: "A", speakerName: "Boulanger", text: "Bonjour madame, qu'est-ce que je vous sers ?" },
              { speaker: "B", speakerName: "Cliente", text: "Bonjour ! Je voudrais une baguette bien cuite et deux croissants, s'il vous plaît." },
              { speaker: "A", speakerName: "Boulanger", text: "Ah, je suis désolé, je n'ai plus de croissants ce matin. Il me reste des pains au chocolat ou des brioches aux raisins." },
              { speaker: "B", speakerName: "Cliente", text: "Alors je vais prendre deux pains au chocolat avec ma baguette, merci." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 18
          },
          options: [
            "Une baguette et deux pains au chocolat.",
            "Une baguette et deux croissants.",
            "Deux brioches aux raisins et un pain au chocolat.",
            "Deux baguettes bien cuites seulement."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le boulanger indique qu'il n'a plus de croissants ; la cliente remplace donc sa demande initiale par deux pains au chocolat, en gardant sa baguette."
        },
        {
          id: "tcf-co-2",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Transports · Annonce",
          prompt: "De quelle voie partira le train pour Bordeaux ?",
          inlineAudio: {
            id: "tcf-co-aud-2",
            title: "Annonce en gare",
            context: "Une annonce sonore est diffusée sur le quai d'une gare ferroviaire.",
            script:
              "Mesdames, messieurs, votre attention s'il vous plaît. Le TGV numéro 8412 à destination de Bordeaux-Saint-Jean, initialement prévu voie 4, partira exceptionnellement de la voie 9 à 14 h 25. Nous vous remercions de votre compréhension.",
            maxPlaysExam: 1,
            estimatedDurationSec: 15
          },
          options: [
            "De la voie 4.",
            "De la voie 8.",
            "De la voie 9.",
            "De la voie 12."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le train était initialement prévu voie 4, mais l'annonce précise qu'il partira exceptionnellement de la voie 9."
        },
        {
          id: "tcf-co-3",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Santé · Rendez-vous",
          prompt: "Quand le patient a-t-il rendez-vous chez le dentiste ?",
          inlineAudio: {
            id: "tcf-co-aud-3",
            title: "Prise de rendez-vous",
            context: "Un homme téléphone à un cabinet dentaire pour fixer un rendez-vous.",
            script:
              "Secrétaire : Cabinet du docteur Moreau, bonjour. Patient : Bonjour madame, je voudrais prendre rendez-vous pour un contrôle, jeudi si possible. Secrétaire : Jeudi est complet, mais j'ai une place vendredi matin à 10 h 30 ou lundi après-midi à 15 h. Patient : Vendredi à 10 h 30, c'est parfait pour moi.",
            turns: [
              { speaker: "A", speakerName: "Secrétaire", text: "Cabinet du docteur Moreau, bonjour." },
              { speaker: "B", speakerName: "Patient", text: "Bonjour madame, je voudrais prendre rendez-vous pour un contrôle, jeudi si possible." },
              { speaker: "A", speakerName: "Secrétaire", text: "Jeudi est complet, mais j'ai une place vendredi matin à 10 h 30 ou lundi après-midi à 15 h." },
              { speaker: "B", speakerName: "Patient", text: "Vendredi à 10 h 30, c'est parfait pour moi." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 19
          },
          options: [
            "Jeudi matin à 10 h 30.",
            "Vendredi matin à 10 h 30.",
            "Vendredi après-midi à 15 h.",
            "Lundi après-midi à 15 h."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Jeudi étant complet, le patient accepte la première disponibilité proposée : vendredi matin à 10 h 30."
        },
        {
          id: "tcf-co-4",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Loisirs · Message vocal",
          prompt: "Pourquoi Léa laisse-t-elle ce message à Thomas ?",
          inlineAudio: {
            id: "tcf-co-aud-4",
            title: "Message sur répondeur",
            context: "Léa appelle son ami Thomas avant leur dîner du soir.",
            script:
              "Salut Thomas, c'est Léa ! Je t'appelle pour ce soir : mon cours de sport finit un peu plus tard que prévu. On peut se retrouver devant le restaurant à 20 h 15 au lieu de 19 h 45 ? Appelle-moi si ça ne te va pas. À tout à l'heure !",
            maxPlaysExam: 1,
            estimatedDurationSec: 16
          },
          options: [
            "Pour annuler leur dîner au restaurant.",
            "Pour changer l'adresse du restaurant.",
            "Pour demander à Thomas de venir à son cours de sport.",
            "Pour décaler l'heure de leur rendez-vous."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Léa propose de se retrouver à 20 h 15 au lieu de 19 h 45 parce que son cours de sport termine plus tard."
        },
        {
          id: "tcf-co-5",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Culture · Informations pratiques",
          prompt: "Quelle information est donnée au sujet du musée des Beaux-Arts ?",
          inlineAudio: {
            id: "tcf-co-aud-5",
            title: "Serveur vocal d'un musée",
            context: "Message d'accueil téléphonique du musée des Beaux-Arts de Nantes.",
            script:
              "Bienvenue au musée des Beaux-Arts. Le musée est ouvert tous les jours sauf le mardi, de 11 h à 19 h, avec une nocturne jusqu'à 21 h le jeudi. L'entrée est gratuite pour les étudiants sur présentation de leur carte. Les audioguides sont disponibles à l'accueil moyennant un supplément de trois euros.",
            maxPlaysExam: 1,
            estimatedDurationSec: 21
          },
          options: [
            "Il ferme ses portes le mardi.",
            "Il reste ouvert jusqu'à 21 h tous les soirs.",
            "Les audioguides sont offerts à tous les visiteurs.",
            "Les étudiants paient un tarif réduit de trois euros."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le message indique explicitement : « ouvert tous les jours sauf le mardi ». La nocturne ne concerne que le jeudi, l'entrée est gratuite pour les étudiants et l'audioguide coûte 3 €."
        },
        {
          id: "tcf-co-6",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Travail · Pause déjeuner",
          prompt: "Pourquoi les deux collègues ne vont-ils pas à la brasserie du coin ?",
          inlineAudio: {
            id: "tcf-co-aud-6",
            title: "Choix du déjeuner",
            context: "Deux collègues discutent dans le couloir avant midi.",
            script:
              "Karim : Tu viens manger à la brasserie du coin à midi ? Sophie : J'aurais bien aimé, mais ils sont en travaux toute la semaine. Par contre, la cantine propose un plat végétarien maison aujourd'hui, et ça nous évitera de marcher sous la pluie. Karim : Bonne idée, allons-y !",
            turns: [
              { speaker: "A", speakerName: "Karim", text: "Tu viens manger à la brasserie du coin à midi ?" },
              { speaker: "B", speakerName: "Sophie", text: "J'aurais bien aimé, mais ils sont en travaux toute la semaine. Par contre, la cantine propose un plat végétarien maison aujourd'hui, et ça nous évitera de marcher sous la pluie." },
              { speaker: "A", speakerName: "Karim", text: "Bonne idée, allons-y !" }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 18
          },
          options: [
            "Parce que le service y est trop lent à midi.",
            "Parce qu'elle est fermée pour travaux cette semaine.",
            "Parce qu'elle ne sert aucun plat végétarien.",
            "Parce que Karim préfère déjeuner seul."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Sophie précise que la brasserie est en travaux toute la semaine ; ils optent donc pour la cantine."
        },
        {
          id: "tcf-co-7",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Logement · Résidence universitaire",
          prompt: "Que doit faire l'étudiant en attendant le passage du plombier ?",
          inlineAudio: {
            id: "tcf-co-aud-7",
            title: "Fuite d'eau en résidence",
            context: "Un étudiant appelle l'accueil de sa résidence universitaire.",
            script:
              "Étudiant : Bonjour, j'habite au studio 314. Le robinet de la salle de bains fuit depuis ce matin. Accueil : D'accord, je transmets immédiatement la demande à notre équipe technique. Le plombier passera demain matin entre 9 h et 11 h. D'ici là, pensez à couper l'arrivée d'eau sous le lavabo pour éviter d'inonder le sol.",
            turns: [
              { speaker: "A", speakerName: "Étudiant", text: "Bonjour, j'habite au studio 314. Le robinet de la salle de bains fuit depuis ce matin." },
              { speaker: "B", speakerName: "Accueil", text: "D'accord, je transmets immédiatement la demande à notre équipe technique. Le plombier passera demain matin entre 9 h et 11 h. D'ici là, pensez à couper l'arrivée d'eau sous le lavabo pour éviter d'inonder le sol." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 22
          },
          options: [
            "Changer de studio pour la nuit.",
            "Acheter un joint au magasin de bricolage.",
            "Fermer le robinet d'arrivée d'eau sous le lavabo.",
            "Déposer ses clés à l'accueil avant 9 h."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "L'agent d'accueil lui demande de couper l'arrivée d'eau sous le lavabo en attendant l'intervention du plombier le lendemain."
        },
        {
          id: "tcf-co-8",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Météo · Prévisions",
          prompt: "Quel temps fera-t-il dimanche après-midi sur la côte bretonne ?",
          inlineAudio: {
            id: "tcf-co-aud-8",
            title: "Bulletin météo régional",
            context: "Une présentatrice annonce la météo du week-end à la radio.",
            script:
              "Pour ce week-end en Bretagne, samedi sera encore humide avec des averses fréquentes dans les terres et un vent soutenu près des côtes. Bonne nouvelle pour dimanche : dès la fin de matinée, les nuages laisseront place à de belles éclaircies sur le littoral, avec des températures très douces autour de 21 degrés l'après-midi.",
            maxPlaysExam: 1,
            estimatedDurationSec: 22
          },
          options: [
            "De fortes averses accompagnées de vent.",
            "Une baisse brutale des températures.",
            "Un brouillard épais sur tout le littoral.",
            "Un ciel dégagé et des températures douces."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Les averses concernent samedi ; dimanche après-midi, la présentatrice annonce de belles éclaircies et environ 21 degrés."
        },
        {
          id: "tcf-co-9",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Santé · Pharmacie",
          prompt: "Quelle précaution la pharmacienne recommande-t-elle ?",
          inlineAudio: {
            id: "tcf-co-aud-9",
            title: "Conseils à la pharmacie",
            context: "Une pharmacienne délivre un traitement contre les allergies.",
            script:
              "Pharmacienne : Voici vos comprimés pour l'allergie au pollen. Il faut en prendre un seul par jour pendant quinze jours. Client : Plutôt le matin au petit-déjeuner ? Pharmacienne : Non, prenez-le plutôt le soir au dîner, car ce médicament peut provoquer une légère somnolence, surtout si vous conduisez.",
            turns: [
              { speaker: "A", speakerName: "Pharmacienne", text: "Voici vos comprimés pour l'allergie au pollen. Il faut en prendre un seul par jour pendant quinze jours." },
              { speaker: "B", speakerName: "Client", text: "Plutôt le matin au petit-déjeuner ?" },
              { speaker: "A", speakerName: "Pharmacienne", text: "Non, prenez-le plutôt le soir au dîner, car ce médicament peut provoquer une légère somnolence, surtout si vous conduisez." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 20
          },
          options: [
            "Prendre le comprimé le soir à cause du risque de somnolence.",
            "Arrêter le traitement dès la disparition des symptômes.",
            "Prendre deux comprimés au petit-déjeuner.",
            "Éviter de manger pendant les deux heures suivant la prise."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "La pharmacienne déconseille la prise matinale et recommande le soir au dîner en raison d'une possible somnolence."
        },
        {
          id: "tcf-co-10",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Vie urbaine · Mobilité",
          prompt: "Quel avantage particulier la mairie propose-t-elle lors de la journée sans voiture ?",
          inlineAudio: {
            id: "tcf-co-aud-10",
            title: "Dimanche sans voiture à Lyon",
            context: "Flash d'information locale sur les déplacements urbains.",
            script:
              "Ce dimanche, de 10 h à 18 h, le centre-ville sera entièrement réservé aux piétons et aux cyclistes à l'occasion de la journée annuelle de la mobilité douce. Les lignes de bus qui traversent la presqu'île seront déviées, mais le réseau de métro et de tramway restera accessible gratuitement toute la journée afin d'encourager les habitants à laisser leur véhicule au garage.",
            maxPlaysExam: 1,
            estimatedDurationSec: 25
          },
          options: [
            "La location gratuite de vélos pendant une semaine.",
            "La gratuité du métro et du tramway toute la journée.",
            "Le maintien intégral de tous les trajets de bus en centre-ville.",
            "Le remboursement des parkings souterrains pour les résidents."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Alors que les bus sont déviés, le métro et le tramway sont gratuits toute la journée pour inciter les habitants à ne pas utiliser leur voiture."
        },
        {
          id: "tcf-co-11",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Études · Mobilité internationale",
          prompt: "Qu'est-ce qui inquiète principalement Nadia au sujet de son dossier de stage ?",
          inlineAudio: {
            id: "tcf-co-aud-11",
            title: "Candidature à un stage Erasmus",
            context: "Deux étudiants en licence discutent à la cafétéria de l'université.",
            script:
              "Lucas : Alors, tu as envoyé ton dossier pour le stage Erasmus à Valence ? Nadia : Pas encore. J'ai déjà rédigé ma lettre de motivation et obtenu l'attestation de langue, mais mon tuteur pédagogique est en déplacement toute la semaine et il n'a toujours pas signé la convention. Si je ne la dépose pas avant vendredi soir, le service des relations internationales ne pourra pas valider ma bourse.",
            turns: [
              { speaker: "A", speakerName: "Lucas", text: "Alors, tu as envoyé ton dossier pour le stage Erasmus à Valence ?" },
              { speaker: "B", speakerName: "Nadia", text: "Pas encore. J'ai déjà rédigé ma lettre de motivation et obtenu l'attestation de langue, mais mon tuteur pédagogique est en déplacement toute la semaine et il n'a toujours pas signé la convention. Si je ne la dépose pas avant vendredi soir, le service des relations internationales ne pourra pas valider ma bourse." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 26
          },
          options: [
            "Elle n'a pas réussi son test de niveau de langue.",
            "Elle hésite encore sur le choix de la ville d'accueil.",
            "Elle risque de manquer la date limite faute de signature de son tuteur.",
            "Sa lettre de motivation a été refusée par le service international."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Ses autres pièces sont prêtes, mais l'absence de son tuteur l'empêche d'obtenir la signature de la convention avant l'échéance de vendredi soir."
        },
        {
          id: "tcf-co-12",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Culture · Commerce de proximité",
          prompt: "Quel effet inattendu les soirées lecture ont-elles eu sur la librairie ?",
          inlineAudio: {
            id: "tcf-co-aud-12",
            title: "Une librairie indépendante dynamique",
            context: "Une journaliste radio interroge le gérant d'une librairie de quartier.",
            script:
              "Journaliste : Vous organisez des lectures publiques un vendredi par mois depuis deux ans. Est-ce que cela vous aide face aux grandes plateformes en ligne ? Libraire : Au départ, nous voulions simplement faire connaître des auteurs locaux. Ce qui nous a surpris, c'est que beaucoup de participants reviennent ensuite durant la semaine en famille et recommandent la boutique à leurs voisins. Les ventes de littérature jeunesse ont même augmenté de trente pour cent.",
            turns: [
              { speaker: "A", speakerName: "Journaliste", text: "Vous organisez des lectures publiques un vendredi par mois depuis deux ans. Est-ce que cela vous aide face aux grandes plateformes en ligne ?" },
              { speaker: "B", speakerName: "Libraire", text: "Au départ, nous voulions simplement faire connaître des auteurs locaux. Ce qui nous a surpris, c'est que beaucoup de participants reviennent ensuite durant la semaine en famille et recommandent la boutique à leurs voisins. Les ventes de littérature jeunesse ont même augmenté de trente pour cent." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 28
          },
          options: [
            "Elles ont réduit la fréquentation en semaine.",
            "Elles ont poussé la librairie à fermer son rayon jeunesse.",
            "Elles ont obligé le gérant à créer un site de vente en ligne.",
            "Elles ont permis d'attirer une nouvelle clientèle familiale fidèle."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le libraire souligne sa surprise : les participants reviennent en famille en semaine, parlent de la librairie autour d'eux et font grimper les ventes jeunesse de 30 %."
        },
        {
          id: "tcf-co-13",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Services · Réclamation",
          prompt: "Que peut obtenir le voyageur en attendant la livraison de sa valise ?",
          inlineAudio: {
            id: "tcf-co-aud-13",
            title: "Service bagages d'une compagnie aérienne",
            context: "Un passager appelle le service client après la perte temporaire de son bagage.",
            script:
              "Agent : Monsieur, votre valise a bien été localisée à Francfort et sera acheminée à votre hôtel demain après-midi. Passager : Très bien, mais je dois assister à une réunion professionnelle dès demain matin et je n'ai ni chemise ni affaires de toilette. Agent : Dans ce cas, vous pouvez acheter les articles de première nécessité et nous envoyer les factures en ligne : nous remboursons jusqu'à cent vingt euros sur justificatif.",
            turns: [
              { speaker: "A", speakerName: "Agent", text: "Monsieur, votre valise a bien été localisée à Francfort et sera acheminée à votre hôtel demain après-midi." },
              { speaker: "B", speakerName: "Passager", text: "Très bien, mais je dois assister à une réunion professionnelle dès demain matin et je n'ai ni chemise ni affaires de toilette." },
              { speaker: "A", speakerName: "Agent", text: "Dans ce cas, vous pouvez acheter les articles de première nécessité et nous envoyer les factures en ligne : nous remboursons jusqu'à cent vingt euros sur justificatif." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 27
          },
          options: [
            "Le remboursement plafonné d'achats essentiels sur facture.",
            "Une livraison urgente par coursier dès ce soir.",
            "Un billet gratuit pour un prochain vol en Europe.",
            "Une indemnité forfaitaire versée en espèces à l'hôtel."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'agent précise que la compagnie rembourse jusqu'à 120 euros d'articles de première nécessité sur présentation des factures en ligne."
        },
        {
          id: "tcf-co-14",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Université · Méthodologie",
          prompt: "À qui s'adresse prioritairement l'atelier annoncé par la bibliothèque universitaire ?",
          inlineAudio: {
            id: "tcf-co-aud-14",
            title: "Atelier de recherche documentaire",
            context: "Annonce diffusée sur la radio du campus universitaire.",
            script:
              "La bibliothèque universitaire centrale organise jeudi prochain, de 16 h à 17 h 30, un atelier pratique consacré aux logiciels de gestion bibliographique et à la prévention du plagiat. Bien que la séance soit ouverte à tous les inscrits, elle est particulièrement conseillée aux étudiants qui préparent leur premier mémoire de recherche cette année. Inscription obligatoire sur l'espace numérique avant mercredi midi.",
            maxPlaysExam: 1,
            estimatedDurationSec: 26
          },
          options: [
            "Aux enseignants chargés de corriger les examens.",
            "Aux étudiants rédigeant leur premier mémoire de recherche.",
            "Uniquement aux nouveaux bacheliers de première année.",
            "Aux visiteurs extérieurs souhaitant s'inscrire à la bibliothèque."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "L'annonce indique que l'atelier est ouvert à tous mais « particulièrement conseillé aux étudiants qui préparent leur premier mémoire de recherche »."
        },
        {
          id: "tcf-co-15",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Consommation · Mobilité",
          prompt: "Pourquoi Julien penche-t-il finalement pour la location longue durée plutôt que l'achat ?",
          inlineAudio: {
            id: "tcf-co-aud-15",
            title: "Acheter ou louer un vélo électrique ?",
            context: "Deux amis comparent des options pour leurs trajets domicile-travail.",
            script:
              "Claire : Alors, tu l'as acheté ce vélo électrique d'occasion ? Julien : Finalement, je vais plutôt tester l'abonnement mensuel proposé par la métropole. L'achat d'occasion semblait moins cher au début, mais la batterie doit souvent être remplacée au bout de trois ans, et ça coûte une fortune. Avec la location, l'entretien et le remplacement de la batterie sont inclus, et je peux résilier si je déménage.",
            turns: [
              { speaker: "A", speakerName: "Claire", text: "Alors, tu l'as acheté ce vélo électrique d'occasion ?" },
              { speaker: "B", speakerName: "Julien", text: "Finalement, je vais plutôt tester l'abonnement mensuel proposé par la métropole. L'achat d'occasion semblait moins cher au début, mais la batterie doit souvent être remplacée au bout de trois ans, et ça coûte une fortune. Avec la location, l'entretien et le remplacement de la batterie sont inclus, et je peux résilier si je déménage." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 27
          },
          options: [
            "Parce que le vélo d'occasion qu'il visait a déjà été vendu.",
            "Parce que son employeur refuse de financer un vélo personnel.",
            "Parce que la location inclut l'entretien et évite les frais de batterie.",
            "Parce qu'il n'a pas de local sécurisé pour garer un vélo chez lui."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Julien craint le coût élevé du remplacement de batterie sur un modèle d'occasion et apprécie que la location couvre l'entretien tout en restant flexible."
        },
        {
          id: "tcf-co-16",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Économie · Organisation du travail",
          prompt: "Quelle nuance la chroniqueuse apporte-t-elle au succès apparent de la semaine de quatre jours ?",
          inlineAudio: {
            id: "tcf-co-aud-16",
            title: "Bilan de la semaine de quatre jours",
            context: "Chronique économique dans une matinale de radio nationale.",
            script:
              "Plus d'une centaine de PME françaises ont expérimenté la semaine de quatre jours sans baisse de salaire au cours des dix-huit derniers mois. Si les enquêtes internes font état d'un recul notable de l'absentéisme et d'une meilleure attractivité lors des recrutements, plusieurs ergonomes appellent à la prudence : lorsque le volume de travail reste identique mais compressé en trente-cinq heures sur quatre journées, l'intensification des rythmes accroît parfois la fatigue cognitive en fin de journée.",
            maxPlaysExam: 1,
            estimatedDurationSec: 32
          },
          options: [
            "Les entreprises participantes ont presque toutes dû réduire les salaires.",
            "Le dispositif a provoqué une hausse imprévue de l'absentéisme.",
            "Les salariés préfèrent majoritairement revenir au modèle classique de cinq jours.",
            "La concentration des horaires peut aggraver la fatigue si la charge n'est pas allégée."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "La chroniqueuse oppose les bénéfices constatés à la mise en garde des ergonomes : comprimer la même charge sur quatre jours peut accroître la fatigue cognitive."
        },
        {
          id: "tcf-co-17",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Urbanisme · Climat",
          prompt: "Selon l'urbaniste, quelle est la principale difficulté pour végétaliser les centres historiques ?",
          inlineAudio: {
            id: "tcf-co-aud-17",
            title: "Îlots de fraîcheur en centre ancien",
            context: "Interview d'une urbaniste sur l'adaptation des villes aux canicules.",
            script:
              "Animateur : Pourquoi ne plante-t-on pas davantage d'arbres dans les rues anciennes où la chaleur devient étouffante l'été ? Urbaniste : On imagine souvent que c'est une question de budget municipal, alors que l'obstacle majeur se trouve sous nos pieds. Dans les quartiers historiques, le sous-sol est saturé de réseaux d'eau, de gaz, de fibre optique et parfois de vestiges archéologiques, ce qui laisse très peu d'espace aux racines. Il faut donc combiner plantations ciblées, matériaux clairs et ombrières amovibles.",
            turns: [
              { speaker: "A", speakerName: "Animateur", text: "Pourquoi ne plante-t-on pas davantage d'arbres dans les rues anciennes où la chaleur devient étouffante l'été ?" },
              { speaker: "B", speakerName: "Urbaniste", text: "On imagine souvent que c'est une question de budget municipal, alors que l'obstacle majeur se trouve sous nos pieds. Dans les quartiers historiques, le sous-sol est saturé de réseaux d'eau, de gaz, de fibre optique et parfois de vestiges archéologiques, ce qui laisse très peu d'espace aux racines. Il faut donc combiner plantations ciblées, matériaux clairs et ombrières amovibles." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 34
          },
          options: [
            "L'encombrement du sous-sol qui empêche le développement des racines.",
            "L'opposition des commerçants qui craignent de perdre de la visibilité.",
            "Le manque de financements accordés par les municipalités.",
            "L'impossibilité d'entretenir les arbres pendant les périodes de sécheresse."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'urbaniste écarte l'idée reçue du budget et désigne la saturation du sous-sol (réseaux techniques et vestiges) comme l'obstacle majeur."
        },
        {
          id: "tcf-co-18",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Éducation · Évaluation universitaire",
          prompt: "Sur quel point les trois intervenants finissent-ils par s'accorder ?",
          inlineAudio: {
            id: "tcf-co-aud-18",
            title: "Évaluer à l'ère du numérique",
            context: "Discussion lors d'un séminaire pédagogique réunissant deux enseignants et une représentante étudiante.",
            script:
              "Professeur : Avec les examens à distance, on a multiplié les logiciels de surveillance, mais les étudiants se sentent traités comme des suspects. Représentante étudiante : Exactement, et ces outils pénalisent ceux qui ont une connexion instable. Directrice d'études : Je suis d'accord sur le constat. Plutôt que de renforcer le contrôle technique, notre priorité devrait être de concevoir des sujets d'analyse critique où la simple copie n'a aucun sens. Professeur : C'est effectivement la piste la plus viable à long terme. Représentante étudiante : Tout à fait, des études de cas orales ou écrites bien construites seraient bien plus justes.",
            turns: [
              { speaker: "A", speakerName: "Professeur", text: "Avec les examens à distance, on a multiplié les logiciels de surveillance, mais les étudiants se sentent traités comme des suspects." },
              { speaker: "B", speakerName: "Représentante étudiante", text: "Exactement, et ces outils pénalisent ceux qui ont une connexion instable." },
              { speaker: "C", speakerName: "Directrice d'études", text: "Je suis d'accord sur le constat. Plutôt que de renforcer le contrôle technique, notre priorité devrait être de concevoir des sujets d'analyse critique où la simple copie n'a aucun sens." },
              { speaker: "A", speakerName: "Professeur", text: "C'est effectivement la piste la plus viable à long terme." },
              { speaker: "B", speakerName: "Représentante étudiante", text: "Tout à fait, des études de cas orales ou écrites bien construites seraient bien plus justes." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 36
          },
          options: [
            "Supprimer définitivement toutes les évaluations écrites à l'université.",
            "Repenser le format des sujets pour privilégier l'analyse critique.",
            "Investir dans des logiciels de surveillance plus respectueux de la vie privée.",
            "Imposer un équipement informatique identique à tous les étudiants."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "La directrice d'études propose de concevoir des sujets d'analyse critique plutôt que de durcir la surveillance technique, proposition approuvée par le professeur et la représentante étudiante."
        },
        {
          id: "tcf-co-19",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Transports · Europe",
          prompt: "Quel frein limite encore le déploiement rapide des trains de nuit européens ?",
          inlineAudio: {
            id: "tcf-co-aud-19",
            title: "Le retour des trains de nuit",
            context: "Extrait d'un documentaire radio consacré au transport ferroviaire transfrontalier.",
            script:
              "Longtemps jugés obsolètes face aux compagnies aériennes à bas coût, les trains de nuit connaissent un regain d'intérêt remarquable, porté par la conscience écologique des voyageurs. Pourtant, malgré des taux de remplissage élevés sur les liaisons Paris-Vienne ou Paris-Berlin, l'extension du réseau progresse lentement : les opérateurs manquent cruellement de voitures-couchettes modernes, dont les délais de fabrication dépassent quatre ans, et les systèmes de billetterie restent mal harmonisés d'un pays à l'autre.",
            maxPlaysExam: 1,
            estimatedDurationSec: 33
          },
          options: [
            "Le désintérêt croissant des passagers pour les trajets nocturnes.",
            "L'interdiction de circuler la nuit sur la plupart des lignes européennes.",
            "La pénurie de matériel roulant adapté et l'absence de billetterie unifiée.",
            "Le refus des compagnies aériennes de partager les gares d'interconnexion."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le documentaire cite deux obstacles concrets : le manque de voitures-couchettes modernes (longs délais de fabrication) et le manque d'harmonisation des billetteries."
        },
        {
          id: "tcf-co-20",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Santé · Alimentation",
          prompt: "Que reproche le nutritionniste à certains produits présentés comme « sains » ?",
          inlineAudio: {
            id: "tcf-co-aud-20",
            title: "Pièges du marketing nutritionnel",
            context: "Entretien radiophonique avec un médecin nutritionniste.",
            script:
              "Journaliste : Les rayons regorgent désormais de barres protéinées ou de biscuits « sans sucres ajoutés ». Peut-on s'y fier les yeux fermés ? Nutritionniste : Justement non. Ces mentions créent ce qu'on appelle un effet de halo : le consommateur pense faire un choix irréprochable, alors que l'aliment reste souvent ultratransformé, bourré d'édulcorants, d'émulsifiants et de matières grasses raffinées pour compenser le goût. Un fruit frais et une poignée d'amandes restent bien plus satisfaisants sur le plan métabolique.",
            turns: [
              { speaker: "A", speakerName: "Journaliste", text: "Les rayons regorgent désormais de barres protéinées ou de biscuits « sans sucres ajoutés ». Peut-on s'y fier les yeux fermés ?" },
              { speaker: "B", speakerName: "Nutritionniste", text: "Justement non. Ces mentions créent ce qu'on appelle un effet de halo : le consommateur pense faire un choix irréprochable, alors que l'aliment reste souvent ultratransformé, bourré d'édulcorants, d'émulsifiants et de matières grasses raffinées pour compenser le goût. Un fruit frais et une poignée d'amandes restent bien plus satisfaisants sur le plan métabolique." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 33
          },
          options: [
            "Leur prix trop élevé pour les ménages modestes.",
            "Leur faible teneur en protéines par rapport aux recommandations.",
            "L'absence totale d'étiquetage obligatoire sur les emballages.",
            "Leur caractère ultratransformé dissimulé derrière des allégations rassurantes."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le nutritionniste dénonce « l'effet de halo » des mentions rassurantes qui masquent des additifs, édulcorants et procédés d'ultratransformation."
        },
        {
          id: "tcf-co-21",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Société · Habitat intergénérationnel",
          prompt: "Quelle condition garantit, d'après la chronique, la réussite d'une cohabitation intergénérationnelle ?",
          inlineAudio: {
            id: "tcf-co-aud-21",
            title: "Partager son toit entre générations",
            context: "Extrait d'un podcast de société sur le logement étudiant chez des seniors.",
            script:
              "Face à la tension locative dans les métropoles universitaires et à l'isolement d'une partie des personnes âgées, la cohabitation intergénérationnelle séduit de plus en plus. L'étudiant bénéficie d'une chambre à loyer modéré en échange d'une présence bienveillante. Toutefois, les associations qui encadrent ces binômes insistent sur un point décisif : au-delà de la bonne volonté initiale, une charte écrite détaillant les horaires, les visites et le degré de présence attendu évite que des malentendus tacites ne ternissent la relation.",
            maxPlaysExam: 1,
            estimatedDurationSec: 34
          },
          options: [
            "La rédaction préalable de règles claires définissant les attentes de chacun.",
            "L'obligation pour l'étudiant d'assurer des soins médicaux quotidiens.",
            "La gratuité complète du logement pendant toute la durée des études.",
            "Le fait que l'étudiant et le senior exercent dans le même domaine professionnel."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Les associations soulignent qu'une charte écrite précisant les règles pratiques (horaires, visites, présence) est décisive pour prévenir les malentendus."
        },
        {
          id: "tcf-co-22",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Langue · Sciences et société",
          prompt: "Quelle inquiétude le linguiste formule-t-il au sujet du « tout-anglais » dans la recherche ?",
          inlineAudio: {
            id: "tcf-co-aud-22",
            title: "Langues de la recherche scientifique",
            context: "Débat radiophonique entre une chercheuse en biologie et un sociolinguiste.",
            script:
              "Biologiste : Publier en anglais reste indispensable pour faire circuler rapidement nos résultats à l'échelle mondiale ; s'en priver serait s'isoler. Linguiste : Je ne conteste pas l'utilité d'une langue véhiculaire pour les échanges internationaux. Ce qui m'alarme davantage, c'est l'appauvrissement conceptuel qui survient lorsqu'une langue nationale cesse d'être travaillée pour nommer les découvertes contemporaines : à terme, la médiation vers le grand public s'étiole et le débat démocratique sur les sciences se coupe des citoyens.",
            turns: [
              { speaker: "A", speakerName: "Biologiste", text: "Publier en anglais reste indispensable pour faire circuler rapidement nos résultats à l'échelle mondiale ; s'en priver serait s'isoler." },
              { speaker: "B", speakerName: "Linguiste", text: "Je ne conteste pas l'utilité d'une langue véhiculaire pour les échanges internationaux. Ce qui m'alarme davantage, c'est l'appauvrissement conceptuel qui survient lorsqu'une langue nationale cesse d'être travaillée pour nommer les découvertes contemporaines : à terme, la médiation vers le grand public s'étiole et le débat démocratique sur les sciences se coupe des citoyens." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 36
          },
          options: [
            "Les chercheurs francophones maîtriseraient insuffisamment l'anglais technique.",
            "L'abandon du français scientifique fragiliserait le partage des savoirs avec les citoyens.",
            "Les revues anglophones refuseraient systématiquement les travaux européens.",
            "La traduction automatique rendrait inutile toute publication dans une langue véhiculaire."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le linguiste accepte le rôle véhiculaire de l'anglais, mais alerte sur l'appauvrissement terminologique en langue nationale, qui affaiblit la vulgarisation et le débat démocratique."
        },
        {
          id: "tcf-co-23",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Environnement · Psychologie sociale",
          prompt: "Comment la conférencière interprète-t-elle l'éco-anxiété observée chez de nombreux jeunes adultes ?",
          inlineAudio: {
            id: "tcf-co-aud-23",
            title: "De la solastalgie à l'engagement",
            context: "Extrait d'une conférence universitaire en psychologie environnementale.",
            script:
              "On réduit trop souvent la solastalgie — ce chagrin éprouvé face à la dégradation de son environnement familier — à une pathologie individuelle qu'il faudrait apaiser par la seule gestion du stress. Or nos enquêtes longitudinales montrent que, chez les jeunes adultes, cette lucidité douloureuse fonctionne fréquemment comme un levier de socialisation politique : loin de les figer dans l'impuissance, elle se résorbe dès lors qu'elle trouve des débouchés collectifs tangibles, qu'il s'agisse d'ateliers citoyens ou d'actions locales de restauration écologique.",
            maxPlaysExam: 1,
            estimatedDurationSec: 37
          },
          options: [
            "Comme un trouble clinique isolé qui nécessite avant tout un retrait médiatique.",
            "Comme une forme de résignation passive qui empêche tout engagement associatif.",
            "Comme une réaction lucide susceptible de se transformer en moteur d'action collective.",
            "Comme un phénomène artificiellement amplifié par les enquêtes universitaires."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Elle refuse la réduction à une simple pathologie individuelle et montre que cette lucidité peut nourrir une socialisation politique et un engagement collectif concret."
        },
        {
          id: "tcf-co-24",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Culture · Patrimoine",
          prompt: "Quelle position la conservatrice défend-elle concernant la restitution d'œuvres patrimoniales ?",
          inlineAudio: {
            id: "tcf-co-aud-24",
            title: "Musées et circulation du patrimoine",
            context: "Entretien culturel avec une conservatrice du patrimoine.",
            script:
              "Journaliste : Certains craignent que les restitutions ne finissent par vider les grands musées européens. Qu'en pensez-vous ? Conservatrice : Cette crainte repose sur une vision strictement cumulative du musée, héritée du XIXe siècle. Restituer des biens spoliés en contexte colonial ne signifie pas renoncer au dialogue universel ; bien au contraire, cela oblige les institutions à inventer des partenariats scientifiques équilibrés, fondés sur la recherche de provenance partagée, les prêts réciproques et la co-construction d'expositions.",
            turns: [
              { speaker: "A", speakerName: "Journaliste", text: "Certains craignent que les restitutions ne finissent par vider les grands musées européens. Qu'en pensez-vous ?" },
              { speaker: "B", speakerName: "Conservatrice", text: "Cette crainte repose sur une vision strictement cumulative du musée, héritée du XIXe siècle. Restituer des biens spoliés en contexte colonial ne signifie pas renoncer au dialogue universel ; bien au contraire, cela oblige les institutions à inventer des partenariats scientifiques équilibrés, fondés sur la recherche de provenance partagée, les prêts réciproques et la co-construction d'expositions." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 36
          },
          options: [
            "Elle estime qu'il faut conserver les œuvres en Europe par souci de sécurité.",
            "Elle considère que le débat ne concerne que les collections privées.",
            "Elle propose de remplacer les restitutions physiques par des copies numériques.",
            "Elle y voit l'occasion de renouveler la coopération scientifique entre musées."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "La conservatrice critique la logique purement cumulative et soutient que les restitutions favorisent des coopérations scientifiques équilibrées (provenance partagée, prêts réciproques)."
        },
        {
          id: "tcf-co-25",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Économie · Innovation technologique",
          prompt: "Comment l'économiste explique-t-il le décalage entre l'essor de l'IA générative et les statistiques de productivité ?",
          inlineAudio: {
            id: "tcf-co-aud-25",
            title: "Le paradoxe de la productivité",
            context: "Analyse diffusée dans une émission d'économie politique.",
            script:
              "À l'instar de l'électrification des usines au début du XXe siècle, l'intelligence artificielle générative ravive le célèbre paradoxe de Solow : on la voit partout, sauf encore dans les chiffres macroéconomiques de productivité. Ce décalage n'a rien d'un démenti technologique. Il tient au fait qu'intégrer un outil de rupture dans des organisations existantes exige une refonte lente des métiers, des chaînes de validation et des formations, pendant laquelle les gains individuels sont en partie absorbés par de nouvelles tâches de vérification.",
            maxPlaysExam: 1,
            estimatedDurationSec: 36
          },
          options: [
            "La réorganisation profonde des entreprises et les tâches de contrôle diffèrent les gains globaux.",
            "Les outils actuels n'apportent aucun gain mesurable à l'échelle individuelle.",
            "Les instituts statistiques refusent d'inclure le secteur numérique dans leurs calculs.",
            "L'IA générative a déjà dépassé le stade des effets macroéconomiques visibles."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'économiste compare l'IA à l'électrification : la transformation organisationnelle est lente et les nouvelles tâches de vérification absorbent temporairement une part des gains."
        },
        {
          id: "tcf-co-26",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Sociologie · Monde du travail",
          prompt: "Pourquoi le « droit à la déconnexion » peine-t-il, selon la sociologue, à produire tous ses effets ?",
          inlineAudio: {
            id: "tcf-co-aud-26",
            title: "Les limites du droit à la déconnexion",
            context: "Interview d'une sociologue du travail sur les usages numériques des cadres.",
            script:
              "Animateur : La loi reconnaît pourtant depuis plusieurs années un droit à la déconnexion. Pourquoi tant de cadres consultent-ils encore leurs courriels le dimanche soir ? Sociologue : Parce qu'une norme juridique ne suffit pas à défaire une culture implicite de l'urgence. Quand la réactivité permanente reste informellement valorisée lors des évaluations annuelles ou des promotions, l'abstention numérique devient coûteuse sur le plan symbolique : personne ne vous interdit de couper votre téléphone, mais tout le monde sait que répondre vite signale votre implication.",
            turns: [
              { speaker: "A", speakerName: "Animateur", text: "La loi reconnaît pourtant depuis plusieurs années un droit à la déconnexion. Pourquoi tant de cadres consultent-ils encore leurs courriels le dimanche soir ?" },
              { speaker: "B", speakerName: "Sociologue", text: "Parce qu'une norme juridique ne suffit pas à défaire une culture implicite de l'urgence. Quand la réactivité permanente reste informellement valorisée lors des évaluations annuelles ou des promotions, l'abstention numérique devient coûteuse sur le plan symbolique : personne ne vous interdit de couper votre téléphone, mais tout le monde sait que répondre vite signale votre implication." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 37
          },
          options: [
            "Parce que la législation française ne prévoit aucun cadre pour les cadres supérieurs.",
            "Parce que la disponibilité constante demeure tacitement récompensée dans les carrières.",
            "Parce que les outils de messagerie ne permettent pas de programmer l'envoi différé.",
            "Parce que les salariés ignorent majoritairement l'existence de ce droit."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "La sociologue montre que la loi se heurte à une norme informelle : la réactivité hors horaires reste valorisée comme preuve d'implication lors des évaluations et promotions."
        },
        {
          id: "tcf-co-27",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Philosophie · Histoire et mémoire",
          prompt: "Quelle distinction fondamentale l'historien établit-il face au propos de la philosophe ?",
          inlineAudio: {
            id: "tcf-co-aud-27",
            title: "Mémoire collective et travail historique",
            context: "Table ronde universitaire réunissant un modérateur, une philosophe et un historien.",
            script:
              "Modérateur : Peut-on confondre le devoir de mémoire et l'exigence de vérité historique ? Philosophe : La mémoire collective joue un rôle civique irremplaçable : elle donne une dignité narrative aux souffrances passées et fédère une communauté autour de valeurs partagées. Historien : Certes, mais c'est précisément là que réside la ligne de fracture épistémologique. La mémoire est sélective, affective, toujours sommée de servir les urgences du présent ; l'historiographie, au contraire, doit accepter de décevoir les attentes identitaires en soumettant le témoignage lui-même à la critique des archives, quitte à rouvrir ce que la commémoration préférait pacifier.",
            turns: [
              { speaker: "A", speakerName: "Modérateur", text: "Peut-on confondre le devoir de mémoire et l'exigence de vérité historique ?" },
              { speaker: "B", speakerName: "Philosophe", text: "La mémoire collective joue un rôle civique irremplaçable : elle donne une dignité narrative aux souffrances passées et fédère une communauté autour de valeurs partagées." },
              { speaker: "C", speakerName: "Historien", text: "Certes, mais c'est précisément là que réside la ligne de fracture épistémologique. La mémoire est sélective, affective, toujours sommée de servir les urgences du présent ; l'historiographie, au contraire, doit accepter de décevoir les attentes identitaires en soumettant le témoignage lui-même à la critique des archives, quitte à rouvrir ce que la commémoration préférait pacifier." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 44
          },
          options: [
            "L'histoire devrait renoncer à tout usage des témoignages oraux au profit des seules archives chiffrées.",
            "La mémoire collective est plus fiable que l'historiographie parce qu'elle préserve l'unité nationale.",
            "Alors que la mémoire répond à des besoins civiques et affectifs, l'histoire s'oblige à une distance critique potentiellement dérangeante.",
            "La philosophe et l'historien s'accordent pour subordonner la recherche historique aux cérémonies commémoratives."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "L'historien oppose le caractère sélectif, affectif et pacificateur de la mémoire à l'exigence critique de l'historiographie, qui confronte le témoignage aux archives au risque de contrarier les attentes identitaires."
        },
        {
          id: "tcf-co-28",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Littérature · Esthétique",
          prompt: "Que déplore subtilement l'essayiste lorsqu'il évoque la disparition du délai épistolaire ?",
          inlineAudio: {
            id: "tcf-co-aud-28",
            title: "Éloge du différé épistolaire",
            context: "Chronique littéraire dans une émission culturelle nocturne.",
            script:
              "On loue à l'envi l'abolition des distances par la messagerie instantanée, comme si toute latence n'était qu'un défaut technique à résorber. Or, dans la correspondance d'autrefois, l'intervalle entre l'envoi et la réponse ne constituait pas un vide stérile : c'était l'atelier secret où l'émotion brute décantait en pensée, où l'absence obligeait le scripteur à peser ses nuances pour un destinataire imaginé. En supprimant cet écart temporel, nous avons gagné en synchronisation ce que nous avons perdu en maturation intérieure et en hospitalité envers le silence.",
            maxPlaysExam: 1,
            estimatedDurationSec: 39
          },
          options: [
            "L'incapacité des écrivains contemporains à utiliser les réseaux sociaux avec ironie.",
            "La disparition progressive du papier au profit d'archives numériques trop fragiles.",
            "Le coût excessif des services postaux qui empêche la jeunesse d'écrire des lettres.",
            "La perte d'une lenteur féconde qui permettait l'élaboration nuancée de la pensée."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "L'essayiste montre que l'intervalle postal n'était pas un défaut mais un espace de décantation et de maturation intérieure ; l'instantanéité sacrifie cette élaboration à la simple synchronisation."
        },
        {
          id: "tcf-co-29",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Droit · Algorithmes publics",
          prompt: "Sur quel argument central le juriste fonde-t-il sa critique des algorithmes décisionnels publics ?",
          inlineAudio: {
            id: "tcf-co-aud-29",
            title: "Opacité algorithmique et État de droit",
            context: "Débat académique entre une ingénieure en science des données et un professeur de droit public.",
            script:
              "Ingénieure : Nos modèles d'aide à la décision administrative présentent un taux d'erreur inférieur à celui d'un traitement humain surchargé ; refuser leur déploiement reviendrait à sacrifier l'efficacité du service public. Juriste : Votre raisonnement confond la performance statistique agrégée avec la légitimité d'un acte individuel. Dans un État de droit, l'administré ne demande pas seulement que la décision soit probablement exacte ; il exige d'en connaître les motifs intelligibles afin de pouvoir la contester utilement devant un juge. Un système dont la pondération demeure opaque confisque de fait la voie de recours.",
            turns: [
              { speaker: "A", speakerName: "Ingénieure", text: "Nos modèles d'aide à la décision administrative présentent un taux d'erreur inférieur à celui d'un traitement humain surchargé ; refuser leur déploiement reviendrait à sacrifier l'efficacité du service public." },
              { speaker: "B", speakerName: "Juriste", text: "Votre raisonnement confond la performance statistique agrégée avec la légitimité d'un acte individuel. Dans un État de droit, l'administré ne demande pas seulement que la décision soit probablement exacte ; il exige d'en connaître les motifs intelligibles afin de pouvoir la contester utilement devant un juge. Un système dont la pondération demeure opaque confisque de fait la voie de recours." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 42
          },
          options: [
            "L'efficacité probabiliste ne saurait remplacer la motivation compréhensible nécessaire au recours juridique.",
            "Les algorithmes commettraient statistiquement plus d'erreurs que les fonctionnaires.",
            "L'administration devrait déléguer entièrement le contrôle des algorithmes aux entreprises privées.",
            "Les juges ne disposent pas du pouvoir légal d'annuler une décision automatisée."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le juriste distingue performance statistique et légitimité individuelle : sans motivation intelligible de la décision, le citoyen ne peut exercer effectivement son droit au recours."
        }
      ]
    },
    {
      id: "tcf-struct",
      title: "Maîtrise des structures de la langue",
      shortTitle: "2. Structures (18)",
      skill: "structure",
      durationMinutes: 15,
      pointsTotal: 18,
      instructions:
        "Cette épreuve évalue votre maîtrise de la grammaire et du lexique français en contexte, du niveau A1 au niveau C2. Pour chaque phrase, sélectionnez l'unique proposition qui la complète correctement.",
      allowBacktrackInExamMode: true,
      items: [
        {
          id: "tcf-struct-1",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Prépositions géographiques",
          prompt: "Nous partons en vacances ___ Portugal la semaine prochaine.",
          options: ["au", "en", "à", "aux"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Devant un nom de pays masculin singulier commençant par une consonne (le Portugal), on utilise la préposition contractée « au »."
        },
        {
          id: "tcf-struct-2",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Déterminants possessifs",
          prompt: "Je vous présente Claire : c'est ___ amie d'enfance.",
          options: ["ma", "mon", "mes", "mien"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Pour des raisons d'euphonie, on emploie « mon » (et non « ma ») devant un nom féminin singulier commençant par une voyelle ou un h muet (« mon amie »)."
        },
        {
          id: "tcf-struct-3",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Passé composé · Auxiliaire être",
          prompt: "Hier soir, mes parents ___ rentrés très tard du théâtre.",
          options: ["ont", "vont", "sont", "font"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Employé sans complément d'objet direct, le verbe « rentrer » se conjugue avec l'auxiliaire « être » au passé composé (« ils sont rentrés »)."
        },
        {
          id: "tcf-struct-4",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Pronoms personnels COI",
          prompt: "J'ai croisé Claire et Paul ce matin ; je ___ ai rendu les clés de l'appartement.",
          options: ["les", "lui", "leurs", "leur"],
          correctIndex: 3,
          points: 1,
          explanation:
            "On dit « rendre quelque chose à quelqu'un ». Le pronom complément d'objet indirect pluriel est « leur », toujours invariable (sans « s »)."
        },
        {
          id: "tcf-struct-5",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Comparatif · Adverbe",
          prompt: "Depuis qu'il suit des cours du soir, il parle beaucoup ___ français.",
          options: ["mieux", "meilleur", "plus bon", "bien"],
          correctIndex: 0,
          points: 1,
          explanation:
            "« Mieux » est le comparatif de l'adverbe « bien » et modifie le verbe « parler », tandis que « meilleur » est un adjectif qui qualifie un nom."
        },
        {
          id: "tcf-struct-6",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Pronoms relatifs simples",
          prompt: "C'est la petite librairie ___ j'ai trouvé ce dictionnaire ancien.",
          options: ["qui", "où", "que", "dont"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le pronom relatif « où » remplace un complément circonstanciel de lieu (« j'ai trouvé ce dictionnaire dans cette librairie »)."
        },
        {
          id: "tcf-struct-7",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Pronom relatif dont",
          prompt: "Voici le projet solidaire ___ notre association est particulièrement fière.",
          options: ["que", "auquel", "dont", "où"],
          correctIndex: 2,
          points: 1,
          explanation:
            "La construction « être fier de quelque chose » appelle le pronom relatif « dont », qui remplace un complément introduit par « de »."
        },
        {
          id: "tcf-struct-8",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Subjonctif présent",
          prompt: "Il est indispensable que vous ___ votre dossier d'inscription avant vendredi.",
          options: ["complétez", "avez complété", "compléterez", "complétiez"],
          correctIndex: 3,
          points: 1,
          explanation:
            "La tournure impersonnelle de nécessité « il est indispensable que » exige le subjonctif présent (« que vous complétiez »)."
        },
        {
          id: "tcf-struct-9",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Hypothèse · Conditionnel",
          prompt: "Si nous disposions d'un budget plus élevé, nous ___ de nouveaux laboratoires dès la rentrée prochaine.",
          options: ["équiperions", "équipions", "équiperons", "aurions équipé"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Une hypothèse sur le présent ou le futur construite avec « si » + imparfait entraîne le conditionnel présent (« nous équiperions ») dans la proposition principale."
        },
        {
          id: "tcf-struct-10",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Double pronominalisation",
          prompt: "— Les candidats ont-ils reçu la brochure explicative ? — Oui, le secrétariat ___ a déjà envoyée par courriel.",
          options: ["leur la", "la leur", "les leur", "la lui"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le pronom COD de 3e personne (« la », remplaçant « la brochure ») se place toujours avant le pronom COI (« leur », remplaçant « aux candidats »)."
        },
        {
          id: "tcf-struct-11",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Accord du participe passé pronominal",
          prompt: "Malgré leurs divergences initiales, les deux directrices se sont ___ longuement avant de signer l'accord.",
          options: ["parlées", "parlée", "parlé", "parlés"],
          correctIndex: 2,
          points: 1,
          explanation:
            "On parle « à quelqu'un » : le pronom réfléchi « se » est complément d'objet indirect. Le participe passé de « se parler » reste donc toujours invariable."
        },
        {
          id: "tcf-struct-12",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Subjonctif passé",
          prompt: "Je regrette vivement que vous ___ pas assister à la conférence d'hier soir.",
          options: ["n'avez pu", "ne puissiez", "n'auriez pu", "n'ayez pu"],
          correctIndex: 3,
          points: 1,
          explanation:
            "Après un verbe de sentiment (« regretter que »), on emploie le subjonctif ; l'action étant achevée (« hier soir »), le subjonctif passé (« ayez pu ») s'impose."
        },
        {
          id: "tcf-struct-13",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Pronoms relatifs composés",
          prompt: "Ce sont des contraintes budgétaires ___ la municipalité devra impérativement faire face.",
          options: ["auxquelles", "desquelles", "dont", "pour lesquelles"],
          correctIndex: 0,
          points: 1,
          explanation:
            "On dit « faire face à quelque chose ». L'antécédent « contraintes » étant féminin pluriel, le pronom relatif composé requis est « auxquelles »."
        },
        {
          id: "tcf-struct-14",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Concession · Mode verbal",
          prompt: "___ ce rapport soit particulièrement critique, le conseil d'administration en a approuvé les recommandations.",
          options: ["Malgré", "Bien que", "Alors que", "Pourtant"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Seule la conjonction « bien que » introduit une proposition subordonnée concessive au subjonctif (« soit »). « Malgré » est suivi d'un nom, « alors que » de l'indicatif et « pourtant » est un adverbe."
        },
        {
          id: "tcf-struct-15",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Inversion complexe du sujet",
          prompt: "À peine le rapport ___ que la presse en a révélé les principales conclusions.",
          options: ["a été remis", "sera-t-il remis", "a-t-il été remis", "avait été remis"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Placée en tête de phrase, la locution « à peine » entraîne obligatoirement l'inversion du sujet (« le rapport a-t-il été remis »), avec un temps concordant avec le passé composé « a révélé »."
        },
        {
          id: "tcf-struct-16",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Participe passé de faire + infinitif",
          prompt: "Les études de faisabilité que le ministère a ___ réaliser confirment la viabilité du tracé.",
          options: ["faits", "faite", "faites", "fait"],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le participe passé du verbe « faire » suivi immédiatement d'un infinitif est toujours invariable, même lorsque le complément d'objet direct féminin pluriel (« les études ») est placé avant."
        },
        {
          id: "tcf-struct-17",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Concession soutenue · Quelque... que",
          prompt: "___ convaincants que puissent paraître ces arguments, ils ne sauraient suppléer l'absence de preuves empiriques.",
          options: ["Quelque", "Quels que", "Quelques", "Quelles que"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Devant un adjectif qualificatif seul (« convaincants »), « quelque » est un adverbe signifiant « si » et demeure strictement invariable : « Quelque convaincants que... »."
        },
        {
          id: "tcf-struct-18",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Ne explétif · Subjonctif soutenu",
          prompt: "Il s'en est fallu de peu que la commission ne ___ sa décision initiale à la lumière du rapport complémentaire.",
          options: [
            "remet en cause",
            "remette en cause",
            "remettrait en cause",
            "remettra en cause"
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "La tournure soutenue « il s'en faut de peu que » s'accompagne d'un « ne » explétif et gouverne obligatoirement le subjonctif (« ne remette en cause »)."
        }
      ]
    },
    {
      id: "tcf-ce",
      title: "Compréhension écrite",
      shortTitle: "3. Écrit (29)",
      skill: "reading",
      durationMinutes: 45,
      pointsTotal: 29,
      instructions:
        "Lisez attentivement chacun des 29 documents présentés par ordre de difficulté croissante (de A1 à C2), puis choisissez l'unique réponse exacte parmi les quatre propositions.",
      allowBacktrackInExamMode: true,
      items: [
        {
          id: "tcf-ce-1",
          type: "mcq",
          level: "A1",
          skill: "reading",
          topicTag: "Vie pratique · Affiche",
          contextText:
            "BOULANGERIE DU MARCHÉ\nChers clients, notre boutique sera fermée pour congés annuels du lundi 4 août au dimanche 17 août inclus. Réouverture lundi 18 août dès 6 h 30. Bel été à tous !",
          prompt: "Quand la boulangerie rouvrira-t-elle ?",
          options: [
            "Le lundi 4 août.",
            "Le dimanche 17 août.",
            "Le lundi 18 août.",
            "Le mardi 19 août."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "L'affiche précise une fermeture jusqu'au dimanche 17 août inclus et une réouverture le lundi 18 août dès 6 h 30."
        },
        {
          id: "tcf-ce-2",
          type: "mcq",
          level: "A1",
          skill: "reading",
          topicTag: "Relations sociales · SMS",
          contextText:
            "Salut Mehdi ! J'organise un pique-nique samedi à 12 h 30 au parc de la Tête d'Or pour mon anniversaire. J'apporte les sandwichs et le gâteau. Est-ce que tu peux apporter des jus de fruits ? Réponds-moi vite ! — Camille",
          prompt: "Que demande Camille à Mehdi ?",
          options: [
            "D'acheter un gâteau d'anniversaire.",
            "D'apporter des jus de fruits.",
            "De préparer les sandwichs.",
            "De réserver une table au restaurant."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Camille s'occupe des sandwichs et du gâteau, et demande à Mehdi d'apporter des jus de fruits."
        },
        {
          id: "tcf-ce-3",
          type: "mcq",
          level: "A1",
          skill: "reading",
          topicTag: "Sport · Consigne",
          contextText:
            "PISCINE MUNICIPALE — RÈGLEMENT\nDouche savonnée obligatoire avant l'entrée dans le bassin. Le port du bonnet de bain est exigé pour tous les nageurs. Les shorts de bain larges ne sont pas autorisés.",
          prompt: "Quelle règle doivent respecter tous les nageurs ?",
          options: [
            "Porter un short de bain large.",
            "Apporter leur propre savon biologique.",
            "Réserver un couloir de nage à l'avance.",
            "Porter un bonnet de bain."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le panneau stipule clairement que « le port du bonnet de bain est exigé pour tous les nageurs »."
        },
        {
          id: "tcf-ce-4",
          type: "mcq",
          level: "A1",
          skill: "reading",
          topicTag: "Commerces · Horaires",
          contextText:
            "LIBRAIRIE LES FEUILLES VOLANTES\nDu mardi au samedi : 9 h 30 – 19 h 00 sans interruption.\nDimanche : 10 h 00 – 13 h 00.\nFermée le lundi toute la journée.",
          prompt: "Quel jour est-il impossible d'aller à la librairie ?",
          options: [
            "Le lundi.",
            "Le mardi.",
            "Le samedi.",
            "Le dimanche."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "La librairie est ouverte du mardi au dimanche matin, et fermée toute la journée le lundi."
        },
        {
          id: "tcf-ce-5",
          type: "mcq",
          level: "A2",
          skill: "reading",
          topicTag: "Études · Courriel",
          contextText:
            "Objet : Changement de salle — Cours de français B1\nBonjour à toutes et à tous,\nEn raison d'un examen organisé dans le bâtiment A, notre cours de mercredi matin aura lieu exceptionnellement en salle C204, au deuxième étage du bâtiment C. L'horaire reste inchangé (9 h 00 – 11 h 00). Merci de prévenir vos camarades.\nCordialement, Claire Bernard",
          prompt: "Qu'est-ce qui change pour le cours de mercredi ?",
          options: [
            "L'horaire du début du cours.",
            "Le lieu où se déroule la séance.",
            "Le nom de l'enseignante.",
            "La date de l'examen final."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "L'horaire reste inchangé (9 h – 11 h), mais le cours est déplacé en salle C204 du bâtiment C."
        },
        {
          id: "tcf-ce-6",
          type: "mcq",
          level: "A2",
          skill: "reading",
          topicTag: "Vie citoyenne · Services",
          contextText:
            "DÉCHÈTERIE INTERCOMMUNALE\nL'accès est gratuit pour tous les habitants de la commune sur présentation de la carte d'accès (ou d'un justificatif de domicile de moins de trois mois lors de votre première visite). Les déchets verts, le carton, le verre et les appareils électriques usagés sont acceptés.",
          prompt: "Que faut-il montrer lors de sa première visite pour entrer gratuitement ?",
          options: [
            "Une facture d'achat des appareils usagés.",
            "Un permis de conduire en cours de validité.",
            "Un justificatif de domicile récent.",
            "Un ticket délivré par la mairie chaque semaine."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Pour la première visite (sans carte d'accès), il suffit de présenter un justificatif de domicile de moins de trois mois."
        },
        {
          id: "tcf-ce-7",
          type: "mcq",
          level: "A2",
          skill: "reading",
          topicTag: "Logement · Petite annonce",
          contextText:
            "COLOCATION ÉTUDIANTE — GRENOBLE CENTRE\nChambre meublée de 14 m² libre au 1er septembre dans un appartement lumineux partagé avec deux étudiantes en master. À 5 minutes du tram B. Loyer : 430 € par mois, eau, chauffage et connexion fibre inclus (seule l'électricité est partagée chaque trimestre).",
          prompt: "Quelle dépense n'est pas comprise dans le loyer mensuel de 430 € ?",
          options: [
            "Le chauffage de l'appartement.",
            "La consommation d'eau.",
            "L'abonnement Internet par fibre.",
            "La facture d'électricité."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "L'annonce indique que l'eau, le chauffage et la fibre sont inclus, tandis que « seule l'électricité est partagée chaque trimestre »."
        },
        {
          id: "tcf-ce-8",
          type: "mcq",
          level: "A2",
          skill: "reading",
          topicTag: "Culture · Billetterie",
          contextText:
            "FESTIVAL DES MUSIQUES DU MONDE — SALLE DE L'ATELIER\nConcert d'ouverture le vendredi 24 octobre à 20 h 30. Tarif plein : 22 €. Tarif réduit (moins de 26 ans, demandeurs d'emploi) : 14 €. Attention : les réservations effectuées en ligne avant le 10 octobre bénéficient d'une remise supplémentaire de 3 € sur tous les tarifs.",
          prompt: "Combien paiera une étudiante de 21 ans qui réserve son billet en ligne le 5 octobre ?",
          options: [
            "11 €.",
            "14 €.",
            "19 €.",
            "22 €."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Ayant moins de 26 ans, elle accède au tarif réduit de 14 €, diminué de 3 € grâce à la réservation en ligne avant le 10 octobre, soit 11 €."
        },
        {
          id: "tcf-ce-9",
          type: "mcq",
          level: "A2",
          skill: "reading",
          topicTag: "Santé · Information",
          contextText:
            "MAISON DE SANTÉ DES LILAS\nÀ partir du 1er novembre, la prise de rendez-vous s'effectue prioritairement sur notre plateforme en ligne. Pour les personnes ne disposant pas d'Internet, le secrétariat reste joignable par téléphone de 8 h 30 à 12 h. Chaque matin, six créneaux sont réservés aux urgences du jour.",
          prompt: "Comment les patients sans connexion Internet peuvent-ils obtenir un rendez-vous ?",
          options: [
            "En se présentant sans rendez-vous l'après-midi.",
            "En appelant le secrétariat en matinée.",
            "En envoyant un courrier postal une semaine avant.",
            "Ils doivent obligatoirement se rendre à l'hôpital."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le texte précise que le secrétariat téléphonique reste accessible de 8 h 30 à 12 h pour les personnes ne disposant pas d'Internet."
        },
        {
          id: "tcf-ce-10",
          type: "mcq",
          level: "B1",
          skill: "reading",
          topicTag: "Transports · Avis de perturbation",
          contextText:
            "AVIS AUX VOYAGEURS — RER LIGNE C\nDans le cadre des travaux de modernisation de la signalisation, la circulation des trains de la ligne C sera totalement interrompue entre Paris-Austerlitz et Juvisy les samedis et dimanches du 8 au 23 novembre inclus. Un service de bus de substitution circulera toutes les 10 minutes entre les gares concernées, avec un temps de trajet rallongé d'environ 25 minutes. Vos titres de transport habituels restent valables à bord des navettes. La reprise normale du trafic s'effectuera chaque lundi dès le premier train.",
          prompt: "Que doivent savoir les usagers qui voyagent sur ce tronçon de la ligne C le week-end du 15 novembre ?",
          options: [
            "Ils devront acheter un billet spécial pour monter dans les bus de substitution.",
            "Le trafic ferroviaire sera assuré à fréquence réduite entre Austerlitz et Juvisy.",
            "Des bus de remplacement gratuits sur présentation du titre habituel allongeront leur trajet.",
            "L'interruption se prolongera également tous les lundis matin jusqu'à midi."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "La circulation ferroviaire est totalement interrompue le week-end ; des navettes acceptant les titres habituels circulent toutes les 10 minutes mais rallongent le trajet d'environ 25 minutes."
        },
        {
          id: "tcf-ce-11",
          type: "mcq",
          level: "B1",
          skill: "reading",
          topicTag: "Université · Scolarité",
          contextText:
            "SERVICE DE LA SCOLARITÉ — RAPPEL IMPORTANT\nLes étudiants admis en première année de licence doivent finaliser leur inscription administrative en ligne avant le 18 juillet. Préalablement à toute démarche sur le portail universitaire, vous devez vous acquitter de la Contribution de Vie Étudiante et de Campus (CVEC) sur le site du CROUS et télécharger votre attestation. Les étudiants boursiers sont exonérés du paiement, mais restent tenus de générer cette attestation pour valider leur dossier.",
          prompt: "Quelle obligation concerne également les étudiants boursiers ?",
          options: [
            "Télécharger malgré tout leur attestation CVEC pour finaliser l'inscription.",
            "Se présenter en personne au service de la scolarité.",
            "Payer la moitié du montant de la CVEC avant le 18 juillet.",
            "Attendre le mois de septembre pour s'inscrire sur le portail."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Bien qu'exonérés du paiement de la CVEC, les étudiants boursiers « restent tenus de générer cette attestation pour valider leur dossier »."
        },
        {
          id: "tcf-ce-12",
          type: "mcq",
          level: "B1",
          skill: "reading",
          topicTag: "Environnement · Consommation",
          contextText:
            "Après une phase pilote menée dans vingt supermarchés de l'Ouest, la consigne pour réemploi des bouteilles en verre s'étend désormais à quatre régions françaises. Le principe est simple : le consommateur verse vingt centimes supplémentaires à l'achat, puis récupère cette somme en rapportant la bouteille vide dans une borne de collecte. Contrairement au recyclage classique qui impose de fondre le verre à très haute température, le lavage et la réutilisation d'une bouteille permettent d'économiser près de 75 % d'énergie.",
          prompt: "Quel avantage écologique majeur la consigne pour réemploi présente-t-elle par rapport au recyclage traditionnel ?",
          options: [
            "Elle supprime totalement le besoin de transporter les bouteilles.",
            "Elle rend les boissons moins chères dès le passage en caisse.",
            "Elle permet de fabriquer des emballages en plastique plus légers.",
            "Elle réduit fortement la consommation d'énergie en évitant la refonte du verre."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le texte souligne que le lavage et la réutilisation évitent de fondre le verre à haute température et économisent près de 75 % d'énergie."
        },
        {
          id: "tcf-ce-13",
          type: "mcq",
          level: "B1",
          skill: "reading",
          topicTag: "Travail · Note interne",
          contextText:
            "NOTE DE LA DIRECTION DES RESSOURCES HUMAINES\nL'accord d'entreprise relatif au travail hybride est reconduit pour deux ans. Les salariés disposant de six mois d'ancienneté peuvent télétravailler jusqu'à deux jours par semaine, sous réserve de maintenir une présence minimale de trois jours sur site et d'assister en présentiel à la réunion d'équipe du mardi matin. Les jours de télétravail ne sont pas reportables d'une semaine sur l'autre.",
          prompt: "Quelle condition s'applique aux salariés souhaitant télétravailler ?",
          options: [
            "Cumuler leurs jours de télétravail sur la fin du mois.",
            "Avoir au moins six mois d'ancienneté et être présents le mardi matin.",
            "Travailler exclusivement à distance trois jours par semaine.",
            "Obtenir une autorisation écrite de la direction chaque matin."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "L'accord exige six mois d'ancienneté, trois jours minimum sur site (donc deux jours max de télétravail non reportables) et la présence à la réunion du mardi matin."
        },
        {
          id: "tcf-ce-14",
          type: "mcq",
          level: "B1",
          skill: "reading",
          topicTag: "Numérique · Prévention",
          contextText:
            "ALERTE AUX CONSOMMATEURS\nDepuis quelques semaines, de nombreux usagers reçoivent des SMS prétendant qu'un colis est bloqué en entrepôt faute de frais d'affranchissement de 1,99 €. En cliquant sur le lien joint, la victime est dirigée vers un faux site imitant parfaitement celui du transporteur afin de lui dérober ses coordonnées bancaires. Rappelons qu'aucun opérateur postal ne réclame de règlement par SMS : en cas de doute, saisissez vous-même l'adresse officielle du transporteur dans votre navigateur.",
          prompt: "Quel réflexe l'avis conseille-t-il en cas de doute sur un SMS de livraison ?",
          options: [
            "Accéder manuellement au site officiel du transporteur sans cliquer sur le lien.",
            "Régler la somme modique de 1,99 € par carte prépayée.",
            "Répondre au message en demandant le numéro du colis.",
            "Transférer immédiatement le lien à ses proches pour les prévenir."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'avis recommande de ne pas cliquer sur le lien suspect et de saisir soi-même l'adresse officielle du transporteur dans son navigateur."
        },
        {
          id: "tcf-ce-15",
          type: "mcq",
          level: "B1",
          skill: "reading",
          topicTag: "Culture · Solidarité",
          contextText:
            "THÉÂTRE DE LA PASSERELLE — LA « PLACE SUSPENDUE »\nInspirée de la tradition napolitaine du café suspendu, notre saison inaugure la « place suspendue ». Lors de l'achat de votre billet, vous pouvez ajouter une participation libre ou offrir une place complète qui sera mise à disposition, de manière anonyme, d'associations partenaires œuvrant auprès de publics éloignés de la culture. Pour chaque place offerte par un spectateur, le théâtre s'engage à en financer une seconde.",
          prompt: "Comment le théâtre participe-t-il lui-même au dispositif de la « place suspendue » ?",
          options: [
            "Il offre une réduction de 50 % aux spectateurs qui donnent.",
            "Il publie le nom des donateurs dans le programme de la salle.",
            "Il double chaque billet offert en finançant une place supplémentaire.",
            "Il réserve exclusivement les représentations du dimanche aux associations."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "La dernière phrase indique : « Pour chaque place offerte par un spectateur, le théâtre s'engage à en financer une seconde. »"
        },
        {
          id: "tcf-ce-16",
          type: "mcq",
          level: "B2",
          skill: "reading",
          topicTag: "Économie · Consommation durable",
          contextText:
            "Lancé pour lutter contre l'obsolescence prématurée, l'indice de réparabilité a incontestablement sensibilisé les acheteurs d'appareils électroniques. Néanmoins, les associations de consommateurs soulignent que la transparence sur le démontage ne suffit pas : tant que le prix d'une pièce détachée et de la main-d'œuvre avoisine celui d'un appareil neuf d'entrée de gamme, le réflexe du remplacement l'emporte. Le futur indice de durabilité, complété par le bonus réparation financé par les fabricants, vise précisément à corriger cet arbitrage économique défavorable.",
          prompt: "Pourquoi l'indice de réparabilité seul n'a-t-il pas suffi à généraliser la réparation des appareils ?",
          options: [
            "Parce que les consommateurs ignorent l'existence de cet affichage en magasin.",
            "Parce que les appareils récents ne tombent pratiquement plus en panne.",
            "Parce que les fabricants refusent légalement de vendre des pièces détachées en Europe.",
            "Parce que le coût de la réparation reste souvent trop proche de celui d'un produit neuf."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le texte montre que l'obstacle principal est économique : lorsque réparation et pièce détachée coûtent presque autant qu'un appareil neuf, l'acheteur privilégie le remplacement."
        },
        {
          id: "tcf-ce-17",
          type: "mcq",
          level: "B2",
          skill: "reading",
          topicTag: "Urbanisme · Architecture",
          contextText:
            "Avec la généralisation du télétravail, des millions de mètres carrés de bureaux demeurent vacants en périphérie des grandes métropoles, tandis que la pénurie de logements étudiants s'aggrave. Transformer ces immeubles tertiaires en résidences semble séduisant sur le papier, mais se heurte à des contraintes structurelles lourdes : plateaux trop profonds privés de lumière naturelle au centre, façades vitrées non ouvrantes et gaines techniques inadaptées aux sanitaires individuels. Malgré ces surcoûts, plusieurs opérations réussies montrent que la réhabilitation évite l'empreinte carbone considérable d'une démolition-reconstruction.",
          prompt: "Quelle conclusion nuancée l'auteur tire-t-il de la transformation de bureaux en logements ?",
          options: [
            "Malgré des défis architecturaux et financiers réels, son bilan carbone plaide en sa faveur.",
            "Elle coûte moins cher et va plus vite que la construction neuve classique.",
            "L'opération est techniquement impossible en raison de la profondeur des immeubles.",
            "Elle devrait être abandonnée au profit de la démolition systématique des tours vacantes."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'auteur détaille les contraintes structurelles et surcoûts, mais conclut que la réhabilitation reste pertinente grâce à son empreinte carbone bien moindre que la démolition-reconstruction."
        },
        {
          id: "tcf-ce-18",
          type: "mcq",
          level: "B2",
          skill: "reading",
          topicTag: "Sciences · Biodiversité",
          contextText:
            "On associe spontanément la pollinisation aux abeilles diurnes, en oubliant le rôle capital des papillons de nuit et d'autres insectes crépusculaires. Or une étude menée durant trois ans sur des prairies périurbaines révèle que l'éclairage public nocturne réduit de plus de 60 % le nombre de visites florales de nuit — un déficit que l'activité des pollinisateurs de jour ne parvient pas à compenser. Remplacer les lampadaires halogènes par des LED blanches très intenses aggrave d'ailleurs le phénomène, alors que l'extinction en cœur de nuit ou des spectres lumineux ambrés orientés vers le sol limitent nettement les perturbations.",
          prompt: "Quel résultat préoccupant l'étude met-elle en évidence ?",
          options: [
            "Les abeilles diurnes compensent entièrement la baisse d'activité des insectes nocturnes.",
            "L'éclairage nocturne nuit durablement à la pollinisation, même à l'échelle de toute la journée.",
            "Le passage aux LED blanches intenses protège mieux les papillons de nuit que les halogènes.",
            "Les prairies périurbaines ne comptent presque plus aucune plante nécessitant une pollinisation."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "La chute de plus de 60 % des visites nocturnes n'est pas compensée par les pollinisateurs diurnes ; de plus, les LED blanches intenses aggravent la perturbation."
        },
        {
          id: "tcf-ce-19",
          type: "mcq",
          level: "B2",
          skill: "reading",
          topicTag: "Enseignement supérieur · Orientation",
          contextText:
            "Droit-économie, histoire-sciences politiques ou mathématiques-informatique : les doubles licences sélectives attirent chaque année un nombre record de candidats sur Parcoursup. Si ces cursus offrent indéniablement une polyvalence appréciée des recruteurs et facilitent l'accès aux masters exigeants, les conseillers d'orientation rappellent qu'ils représentent entre trente-cinq et quarante heures de cours hebdomadaires, sans compter le travail personnel. Certains étudiants s'y engagent davantage par crainte de se fermer des portes que par réel attrait pour les deux disciplines, ce qui explique un taux d'abandon non négligeable dès la fin du premier semestre.",
          prompt: "Quelle mise en garde les conseillers d'orientation formulent-ils au sujet des doubles licences ?",
          options: [
            "Elles ne sont pas reconnues par les responsables de masters universitaires.",
            "Elles comportent moins d'heures de cours qu'une licence simple mais davantage d'examens.",
            "Choisir cette voie par simple indécision expose à une charge de travail difficile à soutenir.",
            "Elles ferment l'accès aux métiers spécialisés au profit des seuls postes administratifs."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Les conseillers pointent une charge hebdomadaire lourde et soulignent que l'inscription motivée par la seule peur de choisir conduit souvent à des abandons rapides."
        },
        {
          id: "tcf-ce-20",
          type: "mcq",
          level: "B2",
          skill: "reading",
          topicTag: "Économie · Mode",
          contextText:
            "Longtemps regardées avec méfiance par les grandes maisons de luxe, qui craignaient une dilution de leur image d'exclusivité, les plateformes de revente de seconde main ont profondément transformé le secteur. Plutôt que de subir un marché parallèle qui leur échappait totalement, plusieurs maisons choisissent désormais d'intégrer directement la reprise et la revente certifiée dans leur propre circuit. Elles y voient un double bénéfice : capter une clientèle plus jeune et sensible aux enjeux environnementaux, tout en gardant la maîtrise de l'authentification et de la valeur résiduelle de leurs créations.",
          prompt: "Pourquoi certaines maisons de luxe investissent-elles finalement le marché de la seconde main ?",
          options: [
            "Parce que la vente d'articles neufs a chuté de moitié au cours des cinq dernières années.",
            "Afin de fermer définitivement leurs boutiques physiques traditionnelles.",
            "Parce qu'une directive européenne leur interdit de vendre uniquement des pièces neuves.",
            "Pour contrôler l'authenticité de leurs produits et séduire de nouveaux clients plus jeunes."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "L'article mentionne explicitement ce double objectif : attirer une clientèle plus jeune sensible à l'écologie et garder le contrôle sur l'authentification et la valeur résiduelle."
        },
        {
          id: "tcf-ce-21",
          type: "mcq",
          level: "B2",
          skill: "reading",
          topicTag: "Critique culturelle · Littérature",
          contextText:
            "Dans son dernier récit consacré à la fermeture d'une filature vosgienne, Hélène Vasseur évite avec une justesse remarquable l'écueil du misérabilisme. Par une prose sobre, nourrie d'archives ouvrières et de silences éloquents, elle restitue la dignité quotidienne de celles qui ont fait vivre l'atelier pendant quarante ans. On regrettera seulement que le dernier chapitre, où l'autrice tente de relier cette histoire singulière aux bouleversements géopolitiques du textile mondial, adopte soudain le ton didactique d'un rapport économique, rompant l'émotion patiemment construite jusque-là.",
          prompt: "Quelle réserve le critique émet-il sur le livre d'Hélène Vasseur ?",
          options: [
            "La conclusion, trop explicative et théorique, brise la retenue sensible du reste du récit.",
            "Le livre manque de documentation historique et d'archives authentiques.",
            "L'autrice adopte un regard excessivement dramatique et misérabiliste sur les ouvrières.",
            "Le style d'ensemble est jugé trop familier pour un sujet économique sérieux."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le critique loue la sobriété et l'émotion du récit, mais reproche au dernier chapitre son ton didactique « de rapport économique » qui rompt l'équilibre initial."
        },
        {
          id: "tcf-ce-22",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Numérique · Culture et algorithmes",
          contextText:
            "Les plateformes culturelles promettent de libérer l'usager de la surcharge d'offre grâce à des moteurs de recommandation toujours plus fins. Pourtant, cette personnalisation incessante repose sur un paradoxe fécond en illusions : en déduisant nos désirs futurs de nos traces passées, l'algorithme réduit l'horizon de la découverte à une variation infinitésimale du déjà-aimé. Ce qui s'étiole alors, c'est la sérendipité — cette rencontre fortuite, parfois déconcertante, qui survient en flânant dans les rayons d'une bibliothèque ou en écoutant une radio généraliste. Sous couvert d'affiner le goût individuel, la prédiction statistique finit par domestiquer la curiosité et par conformer l'imaginaire à des grappes d'affinités prévisibles.",
          prompt: "Selon l'auteur, quel effet paradoxal les algorithmes de recommandation produisent-ils sur les pratiques culturelles ?",
          options: [
            "Ils submergent l'utilisateur de contenus aléatoires impossibles à hiérarchiser.",
            "En extrapolant uniquement à partir des choix antérieurs, ils appauvrissent la découverte imprévue.",
            "Ils favorisent massivement les bibliothèques publiques au détriment des radios généralistes.",
            "Ils empêchent techniquement l'utilisateur de réécouter ou de relire les œuvres qu'il a aimées."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "L'auteur montre que la recommandation, en projetant nos goûts passés sur l'avenir, élimine la sérendipité (la découverte fortuite) et enferme la curiosité dans la répétition du similaire."
        },
        {
          id: "tcf-ce-23",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Sociologie · École et méritocratie",
          contextText:
            "L'idéal méritocratique repose sur une promesse séduisante : substituer aux privilèges de la naissance la seule sanction impartiale du talent et de l'effort. Or, comme le montrent les travaux contemporains sur les inégalités scolaires, un système d'évaluation qui se veut aveugle aux origines sociales finit souvent par convertir en « mérite personnel » des dispositions largement transmises en amont — maîtrise implicite des codes langagiers, aisance devant l'implicite académique, familiarité avec les stratégies d'orientation. Dès lors, loin de dissoudre les hiérarchies héritées, une méritocratie non réfléchie risque de les légitimer moralement en persuadant les perdants qu'ils ne doivent leur relégation qu'à eux-mêmes.",
          prompt: "Quelle critique majeure ce texte adresse-t-il au fonctionnement concret de la méritocratie scolaire ?",
          options: [
            "Elle accorde officiellement des points supplémentaires selon le milieu familial des élèves.",
            "Elle décourage tout effort individuel en garantissant la réussite à l'ensemble des candidats.",
            "Elle risque de faire passer des avantages culturels hérités pour du seul mérite individuel.",
            "Elle accorde une importance excessive à l'orientation professionnelle par rapport aux savoirs académiques."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le texte explique que des compétences héritées (codes langagiers, implicite scolaire) sont requalifiées en mérite individuel, ce qui légitime moralement les inégalités sociales."
        },
        {
          id: "tcf-ce-24",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Médias · Éditorial",
          contextText:
            "Il y a quelque chose de délicieusement ironique à voir les géants du numérique nous inviter, dans des campagnes publicitaires léchées, à pratiquer la « sobriété numérique » en vidant consciencieusement nos boîtes de réception. Certes, supprimer de vieux courriels n'est pas nuisible ; mais faire reposer la vertu écologique sur ce geste domestique infinitésimal, au moment même où ces acteurs multiplient les centres de données énergivores pour entraîner des modèles toujours plus colossaux et généralisent la lecture vidéo automatique en haute définition, relève moins de la pédagogie climatique que d'une savante diversion morale.",
          prompt: "Quelle intention l'éditorialiste prête-t-il aux campagnes de « sobriété numérique » menées par les géants technologiques ?",
          options: [
            "Encourager une mesure individuelle efficace capable de compenser la consommation des serveurs.",
            "Reconnaître publiquement que l'entraînement des modèles numériques n'a aucun impact écologique.",
            "Inciter les États à interdire définitivement l'usage du courrier électronique professionnel.",
            "Détourner l'attention de leurs propres choix industriels énergivores en responsabilisant l'usager."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "L'éditorialiste use d'ironie pour qualifier ces campagnes de « savante diversion morale » qui déplace la responsabilité sur des micro-gestes individuels tout en masquant des investissements industriels très énergivores."
        },
        {
          id: "tcf-ce-25",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Droit · Environnement",
          contextText:
            "Reconnaître une personnalité juridique à un fleuve ou à une lagune — comme l'ont fait la Nouvelle-Zélande pour le Whanganui ou l'Espagne pour la Mar Menor — provoque fréquemment la perplexité des juristes classiques, attachés à la séparation nette entre sujets de droit et choses appropriables. Pourtant, le droit connaît depuis longtemps des fictions fécondes : ni une entreprise ni une commune ne possède de conscience, et nul ne s'étonne qu'elles puissent ester en justice par l'entremise de représentants. L'enjeu n'est donc pas d'humaniser la nature, mais de doter un écosystème d'un porte-parole légitime capable de défendre son intégrité avant qu'un dommage humain direct ne soit constaté.",
          prompt: "Comment l'auteur justifie-t-il juridiquement la possibilité d'accorder des droits à un écosystème ?",
          options: [
            "En rappelant que le droit recourt déjà à des personnes morales représentées par des tiers, comme les entreprises.",
            "En démontrant que les fleuves possèdent une forme de conscience comparable à celle des êtres humains.",
            "En proposant d'abolir totalement la notion de propriété privée autour des cours d'eau européens.",
            "En soulignant que les tribunaux ne peuvent intervenir qu'après la disparition complète de l'écosystème."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'auteur s'appuie sur le précédent des personnes morales (entreprises, communes) pour montrer qu'un sujet de droit n'a pas besoin de conscience mais seulement de représentants légitimes."
        },
        {
          id: "tcf-ce-26",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Sciences cognitives · Travail",
          contextText:
            "Longtemps célébré comme une preuve d'agilité professionnelle, le « multitâche » permanent dans les bureaux ouverts est aujourd'hui sévèrement remis en cause par les neurosciences cognitives. Le cerveau humain ne traite pas véritablement plusieurs opérations complexes en parallèle : il bascule rapidement d'une tâche à l'autre, au prix d'un « coût de commutation » qui entame la mémoire de travail et multiplie les erreurs subtiles. Plus insidieusement encore, l'interruption répétée par des notifications engendre un résidu attentionnel : même après être revenu au dossier principal, une fraction de nos ressources mentales demeure aimantée par le message à peine lu.",
          prompt: "Que désigne le « résidu attentionnel » évoqué par le texte ?",
          options: [
            "La capacité accrue du cerveau à mémoriser deux dossiers complexes simultanément.",
            "La persistance d'une préoccupation liée à une interruption, qui diminue la concentration sur la tâche reprise.",
            "La fatigue physique ressentie en fin de journée dans les bureaux collectifs.",
            "Le temps nécessaire pour fermer définitivement les applications de messagerie en quittant le bureau."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le texte définit ce phénomène précisément : même après le retour à la tâche principale, une part des ressources mentales reste captée par la notification précédente."
        },
        {
          id: "tcf-ce-27",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Histoire · Philosophie de l'archive",
          contextText:
            "On diagnostique volontiers notre époque comme frappée d'amnésie historique, engloutie dans un présent perpétuel. Peut-être souffrons-nous plutôt du mal inverse : une hypermnésie archivistique sans précédent. Jadis, la rareté matérielle des supports imposait un tri silencieux — parfois injuste, mais structurant — entre ce qui méritait transmission et ce qui consentait à s'effacer. Or la conservation numérique quasi intégrale de nos traces, privées comme publiques, abolit cet oubli réparateur sans produire pour autant davantage d'intelligibilité. Lorsqu'un passé tout entier demeure indéfiniment disponible sur un même plan indifférencié, sans hiérarchie ni distance critique, l'accumulation exhaustive finit par ressembler étrangement à l'effacement : on n'oublie plus rien, mais on ne sait plus de quoi faire histoire.",
          prompt: "Quel paradoxe central l'auteur développe-t-il au sujet de la conservation numérique exhaustive ?",
          options: [
            "La fragilité des serveurs numériques provoquerait une disparition matérielle plus rapide que celle du papier.",
            "Seule la mémoire privée mériterait d'être numérisée, tandis que les archives publiques devraient être détruites.",
            "L'archivage total, en supprimant le tri et la hiérarchie, compromet paradoxalement la compréhension historique.",
            "Les sociétés anciennes avaient délibérément renoncé à transmettre leur histoire afin de vivre dans le présent."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "L'auteur oppose à la thèse de l'amnésie celle de l'« hypermnésie archivistique » : tout conserver sans sélection ni hiérarchie empêche la mise à distance critique nécessaire pour construire un sens historique."
        },
        {
          id: "tcf-ce-28",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Littérature · Traductologie",
          contextText:
            "Une traduction réussie est souvent louée parce qu'elle « ne se sent pas », comme si la plus haute vertu du traducteur consistait à gommer toute aspérité pour offrir au lecteur le confort d'un texte semblant écrit d'emblée dans sa propre langue. Cette esthétique de la transparence, pourtant, frôle parfois l'annexion : en domestiquant l'étrangeté rythmique ou syntaxique de l'original, on rassure le lecteur au prix d'un appauvrissement de la langue d'accueil elle-même. À rebours de cette fluidité lisse, une éthique exigeante de la traduction consiste plutôt à ménager une hospitalité langagière où l'idiome maternel accepte d'être légèrement déplacé, inquiété et fécondé par la voix venue d'ailleurs.",
          prompt: "Que remet en question l'auteur dans la conception courante d'une « bonne traduction » ?",
          options: [
            "L'idée qu'un traducteur doive connaître parfaitement la syntaxe de sa propre langue maternelle.",
            "L'intérêt de publier des éditions bilingues destinées aux lecteurs universitaires.",
            "La possibilité même de traduire des œuvres littéraires entre deux langues éloignées.",
            "L'idéal d'une traduction totalement fluide qui efface l'altérité stylistique du texte source."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "L'auteur critique l'idéal de « transparence » qui annexe et lisse l'original, et lui préfère une « hospitalité langagière » laissant transparaître le déplacement fécond produit par la langue étrangère."
        },
        {
          id: "tcf-ce-29",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Épistémologie · Gouvernance",
          contextText:
            "La quantification de l'action publique promettait l'objectivité : substituer à l'arbitraire des jugements subjectifs la rigueur neutre d'indicateurs chiffrés. Mais dès qu'un indice devient l'instrument principal d'allocation des moyens ou d'évaluation des professionnels — à l'hôpital, à l'université ou dans la police —, la mesure cesse d'observer le réel pour le reconfigurer de fond en comble. Les acteurs orientent légitimement leur activité vers ce qui se laisse compter à court terme, délaissant les dimensions relationnelles, préventives ou qualitatives rebelles au tableau de bord. Ainsi s'opère un renversement silencieux : l'indicateur ne reflète plus la qualité d'un service, il finit par dicter une réalité appauvrie conçue à son image.",
          prompt: "En quoi consiste le « renversement silencieux » analysé dans cet extrait ?",
          options: [
            "Les indicateurs chiffrés, censés mesurer une activité, finissent par la déformer au détriment du non-mesurable.",
            "Les professionnels refusent systématiquement de transmettre des données chiffrées aux administrations.",
            "Le recours aux statistiques augmente la part d'arbitraire personnel dans l'attribution des financements publics.",
            "La qualité relationnelle des services publics progresse mécaniquement lorsqu'elle est évaluée à court terme."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Le texte décrit la performativité des indicateurs : loin d'être des miroirs neutres, ils réorientent les pratiques vers le seul quantifiable à court terme et appauvrissent les dimensions qualitatives."
        }
      ]
    },
    {
      id: "tcf-dap-ee",
      title: "Expression écrite (Épreuve DAP)",
      shortTitle: "4. Rédaction DAP",
      skill: "writing",
      durationMinutes: 90,
      pointsTotal: 20,
      instructions:
        "L'épreuve d'expression écrite du TCF DAP comporte deux exercices obligatoires à réaliser en 1 h 30. Gérez votre temps avec rigueur (environ 35 minutes pour l'exercice 1 et 55 minutes pour l'exercice 2) et veillez à respecter les seuils minimaux de mots indiqués. La note minimale généralement attendue pour une admission DAP est de 10 / 20.",
      allowBacktrackInExamMode: true,
      readingDocs: [
        {
          id: "tcf-dap-doc-1",
          label: "Document chiffré — Exercice 1",
          source: "Données de synthèse inspirées des chiffres clés Campus France / MESR (2015–2025)",
          title: "Évolution des effectifs d'étudiants internationaux inscrits dans l'enseignement supérieur français (2015–2025)",
          paragraphs: [
            "Effectif total en France : 309 600 en 2015-2016 | 358 000 en 2018-2019 | 364 800 en 2020-2021 (effet pandémie) | 412 000 en 2022-2023 | 435 500 en 2024-2025 (+40,7 % sur dix ans).",
            "Répartition par grande zone géographique d'origine (2015-2016 -> 2024-2025) :",
            "• Afrique du Nord et Moyen-Orient : 96 000 (31,0 %) -> 124 100 (28,5 %) | Évolution : +29,3 %.",
            "• Afrique subsaharienne : 66 500 (21,5 %) -> 113 200 (26,0 %) | Évolution : +70,2 %.",
            "• Europe : 65 000 (21,0 %) -> 108 900 (25,0 %) | Évolution : +67,5 %.",
            "• Asie et Océanie : 54 200 (17,5 %) -> 52 300 (12,0 %) | Évolution : -3,5 %.",
            "• Amériques : 27 900 (9,0 %) -> 37 000 (8,5 %) | Évolution : +32,6 %.",
            "Répartition par type d'établissement en 2024-2025 (évolution de la part depuis 2015-2016) : Universités publiques : 61,0 % (contre 72,5 % en 2015-2016) | Écoles de commerce et de gestion : 16,5 % (contre 9,5 %) | Écoles d'ingénieurs : 11,5 % (contre 8,5 %) | Autres formations (art, architecture, STS) : 11,0 % (contre 9,5 %)."
          ]
        }
      ],
      items: [
        {
          id: "tcf-dap-ee-1",
          type: "writing",
          level: "B2",
          skill: "writing",
          title: "Exercice 1 — Analyse structurée d'un document chiffré",
          taskType: "Synthèse analytique de données statistiques",
          prompt:
            "À partir du tableau statistique consacré à l'évolution des mobilités étudiantes internationales en France entre 2015 et 2025, rédigez une présentation structurée et objective des grandes tendances observées (200 mots minimum). Vous dégagerez la dynamique globale, comparerez les évolutions régionales les plus marquantes et mettrez en lumière la recomposition des filières choisies, sans extrapoler de causes absentes des données.",
          readingDocIds: ["tcf-dap-doc-1"],
          minWords: 200,
          maxWords: 260,
          points: 8,
          rubric: [
            {
              id: "tcf-ee1-r1",
              label: "Respect de la consigne et exactitude des données",
              description:
                "Respect du nombre minimal de mots (≥ 200), sélection exacte des chiffres clés et neutralité analytique sans invention.",
              maxPoints: 2
            },
            {
              id: "tcf-ee1-r2",
              label: "Hiérarchisation et mise en perspective",
              description:
                "Regroupement pertinent des tendances (croissance globale, contrastes régionaux, glissement vers les écoles) au lieu d'une simple énumération mécanique.",
              maxPoints: 2
            },
            {
              id: "tcf-ee1-r3",
              label: "Organisation et cohésion discursive",
              description:
                "Introduction présentant la source, paragraphes thématiques équilibrés, transitions fluides et brève conclusion synthétique.",
              maxPoints: 2
            },
            {
              id: "tcf-ee1-r4",
              label: "Lexique de la comparaison et correction linguistique",
              description:
                "Emploi varié du vocabulaire statistique (progression, recul, part relative, contrastes) et maîtrise grammaticale B2.",
              maxPoints: 2
            }
          ],
          modelAnswer:
            "Les données de synthèse issues de Campus France et du MESR retracent l'évolution des effectifs d'étudiants internationaux inscrits dans l'enseignement supérieur français entre 2015-2016 et 2024-2025. Deux dynamiques majeures s'en dégagent : une hausse soutenue de l'attractivité globale et une recomposition sensible des origines géographiques comme des établissements choisis.\n\nSur le plan quantitatif, la population étudiante internationale a progressé de 40,7 % en dix ans, passant de 309 600 inscrits en 2015-2016 à 435 500 en 2024-2025. Même le ralentissement lié à la pandémie en 2020-2021 (364 800) n'a constitué qu'une brève stagnation avant un net rebond à partir de 2022.\n\nToutefois, cette croissance masque des évolutions régionales contrastées. Si l'Afrique du Nord et le Moyen-Orient demeurent la première zone d'origine (124 100 étudiants, soit 28,5 % du total), leur part relative recule légèrement. À l'inverse, l'Afrique subsaharienne (+70,2 %) et l'Europe (+67,5 %) enregistrent les progressions les plus spectaculaires, représentant désormais respectivement 26 % et 25 % des effectifs. Seule la zone Asie-Océanie accuse un repli (-3,5 %), tandis que les Amériques progressent modérément (+32,6 %).\n\nEnfin, la répartition par filière révèle une diversification marquée. Bien que les universités publiques accueillent encore une majorité d'étudiants internationaux (61 %), leur part a reculé de plus de onze points en dix ans, au profit principalement des écoles de commerce (16,5 % contre 9,5 %) et, dans une moindre mesure, des écoles d'ingénieurs (11,5 %).",
          keyTips: [
            "Commencez toujours par identifier précisément la nature du document, sa source, la période couverte et la tendance générale.",
            "Ne listez jamais les chiffres ligne par ligne : regroupez-les par logiques (fortes hausses, stabilité, recul).",
            "Distinguez clairement les effectifs bruts (en nombre d'étudiants) et les parts relatives (en pourcentage du total).",
            "Restez objectif : évitez d'inventer des explications géopolitiques absentes du tableau ou d'exprimer une opinion personnelle.",
            "Variez les verbes et noms d'évolution : progresser, enregistrer un rebond, accuser un repli, se tasser, s'éroder."
          ]
        },
        {
          id: "tcf-dap-ee-2",
          type: "writing",
          level: "C1",
          skill: "writing",
          title: "Exercice 2 — Essai argumenté de type universitaire",
          taskType: "Essai argumenté structuré",
          prompt:
            "Dans plusieurs pays européens, le débat s'intensifie autour du financement de l'enseignement supérieur public : faut-il préserver une quasi-gratuité universelle des études universitaires afin de garantir l'égalité des chances, ou instaurer des droits d'inscription modulés selon les revenus afin de renforcer durablement les moyens des universités ?\n\nVous rédigerez un essai argumenté et nuancé (300 mots minimum) en présentant votre point de vue à l'aide d'arguments organisés et d'exemples précis.",
          minWords: 300,
          maxWords: 400,
          points: 12,
          rubric: [
            {
              id: "tcf-ee2-r1",
              label: "Problématisation et qualité de l'argumentation",
              description:
                "Position claire et nuancée, arguments distincts étayés par des exemples concrets et prise en compte de la thèse adverse.",
              maxPoints: 3
            },
            {
              id: "tcf-ee2-r2",
              label: "Structure argumentative et cohérence",
              description:
                "Introduction avec accroche et problématique, paragraphes articulés (concession, réfutation, dépassement) et conclusion ouvrant la réflexion.",
              maxPoints: 3
            },
            {
              id: "tcf-ee2-r3",
              label: "Richesse lexicale et registre académique",
              description:
                "Vocabulaire abstrait et précis (démocratisation, péréquation, endettement, investissement collectif), absence de formulations familières.",
              maxPoints: 3
            },
            {
              id: "tcf-ee2-r4",
              label: "Maîtrise morphosyntaxique et orthographique",
              description:
                "Phrases complexes maîtrisées (subjonctif, concession, mise en relief), accords rigoureux et ponctuation soignée.",
              maxPoints: 3
            }
          ],
          modelAnswer:
            "Face à la massification de l'enseignement supérieur et aux tensions budgétaires qui fragilisent de nombreuses universités publiques, la question des frais d'inscription suscite des débats passionnés. Tandis que certains plaident pour une contribution financière accrue des familles afin de préserver la qualité de la recherche et de l'encadrement, d'autres défendent la quasi-gratuité comme un pilier intangible de la justice sociale. Dans quelle mesure peut-on concilier l'exigence d'excellence universitaire avec un accès véritablement démocratique aux études ?\n\nCertes, les partisans de droits d'inscription plus élevés avancent un argument comptable difficile à balayer d'un revers de main. Les universités publiques doivent aujourd'hui rénover leurs campus, moderniser leurs laboratoires et maintenir un taux d'encadrement satisfaisant malgré l'afflux d'étudiants. À leurs yeux, une tarification progressive indexée sur les revenus des ménages éviterait de faire financer par l'ensemble des contribuables — y compris les moins diplômés — les études d'enfants issus de milieux aisés, tout en dégageant des ressources propres immédiates.\n\nCependant, cette approche présente des effets pervers que les comparaisons internationales mettent clairement en lumière. Dans les pays où les droits universitaires ont fortement augmenté, comme au Royaume-Uni ou aux États-Unis, l'endettement étudiant pèse durablement sur l'entrée dans la vie active et dissuade les jeunes issus de classes moyennes ou populaires d'entreprendre des cursus longs ou incertains, tels que les sciences fondamentales ou les humanités. Par ailleurs, la contribution des diplômés aux ressources collectives s'effectue déjà ultérieurement par le biais de l'impôt progressif sur le revenu, qui constitue un mécanisme de solidarité plus équitable et plus prévisible qu'un péage à l'entrée.\n\nPlutôt que de renoncer au principe de quasi-gratuité, qui demeure un puissant levier d'émancipation et d'attractivité intellectuelle, il paraît donc préférable de consolider le financement public de l'université tout en ciblant mieux les aides directes à la vie étudiante — logement, bourses et restauration. Car un enseignement supérieur accessible à tous ne représente pas un coût à amortir à court terme, mais bien un investissement collectif indispensable à la vitalité scientifique et démocratique d'une société.",
          keyTips: [
            "Consacrez cinq minutes au brouillon pour formuler votre problématique et votre plan (thèse nuancée, concession, réfutation/dépassement).",
            "Visez entre 320 et 380 mots : un texte trop court (< 300 mots) est pénalisé, tandis qu'un texte excessivement long multiplie les risques d'erreurs.",
            "Ancrez chaque argument dans un exemple concret (comparaison internationale, filières longues, fiscalité progressive, bourses).",
            "Soignez les transitions entre paragraphes (« Certes... », « Cependant... », « Plutôt que de... ») pour rendre la progression logique limpide.",
            "Réservez impérativement dix minutes en fin d'épreuve pour relire les accords, la conjugaison et la ponctuation."
          ]
        }
      ]
    }
  ]
};

export const tefEtudesExam: ExamDefinition = {
  id: "tef-etudes-1",
  code: "TEF-ETUDES",
  family: "tef",
  title: "TEF Études — Test d'Évaluation de Français",
  subtitle: "Format informatisé CCI Paris Île-de-France · 60 questions progressives (A1–C2)",
  badge: "CCI Paris · 0–699",
  levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
  primaryLevel: "B2",
  totalDurationMinutes: 130,
  scoringSystem: "tef_699",
  passingNote: "Barème CCI Paris : 0 à 699 · Admission universitaire : ≥ 400 (B2)",
  description:
    "Simulation fidèle du TEF Études de la Chambre de commerce et d'industrie de Paris Île-de-France, requis pour l'inscription en première année de premier cycle universitaire en France. Les épreuves suivent la typologie officielle CCI Paris (compréhension écrite, compréhension orale à écoute unique, lexique et structure).",
  officialFormatSummary: [
    "Compréhension écrite : 20 QCM progressifs (A1 à C2), 60 minutes — documents pratiques, politiques universitaires, articles scientifiques et nuances de presse.",
    "Compréhension orale : 20 QCM progressifs (A1 à C2), 40 minutes — écoute unique stricte sans retour arrière, messages, micro-trottoirs, entretiens et débats.",
    "Lexique et Structure : 20 QCM progressifs (A1 à C2), 30 minutes — 7 phrases lexicales à compléter, 3 items lexicaux en texte, 7 phrases grammaticales et 3 exercices de cohésion logique."
  ],
  sections: [
    {
      id: "tef-ce",
      title: "Compréhension écrite",
      shortTitle: "1. Écrit (20)",
      skill: "reading",
      durationMinutes: 60,
      pointsTotal: 20,
      instructions:
        "Lisez attentivement chacun des 20 documents et choisissez l'unique réponse exacte parmi les quatre propositions. Les textes progressent du niveau A1 au niveau C2 selon les formats du TEF Études (documents de la vie courante, reformulations, articles scientifiques, critiques culturelles et essais).",
      allowBacktrackInExamMode: true,
      items: [
        {
          id: "tef-ce-1",
          type: "mcq",
          level: "A1",
          skill: "reading",
          topicTag: "Vie quotidienne · Livraison",
          contextText:
            "AVIS DE PASSAGE — POINT RELAIS\nBonjour, votre colis n° FR-89241 est arrivé aujourd'hui à la papeterie du Soleil (12, rue Pasteur). Vous disposez de 8 jours calendaires pour le retirer sur présentation d'une pièce d'identité. Passé ce délai, il sera automatiquement renvoyé à l'expéditeur.",
          prompt: "Que faut-il présenter pour récupérer le colis ?",
          options: [
            "Une pièce d'identité en cours de validité.",
            "Uniquement le numéro de commande manuscrit.",
            "Une facture d'électricité récente.",
            "La carte bancaire utilisée pour l'achat."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'avis précise que le colis est remis « sur présentation d'une pièce d'identité »."
        },
        {
          id: "tef-ce-2",
          type: "mcq",
          level: "A1",
          skill: "reading",
          topicTag: "Petite annonce · Achat",
          contextText:
            "À VENDRE — VÉLO DE VILLE\nVélo adulte bleu marine, acheté il y a deux ans, très bon état. Éclairage avant et arrière neuf, panier métallique et antivol solide inclus. Prix : 140 € (non négociable). À récupérer près de la gare Saint-Roch en fin de journée.",
          prompt: "Quelle affirmation correspond à cette petite annonce ?",
          options: [
            "Le vendeur accepte de baisser le prix sur place.",
            "L'acheteur doit venir chercher le vélo près de la gare.",
            "Le vélo est vendu sans antivol ni éclairage.",
            "Il s'agit d'un vélo neuf jamais utilisé."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le prix est non négociable, le vélo a deux ans, antivol et éclairage sont inclus, et il est « à récupérer près de la gare Saint-Roch »."
        },
        {
          id: "tef-ce-3",
          type: "mcq",
          level: "A1",
          skill: "reading",
          topicTag: "Loisirs · Panneau d'accès",
          contextText:
            "JARDIN BOTANIQUE MUNICIPAL\nEntrée libre et gratuite dans le parc de 8 h à 20 h. L'accès aux grandes serres tropicales est payant (4 € ; gratuit pour les moins de 18 ans). Les chiens, même tenus en laisse, ne sont pas admis dans l'enceinte du jardin.",
          prompt: "Quelle partie de la visite est payante pour un adulte ?",
          options: [
            "La promenade dans le parc extérieur.",
            "Le stationnement devant le jardin.",
            "L'entrée dans les grandes serres tropicales.",
            "Toutes les zones du jardin botanique sans exception."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le parc est en entrée libre et gratuite ; seules les grandes serres tropicales coûtent 4 € pour les adultes."
        },
        {
          id: "tef-ce-4",
          type: "mcq",
          level: "A2",
          skill: "reading",
          topicTag: "Vie étudiante · Association",
          contextText:
            "Objet : Bienvenue à l'atelier théâtre universitaire !\nBonjour,\nVotre inscription pour le semestre d'automne est bien enregistrée. La première séance d'essai aura lieu jeudi 25 septembre à 18 h 30 à la Maison de l'Étudiant (salle Molière). Aucun texte n'est à préparer à l'avance : venez simplement dans une tenue confortable et avec une bouteille d'eau.\nL'équipe de l'atelier",
          prompt: "Que doivent préparer les nouveaux inscrits pour la première séance ?",
          options: [
            "Apprendre par cœur une scène courte de Molière.",
            "Régler les frais de costume dès jeudi soir.",
            "Apporter un certificat médical d'aptitude physique.",
            "Rien de particulier, hormis porter des vêtements confortables."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le courriel rassure les participants : « Aucun texte n'est à préparer à l'avance : venez simplement dans une tenue confortable et avec une bouteille d'eau. »"
        },
        {
          id: "tef-ce-5",
          type: "mcq",
          level: "A2",
          skill: "reading",
          topicTag: "Orientation · Événement",
          contextText:
            "FORUM DES MÉTIERS ET DE L'ALTERNANCE — SAMEDI 14 MARS\nPlus de 80 entreprises recrutent sur place de 9 h 30 à 17 h au Parc des Expositions. L'entrée est libre et sans inscription pour visiter les stands. En revanche, les ateliers de relecture de CV et les entretiens express de 15 minutes nécessitent une réservation préalable sur le site du forum avant le 11 mars.",
          prompt: "Dans quel cas faut-il s'inscrire sur Internet avant le 11 mars ?",
          options: [
            "Pour participer aux ateliers CV ou aux entretiens express.",
            "Pour rencontrer n'importe quelle entreprise sur son stand.",
            "Pour pouvoir entrer dans le Parc des Expositions.",
            "Uniquement pour les candidats venus d'une autre région."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'accès aux stands est libre, mais la réservation en ligne avant le 11 mars est requise pour les ateliers de relecture de CV et les entretiens express."
        },
        {
          id: "tef-ce-6",
          type: "mcq",
          level: "A2",
          skill: "reading",
          topicTag: "Transports · Services",
          contextText:
            "CONSIGNES AUTOMATIQUES — GARE PART-DIEU\nTarif pour 24 heures : 5,50 € (petit casier) ou 9,50 € (grand casier). Durée maximale de dépôt : 72 heures consécutives. Le règlement s'effectue uniquement par carte bancaire sans contact au moment du dépôt. En cas de dépassement des 24 heures initiales, le supplément est réglé lors du retrait du bagage.",
          prompt: "Comment paie-t-on si l'on laisse sa valise 48 heures dans une consigne ?",
          options: [
            "On paie la totalité en espèces au guichet d'accueil.",
            "On règle les premières 24 heures par carte au dépôt, puis le supplément au retrait.",
            "C'est interdit, car la durée maximale est limitée à 24 heures.",
            "La deuxième journée est offerte pour les grands casiers."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "La durée maximale est de 72 h ; on paie les 24 premières heures par carte sans contact au dépôt et le dépassement au moment du retrait."
        },
        {
          id: "tef-ce-7",
          type: "mcq",
          level: "B1",
          skill: "reading",
          topicTag: "Université · Règlement pédagogique",
          contextText:
            "EXTRAIT DU RÈGLEMENT DES ÉTUDES — LICENCE\nL'assiduité aux travaux dirigés (TD) est obligatoire pour tous les étudiants inscrits en contrôle continu. Au-delà de deux absences injustifiées par semestre dans une même matière, l'étudiant est déclaré défaillant et ne peut pas valider l'unité d'enseignement à la première session. Tout justificatif (certificat médical, convocation officielle) doit être déposé sur l'intranet dans un délai impératif de cinq jours ouvrés suivant le retour en cours.",
          prompt: "Que risque un étudiant qui cumule trois absences injustifiées dans un même TD ?",
          options: [
            "Il perd immédiatement le droit de s'inscrire aux examens de l'année suivante.",
            "Il doit fournir un certificat médical dans les deux semaines suivant la fin du semestre.",
            "Il est considéré comme défaillant et ne valide pas cette matière en première session.",
            "Il voit simplement sa note finale abaissée d'un point par absence."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Dès la troisième absence injustifiée (« au-delà de deux absences »), l'étudiant est déclaré défaillant et ne peut valider l'UE à la première session."
        },
        {
          id: "tef-ce-8",
          type: "mcq",
          level: "B1",
          skill: "reading",
          topicTag: "Presse · Reformulation",
          contextText:
            "Extrait de la charte éditoriale d'un quotidien national :\n« Notre rédaction s'interdit de publier des images générées par intelligence artificielle pour illustrer des faits d'actualité, à moins que celles-ci ne fassent précisément l'objet de l'article et ne comportent une mention explicite. »",
          prompt: "Quelle reformulation respecte exactement le sens de cette phrase ?",
          options: [
            "Le journal interdit désormais toute publication d'images produites par IA, sans aucune exception.",
            "Le journal autorise les visuels générés par IA dans tous ses articles d'actualité s'ils sont esthétiques.",
            "Le journal utilise l'IA pour illustrer l'actualité dès lors que les photographes ne sont pas disponibles.",
            "Le journal ne publie des images créées par IA que lorsqu'elles constituent le sujet même de l'article et sont clairement signalées."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "La locution « à moins que... ne » introduit une unique exception soumise à deux conditions cumulatives : l'image doit être l'objet de l'article et porter une mention explicite."
        },
        {
          id: "tef-ce-9",
          type: "mcq",
          level: "B1",
          skill: "reading",
          topicTag: "Société · Économie circulaire",
          contextText:
            "Pourquoi acheter une perceuse qui ne servira en moyenne que douze minutes au cours de toute sa vie ? Partant de ce constat, une trentaine de « bibliothèques d'objets » ont vu le jour dans les villes françaises. Moyennant une cotisation annuelle modique, les adhérents peuvent emprunter pour quelques jours aussi bien un appareil à raclette qu'une shampouineuse ou une tente de camping. Au-delà de l'économie financière et de la réduction des déchets, ces lieux favorisent l'entraide de voisinage, les bénévoles prenant souvent le temps d'expliquer le fonctionnement du matériel.",
          prompt: "Outre les avantages économiques et écologiques, quel bénéfice les bibliothèques d'objets apportent-elles ?",
          options: [
            "Elles renforcent le lien social local grâce aux conseils partagés par les bénévoles.",
            "Elles permettent aux adhérents de revendre leurs vieux appareils avec profit.",
            "Elles remplacent définitivement les bibliothèques municipales de livres.",
            "Elles livrent gratuitement du matériel de chantier aux entreprises du bâtiment."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "La dernière phrase met en avant l'entraide de voisinage encouragée par les échanges et explications fournies par les bénévoles."
        },
        {
          id: "tef-ce-10",
          type: "mcq",
          level: "B1",
          skill: "reading",
          topicTag: "Culture · Médiathèque",
          contextText:
            "NOUVEAU RÈGLEMENT DU RÉSEAU DES MÉDIATHÈQUES\nÀ compter du 1er janvier, les pénalités financières de retard sont définitivement supprimées dans l'ensemble des bibliothèques de la ville. Les études menées dans d'autres communes montrent en effet que les amendes, même faibles, découragent surtout les familles modestes de rapporter les livres empruntés. En cas de retard dépassant quinze jours, la carte d'emprunt sera simplement suspendue le temps de restituer les documents.",
          prompt: "Pourquoi la ville a-t-elle décidé de supprimer les amendes de retard ?",
          options: [
            "Parce que le nombre de livres rendus en retard était devenu nul.",
            "Parce que les pénalités financières éloignaient les publics modestes et freinaient le retour des ouvrages.",
            "Parce que la gestion des paiements en espèces n'est plus autorisée dans les bâtiments publics.",
            "Parce que les lecteurs peuvent désormais conserver les livres sans limite de durée."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Le texte explique que les amendes dissuadaient surtout les familles modestes de rapporter les documents ; la sanction est donc remplacée par une suspension temporaire de la carte."
        },
        {
          id: "tef-ce-11",
          type: "mcq",
          level: "B2",
          skill: "reading",
          topicTag: "Sciences · Matériaux innovants",
          contextText:
            "DES BIO-MATÉRIAUX CAPABLES DE SE RÉPARER EUX-MÊMES\nDans un laboratoire de génie civil à Lyon, des chercheurs mettent au point un béton bio-inspiré contenant des spores de bactéries inoffensives encapsulées avec des nutriments. Tant que l'ouvrage reste intact, ces micro-organismes demeurent en dormance pendant des décennies. Mais dès qu'une microfissure apparaît et laisse s'infiltrer l'eau de pluie, les bactéries se réveillent, consomment les nutriments et sécrètent du calcaire qui colmate la brèche en quelques semaines, empêchant la corrosion des armatures métalliques. Si le procédé promet de doubler la durée de vie des ponts et de réduire l'empreinte carbone liée aux reconstructions, son coût de production — encore trois fois supérieur à celui d'un béton standard — limite pour l'instant son usage aux ouvrages stratégiques exposés à l'humidité.",
          prompt: "Qu'est-ce qui freine aujourd'hui la généralisation de ce béton auto-cicatrisant sur tous les chantiers ?",
          options: [
            "Les bactéries utilisées présentent un risque sanitaire pour les ouvriers.",
            "La réparation des fissures échoue dès que le béton entre en contact avec l'eau de pluie.",
            "Son prix de fabrication demeure nettement plus élevé que celui d'un béton classique.",
            "Les micro-organismes meurent au bout de quelques mois s'ils ne sont pas nourris."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Les bactéries sont inoffensives, survivent des décennies en dormance et s'activent grâce à l'eau ; c'est le surcoût de production (trois fois supérieur) qui restreint actuellement son déploiement."
        },
        {
          id: "tef-ce-12",
          type: "mcq",
          level: "B2",
          skill: "reading",
          topicTag: "Culture · Critique de film",
          contextText:
            "CRITIQUE CINÉMA — « LES SENTINELLES DU LARGE »\nPendant deux hivers, le réalisateur Marc Delacroix a embarqué à bord de petits chalutiers artisanaux entre Sète et Marseille. Refusant les commentaires grandiloquents comme la musique appuyée, sa caméra capte avec une précision quasi ethnographique la fatigue des gestes, l'inquiétude face au réchauffement des eaux et l'attachement viscéral à un métier menacé. Si l'on peut déplorer quelques longueurs dans la partie centrale consacrée aux réunions syndicales, le film s'impose par sa probité : il donne la parole à des professionnels rarement entendus sans jamais céder à la caricature ni au folklore.",
          prompt: "Quelle appréciation globale le critique porte-t-il sur ce documentaire ?",
          options: [
            "Un film raté dont la bande sonore dramatique nuit à la crédibilité du sujet.",
            "Un reportage passionnant surtout grâce aux séquences animées des réunions syndicales.",
            "Une enquête trop folklorique qui néglige la question du réchauffement climatique.",
            "Un documentaire honnête et sobre, malgré un passage un peu lent au milieu."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le critique salue la sobriété et la probité du film (sans caricature ni musique appuyée), en formulant comme seule réserve quelques longueurs lors des réunions syndicales."
        },
        {
          id: "tef-ce-13",
          type: "mcq",
          level: "B2",
          skill: "reading",
          topicTag: "Université · Politique académique",
          contextText:
            "CHARTE DE L'ANNÉE DE CÉSURE — INSTITUT D'ÉTUDES POLITIQUES\nTout étudiant inscrit en cycle licence ou master peut solliciter une période de césure d'un semestre ou d'une année afin de mener un projet personnel cohérent : service civique, stage long à l'étranger, création d'association ou immersion en laboratoire. Durant cette suspension temporaire de sa scolarité, l'étudiant conserve son statut universitaire, ses droits à la bourse sur critères sociaux — sous réserve d'un accord préalable du CROUS — ainsi que la garantie de réintégrer sa formation à son retour. La césure ne saurait toutefois être accordée au seul motif d'un emploi alimentaire sans lien avec le projet de formation.",
          prompt: "Quelle situation permet de bénéficier d'une année de césure selon cette charte ?",
          options: [
            "Effectuer un service civique tout en gardant la garantie de reprendre sa formation ensuite.",
            "Travailler un an dans la restauration uniquement pour financer son loyer.",
            "Suspendre ses études sans prévenir le CROUS tout en percevant automatiquement sa bourse.",
            "Changer définitivement de filière universitaire sans repasser par une commission."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "La charte cite le service civique parmi les projets éligibles et garantit la réintégration ; elle exclut en revanche un simple emploi alimentaire sans lien avec la formation et exige l'accord préalable du CROUS pour la bourse."
        },
        {
          id: "tef-ce-14",
          type: "mcq",
          level: "B2",
          skill: "reading",
          topicTag: "Économie · Reformulation",
          contextText:
            "Extrait d'une analyse économique :\n« Loin de se résumer à un repli protectionniste, la relocalisation de certaines filières stratégiques répond avant tout à la nécessité de réduire la vulnérabilité des chaînes d'approvisionnement tout en abaissant l'empreinte carbone liée au fret intercontinental. »",
          prompt: "Quelle proposition traduit le plus fidèlement la pensée de l'auteur ?",
          options: [
            "La relocalisation industrielle vise principalement à fermer totalement les frontières commerciales.",
            "Ramener certaines productions stratégiques sert surtout à sécuriser les approvisionnements et à diminuer les émissions dues au transport lointain.",
            "Le transport intercontinental reste indispensable pour garantir la sécurité des filières stratégiques.",
            "La réduction de l'empreinte carbone empêche actuellement les entreprises de relocaliser leurs usines."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "L'auteur récuse l'assimilation à un simple protectionnisme (« Loin de se résumer à... ») et met en avant deux objectifs : sécuriser les approvisionnements et réduire les émissions du fret longue distance."
        },
        {
          id: "tef-ce-15",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Architecture · Urbanisme",
          contextText:
            "EXPOSITION « FRICHES EN MUTATION » — CITÉ DE L'ARCHITECTURE\nReconvertir d'anciennes halles ferroviaires ou des manufactures textiles en tiers-lieux culturels est devenu le geste emblématique de l'urbanisme contemporain. L'exposition montre avec finesse combien ces réhabilitations préservent la mémoire matérielle de la ville ouvrière tout en évitant l'artificialisation de nouveaux sols. Elle n'élude pas pour autant l'ambivalence du phénomène : en esthétisant le passé industriel pour attirer cadres créatifs et galeries branchées, la renaissance d'une friche accélère fréquemment la flambée immobilière du quartier, reléguant vers la périphérie les habitants et artisans mêmes dont l'histoire est célébrée sur les murs.",
          prompt: "Quelle contradiction l'exposition met-elle en lumière au sujet de la reconversion des friches industrielles ?",
          options: [
            "Les bâtiments industriels anciens consomment davantage de foncier neuf que les constructions modernes.",
            "Les architectes refusent désormais de conserver les structures métalliques des anciennes manufactures.",
            "La mise en valeur culturelle du passé ouvrier contribue parfois à chasser les classes populaires du quartier.",
            "Les tiers-lieux culturels échouent systématiquement à attirer un public extérieur au quartier."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Le texte souligne l'ironie de la gentrification : en esthétisant la mémoire ouvrière, ces projets font grimper les prix immobiliers et repoussent les habitants et artisans d'origine."
        },
        {
          id: "tef-ce-16",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Économie · Esprit critique",
          contextText:
            "Les rayons de développement personnel et les conférences entrepreneuriales regorgent de récits édifiants consacrés aux fondateurs ayant quitté l'université pour bâtir des empires technologiques. Ce culte du destin hors norme illustre à merveille le biais du survivant : en concentrant exclusivement le projecteur sur une poignée de réussites spectaculaires, on oublie les milliers de projets tout aussi audacieux qui ont sombré dans l'anonymat pour avoir pris des risques identiques. Transformer une anomalie statistique en recette reproductible revient à confondre l'audace qui a bénéficié d'un concours de circonstances favorable avec une méthode infaillible.",
          prompt: "Que dénonce l'auteur à travers la notion de « biais du survivant » ?",
          options: [
            "Le fait que les diplômés universitaires réussissent moins souvent que les autodidactes.",
            "L'absence totale de facteurs aléatoires dans la réussite des entreprises technologiques.",
            "Le manque d'audace des jeunes entrepreneurs européens face aux risques financiers.",
            "La tendance à tirer des règles générales de quelques succès exceptionnels en ignorant la masse des échecs similaires."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le biais du survivant consiste à n'observer que les réussites visibles en oubliant les nombreux échecs ayant suivi exactement la même stratégie, ce qui fait passer un cas exceptionnel pour une recette fiable."
        },
        {
          id: "tef-ce-17",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Culture · Pratiques de lecture",
          contextText:
            "Déplorer que les jeunes générations « ne lisent plus » relève d'une approximation commode mais inexacte : elles déchiffrent chaque jour des volumes considérables de messages, de fils d'actualité et de commentaires. Ce qui se raréfie en revanche, c'est la lecture immersive et linéaire d'un texte long — celle qui exige de suspendre la gratification immédiate, de tolérer l'ennui fécond des premières pages et de suivre l'architecture patiente d'une argumentation. Or cette endurance cognitive ne se transfère pas spontanément de la lecture fragmentaire sur écran ; elle s'entretient comme une discipline, faute de quoi la pensée complexe elle-même risque de se plier au format de la formule lapidaire.",
          prompt: "Quelle distinction précise l'auteur opère-t-il au sujet des habitudes de lecture contemporaines ?",
          options: [
            "Ce n'est pas l'acte de lire qui disparaît, mais l'endurance requise par les textes longs et structurés.",
            "La lecture rapide sur écran renforce naturellement la capacité à analyser des essais complexes.",
            "Les jeunes adultes lisent quantitativement moins de mots qu'il y a cinquante ans.",
            "La lecture de textes longs devrait être remplacée à l'école par l'étude des formats courts."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'auteur réfute l'idée d'une disparition globale de la lecture mais alerte sur l'érosion de la lecture immersive et linéaire, indispensable à l'entretien de la pensée complexe."
        },
        {
          id: "tef-ce-18",
          type: "mcq",
          level: "C1",
          skill: "reading",
          topicTag: "Politiques publiques · Transports",
          contextText:
            "La gratuité intégrale des transports en commun séduit par sa limpidité sociale et symbolique : supprimer le ticket lève instantanément un frein financier pour les ménages modestes. Toutefois, les évaluations menées dans plusieurs agglomérations européennes invitent à nuancer son impact écologique. Si la fréquentation bondit nettement, le report provient majoritairement d'anciens piétons et cyclistes plutôt que d'automobilistes invétérés, lesquels privilégient surtout la fréquence, l'amplitude horaire et la fiabilité du réseau. Dès lors, certains économistes des transports estiment plus judicieux de réserver la gratuité aux publics fragiles et de consacrer les recettes tarifaires à l'extension des lignes périurbaines.",
          prompt: "Pourquoi certains économistes préfèrent-ils une gratuité ciblée à une gratuité universelle des transports ?",
          options: [
            "Parce que la gratuité universelle fait baisser la fréquentation globale des bus et tramways.",
            "Parce qu'elle convainc peu d'automobilistes tout en privant le réseau de financements utiles pour améliorer l'offre.",
            "Parce que les ménages modestes n'utilisent presque jamais les transports collectifs urbains.",
            "Parce que les automobilistes choisissent la voiture uniquement en raison du prix du ticket de bus."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Les études montrent que la gratuité capte surtout d'anciens piétons et cyclistes ; garder des recettes tarifaires (sauf pour les publics fragiles) permet de financer la qualité et l'extension du réseau, critères décisifs pour les automobilistes."
        },
        {
          id: "tef-ce-19",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Philosophie · Écologie sonore",
          contextText:
            "Nous légiférons volontiers sur la qualité de l'air ou la préservation des façades historiques, mais nous traitons encore le bruit comme une fatalité triviale, un simple sous-produit inévitable de la vitalité urbaine. C'est méconnaître que le silence n'est pas le négatif abstrait de la vie sociale, mais une ressource commune aussi vulnérable que l'eau potable — et tout aussi inégalement répartie. Tandis que les quartiers privilégiés achètent l'accalmie derrière des doubles vitrages et des cours arborées, le vacarme continu des axes routiers et des ventilations industrielles inflige aux zones populaires une usure physiologique silencieuse. Penser une justice acoustique reviendrait à reconnaître que l'écoute appelle, elle aussi, des espaces d'hospitalité et de répit.",
          prompt: "Quelle thèse centrale l'auteur défend-il dans cet essai ?",
          options: [
            "Le silence absolu en ville étant contraire à la vie sociale, il est vain de vouloir réguler le bruit.",
            "Les nuisances sonores affectent de manière strictement identique tous les quartiers d'une métropole.",
            "Le silence constitue un bien commun écologiquement fragile et socialement inégalitaire qui mérite une protection politique.",
            "La législation sur la qualité de l'air a déjà permis de résoudre l'essentiel de la pollution sonore urbaine."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "L'auteur assimile le silence à une ressource commune vulnérable et souligne sa répartition socialement inégale, plaidant pour une véritable « justice acoustique »."
        },
        {
          id: "tef-ce-20",
          type: "mcq",
          level: "C2",
          skill: "reading",
          topicTag: "Épistémologie · Cartographie",
          contextText:
            "Rien n'inspire davantage le sentiment d'une neutralité souveraine qu'une carte géographique : ses méridiens, son échelle et sa légende semblent offrir un décalque pur du territoire. Or toute carte est nécessairement le fruit d'une série de partis pris — choix d'une projection qui dilate certaines latitudes au détriment d'autres, sélection de ce qui accède à la visibilité graphique et relégation dans le blanc de ce que l'on juge accessoire, hiérarchie typographique des toponymes. Loin d'invalider le savoir cartographique, reconnaître cette dimension rhétorique permet de lire la carte pour ce qu'elle est réellement : non un miroir innocent du monde, mais une proposition ordonnée qui dit autant du regard qui trace que de l'espace représenté.",
          prompt: "Quelle attitude l'auteur préconise-t-il face à la dimension non neutre des cartes géographiques ?",
          options: [
            "Rejeter la cartographie scientifique comme un outil de manipulation dépourvu de valeur.",
            "Remplacer toutes les projections planes par des descriptions purement littéraires du territoire.",
            "Interdire toute sélection graphique afin qu'une carte représente absolument chaque détail du réel.",
            "Lire les cartes avec lucidité en tenant compte des choix de représentation qu'elles incorporent."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "L'auteur précise que « loin d'invalider le savoir cartographique », la conscience de ses choix rhétoriques invite à une lecture lucide de la carte comme point de vue construit sur l'espace."
        }
      ]
    },
    {
      id: "tef-co",
      title: "Compréhension orale",
      shortTitle: "2. Oral (20)",
      skill: "listening",
      durationMinutes: 40,
      pointsTotal: 20,
      instructions:
        "Vous allez entendre 20 documents sonores classés du niveau A1 au niveau C2. Conformément au format informatisé du TEF, chaque enregistrement n'est diffusé qu'une seule fois en mode Examen et il est impossible de revenir sur une question validée. Écoutez attentivement avant de choisir votre réponse.",
      allowBacktrackInExamMode: false,
      items: [
        {
          id: "tef-co-1",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Vie quotidienne · Message téléphonique",
          prompt: "Pourquoi le pressing appelle-t-il madame Garnier ?",
          inlineAudio: {
            id: "tef-co-aud-1",
            title: "Message du pressing",
            context: "Une employée de pressing laisse un message sur le répondeur d'une cliente.",
            script:
              "Bonjour madame Garnier, c'est le pressing de la Gare. Je vous appelle pour vous prévenir que votre manteau gris est prêt. Vous pouvez venir le chercher dès aujourd'hui jusqu'à 19 heures, ou demain samedi avant 13 heures, car nous fermons l'après-midi. Merci et à bientôt !",
            maxPlaysExam: 1,
            estimatedDurationSec: 17
          },
          options: [
            "Pour lui annoncer qu'elle peut récupérer son manteau.",
            "Pour lui dire que son manteau est abîmé.",
            "Pour lui demander de régler un supplément par téléphone.",
            "Pour lui signaler que le magasin est fermé toute la semaine."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'employée informe la cliente que son manteau gris est prêt et lui rappelle les horaires de retrait."
        },
        {
          id: "tef-co-2",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Loisirs · Inscription",
          prompt: "Quel créneau d'aquagym l'homme choisit-il finalement ?",
          inlineAudio: {
            id: "tef-co-aud-2",
            title: "Inscription au centre aquatique",
            context: "Un nouvel adhérent choisit son cours à l'accueil d'un centre sportif.",
            script:
              "Hôtesse : Nous proposons des séances d'aquagym le lundi à 18 h, le mercredi à 12 h 30 et le jeudi à 19 h. Adhérent : Le mercredi midi, je travaille loin d'ici, et le lundi soir j'ai mon cours d'espagnol. Je vais m'inscrire à celui du jeudi soir, alors. Hôtesse : Parfait, il reste justement trois places le jeudi à 19 h.",
            turns: [
              { speaker: "A", speakerName: "Hôtesse", text: "Nous proposons des séances d'aquagym le lundi à 18 h, le mercredi à 12 h 30 et le jeudi à 19 h." },
              { speaker: "B", speakerName: "Adhérent", text: "Le mercredi midi, je travaille loin d'ici, et le lundi soir j'ai mon cours d'espagnol. Je vais m'inscrire à celui du jeudi soir, alors." },
              { speaker: "A", speakerName: "Hôtesse", text: "Parfait, il reste justement trois places le jeudi à 19 h." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 20
          },
          options: [
            "Le lundi à 18 h.",
            "Le mercredi à 12 h 30.",
            "Le jeudi à 19 h.",
            "Le samedi matin."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Il écarte le mercredi midi (travail) et le lundi soir (espagnol), puis choisit le cours du jeudi à 19 h."
        },
        {
          id: "tef-co-3",
          type: "mcq",
          level: "A1",
          skill: "listening",
          topicTag: "Commerces · Annonce magasin",
          prompt: "Que demande le magasin aux clients dans cette annonce ?",
          inlineAudio: {
            id: "tef-co-aud-3",
            title: "Annonce de fermeture en supermarché",
            context: "Une annonce est diffusée au micro d'un magasin en fin de journée.",
            script:
              "Chers clients, il est 19 h 45 et votre magasin fermera ses portes dans quinze minutes. Nous vous invitons à vous diriger tranquillement vers les caisses situées à l'entrée principale. Merci de votre visite et excellente soirée.",
            maxPlaysExam: 1,
            estimatedDurationSec: 15
          },
          options: [
            "De profiter d'une promotion au rayon boulangerie.",
            "De quitter le parking avant 19 h 45.",
            "D'utiliser uniquement la sortie de secours arrière.",
            "De se rendre aux caisses en raison de la fermeture prochaine."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le magasin ferme dans quinze minutes (à 20 h) ; les clients sont invités à se diriger vers les caisses."
        },
        {
          id: "tef-co-4",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Logement · État des lieux",
          prompt: "Que doit faire Inès avant de quitter son studio samedi ?",
          inlineAudio: {
            id: "tef-co-aud-4",
            title: "Rendez-vous d'état des lieux",
            context: "Une propriétaire laisse un message à son étudiante locataire avant son départ.",
            script:
              "Bonjour Inès, c'est madame Chevalier. Je vous confirme notre rendez-vous pour l'état des lieux de sortie samedi matin à 10 heures. N'oubliez pas d'apporter le double des clés ainsi que la carte de la boîte aux lettres. Et pensez bien à dégivrer le réfrigérateur la veille au soir pour que tout soit prêt. À samedi !",
            maxPlaysExam: 1,
            estimatedDurationSec: 21
          },
          options: [
            "Repeindre le mur du salon avant vendredi.",
            "Dégivrer le réfrigérateur la veille et rendre toutes les clés.",
            "Envoyer les clés par courrier recommandé à l'agence.",
            "Déplacer le rendez-vous à samedi après-midi."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "La propriétaire lui rappelle d'apporter le double des clés et la carte de boîte aux lettres, et de dégivrer le réfrigérateur la veille au soir."
        },
        {
          id: "tef-co-5",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Transports · Guichet",
          prompt: "Combien le voyageur devra-t-il payer pour modifier son billet de train ?",
          inlineAudio: {
            id: "tef-co-aud-5",
            title: "Échange de billet en gare",
            context: "Un voyageur souhaite avancer son trajet au guichet d'une gare.",
            script:
              "Voyageur : Bonjour, j'ai un billet pour Strasbourg demain à 17 h, mais j'aimerais partir plus tôt, vers 13 h. Est-ce possible ? Agent : Voyons... il reste des places sur le train de 13 h 10. Comme vous avez la carte Avantage Jeune, l'échange lui-même est gratuit ; il y a simplement une différence tarifaire de sept euros entre les deux trains. Voyageur : C'est très bien, je le prends.",
            turns: [
              { speaker: "A", speakerName: "Voyageur", text: "Bonjour, j'ai un billet pour Strasbourg demain à 17 h, mais j'aimerais partir plus tôt, vers 13 h. Est-ce possible ?" },
              { speaker: "B", speakerName: "Agent", text: "Voyons... il reste des places sur le train de 13 h 10. Comme vous avez la carte Avantage Jeune, l'échange lui-même est gratuit ; il y a simplement une différence tarifaire de sept euros entre les deux trains." },
              { speaker: "A", speakerName: "Voyageur", text: "C'est très bien, je le prends." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 23
          },
          options: [
            "Sept euros correspondant à l'écart de prix entre les deux billets.",
            "Rien du tout, grâce à sa carte Avantage Jeune.",
            "Dix-sept euros de frais de dossier fixes.",
            "Le prix complet d'un nouveau billet plein tarif."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Les frais d'échange sont offerts avec la carte Avantage Jeune, mais il reste une différence tarifaire de 7 € à régler."
        },
        {
          id: "tef-co-6",
          type: "mcq",
          level: "A2",
          skill: "listening",
          topicTag: "Vie locale · Micro-trottoir",
          prompt: "Qu'apprécie particulièrement cet habitant lors du marché nocturne d'été ?",
          inlineAudio: {
            id: "tef-co-aud-6",
            title: "Micro-trottoir sur le marché nocturne",
            context: "Un habitant répond à une journaliste radio dans une rue piétonne.",
            script:
              "Franchement, je trouve que c'est une super initiative de la mairie ! En journée, en juillet, il fait beaucoup trop chaud pour flâner sur la place. Le soir, dès 19 heures, on respire mieux, les artisans locaux prennent le temps de discuter avec nous et les enfants adorent les petits concerts acoustiques. Le seul bémol, c'est qu'il est parfois difficile de trouver une place de stationnement dans les rues voisines.",
            maxPlaysExam: 1,
            estimatedDurationSec: 22
          },
          options: [
            "La facilité pour garer sa voiture à proximité immédiate.",
            "Les prix deux fois moins élevés que sur le marché du matin.",
            "La fraîcheur du soir, les échanges avec les artisans et l'ambiance musicale.",
            "Le fait que le marché dure toute la nuit jusqu'au lever du soleil."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "L'habitant vante la fraîcheur du soir, les discussions avec les artisans locaux et les concerts acoustiques ; le stationnement est au contraire son seul bémol."
        },
        {
          id: "tef-co-7",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Université · Stage",
          prompt: "Pourquoi la responsable des stages recommande-t-elle à Mehdi de vérifier la durée exacte de sa convention ?",
          inlineAudio: {
            id: "tef-co-aud-7",
            title: "Règles de gratification d'un stage",
            context: "Un étudiant rencontre la responsable du bureau des stages de sa faculté.",
            script:
              "Mehdi : Madame, l'entreprise m'a proposé un stage de neuf semaines à temps plein, mais le recruteur m'a dit qu'il ne serait pas rémunéré. Responsable : Attendez, vérifiez bien le nombre d'heures sur la convention ! En France, dès qu'un stage dépasse deux mois consécutifs — c'est-à-dire 308 heures de présence effective —, l'organisme d'accueil est légalement tenu de vous verser une gratification mensuelle minimale. À neuf semaines à temps plein, vous dépassez ce seuil.",
            turns: [
              { speaker: "A", speakerName: "Mehdi", text: "Madame, l'entreprise m'a proposé un stage de neuf semaines à temps plein, mais le recruteur m'a dit qu'il ne serait pas rémunéré." },
              { speaker: "B", speakerName: "Responsable", text: "Attendez, vérifiez bien le nombre d'heures sur la convention ! En France, dès qu'un stage dépasse deux mois consécutifs — c'est-à-dire 308 heures de présence effective —, l'organisme d'accueil est légalement tenu de vous verser une gratification mensuelle minimale. À neuf semaines à temps plein, vous dépassez ce seuil." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 28
          },
          options: [
            "Parce que les stages de plus de huit semaines sont interdits en licence.",
            "Parce que le stagiaire doit cotiser lui-même auprès de l'entreprise au-delà de neuf semaines.",
            "Parce que l'université refuse de signer des conventions de moins de trois mois.",
            "Parce qu'au-delà de deux mois (308 heures), l'entreprise doit obligatoirement verser une gratification."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "La responsable rappelle la règle légale : au-delà de deux mois / 308 heures de présence effective, la gratification mensuelle devient obligatoire."
        },
        {
          id: "tef-co-8",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Mobilité · Territoires ruraux",
          prompt: "Quelle garantie originale le dispositif régional de covoiturage propose-t-il aux passagers ?",
          inlineAudio: {
            id: "tef-co-aud-8",
            title: "Covoiturage du quotidien en zone rurale",
            context: "Chronique d'information régionale sur une nouvelle ligne de covoiturage.",
            script:
              "Dans plusieurs départements ruraux où les lignes de bus restent rares, la région lance des arrêts de covoiturage sans réservation préalable. Le passager indique sa destination sur une borne lumineuse et attend en moyenne moins de dix minutes qu'un conducteur inscrit s'arrête. Pour lever la principale crainte des usagers — rester bloqué le soir après le travail —, le service garantit la prise en charge gratuite d'un taxi si aucun véhicule ne passe au bout de vingt minutes.",
            maxPlaysExam: 1,
            estimatedDurationSec: 27
          },
          options: [
            "La mise à disposition gratuite d'une voiture de location pour la semaine.",
            "La prise en charge d'un taxi si aucun conducteur ne s'arrête dans les vingt minutes.",
            "Le remboursement intégral du carburant pour les passagers sans voiture.",
            "La création d'une ligne de tramway sur le même itinéraire dès l'an prochain."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Pour rassurer les usagers sur le trajet retour, le dispositif garantit un taxi gratuit après vingt minutes d'attente sans conducteur."
        },
        {
          id: "tef-co-9",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Consommation · Service client",
          prompt: "Quelle solution le service client propose-t-il finalement à la lectrice ?",
          inlineAudio: {
            id: "tef-co-aud-9",
            title: "Réclamation après livraison",
            context: "Une cliente appelle le service client d'une librairie en ligne.",
            script:
              "Cliente : Bonjour, j'ai reçu ce matin le livre d'art que j'avais commandé pour un cadeau, mais la couverture est déchirée sur le coin. Conseiller : Je vous prie de nous en excuser, madame. Il vous suffit de nous envoyer une photo du défaut par courriel. Nous vous expédierons aussitôt un nouvel exemplaire en livraison express gratuite, et vous n'aurez même pas besoin de nous renvoyer le volume abîmé.",
            turns: [
              { speaker: "A", speakerName: "Cliente", text: "Bonjour, j'ai reçu ce matin le livre d'art que j'avais commandé pour un cadeau, mais la couverture est déchirée sur le coin." },
              { speaker: "B", speakerName: "Conseiller", text: "Je vous prie de nous en excuser, madame. Il vous suffit de nous envoyer une photo du défaut par courriel. Nous vous expédierons aussitôt un nouvel exemplaire en livraison express gratuite, et vous n'aurez même pas besoin de nous renvoyer le volume abîmé." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 25
          },
          options: [
            "L'envoi express gratuit d'un nouvel exemplaire sur simple photo, sans retour du livre abîmé.",
            "Un remboursement après réception du livre abîmé à ses frais.",
            "Un bon d'achat de 20 % sur sa prochaine commande uniquement.",
            "L'échange du livre uniquement dans une boutique physique partenaire."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Sur envoi d'une photo par courriel, la librairie expédie gratuitement un nouvel exemplaire en express et dispense la cliente de renvoyer l'exemplaire endommagé."
        },
        {
          id: "tef-co-10",
          type: "mcq",
          level: "B1",
          skill: "listening",
          topicTag: "Urbanisme · Micro-trottoir",
          prompt: "En quoi l'avis du second intervenant diffère-t-il de celui de la première ?",
          inlineAudio: {
            id: "tef-co-aud-10",
            title: "Piétonnisation d'une avenue",
            context: "Deux habitants réagissent à la piétonnisation prochaine d'une grande artère commerçante.",
            script:
              "Intervenante 1 : Moi, j'y suis tout à fait favorable : les trottoirs sont actuellement trop étroits pour les poussettes et le bruit des moteurs rend les terrasses invivables. Intervenant 2 : Je comprends l'idée pour la qualité de vie, mais je suis fleuriste sur cette avenue et je m'inquiète pour nos livraisons matinales et nos clients âgés qui viennent en voiture. Si la mairie n'aménage pas d'accès dédiés avant 10 heures et des navettes électriques, on risque de perdre une partie de notre clientèle.",
            turns: [
              { speaker: "A", speakerName: "Intervenante 1", text: "Moi, j'y suis tout à fait favorable : les trottoirs sont actuellement trop étroits pour les poussettes et le bruit des moteurs rend les terrasses invivables." },
              { speaker: "B", speakerName: "Intervenant 2", text: "Je comprends l'idée pour la qualité de vie, mais je suis fleuriste sur cette avenue et je m'inquiète pour nos livraisons matinales et nos clients âgés qui viennent en voiture. Si la mairie n'aménage pas d'accès dédiés avant 10 heures et des navettes électriques, on risque de perdre une partie de notre clientèle." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 30
          },
          options: [
            "Il rejette le principe même de la qualité de vie en centre-ville.",
            "Il souhaite élargir la route pour ajouter deux voies automobiles supplémentaires.",
            "Il craint les conséquences sur les livraisons et l'accès des clients sans aménagements complémentaires.",
            "Il pense que les terrasses de café devraient être entièrement interdites."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Sans s'opposer à l'objectif de qualité de vie, le commerçant redoute l'impact sur les livraisons et les clients âgés si aucun créneau d'accès ni navette n'est prévu."
        },
        {
          id: "tef-co-11",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Société · Transmission de savoir-faire",
          prompt: "Quel principe fondamental distingue les « cafés réparation » d'un service de dépannage classique ?",
          inlineAudio: {
            id: "tef-co-aud-11",
            title: "Les cafés réparation intergénérationnels",
            context: "Reportage radio consacré à des ateliers gratuits de réparation d'appareils ménagers.",
            script:
              "Un samedi par mois, dans une maison de quartier de Lille, des retraités anciens techniciens font équipe avec des étudiants en génie électrique autour de grille-pains, de lampes et de machines à coudre en panne. Mais attention, ici, pas question de déposer son appareil et de revenir le chercher une heure plus tard : la règle d'or consiste à diagnostiquer la panne ensemble et à guider la main du propriétaire. L'objectif n'est pas seulement d'éviter la déchèterie, mais de redonner à chacun l'autonomie technique face aux objets du quotidien.",
            maxPlaysExam: 1,
            estimatedDurationSec: 31
          },
          options: [
            "Seuls les appareils encore sous garantie constructeur y sont acceptés.",
            "Les appareils irréparables sont systématiquement remplacés par des modèles neufs.",
            "Les étudiants facturent la main-d'œuvre au tarif réduit pour financer leur école.",
            "Le propriétaire participe activement au diagnostic et à la réparation pour gagner en autonomie."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "La « règle d'or » empêche de simplement déposer l'objet : le propriétaire répare avec les bénévoles afin d'acquérir une autonomie technique."
        },
        {
          id: "tef-co-12",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Culture · Spectacle vivant",
          prompt: "Selon la directrice de théâtre, quel obstacle explique surtout la faible venue de certains étudiants ?",
          inlineAudio: {
            id: "tef-co-aud-12",
            title: "Ouvrir le théâtre aux étudiants",
            context: "Interview d'une directrice de scène nationale à la radio culturelle.",
            script:
              "Journaliste : Malgré des places à cinq euros pour les étudiants, les salles peinent encore à renouveler leur public. Le prix n'est-il donc pas le seul frein ? Directrice : Loin de là. Le tarif bas est nécessaire, bien sûr, mais la barrière la plus tenace est symbolique : beaucoup de jeunes qui n'ont jamais franchi la porte d'un théâtre redoutent de ne pas maîtriser les codes ou de s'ennuyer devant un répertoire perçu comme intimidant. Depuis que nous organisons des répétitions ouvertes suivies de discussions informelles avec les comédiens, cette appréhension s'efface très vite.",
            turns: [
              { speaker: "A", speakerName: "Journaliste", text: "Malgré des places à cinq euros pour les étudiants, les salles peinent encore à renouveler leur public. Le prix n'est-il donc pas le seul frein ?" },
              { speaker: "B", speakerName: "Directrice", text: "Loin de là. Le tarif bas est nécessaire, bien sûr, mais la barrière la plus tenace est symbolique : beaucoup de jeunes qui n'ont jamais franchi la porte d'un théâtre redoutent de ne pas maîtriser les codes ou de s'ennuyer devant un répertoire perçu comme intimidant. Depuis que nous organisons des répétitions ouvertes suivies de discussions informelles avec les comédiens, cette appréhension s'efface très vite." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 34
          },
          options: [
            "L'éloignement géographique des théâtres par rapport aux campus.",
            "Le sentiment d'illégitimité ou d'intimidation face aux codes culturels du théâtre.",
            "L'horaire trop matinal des représentations destinées aux jeunes.",
            "Le refus des comédiens d'échanger avec le public après le spectacle."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Elle identifie comme frein majeur une « barrière symbolique » : la crainte de ne pas posséder les codes et l'image intimidante du lieu."
        },
        {
          id: "tef-co-13",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Sciences · Sommeil et apprentissage",
          prompt: "Pourquoi le chroniqueur déconseille-t-il aux étudiants de réviser toute une nuit avant un examen ?",
          inlineAudio: {
            id: "tef-co-aud-13",
            title: "Sommeil et consolidation de la mémoire",
            context: "Chronique scientifique consacrée aux neurosciences de l'apprentissage.",
            script:
              "À l'approche des partiels, la tentation de la « nuit blanche » reste tenace chez de nombreux étudiants, persuadés de gagner six heures de révision précieuses. Or les études en neurobiologie du sommeil montrent que ce calcul est doublement contre-productif : non seulement le manque de sommeil altère la concentration et le jugement le lendemain, mais c'est précisément durant les phases de sommeil lent profond que l'hippocampe transfère les connaissances fragiles vers la mémoire à long terme. Sacrifier sa nuit revient donc à enregistrer un document sans jamais cliquer sur sauvegarder.",
            maxPlaysExam: 1,
            estimatedDurationSec: 33
          },
          options: [
            "Parce que le sommeil profond est indispensable pour consolider durablement ce qui vient d'être appris.",
            "Parce que le cerveau ne peut plus lire correctement après minuit.",
            "Parce que réviser en journée demande deux fois moins de temps de lecture.",
            "Parce que l'hippocampe ne fonctionne que lorsqu'on fait du sport avant l'examen."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Outre la fatigue du lendemain, le chroniqueur insiste sur le rôle du sommeil lent profond dans le transfert des acquis vers la mémoire à long terme."
        },
        {
          id: "tef-co-14",
          type: "mcq",
          level: "B2",
          skill: "listening",
          topicTag: "Travail · Communication interne",
          prompt: "Quelle limite Romain voit-il au remplacement systématique des réunions par des documents écrits partagés ?",
          inlineAudio: {
            id: "tef-co-aud-14",
            title: "Réunions ou travail asynchrone ?",
            context: "Deux chefs de projet débattent de l'organisation de leur équipe.",
            script:
              "Élodie : Depuis qu'on a remplacé la réunion du lundi par une note collaborative où chacun commente quand il veut, on gagne facilement deux heures par semaine et les décisions sont tracées. Romain : C'est indéniable pour les points d'avancement purement factuels. En revanche, dès qu'il y a un vrai désaccord stratégique ou un problème complexe à débloquer, l'écrit a tendance à figer les positions et à rallonger les échanges par des dizaines de commentaires, là où vingt minutes de dialogue direct permettent de désamorcer les malentendus.",
            turns: [
              { speaker: "A", speakerName: "Élodie", text: "Depuis qu'on a remplacé la réunion du lundi par une note collaborative où chacun commente quand il veut, on gagne facilement deux heures par semaine et les décisions sont tracées." },
              { speaker: "B", speakerName: "Romain", text: "C'est indéniable pour les points d'avancement purement factuels. En revanche, dès qu'il y a un vrai désaccord stratégique ou un problème complexe à débloquer, l'écrit a tendance à figer les positions et à rallonger les échanges par des dizaines de commentaires, là où vingt minutes de dialogue direct permettent de désamorcer les malentendus." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 34
          },
          options: [
            "Les documents écrits ne permettent pas de garder une trace des décisions factuelles.",
            "Les membres de l'équipe refusent de lire les notes collaboratives le lundi matin.",
            "L'écrit asynchrone durcit parfois les désaccords complexes et multiplie les échanges stériles.",
            "Le travail asynchrone fait perdre deux heures par semaine sur les points simples."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Romain valide l'écrit pour les points factuels, mais souligne qu'en cas de désaccord stratégique il fige les positions et prolonge les discussions, contrairement au dialogue direct."
        },
        {
          id: "tef-co-15",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Aménagement · Sobriété foncière",
          prompt: "Quelle tension politique l'économiste met-elle en évidence autour de l'objectif « zéro artificialisation nette » ?",
          inlineAudio: {
            id: "tef-co-aud-15",
            title: "Territoires et sobriété foncière",
            context: "Interview d'une économiste territoriale sur la limitation de l'étalement urbain.",
            script:
              "Animateur : La lutte contre le bétonnage des terres agricoles fait pourtant consensus sur le papier. Pourquoi la loi suscite-t-elle autant de crispations chez les élus locaux ? Économiste : Parce que le partage de l'effort est perçu comme asymétrique. De nombreuses communes rurales ou périurbaines qui ont peu construit par le passé se voient soudain contraintes de réduire drastiquement leurs droits à bâtir, alors même qu'elles ont besoin d'accueillir de jeunes familles pour maintenir leur école ouverte, pendant que les grandes métropoles déjà denses disposent de davantage de friches à reconvertir.",
            turns: [
              { speaker: "A", speakerName: "Animateur", text: "La lutte contre le bétonnage des terres agricoles fait pourtant consensus sur le papier. Pourquoi la loi suscite-t-elle autant de crispations chez les élus locaux ?" },
              { speaker: "B", speakerName: "Économiste", text: "Parce que le partage de l'effort est perçu comme asymétrique. De nombreuses communes rurales ou périurbaines qui ont peu construit par le passé se voient soudain contraintes de réduire drastiquement leurs droits à bâtir, alors même qu'elles ont besoin d'accueillir de jeunes familles pour maintenir leur école ouverte, pendant que les grandes métropoles déjà denses disposent de davantage de friches à reconvertir." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 36
          },
          options: [
            "Les grandes métropoles n'ont aucune friche disponible pour construire de nouveaux logements.",
            "La loi interdit toute réhabilitation de bâtiments anciens dans les centres-villes.",
            "Les maires ruraux souhaitent transformer l'intégralité de leurs terres agricoles en zones commerciales.",
            "Les communes rurales estiment être pénalisées dans leur vitalité démographique malgré une faible urbanisation passée."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "L'économiste souligne le sentiment d'asymétrie : les communes rurales, peu urbanisées jusque-là, craignent de ne plus pouvoir accueillir de familles (et préserver leurs écoles) faute de droits à bâtir et de friches à reconvertir."
        },
        {
          id: "tef-co-16",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Médias · Vulgarisation historique",
          prompt: "Quelle exigence distingue, selon la chroniqueuse, les meilleurs podcasts d'histoire du simple divertissement narratif ?",
          inlineAudio: {
            id: "tef-co-aud-16",
            title: "L'histoire au format podcast",
            context: "Chronique médias dans une émission dédiée à la culture numérique.",
            script:
              "Le succès fulgurant des podcasts historiques prouve que le goût du récit passé ne s'est nullement émoussé. Mais cette mise en scène sonore comporte une tentation : lisser les zones d'ombre pour obtenir une intrigue haletante digne d'une série policière. Les créations les plus rigoureuses résistent précisément à ce confort romanesque ; elles osent laisser entendre les lacunes des sources, les controverses entre chercheurs et le caractère provisoire de nos interprétations, faisant ainsi entrer l'auditeur non dans un conte clos, mais dans l'atelier vivant de la méthode historique.",
            maxPlaysExam: 1,
            estimatedDurationSec: 35
          },
          options: [
            "Le recours systématique à des effets sonores cinématographiques pour capter l'attention.",
            "La capacité à présenter les incertitudes des archives et les débats historiographiques plutôt qu'un récit lisse.",
            "Le choix exclusif de périodes antiques afin d'éviter toute polémique politique.",
            "La limitation stricte des épisodes à moins de dix minutes pour convenir aux auditeurs pressés."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "Les podcasts les plus rigoureux évitent de transformer le passé en intrigue policière lisse : ils exposent les lacunes des sources, les controverses savantes et le caractère révisable des interprétations."
        },
        {
          id: "tef-co-17",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Environnement · Océanographie",
          prompt: "Quelle mesure relativement simple le chercheur juge-t-il immédiatement efficace pour protéger les cétacés du bruit maritime ?",
          inlineAudio: {
            id: "tef-co-aud-17",
            title: "Pollution sonore dans les océans",
            context: "Entretien avec un acousticien marin au sujet du transport maritime international.",
            script:
              "Journaliste : Le vacarme des porte-conteneurs désoriente les baleines et masque leurs signaux de communication sur des dizaines de kilomètres. Faut-il attendre une refonte complète des flottes mondiales pour agir ? Chercheur : Heureusement non. Repenser la forme des hélices prendra effectivement des années, mais une mesure opérationnelle immédiate donne déjà des résultats spectaculaires : réduire de dix à quinze pour cent la vitesse de croisière des navires dans les corridors biologiques sensibles divise presque par deux l'intensité acoustique émise, tout en abaissant sensiblement la consommation de carburant.",
            turns: [
              { speaker: "A", speakerName: "Journaliste", text: "Le vacarme des porte-conteneurs désoriente les baleines et masque leurs signaux de communication sur des dizaines de kilomètres. Faut-il attendre une refonte complète des flottes mondiales pour agir ?" },
              { speaker: "B", speakerName: "Chercheur", text: "Heureusement non. Repenser la forme des hélices prendra effectivement des années, mais une mesure opérationnelle immédiate donne déjà des résultats spectaculaires : réduire de dix à quinze pour cent la vitesse de croisière des navires dans les corridors biologiques sensibles divise presque par deux l'intensité acoustique émise, tout en abaissant sensiblement la consommation de carburant." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 36
          },
          options: [
            "Ralentir modérément la vitesse des navires dans les zones écologiquement sensibles.",
            "Remplacer dès cette année toutes les hélices des porte-conteneurs par des voiles rigides.",
            "Interdire toute navigation commerciale dans l'ensemble des océans pendant six mois par an.",
            "Diffuser des signaux acoustiques artificiels pour éloigner les baleines des ports."
          ],
          correctIndex: 0,
          points: 1,
          explanation:
            "Alors que la refonte des hélices demande des années, une baisse de 10 à 15 % de la vitesse dans les corridors sensibles réduit presque de moitié le bruit (et la consommation de carburant)."
        },
        {
          id: "tef-co-18",
          type: "mcq",
          level: "C1",
          skill: "listening",
          topicTag: "Enseignement supérieur · Ingénierie",
          prompt: "Que propose la directrice pédagogique pour que les sciences humaines ne restent pas marginales en école d'ingénieurs ?",
          inlineAudio: {
            id: "tef-co-aud-18",
            title: "Les humanités dans la formation des ingénieurs",
            context: "Table ronde réunissant un élève-ingénieur, un industriel et la directrice pédagogique d'une grande école.",
            script:
              "Élève-ingénieur : Beaucoup de camarades voient encore les cours de philosophie ou de sociologie comme un supplément décoratif, déconnecté de nos projets techniques. Industriel : C'est dommage, car sur le terrain, les choix d'architecture technologique engagent constamment des arbitrages éthiques, sociaux et environnementaux. Directrice pédagogique : C'est pourquoi nous avons cessé d'isoler les humanités en fin de journée comme des options facultatives. Désormais, chaque projet industriel de fin d'année est co-encadré par un enseignant technique et un chercheur en sciences sociales, avec une soutenance commune qui évalue autant la robustesse du prototype que ses impacts sociétaux.",
            turns: [
              { speaker: "A", speakerName: "Élève-ingénieur", text: "Beaucoup de camarades voient encore les cours de philosophie ou de sociologie comme un supplément décoratif, déconnecté de nos projets techniques." },
              { speaker: "B", speakerName: "Industriel", text: "C'est dommage, car sur le terrain, les choix d'architecture technologique engagent constamment des arbitrages éthiques, sociaux et environnementaux." },
              { speaker: "C", speakerName: "Directrice pédagogique", text: "C'est pourquoi nous avons cessé d'isoler les humanités en fin de journée comme des options facultatives. Désormais, chaque projet industriel de fin d'année est co-encadré par un enseignant technique et un chercheur en sciences sociales, avec une soutenance commune qui évalue autant la robustesse du prototype que ses impacts sociétaux." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 40
          },
          options: [
            "Rendre tous les cours de sciences sociales facultatifs afin de motiver uniquement les volontaires.",
            "Remplacer la dernière année d'ingénierie par une licence complète de philosophie.",
            "Intégrer directement les sciences sociales dans l'encadrement et l'évaluation des projets techniques.",
            "Confier exclusivement aux industriels le soin d'enseigner la sociologie en stage."
          ],
          correctIndex: 2,
          points: 1,
          explanation:
            "Elle supprime leur statut d'options isolées et impose un co-encadrement technique et sciences sociales des projets de fin d'année avec évaluation conjointe."
        },
        {
          id: "tef-co-19",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Philosophie · Technique et démocratie",
          prompt: "Pourquoi le philosophe érige-t-il la « réversibilité » en critère éthique majeur des choix technologiques ?",
          inlineAudio: {
            id: "tef-co-aud-19",
            title: "Éthique de la réversibilité technique",
            context: "Extrait d'une conférence de philosophie des techniques.",
            script:
              "Nous évaluons habituellement un grand projet d'infrastructure à l'aune de sa puissance immédiate ou de sa rentabilité prévisionnelle, presque jamais selon son degré de réversibilité. Pourtant, dans un monde traversé d'incertitudes climatiques et sociales majeures, toute décision technique irréversible — qu'il s'agisse d'artificialiser définitivement un bassin versant ou de verrouiller un système énergétique pour un demi-siècle — revient à légiférer à la place des générations qui ne peuvent encore voter. Préférer des architectures modulaires et amendables, ce n'est pas céder à la pusillanimité ; c'est préserver la souveraineté démocratique de nos successeurs face à nos propres erreurs de prévision.",
            maxPlaysExam: 1,
            estimatedDurationSec: 40
          },
          options: [
            "Parce que les infrastructures réversibles coûtent toujours moins cher à construire à court terme.",
            "Parce que renoncer définitivement à l'innovation technique est le seul moyen de protéger le climat.",
            "Parce que les prévisions économiques sur cinquante ans se révèlent généralement infaillibles.",
            "Parce que des choix modulaires laissent aux générations futures la liberté de corriger nos erreurs."
          ],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le philosophe montre qu'un choix irréversible confisque la décision des générations futures ; la réversibilité protège leur souveraineté démocratique face à nos incertitudes."
        },
        {
          id: "tef-co-20",
          type: "mcq",
          level: "C2",
          skill: "listening",
          topicTag: "Sciences politiques · Démocratie délibérative",
          prompt: "Sur quelle précision institutionnelle la constitutionnaliste fonde-t-elle son soutien nuancé aux conventions citoyennes ?",
          inlineAudio: {
            id: "tef-co-aud-20",
            title: "Tirage au sort et représentation parlementaire",
            context: "Débat académique entre un politologue et une professeure de droit constitutionnel.",
            script:
              "Politologue : Les assemblées citoyennes tirées au sort souffrent d'un déficit évident : leurs membres n'étant pas élus, ils ne peuvent être sanctionnés par les électeurs et ne sauraient prétendre incarner la souveraineté populaire à la place du Parlement. Constitutionnaliste : Vous avez raison de refuser toute mise en concurrence frontale, mais cette opposition binaire manque précisément leur fécondité propre. Une convention tirée au sort ne tire pas sa légitimité du mandat électif, mais de la qualité de sa délibération informée, soustraite aux calculs partisans de court terme. Son rôle n'est pas de supplanter le législateur, mais de l'obliger à motiver publiquement son éventuel refus lorsqu'un consensus citoyen éclairé a été dégagé.",
            turns: [
              { speaker: "A", speakerName: "Politologue", text: "Les assemblées citoyennes tirées au sort souffrent d'un déficit évident : leurs membres n'étant pas élus, ils ne peuvent être sanctionnés par les électeurs et ne sauraient prétendre incarner la souveraineté populaire à la place du Parlement." },
              { speaker: "B", speakerName: "Constitutionnaliste", text: "Vous avez raison de refuser toute mise en concurrence frontale, mais cette opposition binaire manque précisément leur fécondité propre. Une convention tirée au sort ne tire pas sa légitimité du mandat électif, mais de la qualité de sa délibération informée, soustraite aux calculs partisans de court terme. Son rôle n'est pas de supplanter le législateur, mais de l'obliger à motiver publiquement son éventuel refus lorsqu'un consensus citoyen éclairé a été dégagé." }
            ],
            maxPlaysExam: 1,
            estimatedDurationSec: 44
          },
          options: [
            "Les conventions tirées au sort devraient remplacer intégralement les assemblées parlementaires élues.",
            "Leur légitimité délibérative complète le Parlement en le contraignant à justifier publiquement sa réponse aux propositions citoyennes.",
            "Le tirage au sort confère aux citoyens un mandat électif identique à celui des députés.",
            "Les propositions d'une convention citoyenne ne devraient jamais être débattues par les parlementaires."
          ],
          correctIndex: 1,
          points: 1,
          explanation:
            "La constitutionnaliste rejette l'idée de supplanter le Parlement mais défend la complémentarité délibérative : les élus conservent la décision, tout en devant motiver publiquement un éventuel rejet."
        }
      ]
    },
    {
      id: "tef-ls",
      title: "Lexique et Structure",
      shortTitle: "3. Lexique (20)",
      skill: "structure",
      durationMinutes: 30,
      pointsTotal: 20,
      instructions:
        "Cette section suit la structure officielle du TEF (CCI Paris) : 7 phrases lexicales à compléter, 3 courts paragraphes d'évaluation lexicale en contexte, 7 phrases de grammaire et syntaxe, puis 3 exercices de cohésion logique. Sélectionnez l'unique bonne réponse pour chaque question.",
      allowBacktrackInExamMode: true,
      items: [
        {
          id: "tef-ls-1",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Lexique · Orientation",
          prompt: "Pour aller à la bibliothèque universitaire, prenez la deuxième rue à gauche puis ___ tout droit.",
          options: ["continuez", "attendez", "écoutez", "achetez"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Pour indiquer un itinéraire, on emploie le verbe « continuer » dans l'expression figée « continuer tout droit »."
        },
        {
          id: "tef-ls-2",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Lexique · Transports",
          prompt: "N'oubliez pas de ___ votre titre de transport avant de monter dans le tramway.",
          options: ["réparer", "valider", "signer", "fermer"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Dans les transports en commun francophones, « valider son titre de transport » signifie le passer sur la borne pour l'activer."
        },
        {
          id: "tef-ls-3",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Lexique · Collocations",
          prompt: "Avant de signer ce bail de location, il faut ___ attentivement chaque clause.",
          options: ["survoler", "contourner", "examiner", "reporter"],
          correctIndex: 2,
          points: 1,
          explanation:
            "On ne peut pas « survoler attentivement » (contradiction) ; seul le verbe « examiner » convient avec l'adverbe « attentivement » pour étudier un contrat."
        },
        {
          id: "tef-ls-4",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Lexique · Vie associative",
          prompt: "Faute de participants suffisants, l'association a dû se résoudre à ___ la sortie culturelle au mois suivant.",
          options: ["annuler", "abandonner", "refuser", "reporter"],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le complément « au mois suivant » implique un décalage dans le temps : on « reporte » un événement à une date ultérieure."
        },
        {
          id: "tef-ls-5",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Lexique · Locutions verbales",
          prompt: "Ce rapport universitaire ___ en lumière les difficultés d'accès au logement rencontrées par les étudiants internationaux.",
          options: ["met", "pose", "tient", "rend"],
          correctIndex: 0,
          points: 1,
          explanation:
            "La locution verbale consacrée est « mettre en lumière », qui signifie révéler clairement ou souligner un fait important."
        },
        {
          id: "tef-ls-6",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Lexique · Transitivité soutenue",
          prompt: "Pour ___ le manque chronique de places en résidence universitaire, la métropole encourage la réhabilitation d'immeubles vacants.",
          options: ["remédier", "pallier", "obvier", "subvenir"],
          correctIndex: 1,
          points: 1,
          explanation:
            "Contrairement à « remédier à », « obvier à » et « subvenir à », le verbe « pallier » est transitif direct : on dit « pallier un manque » (sans préposition « à »)."
        },
        {
          id: "tef-ls-7",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Lexique · Nuance soutenue",
          prompt: "Loin de clarifier le débat, son intervention pleine de sous-entendus n'a fait qu'___ la méfiance des membres du jury.",
          options: ["éluder", "éclipser", "attiser", "abroger"],
          correctIndex: 2,
          points: 1,
          explanation:
            "Au sens figuré, « attiser » signifie rendre plus vif un sentiment de tension ou de méfiance (« attiser la méfiance »). Les autres verbes ont des sens incompatibles."
        },
        {
          id: "tef-ls-8",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Lexique en texte · Expressions",
          contextText:
            "Depuis la rentrée, l'université propose un dispositif de parrainage qui permet aux étudiants de master d'accompagner les nouveaux arrivants. Ce soutien bénévole aide les jeunes inscrits à prendre rapidement leurs [___] sur le campus et à éviter le sentiment d'isolement durant les premières semaines.",
          prompt: "Quel nom complète exactement l'expression dans ce paragraphe ?",
          options: ["horaires", "distances", "règlements", "repères"],
          correctIndex: 3,
          points: 1,
          explanation:
            "L'expression « prendre ses repères » signifie se familiariser avec un nouvel environnement et s'y orienter avec aisance."
        },
        {
          id: "tef-ls-9",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Lexique en texte · Négociation",
          contextText:
            "Au terme d'une négociation tendue de plusieurs mois, les représentants des riverains et la société d'aménagement sont finalement parvenus à un accord qui, sans satisfaire intégralement chaque camp, demeure acceptable pour tous. Le maire a salué cet esprit de [___], indispensable à l'aboutissement du projet.",
          prompt: "Quel terme correspond précisément au sens du paragraphe ?",
          options: ["compromis", "concurrence", "contradiction", "conformité"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Un accord obtenu par concessions réciproques où personne n'obtient tout mais que tous acceptent définit précisément l'« esprit de compromis »."
        },
        {
          id: "tef-ls-10",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Lexique en texte · Registre académique",
          contextText:
            "Dans sa préface, l'historienne met en garde contre l'anachronisme : juger les acteurs du XVIIe siècle à l'aune exclusive de nos sensibilités contemporaines conduit à une lecture déformée des archives. Elle revendique au contraire une démarche qui [___] la complexité des mentalités d'époque plutôt que de la réduire à des jugements moraux hâtifs.",
          prompt: "Quel verbe convient le mieux dans ce contexte scientifique ?",
          options: ["occulte", "restitue", "déprécie", "invalide"],
          correctIndex: 1,
          points: 1,
          explanation:
            "« Restituer la complexité » signifie la rendre avec fidélité et justesse, par opposition à une réduction déformante ; « occulter », « déprécier » et « invalider » créeraient un contresens."
        },
        {
          id: "tef-ls-11",
          type: "mcq",
          level: "A1",
          skill: "structure",
          topicTag: "Grammaire · Négation et partitif",
          prompt: "Je ne bois jamais ___ café après seize heures, sinon je dors mal.",
          options: ["du", "de la", "de", "des"],
          correctIndex: 2,
          points: 1,
          explanation:
            "À la forme négative (« ne... jamais »), l'article partitif « du » se transforme en « de » : « je ne bois jamais de café »."
        },
        {
          id: "tef-ls-12",
          type: "mcq",
          level: "A2",
          skill: "structure",
          topicTag: "Grammaire · Pronoms adverbiaux",
          prompt: "— Paul va souvent au musée d'Orsay ? — Oui, il ___ va au moins deux fois par mois.",
          options: ["en", "lui", "le", "y"],
          correctIndex: 3,
          points: 1,
          explanation:
            "Le pronom « y » remplace un complément de lieu introduit par « à » (« au musée d'Orsay »)."
        },
        {
          id: "tef-ls-13",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Syntaxe · Discours rapporté au passé",
          prompt: "La secrétaire nous a annoncé hier que les résultats ___ publiés le lendemain matin.",
          options: ["seraient", "seront", "soient", "sont"],
          correctIndex: 0,
          points: 1,
          explanation:
            "Dans le discours indirect introduit par un verbe au passé (« a annoncé »), le futur simple se transpose au conditionnel présent (futur dans le passé : « seraient publiés »)."
        },
        {
          id: "tef-ls-14",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Syntaxe · Marqueurs temporels",
          prompt: "Nadia prépare sa thèse de doctorat ___ trois ans et elle la soutiendra en décembre.",
          options: ["il y a", "depuis", "pendant", "pour"],
          correctIndex: 1,
          points: 1,
          explanation:
            "La préposition « depuis » suivie du présent exprime une action commencée dans le passé et toujours en cours au moment où l'on parle."
        },
        {
          id: "tef-ls-15",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Syntaxe · Pronoms relatifs neutres",
          prompt: "Les étudiants ont clairement exprimé ___ ils avaient besoin pour mieux préparer leurs examens oraux.",
          options: ["ce qui", "ce que", "ce dont", "ce à quoi"],
          correctIndex: 2,
          points: 1,
          explanation:
            "La locution verbale « avoir besoin de » exige le pronom relatif neutre « ce dont »."
        },
        {
          id: "tef-ls-16",
          type: "mcq",
          level: "C1",
          skill: "structure",
          topicTag: "Syntaxe · Relatifs après préposition composée",
          prompt: "La commission a mené une audition de trois heures, à l'issue ___ elle a rendu un avis favorable.",
          options: ["duquel", "auquel", "dont", "de laquelle"],
          correctIndex: 3,
          points: 1,
          explanation:
            "Après une locution prépositive terminée par « de » (« à l'issue de »), on ne peut employer « dont » : on accorde le relatif composé avec l'antécédent féminin singulier « une audition », soit « de laquelle »."
        },
        {
          id: "tef-ls-17",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Grammaire · Accord de tout adverbe",
          prompt: "La romancière s'est dite ___ émue par l'accueil chaleureux que le public a réservé à son essai.",
          options: ["tout", "toutes", "toute", "tous"],
          correctIndex: 0,
          points: 1,
          explanation:
            "L'adverbe « tout » (au sens d'« entièrement ») demeure invariable devant un adjectif féminin commençant par une voyelle (« tout émue ») ; il ne s'accorde que devant une consonne ou un h aspiré."
        },
        {
          id: "tef-ls-18",
          type: "mcq",
          level: "B1",
          skill: "structure",
          topicTag: "Cohésion logique · Conséquence",
          contextText:
            "Les inscriptions aux cours du soir de langue ont augmenté de 25 % cette année. [___], le centre de formation a décidé d'ouvrir trois groupes supplémentaires afin de maintenir des effectifs réduits par classe.",
          prompt: "Quel connecteur logique assure l'enchaînement cohérent entre ces deux phrases ?",
          options: ["Pourtant", "Par conséquent", "En revanche", "Néanmoins"],
          correctIndex: 1,
          points: 1,
          explanation:
            "L'ouverture de groupes supplémentaires est le résultat direct de la hausse des inscriptions : seul « Par conséquent » exprime ce rapport de conséquence."
        },
        {
          id: "tef-ls-19",
          type: "mcq",
          level: "B2",
          skill: "structure",
          topicTag: "Cohésion logique · Condition",
          contextText:
            "La municipalité s'est engagée à subventionner jusqu'à 40 % de l'isolation thermique des copropriétés anciennes, [___] les travaux soient réalisés par un artisan certifié et permettent un gain énergétique d'au moins deux classes.",
          prompt: "Quelle locution conjonctive complète logiquement et grammaticalement ce texte ?",
          options: ["bien que", "tandis que", "à condition que", "de sorte que"],
          correctIndex: 2,
          points: 1,
          explanation:
            "La subvention est subordonnée à deux exigences préalables ; « à condition que » introduit cette restriction conditionnelle et régit le subjonctif (« soient réalisés », « permettent »)."
        },
        {
          id: "tef-ls-20",
          type: "mcq",
          level: "C2",
          skill: "structure",
          topicTag: "Cohésion logique · Objection nuancée",
          contextText:
            "Certains observateurs estiment que l'ouverture des données publiques suffira, à elle seule, à restaurer la confiance démocratique. [___], rendre des milliers de fichiers bruts accessibles en ligne ne garantit nullement leur appropriation par les citoyens sans médiation journalistique ou outils d'analyse compréhensibles.",
          prompt: "Quel articulateur logique exprime le plus justement la réfutation nuancée de ce passage ?",
          options: ["Qui plus est", "En effet", "En somme", "Pour autant"],
          correctIndex: 3,
          points: 1,
          explanation:
            "Employé en tête d'une phrase négative (« ne garantit nullement »), « Pour autant » marque une objection mesurée (« malgré cela ») face à la thèse optimiste énoncée précédemment."
        }
      ]
    }
  ]
};
