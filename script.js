// ===================== SYSTÈME DE JEU GAMIFIÉ =====================

// Données des énigmes
const enigmasData = [
    {
        title: "L'Énigme de l'Empire Numérique",
        question: "Je suis coûteux, je deviens obsolète rapidement, et je crée de la dépendance. Qui suis-je ?",
        hint: "💰 Pensez aux logiciels et licences...",
        answer: "propriétaire",
        answers: [
            { text: "Un logiciel libre", correct: false },
            { text: "Un logiciel propriétaire", correct: true },
            { text: "Linux", correct: false },
            { text: "Un serveur NIRD", correct: false }
        ]
    },
    {
        title: "L'Énigme de la Durabilité",
        question: "Je peux revenir à la vie si on m'utilise différemment. Je suis souvent jeté alors que je fonctionne encore. Qui suis-je ?",
        hint: "🖥️ C'est du matériel informatique...",
        answer: "ordinateur",
        answers: [
            { text: "Un vieux ordinateur", correct: true },
            { text: "Une licence Windows", correct: false },
            { text: "Un datacentre", correct: false },
            { text: "Un cable réseau", correct: false }
        ]
    },
    {
        title: "L'Énigme de la Résistance",
        question: "Je suis gratuit, je suis transparent, et je donne la liberté. Plusieurs villages numériques m'utilisent pour résister. Qui suis-je ?",
        hint: "🐧 Il y a un manchot qui me représente...",
        answer: "linux",
        answers: [
            { text: "Windows 11", correct: false },
            { text: "Linux", correct: true },
            { text: "MacOS", correct: false },
            { text: "Android", correct: false }
        ]
    }
];

// Données des scénarios
const scenariosData = [
    {
        title: "Scénario 1: La Découverte",
        context: "Vous êtes responsable informatique d'un établissement. Les ordinateurs ont 8 ans, Windows 10 n'est plus supporté, et le budget pour de nouveaux ordinateurs est très limité. Que faites-vous ?",
        choices: [
            { 
                text: "🤦 Acheter des nouveaux ordinateurs malgré le budget limité",
                points: 0,
                feedback: "Mauvais choix - cela augmente les déchets électroniques et coûte cher !"
            },
            {
                text: "🎯 Tester Linux sur quelques machines - c'est gratuit !",
                points: 10,
                feedback: "Bon début ! Vous découvrez les alternatives libres."
            },
            {
                text: "😴 Continuer avec Windows 10 bien que ce soit risqué",
                points: 0,
                feedback: "Risqué - des failles de sécurité apparaîtront bientôt."
            }
        ]
    },
    {
        title: "Scénario 2: Le Déploiement",
        context: "Linux fonctionne bien sur les anciens ordinateurs ! Maintenant, comment déployer cela à toute l'école ?",
        choices: [
            {
                text: "🚀 Former les enseignants et élèves progressivement",
                points: 15,
                feedback: "Excellent ! Vous construisez une communauté compétente."
            },
            {
                text: "📢 Forcer le déploiement immédiatement sur tous les machines",
                points: 5,
                feedback: "Trop rapide - les utilisateurs auront du mal à s'adapter."
            },
            {
                text: "💭 Attendre que quelqu'un d'autre fasse la transition",
                points: 0,
                feedback: "Rien ne change si personne n'agit !"
            }
        ]
    },
    {
        title: "Scénario 3: La Communauté",
        context: "Votre établissement réussit sa transition ! Comment continuer ?",
        choices: [
            {
                text: "🤝 Partager votre expérience avec d'autres écoles via la Forge NIRD",
                points: 20,
                feedback: "Parfait ! Vous renforcez la communauté NIRD. David devient un armée !"
            },
            {
                text: "🔐 Garder votre solution secrète pour avoir un avantage",
                points: 0,
                feedback: "Dommage - l'esprit NIRD, c'est la collaboration et le partage !"
            },
            {
                text: "😪 Se satisfaire du résultat sans aller plus loin",
                points: 5,
                feedback: "Acceptable, mais vous manquez l'opportunité d'aider les autres."
            }
        ]
    }
];

// États du jeu
let gameState = {
    currentGameMode: 'enigmes',
    currentQuestion: 0,
    totalScore: 0,
    resistanceLevel: 0,
    badges: [],
    quizScore: 0
};

// Fonction pour changer le mode de jeu
function switchGameMode(mode) {
    gameState.currentGameMode = mode;
    gameState.currentQuestion = 0;
    
    // Masquer tous les conteneurs
    document.getElementById('enigmesContainer').classList.remove('active');
    document.getElementById('scenariosContainer').classList.remove('active');
    document.getElementById('quizContainer').classList.remove('active');
    document.getElementById('resultContainer').style.display = 'none';
    
    // Afficher le bon conteneur
    if (mode === 'enigmes') {
        document.getElementById('enigmesContainer').classList.add('active');
        displayEnigma(0);
    } else if (mode === 'scenarios') {
        document.getElementById('scenariosContainer').classList.add('active');
        displayScenario(0);
    } else if (mode === 'quiz') {
        document.getElementById('quizContainer').classList.add('active');
        displayQuestion(0);
    }
    
    // Mettre à jour le bouton actif
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
    event.target.closest('.mode-btn').classList.add('active');
}

// ===== ÉNIGMES =====
function displayEnigma(index) {
    if (index >= enigmasData.length) {
        showGameResults('énigmes');
        return;
    }
    
    const enigma = enigmasData[index];
    const container = document.getElementById('enigmaDisplay');
    
    container.innerHTML = `
        <div class="enigma-content">
            <div class="enigma-header">
                <h3 class="enigma-title">${enigma.title}</h3>
                <p class="enigma-progress">Énigme ${index + 1}/${enigmasData.length}</p>
            </div>
            <div class="enigma-question">
                <p class="enigma-text">${enigma.question}</p>
                <p class="enigma-hint">${enigma.hint}</p>
            </div>
            <div class="enigma-answers">
                ${enigma.answers.map((answer, i) => `
                    <button class="enigma-answer" onclick="selectEnigmaAnswer(${i}, ${index})">
                        ${answer.text}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

function selectEnigmaAnswer(answerIndex, enigmaIndex) {
    const enigma = enigmasData[enigmaIndex];
    const isCorrect = enigma.answers[answerIndex].correct;
    
    if (isCorrect) {
        gameState.totalScore += 15;
        gameState.resistanceLevel += 15;
    }
    
    // Désactiver les boutons
    document.querySelectorAll('.enigma-answer').forEach((btn, i) => {
        btn.disabled = true;
        if (enigma.answers[i].correct) {
            btn.classList.add('correct');
        } else if (i === answerIndex) {
            btn.classList.add('incorrect');
        }
    });
    
    setTimeout(() => {
        gameState.currentQuestion++;
        displayEnigma(gameState.currentQuestion);
        updateResistanceLevel();
    }, 2000);
}

// ===== SCÉNARIOS =====
function displayScenario(index) {
    if (index >= scenariosData.length) {
        showGameResults('scenarios');
        return;
    }
    
    const scenario = scenariosData[index];
    const container = document.getElementById('scenarioDisplay');
    
    container.innerHTML = `
        <div class="scenario-content">
            <div class="scenario-header">
                <h3 class="scenario-title">${scenario.title}</h3>
                <p class="scenario-progress">Scénario ${index + 1}/${scenariosData.length}</p>
            </div>
            <div class="scenario-context">
                <p>${scenario.context}</p>
            </div>
            <div class="scenario-choices">
                ${scenario.choices.map((choice, i) => `
                    <button class="scenario-choice" onclick="selectScenarioChoice(${i}, ${index})">
                        <span class="choice-text">${choice.text}</span>
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

function selectScenarioChoice(choiceIndex, scenarioIndex) {
    const scenario = scenariosData[scenarioIndex];
    const choice = scenario.choices[choiceIndex];
    
    gameState.totalScore += choice.points;
    gameState.resistanceLevel += choice.points;
    
    // Afficher le feedback
    const container = document.getElementById('scenarioDisplay');
    container.innerHTML = `
        <div class="scenario-feedback">
            <h4>${choice.feedback}</h4>
            <p class="points-earned">+${choice.points} points de résistance</p>
        </div>
    `;
    
    setTimeout(() => {
        gameState.currentQuestion++;
        displayScenario(gameState.currentQuestion);
        updateResistanceLevel();
    }, 3000);
}

// ===== QUIZ AMÉLIORÉ =====
const quizQuestions = [
    {
        question: "Qu'est-ce que NIRD ?",
        answers: [
            { text: "Un nouveau système d'exploitation", correct: false },
            { text: "Numérique Inclusif, Responsable et Durable", correct: true },
            { text: "Une entreprise de logiciels", correct: false },
            { text: "Un réseau social éducatif", correct: false }
        ]
    },
    {
        question: "Quel est l'un des avantages de Linux dans les établissements scolaires ?",
        answers: [
            { text: "Il nécessite des licences coûteuses", correct: false },
            { text: "Il permet de réutiliser du matériel ancien", correct: true },
            { text: "Il est uniquement compatible avec du matériel récent", correct: false },
            { text: "Il nécessite une connexion internet permanente", correct: false }
        ]
    },
    {
        question: "Quels sont les trois piliers de NIRD ?",
        answers: [
            { text: "Rapidité, Efficacité, Performance", correct: false },
            { text: "Inclusion, Responsabilité, Durabilité", correct: true },
            { text: "Innovation, Technologie, Modernité", correct: false },
            { text: "Économie, Simplicité, Accessibilité", correct: false }
        ]
    },
    {
        question: "Pourquoi la fin du support de Windows 10 pose problème ?",
        answers: [
            { text: "Les ordinateurs deviennent inutilisables alors qu'ils fonctionnent encore", correct: true },
            { text: "Windows 11 est gratuit pour tous", correct: false },
            { text: "Cela n'affecte pas les établissements scolaires", correct: false },
            { text: "Les mises à jour deviennent plus rapides", correct: false }
        ]
    },
    {
        question: "Qu'est-ce que la sobriété numérique ?",
        answers: [
            { text: "Utiliser moins d'appareils", correct: false },
            { text: "Adopter des pratiques numériques plus responsables et moins consommatrices", correct: true },
            { text: "Supprimer tous les ordinateurs", correct: false },
            { text: "Utiliser uniquement des smartphones", correct: false }
        ]
    },
    {
        question: "Quel est l'avantage des logiciels libres ?",
        answers: [
            { text: "Ils sont toujours plus chers", correct: false },
            { text: "Pas de coûts de licence et liberté d'utilisation", correct: true },
            { text: "Ils nécessitent moins de maintenance", correct: false },
            { text: "Ils sont plus difficiles à utiliser", correct: false }
        ]
    },
    {
        question: "Qui peut participer à la démarche NIRD ?",
        answers: [
            { text: "Uniquement les enseignants", correct: false },
            { text: "Uniquement les élèves", correct: false },
            { text: "Tous les acteurs : élèves, enseignants, directions, techniciens, collectivités", correct: true },
            { text: "Uniquement les collectivités territoriales", correct: false }
        ]
    },
    {
        question: "Qu'est-ce que la Forge des communs numériques éducatifs ?",
        answers: [
            { text: "Une entreprise privée", correct: false },
            { text: "Une plateforme pour mutualiser les ressources et outils libres", correct: true },
            { text: "Un système d'exploitation", correct: false },
            { text: "Un réseau social", correct: false }
        ]
    }
];

let currentQuestionIndex = 0;
let quizScore = 0;
let quizStarted = false;

function displayQuestion(index) {
    const quizContainer = document.getElementById('quizContent');
    const question = quizQuestions[index];
    
    quizContainer.innerHTML = `
        <div class="question-card">
            <h3 class="question-title">Question ${index + 1}/${quizQuestions.length}</h3>
            <h4 class="question-text">${question.question}</h4>
            <div class="answers-list">
                ${question.answers.map((answer, i) => `
                    <button class="answer-btn" onclick="selectAnswer(${i}, ${index})">
                        ${answer.text}
                    </button>
                `).join('')}
            </div>
        </div>
    `;

    updateProgress();
    quizStarted = true;
}

function selectAnswer(answerIndex, questionIndex) {
    const question = quizQuestions[questionIndex];
    const selectedAnswer = question.answers[answerIndex];
    const buttons = document.querySelectorAll('.answer-btn');
    
    buttons.forEach(btn => btn.disabled = true);
    buttons.forEach((btn, i) => {
        if (question.answers[i].correct) {
            btn.classList.add('correct');
        } else if (i === answerIndex && !selectedAnswer.correct) {
            btn.classList.add('incorrect');
        }
    });
    
    if (selectedAnswer.correct) {
        quizScore++;
        gameState.totalScore += 5;
        gameState.resistanceLevel += 5;
    }
    
    updateProgress();
    
    setTimeout(() => {
        if (questionIndex < quizQuestions.length - 1) {
            currentQuestionIndex = questionIndex + 1;
            displayQuestion(currentQuestionIndex);
        } else {
            showGameResults('quiz');
        }
    }, 2000);
}

function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const scoreElement = document.getElementById('score');
    const totalScoreElement = document.getElementById('totalScore');
    
    if (progressFill) {
        const progress = ((currentQuestionIndex + (quizStarted ? 1 : 0)) / quizQuestions.length) * 100;
        progressFill.style.width = progress + '%';
    }
    
    if (scoreElement) {
        scoreElement.textContent = quizScore;
    }
    
    if (totalScoreElement) {
        totalScoreElement.textContent = quizQuestions.length;
    }
}

// ===== SYSTÈME DE RÉSISTANCE =====
function updateResistanceLevel() {
    const resistanceFill = document.getElementById('resistanceFill');
    const resistanceLevel = document.getElementById('resistanceLevel');
    
    if (resistanceFill) {
        const percentage = Math.min((gameState.resistanceLevel / 200) * 100, 100);
        resistanceFill.style.width = percentage + '%';
    }
    
    if (resistanceLevel) {
        if (gameState.resistanceLevel < 30) {
            resistanceLevel.textContent = 'Novice 🐜';
        } else if (gameState.resistanceLevel < 60) {
            resistanceLevel.textContent = 'Apprenti 🐿️';
        } else if (gameState.resistanceLevel < 100) {
            resistanceLevel.textContent = 'Guerrier 🗡️';
        } else {
            resistanceLevel.textContent = 'Maître NIRD 👑';
        }
    }
}

// ===== RÉSULTATS =====
function showGameResults(gameMode) {
    const resultContainer = document.getElementById('resultContainer');
    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    const resultText = document.getElementById('resultText');
    
    // Masquer le contenu du jeu
    if (gameMode === 'enigmes') {
        document.getElementById('enigmesContainer').classList.remove('active');
    } else if (gameMode === 'scenarios') {
        document.getElementById('scenariosContainer').classList.remove('active');
    } else {
        document.getElementById('quizContainer').classList.remove('active');
    }
    
    resultContainer.style.display = 'block';
    
    let message = '';
    let icon = '';
    
    if (gameMode === 'enigmes') {
        message = `Vous avez gagné ${gameState.totalScore} points en résolvant les énigmes !`;
        icon = '🧩';
    } else if (gameMode === 'scenarios') {
        message = `Vous avez obtenu ${gameState.totalScore} points avec vos choix stratégiques !`;
        icon = '🎯';
    } else {
        const percentage = (quizScore / quizQuestions.length) * 100;
        message = `Quiz terminé ! Score : ${quizScore}/${quizQuestions.length}`;
        if (percentage === 100) {
            icon = '🏆';
        } else if (percentage >= 70) {
            icon = '🎉';
        } else {
            icon = '📚';
        }
    }
    
    resultIcon.textContent = icon;
    resultTitle.textContent = 'Excellent !';
    resultText.textContent = message;
    
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function resetGame() {
    gameState.currentQuestion = 0;
    currentQuestionIndex = 0;
    quizScore = 0;
    quizStarted = false;
    
    document.getElementById('resultContainer').style.display = 'none';
    switchGameMode('enigmes');
}

// ===== ROADMAP INTERACTIVE =====
function toggleStage(element) {
    // Empêcher la propagation de l'événement
    event.stopPropagation();
    
    // Récupérer tous les stages
    const allStages = document.querySelectorAll('.roadmap-stage');
    
    // Vérifier si le stage cliqué est déjà actif
    const isActive = element.classList.contains('active');
    
    // Fermer tous les autres stages avec animation
    allStages.forEach(stage => {
        if (stage !== element) {
            stage.classList.remove('active');
        }
    });
    
    // Basculer l'état du stage cliqué UNIQUEMENT
    element.classList.toggle('active');
}

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            scrollToSection(targetId.substring(1));
            navMenu.classList.remove('active');
        });
    });

    // Initialiser le jeu
    displayEnigma(0);
    calculateSavings();
    updateResistanceLevel();
});

// ===== ANCIENNES FONCTIONS CONSERVÉES =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function initializeSolutionCards() {
    const solutionCards = document.querySelectorAll('.solution-card');
    solutionCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('active');
        });
    });
}

function calculateSavings() {
    const nbEleves = parseInt(document.getElementById('nbEleves').value) || 0;
    const nbOrdinateurs = parseInt(document.getElementById('nbOrdinateurs').value) || 0;
    
    const coutLicenceParEleve = 50;
    const coutOrdinateurNouveau = 500;
    const pourcentageReutilisable = 0.6;
    
    const economieLicences = nbEleves * coutLicenceParEleve;
    const ordinateursReutilises = Math.floor(nbOrdinateurs * pourcentageReutilisable);
    const economieMateriel = ordinateursReutilises * coutOrdinateurNouveau;
    const total = economieLicences + economieMateriel;
    
    const savingLicenses = document.getElementById('savingLicenses');
    const savingHardware = document.getElementById('savingHardware');
    const savingTotal = document.getElementById('savingTotal');
    
    if (savingLicenses) savingLicenses.textContent = formatCurrency(economieLicences);
    if (savingHardware) savingHardware.textContent = ordinateursReutilises;
    if (savingTotal) savingTotal.textContent = formatCurrency(total);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 0
    }).format(amount);
}

let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});


