/**
 * Truth or Dare Game
 * Categories: Classic, Party, Spicy, Kids
 */

// Game Data - 100+ Questions/Challenges
const gameData = {
    classic: {
        truth: [
            "What's the most embarrassing thing you've ever done?",
            "Have you ever lied to your best friend?",
            "What's your biggest fear?",
            "What's the worst gift you've ever received?",
            "Have you ever cheated on a test?",
            "What's your most annoying habit?",
            "Who was your first crush?",
            "What's the weirdest dream you've ever had?",
            "Have you ever stolen something?",
            "What's your biggest regret?",
            "What's the most childish thing you still do?",
            "Have you ever been caught doing something you shouldn't?",
            "What's your guilty pleasure?",
            "What's the worst lie you've ever told?",
            "Have you ever peeked at someone's phone?",
            "What's your most embarrassing nickname?",
            "What's the strangest place you've fallen asleep?",
            "Have you ever pretended to be sick to get out of something?",
            "What's the most trouble you've ever been in?",
            "What's something you're glad your parents don't know about you?",
            "Have you ever had a crush on a friend's sibling?",
            "What's the worst date you've ever been on?",
            "What's your most irrational fear?",
            "Have you ever ghosted someone?",
            "What's the most money you've ever wasted?"
        ],
        dare: [
            "Do your best impression of someone in the room",
            "Sing a song chosen by the group",
            "Text your crush something random",
            "Do 20 jumping jacks",
            "Eat a spoonful of a condiment chosen by the group",
            "Let someone style your hair however they want",
            "Speak in an accent for the next 3 rounds",
            "Show the last photo in your camera roll",
            "Do your best dance move",
            "Call a friend and sing them a song",
            "Let someone draw on your face with a marker",
            "Eat something without using your hands",
            "Do a handstand against the wall",
            "Make up a rap about someone in the room",
            "Hold an ice cube in your hand until it melts",
            "Post an embarrassing photo on social media",
            "Do your best animal impression",
            "Let someone tickle you for 30 seconds",
            "Eat a raw onion slice",
            "Do the worm dance",
            "Call your parents and tell them you love them dramatically",
            "Wear your clothes backward for the rest of the game",
            "Do 50 squats",
            "Make funny faces for 1 minute straight",
            "Let the group give you a new nickname for the day"
        ]
    },
    party: {
        truth: [
            "What's the drunkest you've ever been?",
            "Have you ever kissed someone in this room?",
            "What's your go-to party trick?",
            "Have you ever had a one-night stand?",
            "What's the wildest thing you've done at a party?",
            "Who's the most attractive person here?",
            "Have you ever danced on a table?",
            "What's your signature dance move?",
            "Have you ever been kicked out of a bar or club?",
            "What's the most embarrassing thing you've done while drunk?",
            "Have you ever had a crush on a friend's partner?",
            "What's your favorite drinking game?",
            "Have you ever sent a text you regretted while drunk?",
            "What's the latest you've ever stayed out partying?",
            "Have you ever lost something important while partying?",
            "What's your worst hangover story?",
            "Have you ever made out with a stranger?",
            "What's the most expensive bar tab you've had?",
            "Have you ever been in a bar fight?",
            "What's your party anthem?",
            "Have you ever skinny dipped?",
            "What's the craziest dare you've ever accepted?",
            "Have you ever lied about your age to get into somewhere?",
            "What's your most memorable party moment?",
            "Have you ever had a vacation romance?"
        ],
        dare: [
            "Take a shot (or drink a full glass of water)",
            "Do a body shot off someone",
            "Dance without music for 1 minute",
            "Give someone a lap dance",
            "Play the next round with your eyes closed",
            "Let someone give you a makeover",
            "Do a keg stand (or hold a plank for 30 seconds)",
            "Kiss the person to your left",
            "Do your best twerk",
            "Let the group create a cocktail for you to drink",
            "Serenade someone in the room",
            "Do a trust fall with someone",
            "Play air guitar like a rockstar for 1 minute",
            "Give someone a piggyback ride around the room",
            "Do the splits (or try your best)",
            "Let someone write a status on your social media",
            "Chug a drink in 10 seconds",
            "Do a human pyramid with others",
            "Play the next round speaking only in whispers",
            "Let someone wax a small patch of your body",
            "Do a cartwheel",
            "Kiss someone's foot",
            "Do a backflip (or forward roll)",
            "Let the group pick your outfit for your next outing",
            "Do a conga line with everyone"
        ]
    },
    spicy: {
        truth: [
            "What's your biggest turn-on?",
            "Have you ever had a friends-with-benefits situation?",
            "What's your favorite position?",
            "Have you ever sent nudes?",
            "What's the kinkiest thing you've ever done?",
            "Have you ever had a threesome?",
            "What's your secret fantasy?",
            "Have you ever used toys?",
            "What's the most public place you've hooked up?",
            "Have you ever been caught having sex?",
            "What's your favorite body part on yourself?",
            "Have you ever had phone sex?",
            "What's the longest you've gone without sex?",
            "Have you ever watched adult content with a partner?",
            "What's your most embarrassing sex story?",
            "Have you ever role-played?",
            "What's the weirdest place you've fantasized about?",
            "Have you ever had a sex dream about someone here?",
            "What's your favorite type of foreplay?",
            "Have you ever used handcuffs or restraints?",
            "What's the most adventurous place you've had sex?",
            "Have you ever had a one-night stand you regretted?",
            "What's your biggest sexual regret?",
            "Have you ever faked it?",
            "What's something you've always wanted to try but haven't?"
        ],
        dare: [
            "Kiss someone passionately for 10 seconds",
            "Give someone a hickey",
            "Do a strip tease (keep it PG-13)",
            "Let someone blindfold you for 2 minutes",
            "Give someone a sensual massage for 1 minute",
            "Whisper something dirty in someone's ear",
            "Sit on someone's lap for the next round",
            "Kiss someone's neck",
            "Do your best sexy dance",
            "Let someone feed you something seductively",
            "Give someone a love bite",
            "Roleplay meeting someone at a bar for 2 minutes",
            "Let someone handcuff you (loosely) for 1 round",
            "Kiss someone with an ice cube in your mouth",
            "Do a body shot off someone's stomach",
            "Give someone a foot massage",
            "Let someone draw a heart on your body",
            "Kiss someone while blindfolded",
            "Do a sexy crawl across the floor",
            "Let someone nibble on your ear",
            "Give someone a back massage with your eyes closed",
            "Kiss someone's hand like a Victorian suitor",
            "Do your best 'come hither' look at someone",
            "Let someone tickle you until you beg for mercy",
            "Kiss someone while someone else watches"
        ]
    },
    kids: {
        truth: [
            "What's your favorite cartoon?",
            "What's the silliest thing you've ever done?",
            "Have you ever eaten something off the floor?",
            "What's your favorite ice cream flavor?",
            "What's the funniest joke you know?",
            "Have you ever blamed something on a sibling?",
            "What's your favorite game to play?",
            "What's the weirdest food you've ever tried?",
            "Have you ever picked your nose?",
            "What's your favorite subject in school?",
            "What's the most annoying thing your sibling does?",
            "Have you ever cheated in a game?",
            "What's your favorite animal?",
            "What's the best gift you've ever received?",
            "Have you ever pretended to be asleep?",
            "What's your favorite thing to do on weekends?",
            "What's the messiest you've ever been?",
            "Have you ever laughed so hard you cried?",
            "What's your favorite book?",
            "What's the most embarrassing thing your parents have done?",
            "Have you ever worn your clothes inside out?",
            "What's your favorite superhero?",
            "What's the grossest thing you've ever eaten?",
            "Have you ever talked to yourself?",
            "What's your dream job?"
        ],
        dare: [
            "Do your best animal impression",
            "Sing your favorite song",
            "Do 10 jumping jacks",
            "Make a funny face for 30 seconds",
            "Dance like a robot for 1 minute",
            "Say the alphabet backwards",
            "Do your best superhero pose",
            "Hop on one foot for 30 seconds",
            "Make up a short story about a unicorn",
            "Do 5 cartwheels (or try your best)",
            "Speak in a funny voice for the next round",
            "Do your best impression of a cartoon character",
            "Walk like a penguin across the room",
            "Make up a silly handshake with someone",
            "Do a handstand against the wall",
            "Sing a song in a funny voice",
            "Pretend you're a monkey for 1 minute",
            "Do the chicken dance",
            "Make the funniest face you can",
            "Walk backwards for the next round",
            "Do your best dance move",
            "Tell a joke and make everyone laugh",
            "Pretend you're a dinosaur for 30 seconds",
            "Do a somersault",
            "Make up a rap about your favorite food"
        ]
    }
};

// Penalties for passing
const penalties = [
    "Do 20 jumping jacks right now!",
    "Sing a silly song chosen by the group!",
    "Make your best animal noise 5 times!",
    "Do a funny dance for 30 seconds!",
    "Tell everyone your most embarrassing moment!",
    "Eat a spoonful of something the group chooses!",
    "Do 10 push-ups (or try your best)!",
    "Make funny faces until someone laughs!",
    "Speak in an accent for the next 2 rounds!",
    "Let someone tickle you for 15 seconds!",
    "Do the worm dance across the floor!",
    "Hold a plank position for 30 seconds!",
    "Recite a tongue twister 5 times fast!",
    "Do your best impression of someone famous!",
    "Walk like a crab for 1 minute!"
];

// Game State
let currentMode = 'classic';
let customQuestions = [];
let stats = {
    truths: 0,
    dares: 0,
    passes: 0
};

// DOM Elements
const modeSelector = document.getElementById('modeSelector');
const gameArea = document.getElementById('gameArea');
const choiceButtons = document.getElementById('choiceButtons');
const cardDisplay = document.getElementById('cardDisplay');
const penaltyDisplay = document.getElementById('penaltyDisplay');
const backBtn = document.getElementById('backBtn');
const nextBtn = document.getElementById('nextBtn');

// Card Elements
const card = document.getElementById('card');
const cardType = document.getElementById('cardType');
const cardContent = document.getElementById('cardContent');
const cardCategory = document.getElementById('cardCategory');

// Stats Elements
const truthCount = document.getElementById('truthCount');
const dareCount = document.getElementById('dareCount');
const passCount = document.getElementById('passCount');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCustomQuestions();
    setupEventListeners();
    updateStats();
});

// Event Listeners
function setupEventListeners() {
    // Mode Selection
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => selectMode(btn.dataset.mode));
    });

    // Truth/Dare Selection
    document.getElementById('truthBtn').addEventListener('click', () => showCard('truth'));
    document.getElementById('dareBtn').addEventListener('click', () => showCard('dare'));

    // Card Actions
    document.getElementById('passBtn').addEventListener('click', showPenalty);
    document.getElementById('completeBtn').addEventListener('click', completeCard);
    document.getElementById('penaltyDoneBtn').addEventListener('click', completePenalty);

    // Navigation
    backBtn.addEventListener('click', goBack);
    nextBtn.addEventListener('click', nextTurn);

    // Custom Questions
    document.getElementById('addCustomBtn').addEventListener('click', addCustomQuestion);
    document.getElementById('customText').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addCustomQuestion();
    });
}

// Mode Selection
function selectMode(mode) {
    currentMode = mode;
    document.getElementById('currentMode').textContent = mode;
    
    modeSelector.classList.add('hidden');
    gameArea.classList.remove('hidden');
    backBtn.classList.remove('hidden');
    
    // Reset game state
    choiceButtons.classList.remove('hidden');
    cardDisplay.classList.add('hidden');
    penaltyDisplay.classList.add('hidden');
    nextBtn.classList.add('hidden');
}

// Go Back to Mode Selection
function goBack() {
    modeSelector.classList.remove('hidden');
    gameArea.classList.add('hidden');
    backBtn.classList.add('hidden');
    
    // Reset game state
    choiceButtons.classList.remove('hidden');
    cardDisplay.classList.add('hidden');
    penaltyDisplay.classList.add('hidden');
    nextBtn.classList.add('hidden');
}

// Show Card
function showCard(type) {
    const questions = getQuestions(type);
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
    
    // Update card
    card.className = `card ${type}`;
    cardType.textContent = type.toUpperCase();
    cardContent.textContent = randomQuestion;
    cardCategory.textContent = `${currentMode} • ${type}`;
    
    // Show card, hide choices
    choiceButtons.classList.add('hidden');
    cardDisplay.classList.remove('hidden');
    
    // Hide next button until action is taken
    nextBtn.classList.add('hidden');
}

// Get Questions (including custom)
function getQuestions(type) {
    const baseQuestions = gameData[currentMode][type] || [];
    const customForMode = customQuestions.filter(q => 
        q.mode === currentMode && q.type === type
    ).map(q => q.text);
    
    return [...baseQuestions, ...customForMode];
}

// Show Penalty
function showPenalty() {
    const randomPenalty = penalties[Math.floor(Math.random() * penalties.length)];
    document.getElementById('penaltyText').textContent = randomPenalty;
    
    cardDisplay.classList.add('hidden');
    penaltyDisplay.classList.remove('hidden');
    
    // Update stats
    stats.passes++;
    updateStats();
}

// Complete Penalty
function completePenalty() {
    penaltyDisplay.classList.add('hidden');
    nextBtn.classList.remove('hidden');
}

// Complete Card
function completeCard() {
    // Update stats based on current card type
    const currentType = card.classList.contains('truth') ? 'truth' : 'dare';
    if (currentType === 'truth') {
        stats.truths++;
    } else {
        stats.dares++;
    }
    updateStats();
    
    // Create confetti effect
    createConfetti();
    
    // Show next button
    cardDisplay.classList.add('hidden');
    nextBtn.classList.remove('hidden');
}

// Next Turn
function nextTurn() {
    choiceButtons.classList.remove('hidden');
    cardDisplay.classList.add('hidden');
    penaltyDisplay.classList.add('hidden');
    nextBtn.classList.add('hidden');
}

// Update Stats Display
function updateStats() {
    truthCount.textContent = stats.truths;
    dareCount.textContent = stats.dares;
    passCount.textContent = stats.passes;
}

// Add Custom Question
function addCustomQuestion() {
    const type = document.getElementById('customType').value;
    const mode = document.getElementById('customMode').value;
    const text = document.getElementById('customText').value.trim();
    
    if (!text) {
        alert('Please enter a question or challenge!');
        return;
    }
    
    const question = {
        id: Date.now(),
        type,
        mode,
        text
    };
    
    customQuestions.push(question);
    saveCustomQuestions();
    renderCustomList();
    
    // Clear input
    document.getElementById('customText').value = '';
}

// Delete Custom Question
function deleteCustomQuestion(id) {
    customQuestions = customQuestions.filter(q => q.id !== id);
    saveCustomQuestions();
    renderCustomList();
}

// Render Custom List
function renderCustomList() {
    const list = document.getElementById('customList');
    
    if (customQuestions.length === 0) {
        list.innerHTML = '<div class="empty-custom">No custom questions yet. Add some above!</div>';
        return;
    }
    
    list.innerHTML = customQuestions.map(q => `
        <div class="custom-item">
            <div class="custom-item-content">
                <div class="custom-item-type">${q.mode} • ${q.type}</div>
                <div class="custom-item-text">${escapeHtml(q.text)}</div>
            </div>
            <button class="custom-item-delete" onclick="deleteCustomQuestion(${q.id})">Delete</button>
        </div>
    `).join('');
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Save/Load Custom Questions
function saveCustomQuestions() {
    localStorage.setItem('truthOrDare_custom', JSON.stringify(customQuestions));
}

function loadCustomQuestions() {
    const saved = localStorage.getItem('truthOrDare_custom');
    if (saved) {
        customQuestions = JSON.parse(saved);
        renderCustomList();
    }
}

// Create Confetti Effect
function createConfetti() {
    const colors = ['#e94560', '#7b2cbf', '#4361ee', '#4cc9f0', '#f72585', '#ffd60a'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Expose delete function globally
window.deleteCustomQuestion = deleteCustomQuestion;
