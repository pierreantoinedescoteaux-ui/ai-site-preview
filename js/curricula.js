/* Full training curricula — EN/FR. Rendered by curriculum.html. */
const CURRICULA = {
  found: {
    en: {
      title: "AI foundations for teams",
      tagline: "A half-day that takes your whole team from \"AI is scary\" to \"here's what I'd use it for.\"",
      duration: "Half-day typical — adaptable from 2 h to a full day",
      audience: "Whole teams, mixed roles and comfort levels",
      level: "Getting started",
      modules: [
        {
          name: "What generative AI actually is",
          points: [
            "Plain-terms explanation of how these tools predict and generate text — no math, no jargon",
            "Where the knowledge comes from, and why that means it can be wrong",
            "The difference between a search engine and a conversation with a model"
          ]
        },
        {
          name: "How it fails",
          points: [
            "Live examples of hallucination — confident, wrong answers — and how to spot them",
            "What the model can't know: recent events, your internal documents, private data",
            "Why the same question can get a different answer twice"
          ]
        },
        {
          name: "A working method: the 4D",
          points: [
            "Delegation — deciding what to hand off and what to keep",
            "Description — giving the model enough context to do the job",
            "Discernment — checking the output before you trust it",
            "Diligence — using it in a way that's fair to your team, clients and data"
          ]
        },
        {
          name: "Practice on real tasks",
          points: [
            "Small groups bring an actual task from their week",
            "Guided attempt, then a second pass with better instructions",
            "Comparing a rushed prompt against a well-described one, side by side"
          ]
        },
        {
          name: "Where to go from here",
          points: [
            "Matching tools to the tasks that came up in the room",
            "What to try this week versus what needs more setup first",
            "Simple ground rules for using AI without creating new problems"
          ]
        }
      ],
      outcomes: [
        "A shared vocabulary for talking about AI across the team",
        "One real task completed start to finish with AI assistance",
        "A short list of what to try next, specific to your work"
      ],
      note: "Runs on-site or remote. Content adapts to whatever tools your team already has access to."
    },
    fr: {
      title: "Fondations de l'IA pour les équipes",
      tagline: "Une demi-journée qui fait passer toute l'équipe de « l'IA me fait peur » à « voici ce que je ferais avec ».",
      duration: "Demi-journée typique — ajustable de 2 h à une journée complète",
      audience: "Équipes complètes, tous rôles et tous niveaux d'aisance",
      level: "Pour commencer",
      modules: [
        {
          name: "Ce qu'est vraiment l'IA générative",
          points: [
            "Explication en mots simples de comment ces outils prédisent et génèrent du texte — sans mathématiques, sans jargon",
            "D'où vient l'information, et pourquoi ça explique les erreurs",
            "La différence entre un moteur de recherche et une conversation avec un modèle"
          ]
        },
        {
          name: "Comment ça se trompe",
          points: [
            "Exemples en direct d'hallucinations — des réponses fausses mais sûres d'elles — et comment les repérer",
            "Ce que le modèle ne peut pas savoir : événements récents, vos documents internes, données privées",
            "Pourquoi la même question peut donner deux réponses différentes"
          ]
        },
        {
          name: "Une méthode de travail : le 4D",
          points: [
            "Délégation — décider ce qu'on confie et ce qu'on garde",
            "Description — donner assez de contexte au modèle pour bien faire le travail",
            "Discernement — vérifier le résultat avant d'y faire confiance",
            "Diligence — utiliser l'outil de façon correcte envers l'équipe, les clients et les données"
          ]
        },
        {
          name: "Pratique sur des tâches réelles",
          points: [
            "En petits groupes, chacun apporte une tâche réelle de sa semaine",
            "Premier essai guidé, puis un deuxième avec des instructions plus précises",
            "Comparaison côte à côte d'un prompt improvisé et d'un prompt bien décrit"
          ]
        },
        {
          name: "La suite",
          points: [
            "Associer les bons outils aux tâches soulevées dans la salle",
            "Ce qu'on peut essayer cette semaine versus ce qui demande plus de préparation",
            "Des règles de base simples pour utiliser l'IA sans créer de nouveaux problèmes"
          ]
        }
      ],
      outcomes: [
        "Un vocabulaire commun pour parler d'IA au sein de l'équipe",
        "Une vraie tâche complétée du début à la fin avec l'aide de l'IA",
        "Une courte liste de prochaines étapes, propre à votre travail"
      ],
      note: "Offerte sur place ou à distance. Le contenu s'ajuste aux outils déjà accessibles à votre équipe."
    }
  },

  hands: {
    en: {
      title: "Hands-on with AI assistants",
      tagline: "A practical working session: everyone leaves with prompts, habits and shortcuts for their own job.",
      duration: "1.5 to 4 h — 2 h typical",
      audience: "Small groups, one AI assistant already in use",
      level: "Leveling up",
      modules: [
        {
          name: "Prompting that actually works",
          points: [
            "From a vague ask to a usable result: what changes in between",
            "Giving context the model needs — role, format, constraints, examples",
            "Rewriting three weak prompts participants bring in, live"
          ]
        },
        {
          name: "The description-discernment loop",
          points: [
            "Iterating: how to push back on an answer instead of starting over",
            "What a good enough answer looks like versus one that needs a rewrite",
            "Catching a plausible-sounding but wrong answer before it goes out the door"
          ]
        },
        {
          name: "Organizing the work",
          points: [
            "Projects — a workspace that keeps context and files together instead of re-explaining every time",
            "Reusable skills — saved instructions anyone on the team can rerun without rebuilding the prompt",
            "Setting up a workspace for each participant's actual role"
          ]
        },
        {
          name: "Practice rounds",
          points: [
            "Each person works their own real task with the group as a sounding board",
            "Peer review: two participants trade prompts and improve each other's",
            "Wrap-up — what to keep using this week"
          ]
        }
      ],
      outcomes: [
        "Your own prompts, rewritten and saved somewhere you'll find them again",
        "A workspace or reusable skill set up for your specific role",
        "A working sense of when to trust an answer and when to push back"
      ],
      note: "Assumes participants have already used an AI assistant a handful of times. Bring a laptop and one real task."
    },
    fr: {
      title: "Pratique avec les assistants d'IA",
      tagline: "Une session de travail concrète : chacun repart avec des prompts, des habitudes et des raccourcis pour son propre poste.",
      duration: "1,5 à 4 h — 2 h typiquement",
      audience: "Petits groupes, un assistant IA déjà en usage",
      level: "Pour progresser",
      modules: [
        {
          name: "Un prompt qui fonctionne vraiment",
          points: [
            "D'une demande vague à un résultat utilisable : ce qui change entre les deux",
            "Donner au modèle le contexte nécessaire — rôle, format, contraintes, exemples",
            "Réécriture en direct de trois prompts faibles apportés par les participants"
          ]
        },
        {
          name: "La boucle description-discernement",
          points: [
            "Itérer : comment demander mieux plutôt que de recommencer à zéro",
            "Reconnaître une réponse suffisante versus une réponse à refaire",
            "Repérer une réponse plausible mais fausse avant qu'elle ne sorte de la pièce"
          ]
        },
        {
          name: "Organiser le travail",
          points: [
            "Les projets — un espace de travail qui garde le contexte et les fichiers ensemble, sans tout réexpliquer chaque fois",
            "Les compétences réutilisables — des instructions sauvegardées que toute l'équipe peut relancer sans reconstruire le prompt",
            "Configuration d'un espace de travail selon le rôle réel de chaque participant"
          ]
        },
        {
          name: "Rondes de pratique",
          points: [
            "Chacun travaille sur sa propre tâche réelle, le groupe comme caisse de résonance",
            "Révision entre pairs : deux participants échangent leurs prompts et les améliorent ensemble",
            "Bilan — ce qu'on garde dès cette semaine"
          ]
        }
      ],
      outcomes: [
        "Vos propres prompts, réécrits et sauvegardés à un endroit que vous retrouverez",
        "Un espace de travail ou une compétence réutilisable configurée pour votre rôle",
        "Un sens pratique de quand faire confiance à une réponse et quand la remettre en question"
      ],
      note: "Suppose que les participants ont déjà utilisé un assistant IA quelques fois. Apportez un ordinateur portable et une tâche réelle."
    }
  },

  npo: {
    en: {
      title: "AI for nonprofits",
      tagline: "Grant writing, communications, admin work: where AI can add capacity, and where it has no business being.",
      duration: "Half-day — adaptable to your team",
      audience: "Fundraising, communications, program and operations staff",
      level: "Getting started",
      modules: [
        {
          name: "Research and writing that fits your mission",
          points: [
            "Drafting grant sections and donor communications with AI, without losing your organization's voice",
            "Researching a funder or program area faster, and checking what the model gets wrong",
            "Editing versus generating from scratch — when each makes sense"
          ]
        },
        {
          name: "Privacy and data for community organizations",
          points: [
            "What information should never go into a public AI tool: client details, sensitive case notes, personal data",
            "The difference between free consumer tools and tools with actual data agreements",
            "A simple check before pasting anything in: whose information is this?"
          ]
        },
        {
          name: "Making sense of program data",
          points: [
            "Using AI to summarize survey responses, intake forms and program feedback",
            "Spotting patterns across a year of reports without reading every page",
            "Where AI-assisted analysis needs a human sanity check before it goes in a report"
          ]
        },
        {
          name: "Fitting AI into how you already work",
          points: [
            "Mapping one recurring task — grant research, newsletter drafts, meeting notes — to an AI-assisted version",
            "Deciding what stays manual because the risk or the relationship matters more than the time saved",
            "Building the habit without adding a new tool nobody opens again"
          ]
        },
        {
          name: "Using it responsibly",
          points: [
            "Being upfront with funders, donors and community members about AI-assisted work",
            "Avoiding AI for anything that represents a person's story without their review",
            "A short, practical checklist your team can actually follow"
          ]
        }
      ],
      outcomes: [
        "One documented AI-assisted workflow for a recurring task, like grant research",
        "A clear line on what data never goes into an AI tool at your organization",
        "A short checklist for using AI responsibly with donors and community members"
      ],
      note: "Content and examples are adapted to your organization's actual work — grants, direct service, advocacy, or a mix."
    },
    fr: {
      title: "L'IA pour les OBNL",
      tagline: "Rédaction de demandes de subvention, communications, tâches administratives : où l'IA peut ajouter de la capacité, et où elle n'a rien à faire.",
      duration: "Demi-journée — ajustable à votre équipe",
      audience: "Personnel de collecte de fonds, communications, programmes et opérations",
      level: "Pour commencer",
      modules: [
        {
          name: "Recherche et rédaction fidèles à votre mission",
          points: [
            "Rédiger des sections de demandes de subvention et des communications aux donateurs avec l'IA, sans perdre la voix de votre organisation",
            "Faire une recherche plus rapide sur un bailleur de fonds ou un secteur, et vérifier ce que le modèle se trompe",
            "Réviser plutôt que générer de zéro — quand chaque approche a du sens"
          ]
        },
        {
          name: "Confidentialité et données pour les organismes communautaires",
          points: [
            "Ce qui ne doit jamais entrer dans un outil d'IA public : détails sur les clients, notes de cas sensibles, données personnelles",
            "La différence entre les outils gratuits grand public et les outils avec de vraies ententes sur les données",
            "Un réflexe simple avant de coller quoi que ce soit : à qui appartient cette information?"
          ]
        },
        {
          name: "Donner un sens aux données de programme",
          points: [
            "Utiliser l'IA pour résumer des réponses à des sondages, des formulaires d'accueil et des commentaires sur les programmes",
            "Repérer des tendances sur une année de rapports sans tout relire",
            "Où une vérification humaine reste nécessaire avant qu'une analyse assistée par IA se retrouve dans un rapport"
          ]
        },
        {
          name: "Intégrer l'IA à vos façons de faire actuelles",
          points: [
            "Cartographier une tâche récurrente — recherche de subventions, infolettre, comptes rendus de réunion — vers une version assistée par IA",
            "Décider ce qui reste manuel parce que le risque ou la relation compte plus que le temps sauvé",
            "Bâtir l'habitude sans ajouter un outil que personne ne rouvrira"
          ]
        },
        {
          name: "L'utiliser de façon responsable",
          points: [
            "Être transparent avec les bailleurs de fonds, donateurs et membres de la communauté sur l'usage de l'IA",
            "Éviter l'IA pour tout ce qui représente l'histoire d'une personne sans sa révision",
            "Une liste de vérification courte et pratique que votre équipe peut vraiment suivre"
          ]
        }
      ],
      outcomes: [
        "Un flux de travail assisté par IA documenté pour une tâche récurrente, comme la recherche de subventions",
        "Une ligne claire sur les données qui n'entrent jamais dans un outil d'IA chez vous",
        "Une liste de vérification courte pour un usage responsable avec donateurs et membres de la communauté"
      ],
      note: "Le contenu et les exemples s'ajustent au travail réel de votre organisme — subventions, service direct, défense de droits, ou un mélange."
    }
  },

  policy: {
    en: {
      title: "Responsible AI & usage guidelines",
      tagline: "A working session that ends with a real, one-page AI policy for your organization.",
      duration: "2 to 3 h working session",
      audience: "Leadership and staff who will use or oversee AI tools",
      level: "All levels",
      modules: [
        {
          name: "What to allow, what to ban",
          points: [
            "Diligence — the habit of checking use is appropriate before checking the output is correct",
            "Sorting tasks into always-fine, needs-review, and never — with real examples from your organization",
            "Where human-in-the-loop review is non-negotiable: hiring, client communication, anything published under your name"
          ]
        },
        {
          name: "Data handling, in plain words",
          points: [
            "What Quebec's Law 25 actually requires when personal information touches an AI tool",
            "Free tools versus tools with a business data agreement — why it matters",
            "A simple test before typing anything sensitive into any AI tool"
          ]
        },
        {
          name: "Being transparent about AI use",
          points: [
            "What to tell clients, donors or staff when AI was part of the work",
            "Disclosing AI use without it sounding like an apology",
            "Internal transparency: knowing who on the team uses what, and for what"
          ]
        },
        {
          name: "Drafting your policy, live",
          points: [
            "Working from a one-page template, filled in with your organization's actual rules",
            "Resolving disagreements in the room before the policy goes out",
            "Assigning who owns updating it as tools and rules change"
          ]
        }
      ],
      outcomes: [
        "A one-page AI policy draft, specific to your organization",
        "A shared answer to \"is this appropriate to send to an AI tool\"",
        "A named owner for keeping the policy current"
      ],
      note: "Works best with a mix of leadership and hands-on staff in the room — the policy needs both perspectives to be usable."
    },
    fr: {
      title: "IA responsable et lignes directrices",
      tagline: "Une session de travail qui se termine avec une vraie politique d'IA d'une page pour votre organisation.",
      duration: "Session de travail de 2 à 3 h",
      audience: "Direction et personnel qui utilisent ou supervisent des outils d'IA",
      level: "Tous les niveaux",
      modules: [
        {
          name: "Ce qu'on permet, ce qu'on interdit",
          points: [
            "La diligence — le réflexe de vérifier que l'usage est approprié avant même de vérifier que le résultat est correct",
            "Classer les tâches en toujours correct, à réviser, et jamais — avec des exemples réels de votre organisation",
            "Où la révision humaine n'est pas négociable : embauche, communication client, tout ce qui est publié sous votre nom"
          ]
        },
        {
          name: "La gestion des données, en mots simples",
          points: [
            "Ce que la Loi 25 du Québec exige réellement quand des renseignements personnels touchent un outil d'IA",
            "Outils gratuits versus outils avec une entente d'affaires sur les données — pourquoi ça compte",
            "Un test simple avant de taper quoi que ce soit de sensible dans un outil d'IA"
          ]
        },
        {
          name: "Être transparent sur l'usage de l'IA",
          points: [
            "Quoi dire aux clients, donateurs ou employés quand l'IA a fait partie du travail",
            "Divulguer l'usage de l'IA sans que ça sonne comme une excuse",
            "Transparence interne : savoir qui, dans l'équipe, utilise quoi, et pour quoi"
          ]
        },
        {
          name: "Rédiger votre politique, en direct",
          points: [
            "Travailler à partir d'un gabarit d'une page, rempli avec les règles réelles de votre organisation",
            "Régler les désaccords dans la salle avant que la politique ne sorte",
            "Nommer qui est responsable de la mettre à jour au fil des changements d'outils et de règles"
          ]
        }
      ],
      outcomes: [
        "Une politique d'IA d'une page, propre à votre organisation",
        "Une réponse commune à « est-ce approprié d'envoyer ceci à un outil d'IA »",
        "Une personne responsable désignée pour garder la politique à jour"
      ],
      note: "Fonctionne mieux avec un mélange de direction et de personnel terrain dans la salle — la politique a besoin des deux points de vue pour être utilisable."
    }
  },

  exec: {
    en: {
      title: "Leadership briefing",
      tagline: "Two hours for decision-makers: what AI changes in your industry, what it costs, what to ignore.",
      duration: "1 to 2 h",
      audience: "Executive teams and boards",
      level: "Getting started",
      modules: [
        {
          name: "How AI actually works, minus the jargon",
          points: [
            "Next-token prediction explained in one clear analogy, no math required",
            "Where the model's knowledge comes from, and what that means for staleness and bias",
            "Why the same tool can be brilliant on one task and useless on the next"
          ]
        },
        {
          name: "Dependable versus failure zones, shown live",
          points: [
            "A live demo of a task AI handles well, and one where it confidently gets it wrong",
            "The pattern behind the failures: unfamiliar data, high specificity, anything requiring judgment about your business",
            "Why fear of the wrong failure keeps organizations stuck on the wrong problem"
          ]
        },
        {
          name: "What adoption really costs",
          points: [
            "Tool subscriptions versus the real cost: time to set up, time to learn, time to fix what goes wrong",
            "Where the return shows up fast, and where it takes months",
            "Questions to ask before signing anything: your data, your exit, your dependency"
          ]
        },
        {
          name: "Deciding what's first",
          points: [
            "A short framework for ranking candidate workflows by effort and payoff",
            "What to measure so you actually know if it worked, not just if it felt productive",
            "A direct answer to \"which workflows first, and why\" for your organization"
          ]
        }
      ],
      outcomes: [
        "A working mental model of when to trust AI output and when not to",
        "A realistic view of adoption cost — time and money, not just the subscription",
        "A short list of which workflows to try first, and what to measure"
      ],
      note: "Built for a room full of decision-makers, not implementers. No hands-on exercises unless requested."
    },
    fr: {
      title: "Breffage pour la direction",
      tagline: "Deux heures pour les décideurs : ce que l'IA change dans votre secteur, ce que ça coûte, ce qu'on peut ignorer.",
      duration: "1 à 2 h",
      audience: "Équipes de direction et conseils d'administration",
      level: "Pour commencer",
      modules: [
        {
          name: "Comment l'IA fonctionne vraiment, sans jargon",
          points: [
            "La prédiction du mot suivant expliquée avec une analogie claire, sans mathématiques",
            "D'où vient la connaissance du modèle, et ce que ça implique côté fraîcheur de l'information et biais",
            "Pourquoi le même outil peut être excellent sur une tâche et inutile sur la suivante"
          ]
        },
        {
          name: "Zones fiables et zones d'échec, en direct",
          points: [
            "Une démonstration en direct d'une tâche bien réussie par l'IA, et d'une autre où elle se trompe avec assurance",
            "Le motif derrière les échecs : données peu familières, forte spécificité, tout ce qui demande un jugement propre à votre entreprise",
            "Pourquoi la peur du mauvais échec garde les organisations coincées sur le mauvais problème"
          ]
        },
        {
          name: "Ce que l'adoption coûte vraiment",
          points: [
            "L'abonnement versus le coût réel : temps de mise en place, temps d'apprentissage, temps pour corriger les erreurs",
            "Où le rendement apparaît rapidement, et où il prend des mois",
            "Les questions à poser avant de signer quoi que ce soit : vos données, votre sortie, votre dépendance"
          ]
        },
        {
          name: "Décider par où commencer",
          points: [
            "Un cadre court pour classer les flux de travail candidats selon l'effort et le gain",
            "Ce qu'il faut mesurer pour vraiment savoir si ça a fonctionné, pas juste si ça a semblé productif",
            "Une réponse directe à « quels flux de travail en premier, et pourquoi » pour votre organisation"
          ]
        }
      ],
      outcomes: [
        "Un modèle mental fonctionnel de quand faire confiance à un résultat d'IA et quand s'en méfier",
        "Une vision réaliste du coût d'adoption — temps et argent, pas seulement l'abonnement",
        "Une courte liste des flux de travail à essayer en premier, et quoi mesurer"
      ],
      note: "Conçu pour une salle de décideurs, pas d'exécutants. Aucun exercice pratique, sauf sur demande."
    }
  },

  startup: {
    en: {
      title: "AI for startup founders",
      tagline: "For founders and small teams building a company with AI as part of how the work gets done.",
      duration: "1.5 to 3 h",
      audience: "Founders and small teams, pre-seed to early growth",
      level: "Leveling up",
      modules: [
        {
          name: "Doing more with a tiny team",
          points: [
            "Where AI genuinely substitutes for a hire you can't afford yet, and where it just creates more editing work",
            "Delegation for founders — deciding what to hand off completely versus what needs your judgment in the loop",
            "The traps: outsourcing thinking you actually need to do yourself, like pricing or positioning"
          ]
        },
        {
          name: "Product versus operations",
          points: [
            "Using AI inside your product — what's realistic, what's a demo trick that won't survive real users",
            "Using AI to run the company — support, content, internal ops, investor updates",
            "Keeping the two separate so a shortcut in ops doesn't leak into what you ship"
          ]
        },
        {
          name: "Building reusable setups",
          points: [
            "Turning a good one-off prompt into a saved, reusable setup the whole team can rerun",
            "Light automation: connecting AI to the tools you already use instead of copy-pasting between tabs",
            "Deciding what's worth automating now versus what's premature at your stage"
          ]
        },
        {
          name: "Staying in control of quality",
          points: [
            "Honest limits: what AI-generated work still needs a human pass before a customer sees it",
            "Catching the failure mode that matters most at your stage: confident, wrong, and shipped",
            "A lightweight review habit that doesn't slow the team down"
          ]
        }
      ],
      outcomes: [
        "A clear line on what to delegate to AI and what stays yours",
        "At least one reusable setup built during the session for a real task",
        "A quality-check habit sized for a team without a QA department"
      ],
      note: "Works best with the actual founding team in the room, working on real product and ops tasks."
    },
    fr: {
      title: "L'IA pour fondateurs de startup",
      tagline: "Pour les fondateurs et petites équipes qui bâtissent une entreprise avec l'IA comme partie du travail quotidien.",
      duration: "1,5 à 3 h",
      audience: "Fondateurs et petites équipes, du pré-amorçage à la croissance précoce",
      level: "Pour progresser",
      modules: [
        {
          name: "Faire plus avec une équipe minuscule",
          points: [
            "Où l'IA remplace vraiment une embauche que vous ne pouvez pas encore vous permettre, et où elle crée simplement plus de révision",
            "La délégation pour fondateurs — décider ce qu'on confie entièrement versus ce qui demande votre jugement dans la boucle",
            "Les pièges : sous-traiter une réflexion que vous devez vraiment faire vous-même, comme le prix ou le positionnement"
          ]
        },
        {
          name: "Produit versus opérations",
          points: [
            "Utiliser l'IA dans votre produit — ce qui est réaliste, ce qui est un truc de démo qui ne survivra pas à de vrais utilisateurs",
            "Utiliser l'IA pour faire tourner l'entreprise — support, contenu, opérations internes, mises à jour aux investisseurs",
            "Garder les deux séparés pour qu'un raccourci en opérations ne se glisse pas dans ce que vous livrez"
          ]
        },
        {
          name: "Bâtir des configurations réutilisables",
          points: [
            "Transformer un bon prompt ponctuel en configuration sauvegardée et réutilisable pour toute l'équipe",
            "Automatisation légère : brancher l'IA aux outils que vous utilisez déjà plutôt que de copier-coller entre onglets",
            "Décider ce qui vaut la peine d'être automatisé maintenant versus ce qui est prématuré à votre stade"
          ]
        },
        {
          name: "Garder le contrôle de la qualité",
          points: [
            "Des limites honnêtes : quel travail généré par IA a encore besoin d'un passage humain avant qu'un client le voie",
            "Repérer le type d'échec le plus dangereux à votre stade : une erreur sûre d'elle-même, livrée telle quelle",
            "Une habitude de révision légère qui ne ralentit pas l'équipe"
          ]
        }
      ],
      outcomes: [
        "Une ligne claire sur ce qu'on délègue à l'IA et ce qui reste entre vos mains",
        "Au moins une configuration réutilisable bâtie pendant la session pour une tâche réelle",
        "Une habitude de vérification de la qualité adaptée à une équipe sans service qualité"
      ],
      note: "Fonctionne mieux avec l'équipe fondatrice réelle dans la salle, sur des tâches produit et opérations concrètes."
    }
  }
};
