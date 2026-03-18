document.addEventListener('DOMContentLoaded', () => {

    // --- BASE DE DONNÉES : FORTERESSE DE LUXEMBOURG (VÉRIFIÉE) ---
    const eventsData = [
        // --- ÉVÉNEMENT 1 : LA FONDATION (963) ---
        {
            id: 1,
            year: 963,
            title: "La Fondation",
            description: "Le comte Sigefroi acquiert le rocher du Bock par un échange avec l'Abbaye Saint-Maximin.",
            image: "img/Selig_Luxembourg_from_Paffendall.jpg", 
            anecdote: "C'est l'acte de naissance officiel de la ville de Luxembourg.",
            questions: [
                { level: 1, text: "En quelle année a eu lieu la fondation de Luxembourg ?", options: ["963", "1066", "1200"], answer: "963", anecdote: "Exact ! C'est la date de l'acte d'échange des terres." },
                { level: 2, text: "Qui est le fondateur de la ville ?", options: ["Le comte Sigefroi", "Charlemagne", "Vauban"], answer: "Le comte Sigefroi", anecdote: "Bien joué ! Sigefroi (ou Siegfried) était comte des Ardennes." },
                { level: 3, text: "Quel était le nom du petit fort d'origine ?", options: ["Lucilinburhuc", "Castrum Romanum", "Mega-Fortress"], answer: "Lucilinburhuc", anecdote: "Bien joué ! Ce vieux mot signifie 'petit château' et a donné le nom Luxembourg." },
                { level: 4, text: "Sur quel rocher le château est-il construit ?", options: ["Le Bock", "Le Rocher de Monaco", "Le Mont Saint-Michel"], answer: "Le Bock", anecdote: "Bien joué ! Ce promontoire rocheux était une défense naturelle parfaite." },
                { level: 5, text: "Avec qui Sigefroi a-t-il fait l'échange ?", options: ["L'Abbaye Saint-Maximin de Trèves", "Le Roi de France", "L'Empereur romain"], answer: "L'Abbaye Saint-Maximin de Trèves", anecdote: "Bien joué ! Il a donné ses terres de Feulen contre le rocher." },
                { level: 6, text: "Quelle rivière coule au pied du rocher ?", options: ["L'Alzette", "La Moselle", "Le Rhin"], answer: "L'Alzette", anecdote: "Bien joué ! La vallée de l'Alzette entoure le rocher." },
                { level: 7, text: "Selon la légende, qui était la femme de Sigefroi ?", options: ["La fée Mélusine", "Cendrillon", "Jeanne d'Arc"], answer: "La fée Mélusine", anecdote: "Bien joué ! On dit qu'elle disparaissait dans l'Alzette sous forme de serpent." },
                { level: 8, text: "Le premier château était principalement construit en...", options: ["Bois", "Pierre de taille", "Brique rouge"], answer: "Bois", anecdote: "Bien joué ! C'était d'abord une palissade en bois avant d'être fortifiée en pierre." },
                { level: 9, text: "D'où venait la famille de Sigefroi ?", options: ["Région Moselle-Ardennes", "Italie du Nord", "Scandinavie"], answer: "Région Moselle-Ardennes", anecdote: "Bien joué ! C'était une famille noble locale puissante." },
                { level: 10, text: "Quelle route stratégique romaine passait à proximité ?", options: ["Reims-Trèves", "Paris-Berlin", "Lyon-Marseille"], answer: "Reims-Trèves", anecdote: "Excellent ! Le fort contrôlait ce carrefour commercial vital." }
            ]
        },
        // --- ÉVÉNEMENT 2 : LE SIÈGE DE LOUIS XIV (1684) ---
        {
            id: 2,
            year: 1684,
            title: "Le Siège de Louis XIV",
            description: "Les troupes françaises de Louis XIV assiègent la ville, défendue par les Espagnols.",
            image: "img/Van_der_Meulen_Prise_de_Luxembourg.jpg", 
            anecdote: "Après la prise de la ville, Vauban va transformer Luxembourg en forteresse moderne.",
            questions: [
                { level: 1, text: "Quel roi français ordonne le siège en 1684 ?", options: ["Louis XIV", "Napoléon Ier", "François Ier"], answer: "Louis XIV", anecdote: "Bien joué ! Le Roi Soleil voulait sécuriser les frontières de la France." },
                { level: 2, text: "Quel célèbre ingénieur dirige les travaux après la victoire ?", options: ["Vauban", "Eiffel", "Léonard de Vinci"], answer: "Vauban", anecdote: "Bien joué ! Sébastien Le Prestre de Vauban a modernisé toute la forteresse." },
                { level: 3, text: "Contre qui les Français se battaient-ils ?", options: ["Les Espagnols", "Les Anglais", "Les Russes"], answer: "Les Espagnols", anecdote: "Bien joué ! Luxembourg appartenait alors aux Pays-Bas espagnols." },
                { level: 4, text: "Combien de temps a duré le siège ?", options: ["Environ un mois", "Trois ans", "Une semaine"], answer: "Environ un mois", anecdote: "Bien joué ! La ville a capitulé début juin 1684 après de lourds bombardements." },
                { level: 5, text: "Qu'est-ce que Vauban a ajouté ?", options: ["Des bastions et casernes", "Des gratte-ciels", "Des ponts-levis en or"], answer: "Des bastions et casernes", anecdote: "Bien joué ! Il a renforcé les défenses pour résister aux canons modernes." },
                { level: 6, text: "Quelle arme a été décisive pour briser les murs ?", options: ["Les mortiers", "Les catapultes", "Les avions"], answer: "Les mortiers", anecdote: "Bien joué ! L'artillerie a pilonné la ville haute." },
                { level: 7, text: "La ville faisait-elle partie du 'Pré Carré' ?", options: ["Oui", "Non"], answer: "Oui", anecdote: "Bien joué ! C'était la célèbre double ligne de forteresses de Vauban." },
                { level: 8, text: "Quelle porte fortifiée date de cette époque (renforcée) ?", options: ["Porte Neuve", "Porte de Brandebourg", "Porte Noire"], answer: "Porte Neuve", anecdote: "Bien joué ! Elle était un point d'accès crucial." },
                { level: 9, text: "Combien de temps la ville est-elle restée française après 1684 ?", options: ["Jusqu'en 1697", "Toujours française", "2 ans"], answer: "Jusqu'en 1697", anecdote: "Bien joué ! Louis XIV a dû la rendre au traité de Ryswick." },
                { level: 10, text: "Malgré le départ des Français en 1697, qu'est-ce qui reste ?", options: ["Les fortifications de Vauban", "La langue française uniquement", "Rien"], answer: "Les fortifications de Vauban", anecdote: "Bien joué ! Les successeurs ont gardé et amélioré les plans de Vauban." }
            ]
        },
        // --- ÉVÉNEMENT 3 : LE GIBRALTAR DU NORD (1795) ---
        {
            id: 3,
            year: 1795,
            title: "Le Gibraltar du Nord",
            description: "Réputée imprenable, la forteresse capitule face à la France révolutionnaire par la famine.",
            image: "img/15783709-20897458.jpg", 
            anecdote: "On l'appelait 'Gibraltar du Nord' car elle était considérée comme la plus forte place d'Europe.",
            questions: [
                { level: 1, text: "Quel est le surnom de la forteresse à cette époque ?", options: ["Gibraltar du Nord", "La Grande Muraille", "Le Nid d'Aigle"], answer: "Gibraltar du Nord", anecdote: "Exact ! En référence au rocher imprenable de Gibraltar." },
                { level: 2, text: "Qui assiège la ville en 1794-1795 ?", options: ["Les Révolutionnaires français", "Les Prussiens", "Les Romains"], answer: "Les Révolutionnaires français", anecdote: "Bien joué ! Les troupes de la République encerclent la ville." },
                { level: 3, text: "Comment la ville a-t-elle été prise ?", options: ["Par la famine", "Par un assaut direct", "Par trahison"], answer: "Par la famine", anecdote: "Bien joué ! Les murs étaient trop solides, le blocus a affamé la garnison." },
                { level: 4, text: "Combien de temps a duré le blocus ?", options: ["7 mois", "3 jours", "2 ans"], answer: "7 mois", anecdote: "Bien joué ! Un des sièges les plus longs et pénibles." },
                { level: 5, text: "Qui a dit 'C'est la plus forte place du monde après Gibraltar' ?", options: ["Lazare Carnot", "Napoléon", "Robespierre"], answer: "Lazare Carnot", anecdote: "Excellent ! L'organisateur de la victoire l'a admis lui-même." },
                { level: 6, text: "Après 1815, qui installe une garnison dans la forteresse ?", options: ["La Prusse", "La Russie", "L'Angleterre"], answer: "La Prusse", anecdote: "Bien joué ! Luxembourg devient une forteresse fédérale allemande." },
                { level: 7, text: "Quelle était la couleur de l'uniforme des soldats de la garnison après 1815 ?", options: ["Bleu", "Rouge", "Vert"], answer: "Bleu", anecdote: "Bien joué ! Les soldats prussiens en bleu étaient omniprésents." },
                { level: 8, text: "Combien de ceintures de remparts y avait-il ?", options: ["3 ceintures", "1 seule", "Aucune"], answer: "3 ceintures", anecdote: "Bien joué ! Un système défensif en profondeur." },
                { level: 9, text: "Les souterrains (casemates) s'étendaient sur...", options: ["23 km", "2 km", "100 km"], answer: "23 km", anecdote: "Impressionnant ! Un véritable labyrinthe sous la ville." },
                { level: 10, text: "La population aimait-elle la présence de la garnison ?", options: ["Non, c'était lourd", "Oui, ils adoraient"], answer: "Non, c'était lourd", anecdote: "Bien joué ! Les soldats étaient parfois plus nombreux que les civils !" }
            ]
        },
        // --- ÉVÉNEMENT 4 : LE DÉMANTÈLEMENT (1867) ---
        {
            id: 4,
            year: 1867,
            title: "Le Démantèlement",
            description: "Le Luxembourg devient un état neutre et doit détruire sa forteresse.",
            image: "img/8447278-13333938.jpg", 
            anecdote: "C'était la condition pour que la France et la Prusse ne se fassent pas la guerre pour Luxembourg.",
            questions: [
                { level: 1, text: "Quel traité de 1867 décide du sort de la forteresse ?", options: ["Le Traité de Londres", "Le Traité de Versailles", "Le Traité de Rome"], answer: "Le Traité de Londres", anecdote: "Bien joué ! Les grandes puissances imposent la neutralité." },
                { level: 2, text: "Quelle était la condition de cette neutralité ?", options: ["Détruire la forteresse", "Donner la ville à la France", "Payer une amende"], answer: "Détruire la forteresse", anecdote: "Exact ! Une ville sans murs ne fait plus peur aux voisins." },
                { level: 3, text: "Combien d'années a duré la démolition ?", options: ["16 ans", "1 an", "6 mois"], answer: "16 ans", anecdote: "Bien joué ! De 1867 à 1883, un chantier titanesque." },
                { level: 4, text: "Qu'est-ce qui a remplacé les remparts ?", options: ["Des parcs et boulevards", "Des usines", "Un lac"], answer: "Des parcs et boulevards", anecdote: "Bien joué ! La ceinture verte de la ville date de là." },
                { level: 5, text: "Quel pourcentage des fortifications a été conservé ?", options: ["Environ 10%", "Tout", "50%"], answer: "Environ 10%", anecdote: "Bien joué ! Seulement quelques vestiges comme les Casemates." },
                { level: 6, text: "Quel était le nom de l'ingénieur chargé de la démolition ?", options: ["Antoine Wames", "Gustave Eiffel", "Baron Haussmann"], answer: "Antoine Wames", anecdote: "Excellent ! Une question difficile. Il a supervisé les travaux." },
                { level: 7, text: "Qui a payé pour la destruction ?", options: ["Le Luxembourg", "La France", "L'Allemagne"], answer: "Le Luxembourg", anecdote: "Bien joué ! La vente des terrains libérés a financé les travaux." },
                { level: 8, text: "L'ouverture de la ville a permis le développement de...", options: ["L'industrie et du train", "L'agriculture", "La pêche"], answer: "L'industrie et du train", anecdote: "Bien joué ! La ville a enfin pu s'étendre hors du rocher." },
                { level: 9, text: "Le Parc Municipal (Petryruss) est situé sur...", options: ["Les anciens forts", "Une ancienne forêt"], answer: "Les anciens forts", anecdote: "Bien joué ! Il suit le tracé des anciennes défenses." },
                { level: 10, text: "Quel pays garantissait la neutralité ?", options: ["L'Angleterre (et les puissances)", "Les États-Unis", "La Chine"], answer: "L'Angleterre (et les puissances)", anecdote: "Bien joué ! Le Royaume-Uni a joué un rôle clé." }
            ]
        },
        // --- ÉVÉNEMENT 5 : ABRIS ET GUERRES (1940-1944) ---
        {
            id: 5,
            year: 1940,
            title: "Abris et Guerres",
            description: "Pendant la Seconde Guerre mondiale, les Casemates protègent la population.",
            image: "img/httpsappvisitluxembourgcomimages24272-resize-1680x1050x100.jpg", 
            anecdote: "Les vieux souterrains de Vauban ont sauvé des milliers de vies contre les bombes aériennes.",
            questions: [
                { level: 1, text: "Quelle armée envahit le Luxembourg en mai 1940 ?", options: ["L'Allemagne nazie", "La France", "L'URSS"], answer: "L'Allemagne nazie", anecdote: "Bien joué ! La neutralité a été violée une nouvelle fois." },
                { level: 2, text: "À quoi servaient les Casemates pendant la guerre ?", options: ["Abris anti-aériens", "Prison", "Musée"], answer: "Abris anti-aériens", anecdote: "Bien joué ! Pour se protéger des bombardements." },
                { level: 3, text: "Combien de personnes pouvaient s'y réfugier ?", options: ["35 000", "500", "100"], answer: "35 000", anecdote: "Impressionnant ! Quasiment toute la population de la ville à l'époque." },
                { level: 4, text: "Qui était la souveraine du Luxembourg à cette époque ?", options: ["La Grande-Duchesse Charlotte", "Marie-Thérèse", "Joséphine"], answer: "La Grande-Duchesse Charlotte", anecdote: "Bien joué ! Elle est partie en exil pour diriger la résistance." },
                { level: 5, text: "A-t-on modifié les Casemates pour les civils ?", options: ["Oui, cloisons et cuisines", "Non, laissées brutes"], answer: "Oui, cloisons et cuisines", anecdote: "Bien joué ! On a installé un confort sommaire pour y vivre des heures." },
                { level: 6, text: "Qui libère la ville en septembre 1944 ?", options: ["Les Américains", "Les Anglais", "Les Russes"], answer: "Les Américains", anecdote: "Bien joué ! Les troupes US arrivent le 10 septembre." },
                { level: 7, text: "Quelle grande bataille a suivi la libération de la ville ?", options: ["La Bataille des Ardennes", "La Bataille de Verdun", "Le D-Day"], answer: "La Bataille des Ardennes", anecdote: "Bien joué ! Hitler a tenté une contre-attaque surprise au Nord." },
                { level: 8, text: "Y a-t-il eu des combats DANS les Casemates ?", options: ["Non, protection passive", "Oui, des fusillades"], answer: "Non, protection passive", anecdote: "Bien joué ! Elles ne servaient plus à la guerre active." },
                { level: 9, text: "Le 'Canon de midi' fonctionnait-il encore ?", options: ["Non", "Oui"], answer: "Non", anecdote: "Bien joué ! C'était fini depuis longtemps." },
                { level: 10, text: "Voit-on encore des traces de cette époque dans la ville ?", options: ["Oui, monuments et impacts", "Non, tout est neuf"], answer: "Oui, monuments et impacts", anecdote: "Bien joué ! La ville garde la mémoire de cette période sombre." }
            ]
        },
        // --- ÉVÉNEMENT 6 : PATRIMOINE MONDIAL (1994) ---
        {
            id: 6,
            year: 1994,
            title: "Patrimoine Mondial",
            description: "La forteresse et la vieille ville sont inscrites au patrimoine mondial de l'UNESCO.",
            image: "img/Luxembourg_City_Fat_Betty_Run_23_-_Gregor_Lengler.jpg", 
            anecdote: "C'est la reconnaissance que l'histoire de cette forteresse a une valeur universelle.",
            questions: [
                { level: 1, text: "En quelle année le site est-il classé à l'UNESCO ?", options: ["1994", "2000", "2020"], answer: "1994", anecdote: "Exact ! Une date clé pour le tourisme luxembourgeois." },
                { level: 2, text: "Quelle partie est classée ?", options: ["Vieux quartiers et fortifications", "Juste le Palais", "Le quartier moderne"], answer: "Vieux quartiers et fortifications", anecdote: "Bien joué ! L'ensemble de la ville haute et du Grund." },
                { level: 3, text: "Combien de kilomètres de casemates peut-on visiter ?", options: ["17 km", "50 km", "1 km"], answer: "17 km", anecdote: "Bien joué ! Sur les 23 km d'origine, une grande partie reste accessible." },
                { level: 4, text: "Quelle est l'attraction n°1 de la ville ?", options: ["Les Casemates du Bock", "Le cinéma", "La piscine"], answer: "Les Casemates du Bock", anecdote: "Bien joué ! Elles attirent des touristes du monde entier." },
                { level: 5, text: "Comment surnomme-t-on le 'Chemin de la Corniche' ?", options: ["Le plus beau balcon d'Europe", "La rue la plus longue", "Le mur de l'Est"], answer: "Le plus beau balcon d'Europe", anecdote: "Bien joué ! La vue sur la vallée est spectaculaire." },
                { level: 6, text: "Quelle est la devise nationale du Luxembourg ?", options: ["Mir wëlle bleiwe wat mir sinn", "Liberté Égalité Fraternité", "In God We Trust"], answer: "Mir wëlle bleiwe wat mir sinn", anecdote: "Bien joué ! 'Nous voulons rester ce que nous sommes'." },
                { level: 7, text: "Où se trouve le Musée de la Forteresse ?", options: ["Au Fort Thüngen (Dräi Eechelen)", "Au Palais Grand-Ducal", "Dans une cave"], answer: "Au Fort Thüngen (Dräi Eechelen)", anecdote: "Bien joué ! Dans le parc, juste à côté du quartier européen." },
                { level: 8, text: "Le rocher du Bock est-il plein ou creux ?", options: ["Creux (galeries)", "Plein"], answer: "Creux (galeries)", anecdote: "Bien joué ! C'est un véritable gruyère." },
                { level: 9, text: "Le site sert-il encore à la défense militaire ?", options: ["Non, tourisme et mémoire", "Oui, base secrète"], answer: "Non, tourisme et mémoire", anecdote: "Bien joué ! C'est un lieu de paix désormais." },
                { level: 10, text: "L'UNESCO protège le site pour...", options: ["Les générations futures", "Le vendre", "Le fermer"], answer: "Les générations futures", anecdote: "Bien joué ! C'est un patrimoine à transmettre." }
            ]
        }
    ];

    // --- VARIABLES D'ÉTAT DU JEU ---
    let score = 0;
    let currentEventIndex = 0;
    let eventsQueue = [];
    let currentEvent = null;
    let currentDifficulty = 1;
    let currentQuestion = null;
    let hasPlayedGame = false;
    let currentEventLevelsCompleted = [];
    let currentEventTrophyWon = false;
    let totalTrophies = 0;
    const LEVELS_TO_COMPLETE = 5; // Nombre de questions pour débloquer la suite
    const TOTAL_LEVELS = 10;

    // --- CONSTANTES DE LA FRISE (LUXEMBOURG) ---
    const TIMELINE_START_YEAR = 950; 
    const TIMELINE_END_YEAR = 2000;
    const TIMELINE_WIDTH_PX = 8000; // Augmenté pour éviter l'écrasement des dates récentes

    // --- SÉLECTEURS DOM ---
    const audio = {
        bgMusic: document.getElementById('bg-music'),
        popSound: document.getElementById('pop-sound')
    };
    
    const screens = {
        home: document.getElementById('home-screen'),
        game: document.getElementById('game-screen'),
        end: document.getElementById('end-screen')
    };

    const hud = {
        scoreDisplay: document.getElementById('score-display').querySelector('strong'),
        eventCounter: document.getElementById('event-counter').querySelector('strong'),
        trophyCount: document.getElementById('trophy-count'),
        backToMenuBtn: document.getElementById('back-to-menu-btn')
    };

    const homeElements = {
        playBtn: document.getElementById('play-btn'),
        rulesBtn: document.getElementById('rules-btn')
    };

    const gameElements = {
        gameArea: document.getElementById('game-area'),
        interactionPanel: document.getElementById('interaction-panel'),
        eventCard: {
            image: document.getElementById('event-image'),
            title: document.getElementById('event-title'),
            description: document.getElementById('event-description')
        },
        phases: {
            estimation: document.getElementById('estimation-phase'),
            question: document.getElementById('question-phase'),
            feedback: document.getElementById('feedback-phase')
        },
        estimationPhase: {
            slider: document.getElementById('difficulty-slider'),
            valueDisplay: document.getElementById('difficulty-value').querySelector('strong'),
            completionTracker: document.getElementById('completion-tracker'),
            submitBtn: document.getElementById('submit-difficulty-btn'),
            placeBtn: document.getElementById('place-on-timeline-btn')
        },
        questionPhase: {
            text: document.getElementById('question-text'),
            qcmAnswers: document.getElementById('qcm-answers')
        },
        feedbackPhase: {
            title: document.getElementById('feedback-title'),
            anecdote: document.getElementById('anecdote-text'),
            continueBtn: document.getElementById('feedback-continue-btn')
        },
        timeline: {
            container: document.getElementById('timeline-container'),
            instructions: document.getElementById('timeline-instructions'),
            wrapper: document.getElementById('timeline-wrapper'),
            timeline: document.getElementById('timeline'),
            draggable: document.getElementById('draggable-event'),
            draggableTitle: document.getElementById('draggable-event-title')
        }
    };

    const endElements = {
        finalScore: document.getElementById('final-score'),
        medalImg: document.getElementById('medal-img'),
        replayBtn: document.getElementById('replay-btn')
    };


    // --- FONCTIONS UTILITAIRES ---

    function playPopSound() {
        try {
            audio.popSound.currentTime = 0; 
            audio.popSound.play().catch(e => { });
        } catch (e) { }
    }
    
    // Fonction pour mélanger un tableau (Anti-Prévisibilité)
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
    
    function updateTrophyDisplay() {
        hud.trophyCount.textContent = totalTrophies;
    }

    // --- GESTION DU JEU ---

    function startGame() {
        playPopSound(); 
        hasPlayedGame = true; 
        
        try {
            audio.bgMusic.volume = 0.3; 
            audio.bgMusic.play().catch(e => { console.warn("Musique non chargée", e) });
        } catch (e) { /* ignore */ }

        score = 0;
        currentEventIndex = 0;
        eventsQueue = [...eventsData];
        totalTrophies = 0;
        updateTrophyDisplay();

        updateHud();
        setupTimeline();
        document.querySelectorAll('.placed-event').forEach(marker => marker.remove());
        
        loadEvent(eventsQueue[currentEventIndex]);

        switchScreen(screens.game);
    }

    function showRules() {
        playPopSound();
        alert("📜 RÈGLES DU JEU 📜\n\n1. But du jeu : Reconstituer l'histoire de la Forteresse de Luxembourg.\n2. Progression : Répondez correctement à au moins 5 questions sur 10 pour débloquer le placement sur la frise.\n3. Trophées : Si vous répondez aux 10 questions d'un événement, vous gagnez un Trophée Luxembourg !\n\nRamassez les 6 trophées pour devenir un expert !");
    }

    function switchScreen(targetScreen) {
        Object.values(screens).forEach(screen => {
            screen.classList.remove('active');
        });
        targetScreen.classList.add('active');
    }

    function loadEvent(event) {
        if (!event) {
            endGame();
            return;
        }
        
        console.log(`Chargement de l'événement: ${event.title}`);
        currentEvent = event;
        currentEventLevelsCompleted = [];
        currentEventTrophyWon = false;

        gameElements.eventCard.image.style.backgroundImage = `url('${event.image}')`;
        gameElements.eventCard.title.textContent = event.title;
        gameElements.eventCard.description.textContent = event.description;

        gameElements.timeline.draggable.classList.add('hidden');
        gameElements.timeline.instructions.classList.add('hidden');
        gameElements.interactionPanel.classList.remove('hidden');
        document.querySelector('.timeline-slot')?.remove();
        
        updateCompletionTracker();
        switchPhase(gameElements.phases.estimation);
    }
    
    function updateCompletionTracker() {
        const count = currentEventLevelsCompleted.length;
        const tracker = gameElements.estimationPhase.completionTracker;
        const placeBtn = gameElements.estimationPhase.placeBtn;

        if (count < TOTAL_LEVELS) {
            tracker.textContent = `Niveaux réussis: ${count} / ${TOTAL_LEVELS}`;
            tracker.classList.remove('completed');
        } else {
            tracker.textContent = "ÉVÉNEMENT TERMINÉ ! (10/10)";
            tracker.classList.add('completed');
        }

        // Apparition du bouton "Placer" après 5 réussites
        if (count >= LEVELS_TO_COMPLETE) {
            placeBtn.classList.remove('hidden');
            
            // Gestion Trophée Parfait
            if (count >= TOTAL_LEVELS && !currentEventTrophyWon) {
                currentEventTrophyWon = true;
                totalTrophies++;
                updateTrophyDisplay();
            }
        } else {
            placeBtn.classList.add('hidden');
        }
    }

    function switchPhase(targetPhase) {
        Object.values(gameElements.phases).forEach(phase => {
            phase.classList.remove('active');
        });
        if (targetPhase) {
            targetPhase.classList.add('active');
        }
    }

    function updateHud() {
        hud.scoreDisplay.textContent = score;
        hud.eventCounter.textContent = `Événement ${currentEventIndex + 1} / ${eventsQueue.length}`;
    }

    function displayQuestion() {
        currentQuestion = currentEvent.questions.find(q => q.level === currentDifficulty);
        
        if (!currentQuestion) {
            currentQuestion = currentEvent.questions[0]; 
            if(!currentQuestion) {
                 alert("Erreur données questions."); return;
            }
        }

        gameElements.questionPhase.qcmAnswers.innerHTML = ''; 
        gameElements.questionPhase.text.textContent = `(Niveau ${currentDifficulty}) ${currentQuestion.text}`;

        // MÉLANGE DES RÉPONSES ICI (Shuffle)
        // On crée une copie pour ne pas mélanger l'ordre original définitivement
        const shuffledOptions = shuffleArray([...currentQuestion.options]);

        shuffledOptions.forEach(option => {
            const button = document.createElement('button');
            button.classList.add('qcm-btn');
            button.textContent = option;
            button.addEventListener('click', () => {
                playPopSound(); 
                checkAnswer(option, button);
            });
            gameElements.questionPhase.qcmAnswers.appendChild(button);
        });

        switchPhase(gameElements.phases.question);
    }

    function checkAnswer(selectedAnswer, button) {
        const isCorrect = (selectedAnswer === currentQuestion.answer);

        Array.from(gameElements.questionPhase.qcmAnswers.children).forEach(btn => {
            btn.disabled = true;
            if(btn.textContent === currentQuestion.answer) {
                btn.classList.add('correct');
            }
        });

        if (isCorrect) {
            handleCorrectAnswer();
        } else {
            handleIncorrectAnswer(button);
        }
    }
    
    function handleCorrectAnswer() {
        gameElements.feedbackPhase.title.textContent = "Bien joué !";
        gameElements.feedbackPhase.title.className = "correct";
        
        gameElements.feedbackPhase.anecdote.textContent = currentQuestion.anecdote || currentEvent.anecdote;
        
        if (!currentEventLevelsCompleted.includes(currentDifficulty)) {
            score += currentDifficulty * 10;
            currentEventLevelsCompleted.push(currentDifficulty);
            updateCompletionTracker();
        }
        
        gameElements.feedbackPhase.continueBtn.textContent = "Continuer";
        gameElements.feedbackPhase.continueBtn.onclick = () => switchPhase(gameElements.phases.estimation);
        
        setTimeout(() => switchPhase(gameElements.phases.feedback), 1000);
    }
    
    function handleIncorrectAnswer(button) {
        button.classList.add('incorrect');
        gameElements.phases.question.style.animation = 'shake 0.5s';
        setTimeout(() => gameElements.phases.question.style.animation = '', 500);

        gameElements.feedbackPhase.title.textContent = "Dommage...";
        gameElements.feedbackPhase.title.className = "incorrect";
        gameElements.feedbackPhase.anecdote.textContent = "Vous ne marquez pas de points pour ce niveau.";
        
        gameElements.feedbackPhase.continueBtn.textContent = "Continuer";
        gameElements.feedbackPhase.continueBtn.onclick = () => switchPhase(gameElements.phases.estimation);
        
        setTimeout(() => switchPhase(gameElements.phases.feedback), 1000);
    }


    function setupTimelinePhase() {
        playPopSound(); 
        
        gameElements.interactionPanel.classList.add('hidden');
        
        gameElements.timeline.instructions.classList.remove('hidden');
        gameElements.timeline.draggable.classList.remove('hidden');
        gameElements.timeline.draggableTitle.textContent = currentEvent.title;
        
        const correctPx = yearToPx(currentEvent.year);
        const slot = document.createElement('div');
        slot.classList.add('timeline-slot');
        slot.style.left = `${correctPx}px`;
        
        slot.addEventListener('dragover', (e) => e.preventDefault());
        slot.addEventListener('drop', handleSlotDrop);
        
        gameElements.timeline.timeline.appendChild(slot);

        const targetScroll = correctPx - (gameElements.timeline.wrapper.clientWidth / 2);
        gameElements.timeline.wrapper.scrollTo({
            left: targetScroll,
            behavior: 'smooth'
        });
    }

    function setupTimeline() {
        gameElements.timeline.timeline.innerHTML = ''; 
        const yearRange = TIMELINE_END_YEAR - TIMELINE_START_YEAR;

        // Création des marqueurs tous les 10 ans pour alléger la frise
        for (let i = 0; i <= yearRange; i++) {
            const year = TIMELINE_START_YEAR + i;
            
            if (year % 10 === 0) {
                const marker = document.createElement('div');
                marker.classList.add('year-marker');
                
                const leftPos = (i / yearRange) * 100;
                marker.style.left = `${leftPos}%`;

                // Marqueur majeur tous les 50 ans
                if (year % 50 === 0) {
                    marker.classList.add('decade'); 
                    marker.dataset.year = year;
                } else {
                    // Marqueur mineur
                    marker.classList.add('half-decade');
                    marker.style.height = '50%';
                    marker.style.top = '25%';
                }
                gameElements.timeline.timeline.appendChild(marker);
            }
        }
        
        // On s'assure que la largeur du conteneur est bien appliquée en CSS via JS si besoin
        gameElements.timeline.timeline.style.width = `${TIMELINE_WIDTH_PX}px`;
    }
    
    function handleSlotDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        gameElements.timeline.draggable.classList.remove('dragging');
        
        score += 50;
        updateHud();
        
        gameElements.timeline.draggable.style.transform = 'translate(-50%, -50%)'; 

        const slot = document.querySelector('.timeline-slot');
        if (slot) {
            placeEventOnTimeline(currentEvent, slot.style.left);
            slot.remove();
        }
        
        gameElements.timeline.draggable.classList.add('hidden');
        gameElements.timeline.instructions.classList.add('hidden');
        
        setTimeout(goToNextEvent, 1200);
    }

    function handleTimelineDrop(e) {
        e.preventDefault();
        gameElements.timeline.draggable.classList.remove('dragging');
        gameElements.timeline.draggable.style.animation = 'shake 0.5s';
        setTimeout(() => gameElements.timeline.draggable.style.animation = '', 500);
    }

    function placeEventOnTimeline(event, positionPx) {
        const marker = document.createElement('div');
        marker.classList.add('placed-event');
        marker.style.left = positionPx;
        marker.dataset.title = `${event.title} (${event.year})`;
        gameElements.timeline.timeline.appendChild(marker);
    }

    function goToNextEvent() {
        currentEventIndex++;
        if (currentEventIndex < eventsQueue.length) {
            loadEvent(eventsQueue[currentEventIndex]);
            updateHud();
        } else {
            endGame();
        }
    }

    function endGame() {
        try {
            audio.bgMusic.pause();
            audio.bgMusic.currentTime = 0;
        } catch (e) { /* ignore */ }

        // Calcul du score max : (55 par événement si 10 questions + 50 placement) * 6
        // 1+2+3..10 = 55 points de questions. + 50 points de placement = 105 pts/event
        const maxScorePossible = eventsQueue.length * 105; 
        const scorePercent = (score / maxScorePossible) * 100; 

        // Image de médaille par défaut (changez selon le % si vous avez d'autres images)
        endElements.medalImg.src = "img/trophy-custom.png"; 
        
        endElements.finalScore.textContent = `${score} / ${maxScorePossible}`;
        switchScreen(screens.end);
    }

    function setGameHeight() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    function yearToPx(year) {
        const yearRange = TIMELINE_END_YEAR - TIMELINE_START_YEAR;
        // Calcul précis basé sur la largeur réelle définie
        return ((year - TIMELINE_START_YEAR) / yearRange) * TIMELINE_WIDTH_PX;
    }

    window.addEventListener('resize', setGameHeight);
    window.addEventListener('orientationchange', setGameHeight);
    setGameHeight(); 

    homeElements.playBtn.addEventListener('click', startGame);
    
    // Écouteur pour le nouveau bouton Règles
    if(homeElements.rulesBtn) {
        homeElements.rulesBtn.addEventListener('click', showRules);
    }

    endElements.replayBtn.addEventListener('click', () => {
        playPopSound(); 
        startGame();
    });

    gameElements.estimationPhase.slider.addEventListener('input', (e) => {
        gameElements.estimationPhase.valueDisplay.textContent = e.target.value;
    });
    
    gameElements.estimationPhase.submitBtn.addEventListener('click', () => {
        currentDifficulty = parseInt(gameElements.estimationPhase.slider.value, 10);
        
        if (currentEventLevelsCompleted.includes(currentDifficulty)) {
            alert("Vous avez déjà réussi ce niveau. Choisissez-en un autre !");
            return;
        }
        
        playPopSound();
        displayQuestion();
    });
    
    gameElements.estimationPhase.placeBtn.addEventListener('click', () => {
        playPopSound();
        setupTimelinePhase(); 
    });

    gameElements.feedbackPhase.continueBtn.addEventListener('click', () => {
        playPopSound();
    });

    hud.backToMenuBtn.addEventListener('click', () => {
        playPopSound();
        try {
            audio.bgMusic.pause();
            audio.bgMusic.currentTime = 0;
        } catch (e) { /* ignore */ }
        
        switchScreen(screens.home);
    });

    // Gestion Drag & Drop Souris
    gameElements.timeline.draggable.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', currentEvent.id);
        e.dataTransfer.effectAllowed = 'move';
        setTimeout(() => gameElements.timeline.draggable.classList.add('dragging'), 0); 
    });

    gameElements.timeline.draggable.addEventListener('dragend', (e) => {
        gameElements.timeline.draggable.classList.remove('dragging');
    });

    gameElements.timeline.timeline.addEventListener('dragover', (e) => {
        e.preventDefault(); 
        e.dataTransfer.dropEffect = 'move';
    });
    
    gameElements.timeline.timeline.addEventListener('drop', handleTimelineDrop);

    // Gestion Drag & Drop Tactile (Mobile)
    const draggable = gameElements.timeline.draggable;
    let isDragging = false;

    draggable.addEventListener('touchstart', (e) => {
        if(e.target.id !== 'draggable-event' && e.target.parentElement.id !== 'draggable-event') return;
        isDragging = true;
        draggable.classList.add('dragging');
        e.preventDefault(); 
    }, {passive: false});

    draggable.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const touch = e.touches[0];
        
        draggable.style.position = 'fixed';
        draggable.style.left = `${touch.clientX}px`;
        draggable.style.top = `${touch.clientY}px`;
        draggable.style.transform = 'translate(-50%, -50%)';
        
        e.preventDefault(); 
    }, {passive: false});

    draggable.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        isDragging = false;
        draggable.classList.remove('dragging');
        
        const touch = e.changedTouches[0];
        const slot = document.querySelector('.timeline-slot');
        
        if (slot) {
            const slotRect = slot.getBoundingClientRect();
            if (touch.clientX >= slotRect.left && touch.clientX <= slotRect.right &&
                touch.clientY >= slotRect.top && touch.clientY <= slotRect.bottom) {
                
                handleSlotDrop(new Event('drop')); 
                
                draggable.style.position = '';
                draggable.style.left = '';
                draggable.style.top = '';
            } else {
                draggable.style.position = '';
                draggable.style.left = '';
                draggable.style.top = '';
                draggable.style.transform = '';
                handleTimelineDrop(new Event('drop')); 
            }
        } else {
             draggable.style.position = '';
             draggable.style.left = '';
             draggable.style.top = '';
             draggable.style.transform = '';
        }
    });
});