// ===== WhimsyWord App =====
// Main application logic

function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 15 + 's';
        p.style.animationDuration = (10 + Math.random() * 10) + 's';
        const size = 2 + Math.random() * 4;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        container.appendChild(p);
    }
}

function initDashboard() {
    const user = getCurrentUser();
    if (!user) {
        showPage('landing');
        return;
    }
    document.getElementById('user-display-name').textContent = user.name;
    document.getElementById('welcome-msg').textContent = 'Welcome back, ' + user.name + '!';
    loadMyWorks();
}

function switchTab(tabName) {
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.nav-tab[data-tab="${tabName}"]`).classList.add('active');
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.getElementById('tab-' + tabName).classList.add('active');
}

// ===== Story Generation =====
const storyTemplates = {
    fantasy: {
        openings: [
            "In a realm where {theme} held ancient power, a young wanderer discovered something that would change everything.",
            "The old wizard spoke of {theme} in hushed tones, warning that its magic was both a gift and a curse.",
            "Beyond the Crystal Mountains, where {theme} grew wild and untamed, a secret had been kept for a thousand years.",
            "When the twin moons aligned, the magic of {theme} awakened, and nothing would ever be the same."
        ],
        middles: [
            "With courage born of necessity, they ventured deeper into the unknown, guided only by whispers of ancient lore.",
            "The journey was fraught with peril — shadowy creatures lurked in every corner, and trust was a luxury few could afford.",
            "Allies appeared in the most unlikely places, each carrying fragments of a puzzle that spanned centuries.",
            "The deeper they went, the more the line between friend and foe blurred, until only the heart could tell the truth."
        ],
        endings: [
            "And so, as dawn broke over the enchanted lands, a new legend was born — one that would echo through the ages.",
            "In the end, it was not magic that saved them, but the unbreakable bonds forged in the fires of adversity.",
            "The realm was changed forever, and the tale of {theme} would be told by storytellers for generations to come.",
            "They returned home not as who they were, but as who they were always meant to be — transformed by the journey."
        ]
    },
    mystery: {
        openings: [
            "The letter arrived on a Tuesday, its contents more baffling than anything Detective {name} had encountered in twenty years.",
            "It was the kind of night when {theme} seemed to hide secrets in every shadow, and someone had finally crossed the line.",
            "No one in the quiet town of Millhaven expected that {theme} would be at the center of the most perplexing case of the decade.",
            "The evidence pointed in every direction and nowhere at all — a puzzle wrapped in {theme} and buried in lies."
        ],
        middles: [
            "Each clue led to three more questions, and the deeper the investigation went, the more dangerous it became.",
            "Witnesses contradicted each other, alibis crumbled, and the truth seemed to slip further away with every revelation.",
            "A pattern emerged from the chaos — subtle, deliberate, and pointing toward someone no one suspected.",
            "The detective followed the thread through a labyrinth of deception, where every answer opened a new door."
        ],
        endings: [
            "In a final confrontation that left no room for doubt, the truth came to light — shocking in its simplicity.",
            "Justice was served, but the echoes of the case would linger long after the file was closed.",
            "The mystery of {theme} was solved, yet it left behind questions that would haunt the town for years.",
            "As the sun set on the investigation, one thing was clear: some secrets are buried for a reason."
        ]
    },
    romance: {
        openings: [
            "It started with {theme} — something so small, so unexpected, that neither of them saw what was coming.",
            "They met on an ordinary afternoon, but there was nothing ordinary about the way their eyes met across the room.",
            "Some people search their whole lives for what {name} found in the most unlikely of places.",
            "Love, as they say, works in mysterious ways — and for {name}, it began with {theme}."
        ],
        middles: [
            "Days turned into weeks, and every moment together felt like a scene from a story they were writing together.",
            "But love is never a straight path — obstacles arose, doubts crept in, and the world seemed to conspire against them.",
            "Through stolen glances and whispered promises, they held on to something neither could fully explain.",
            "Distance and time tested their bond, but every separation only made the reunion sweeter."
        ],
        endings: [
            "And in the end, it wasn't grand gestures that won the day — it was the quiet certainty that they belonged together.",
            "Under a sky painted with stars, they made a promise that needed no words — only the beating of two hearts as one.",
            "Their love story wasn't perfect, but it was theirs — and that made it the most beautiful story of all.",
            "Years later, they would still smile at the memory of {theme}, the little thing that started everything."
        ]
    },
    scifi: {
        openings: [
            "In the year 2187, humanity had colonized the stars, but nothing prepared them for what {theme} would bring.",
            "The signal came from deep space — a pattern too precise to be natural, too urgent to ignore.",
            "Commander {name} had seen the impossible before, but {theme} defied every law of physics they knew.",
            "When the first portal opened near Europa, the world held its breath, unaware that {theme} would change everything."
        ],
        middles: [
            "The technology was beyond anything in human history, and with it came questions that challenged the very nature of existence.",
            "As they ventured further into the unknown, the crew faced decisions that would determine the fate of not just humanity, but all sentient life.",
            "Time dilation, quantum entanglement, and the mysteries of {theme} intertwined in ways no scientist had predicted.",
            "Every discovery raised new ethical dilemmas — just because they could, did they mean they should?"
        ],
        endings: [
            "Humanity stepped through the threshold forever changed, carrying the lessons of {theme} into a new era of understanding.",
            "The stars no longer seemed so distant, and the universe felt less like a void and more like a home waiting to be explored.",
            "In the vast tapestry of the cosmos, they had found their thread — and it was woven with the light of {theme}.",
            "The mission was complete, but the journey had only just begun, stretching across galaxies and generations."
        ]
    },
    horror: {
        openings: [
            "The house on {theme} had been abandoned for thirty years, but the new owners didn't believe in ghosts — until that night.",
            "It started with small things — whispers in the walls, shadows that moved when no one was there, and the unmistakable feeling of being watched.",
            "The town had a rule: never go near {theme} after dark. But rules are made to be broken, and curiosity killed more than cats.",
            "When {name} found the journal in the attic, the entries grew increasingly erratic — and the last page was still wet with ink."
        ],
        middles: [
            "Sleep became impossible. Every creak of the house sounded like footsteps, and the darkness seemed to breathe.",
            "The others tried to rationalize it — drafts, imagination, stress — but deep down, they all knew something was terribly wrong.",
            "It fed on fear, growing stronger with every scream, every desperate attempt to escape the inescapable.",
            "The line between reality and nightmare blurred until there was no difference — only terror, pure and unrelenting."
        ],
        endings: [
            "They escaped — or so they thought. But some things follow you home, and {theme} was not done with them yet.",
            "The house still stands, waiting for its next victims, its walls still echoing with the screams of those who came before.",
            "In the end, there was no escape — only the slow, creeping realization that the horror had been inside them all along.",
            "Dawn came, but the darkness never truly left. It lingered in their eyes, in their dreams, in the spaces between heartbeats."
        ]
    },
    adventure: {
        openings: [
            "The map was old, its edges frayed and its ink faded, but the X marking {theme} was unmistakable — and irresistible.",
            "Some people dream of adventure. {name} didn't have to dream — it found them, as it always does, in the most unexpected moment.",
            "With nothing but a backpack, a compass, and an unshakeable sense of curiosity, the journey into {theme} began.",
            "The world was vast and full of wonders, and today, {name} would discover one that no one had ever seen before."
        ],
        middles: [
            "The path was treacherous — raging rivers, towering peaks, and dense jungles tested every ounce of determination.",
            "Along the way, they encountered people and places that challenged everything they thought they knew about the world.",
            "Every setback was a lesson, every detour a discovery, and every moment of doubt was overcome by the thrill of the unknown.",
            "The treasure was no longer just gold or glory — it was the journey itself, the transformation that comes from pushing beyond limits."
        ],
        endings: [
            "Standing at the summit, looking out over a world that seemed both infinite and intimately connected, they knew they were forever changed.",
            "The adventure of {theme} became a story told around campfires, inspiring others to seek their own horizons.",
            "They returned home with empty pockets but full hearts, carrying memories that no treasure could ever buy.",
            "The map was folded away, but the spirit of adventure never faded — it simply waited for the next horizon to chase."
        ]
    }
};

const storyNames = ["Elena", "Marcus", "Aria", "Thorne", "Luna", "Kai", "Isla", "Rowan", "Sage", "Orion"];

function generateStory() {
    const genre = document.getElementById('story-genre').value;
    const theme = document.getElementById('story-theme').value.trim() || 'ancient magic';
    const customTitle = document.getElementById('story-title').value.trim();

    const templates = storyTemplates[genre];
    const name = storyNames[Math.floor(Math.random() * storyNames.length)];

    const opening = templates.openings[Math.floor(Math.random() * templates.openings.length)];
    const middle = templates.middles[Math.floor(Math.random() * templates.middles.length)];
    const ending = templates.endings[Math.floor(Math.random() * templates.endings.length)];

    const story = opening + '\n\n' + middle + '\n\n' + ending;

    const title = customTitle || generateStoryTitle(genre, theme);

    document.getElementById('story-output-title').textContent = title;
    document.getElementById('story-output-text').textContent = story;
    document.getElementById('story-output').classList.remove('hidden');
    document.getElementById('story-output').scrollIntoView({ behavior: 'smooth' });
}

function generateStoryTitle(genre, theme) {
    const titleTemplates = {
        fantasy: ['The ' + capitalize(theme) + ' Chronicles', 'Realm of ' + capitalize(theme), 'The Last ' + capitalize(theme)],
        mystery: ['The ' + capitalize(theme) + ' Enigma', 'Shadows of ' + capitalize(theme), 'The ' + capitalize(theme) + ' Conspiracy'],
        romance: ['Love and ' + capitalize(theme), 'The ' + capitalize(theme) + ' Affair', 'Hearts Entwined with ' + capitalize(theme)],
        scifi: ['Project ' + capitalize(theme), 'The ' + capitalize(theme) + ' Protocol', 'Beyond ' + capitalize(theme)],
        horror: ['The ' + capitalize(theme) + ' Haunting', 'Terror of ' + capitalize(theme), 'The ' + capitalize(theme) + ' Curse'],
        adventure: ['Quest for ' + capitalize(theme), 'The ' + capitalize(theme) + ' Expedition', 'Journey to ' + capitalize(theme)]
    };
    const titles = titleTemplates[genre] || titleTemplates.fantasy;
    return titles[Math.floor(Math.random() * titles.length)];
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// ===== Poetry Generation =====
const poemTemplates = {
    haiku: {
        joyful: [
            "Sunlight dances bright\nGolden wings take flight above\nPure joy fills the sky",
            "Laughter rings like bells\nDancing through the meadow grass\nSpring has come at last",
            "Cherry blooms unfold\nSoft petals drift on the breeze\nHeart sings without words"
        ],
        melancholy: [
            "Autumn leaves descend\nSilent tears of fading gold\nWinter waits ahead",
            "Rain upon the glass\nEach drop a forgotten dream\nSlipping through my hands",
            "Empty chair, cold tea\nEchoes of a distant voice\nSilence fills the room"
        ],
        romantic: [
            "Your eyes hold the stars\nMoonlight pours from your soft gaze\nI am lost in you",
            "Two souls intertwined\nLike vines upon an old wall\nGrowing ever close",
            "Your hand fits in mine\nA perfect, warm embrace\nHome is where you are"
        ],
        mysterious: [
            "Fog veils the old path\nWhispers curl around the stones\nWhat lies up ahead?",
            "Shadows stretch and twist\nSecrets buried in the deep\nWaiting to be found",
            "The owl calls at night\nAncient wisdom in its cry\nWho will understand?"
        ],
        peaceful: [
            "Still water reflects\nMountains standing tall and calm\nBreath slows, mind grows quiet",
            "Snow falls without sound\nBlanketing the sleeping earth\nAll is still, all is well",
            "Morning mist rises\nBirds begin their gentle song\nDay begins in peace"
        ]
    },
    sonnet: {
        joyful: [
            "O golden day, thou art a precious gift,\nThat lifts the heart from sorrow's heavy chain,\nThy warmth doth make the frozen spirit drift\nLike summer clouds across a azure plain.\nEach moment spent beneath thy radiant gaze\nIs treasure more than gold could e'er bestow,\nAnd in thy light, the world's a brighter maze\nWhere joy and wonder endlessly flow.",
            "Sing out, O heart, for this is life's sweet song,\nA melody that echoes through the soul,\nWhere every note belongs, and all belong,\nTo make the broken spirit truly whole.\nSo let us dance beneath the sun's bright ray,\nAnd seize the joy that comes with every day."
        ],
        melancholy: [
            "The rain falls soft upon the window pane,\nA mirror to the tears I cannot shed,\nEach drop a memory of joy and pain,\nThat lingers still, though long since gone and dead.\nThe world moves on, indifferent to my grief,\nWhile I remain, a shadow of the past,\nSearching for some small and fleeting leaf\nOf comfort, knowing it cannot last.",
            "O heavy heart, why dost thou cling to sorrow?\nWhy dwell in shadows when the dawn awaits?\nYet still I fear the promise of tomorrow,\nAnd hide behind these melancholy gates.\nPerhaps in time, the rain will cease to fall,\nAnd sun will warm these cold and weary walls."
        ],
        romantic: [
            "When first I saw thee, time itself did stop,\nThe stars grew dim beside thy radiant grace,\nMy heart, a bird, did from its cage then hop,\nAnd found its home within thy gentle gaze.\nThy voice, a melody of sweetest sound,\nThy laughter, music that the angels envy,\nIn thee, the fairest flower I have found,\nA love so pure, it makes the heavens jealous.",
            "O dearest heart, thou art my sun, my moon,\nMy compass in this vast and stormy sea,\nWith thee, I feel I am in perfect tune,\nTwo souls entwined in sweetest harmony.\nSo take my hand, and walk this path with me,\nForever bound by love's sweet destiny."
        ],
        mysterious: [
            "Beneath the veil of twilight's purple hue,\nThere lies a world unseen by mortal eyes,\nWhere shadows dance and secrets whisper true,\nAnd truth itself wears many clever disguises.\nThe ancient stones remember what we've lost,\nThe wind carries tales of forgotten lore,\nAnd every path, no matter what the cost,\nLeads to a door that opens to a door.",
            "What secrets sleep beneath the ocean's waves?\nWhat mysteries does the old forest keep?\nThe universe, in all its vastness, craves\nTo guard its deepest mysteries from our reach.\nYet still we seek, with wonder and with awe,\nTo glimpse the hidden laws that bind us all."
        ],
        peaceful: [
            "In quiet moments, when the world is still,\nAnd gentle breezes whisper through the trees,\nI find a peace that soothes the weary spirit,\nAnd puts the troubled, restless heart at ease.\nThe mountains stand in silent, ancient grace,\nThe rivers sing their songs of endless flow,\nAnd in their presence, I find my place,\nA calm that only nature's love can bestow.",
            "So let me rest beneath this canopy,\nWhere light and shadow dance in sweet accord,\nAnd feel the earth's deep, steady harmony,\nA peace that comes from knowing I am loved.\nIn stillness, I have found my truest home,\nA sanctuary where my soul can roam."
        ]
    },
    freeverse: {
        joyful: [
            "Joy bursts forth like spring after winter,\nunstoppable, uncontainable,\na river of light flooding every corner of being.\nIt lives in the laughter of children,\nin the warmth of unexpected kindness,\nin the simple miracle of being alive.\nToday, I choose joy.\nToday, I am joy.",
            "There is a wildness to happiness,\na feral, untamed thing\nthat refuses to be caged.\nIt leaps and spins and sings\nin the spaces between heartbeats,\nin the pause before a smile.\nCatch it if you can,\nbut know it was never meant to be held."
        ],
        melancholy: [
            "Melancholy is a quiet visitor,\narriving without knocking,\nstaying without permission.\nIt sits beside you in the empty room,\nshares your coffee,\nreads your silence.\nYou don't invite it,\nbut you've grown accustomed to its company,\nthis shadow that walks beside you.",
            "Some days the weight of existing\nis heavier than the air itself.\nThe world moves in slow motion,\ncolors muted, sounds distant.\nAnd you wonder if the sun\nwill ever feel warm again,\nif the gray will ever lift,\nif spring will come."
        ],
        romantic: [
            "Love is not the thunderclap,\nbut the steady rain that follows,\nsoaking into the soil of two lives,\nmaking something grow\nthat neither could grow alone.\nIt is the hand that reaches for yours\nin the dark,\nthe voice that says your name\nlike it is a prayer.",
            "I have found in you\nwhat poets spend lifetimes searching for:\na love that is both anchor and sail,\nboth harbor and horizon.\nWith you, I am both lost and found,\nboth wandering and home."
        ],
        mysterious: [
            "The night keeps its secrets well,\nwhispering them only to the stars,\nwho guard them in their ancient light.\nWhat do the shadows know\nthat we have forgotten?\nWhat truths hide in plain sight,\nwaiting for eyes that know how to see?\nThe mystery is not in the dark,\nbut in the looking.",
            "There are doors within doors,\nlabyrinths within minds,\nand the map you hold\nis not the territory.\nEvery answer is a question\nwearing a different mask,\nand the wise traveler knows\nthat the journey is the destination."
        ],
        peaceful: [
            "Peace is not the absence of storm,\nbut the calm at its center,\nthe eye of the hurricane\nwhere all is still.\nIt is the breath\nbetween the waves,\nthe pause\nbetween heartbeats.\nFind it there,\nin the space between,\nand rest.",
            "The world will spin without you,\nthe rivers will flow to the sea,\nthe sun will rise and set\nwith or without your watching.\nSo rest, dear soul.\nLet the world turn.\nYou are allowed to be still."
        ]
    },
    limerick: {
        joyful: [
            "A young lad who lived by the sea\nFound joy in each wave's jubilee\nHe'd dance on the shore\nAnd shout with glee more\nThan any fish in the sea!",
            "A cat with a grin on her face\nFound joy in the warmest of places\nShe'd purr and she'd play\nThrough the heat of the day\nWith sunshine all over her face!"
        ],
        melancholy: [
            "A young woman so pale and so wan\nSat alone with her thoughts heavy on\nThe rain matched her tears\nAs she counted the years\nSince the world had moved on and moved on.",
            "An old man who lived in the rain\nFelt each drop was a sorrowful stain\nHe'd watch from his chair\nWith a sigh and a stare\nAs the sunshine was swallowed again."
        ],
        romantic: [
            "A young man from the county of Clare\nFound a love beyond compare\nShe stole his poor heart\nRight from the start\nAnd he's been in love ever since, there!",
            "A maiden with eyes like the dawn\nMade a lonely man carry on\nWith a smile and a glance\nAnd a romantic dance\nHe knew he'd be smitten from then on!"
        ],
        mysterious: [
            "A strange light appeared in the sky\nAnd the wise old owl gave a cry\nIt flickered and glowed\nThen away it did go\nAnd the owl wouldn't tell us why.",
            "A door in the old castle wall\nWould open for no one at all\nIt creaked and it groaned\nWhen the wind had then blown\nAnd the bravest would fear its dark call."
        ],
        peaceful: [
            "A monk in a temple so still\nFound peace by a gentle green hill\nHe'd meditate there\nIn the soft morning air\nAnd the world seemed to bend to his will.",
            "A lake without ripple or sound\nReflects all the peace to be found\nThe trees and the sky\nIn harmony lie\nAnd the soul is forever unbound."
        ]
    },
    ode: {
        joyful: [
            "Ode to Joy, that radiant fire,\nThat burns within the human soul,\nThat lifts us ever higher, higher,\nAnd makes the broken spirit whole.\nSing, voices, sing! Let the sound ring out!\nLet every heart rejoice and sing!\nFor joy is what life is all about,\nThe most beautiful of everything!",
            "Hail, golden Joy, thou radiant guest,\nWho makes of every day a feast!\nThy warmth dissolves the winter's chill,\nThy light illuminates the soul.\nIn thee, we find our deepest peace,\nIn thee, we find ourselves made whole.\nO Joy, thou art the sweetest thing\nThat mortal heart could ever sing!"
        ],
        melancholy: [
            "O Melancholy, gentle friend,\nWhose presence marks the twilight hour,\nThou art the sorrow without end,\nThe quiet, unresisting power.\nIn thee, we find a strange relief,\nA solace in the weight of grief.\nFor in the depths of sadness, we\nDiscover what it means to be.",
            "O heavy heart, O weary soul,\nThat bears the burden of the years,\nThou art the broken, fractured whole,\nThe sum of all our hopes and fears.\nYet in thy sadness, there is grace,\nA beauty in the weary face.\nFor sorrow, too, is part of art,\nThe shadow that defines the heart."
        ],
        romantic: [
            "O Love, thou art the eternal flame,\nThat burns within the human breast,\nThou art the thing for which we came,\nThe journey and the final rest.\nIn thee, we find our truest home,\nIn thee, we cease to be alone.\nO Love, thou art the sweetest song\nThat mortal heart has ever known.",
            "O dearest heart, O fairest soul,\nThou art the light that guides my way,\nThou art the purpose of my role,\nThe dawn that follows every day.\nWith thee, I am both lost and found,\nWith thee, I tread on holy ground.\nO Love, thou art the endless sea,\nAnd I am but a drop of thee."
        ],
        mysterious: [
            "O Mystery, thou veiled one,\nWho hides behind the veil of night,\nThou art the question and the sun,\nThe darkness and the inner light.\nIn thee, we find the unknown path,\nThe secret that the stars keep safe.\nO Mystery, thou ancient art,\nThe question that defines the heart.",
            "O thou Unknown, thou Hidden One,\nWho dwells beyond the reach of mind,\nThou art the setting of the sun,\nThe truth that we can never find.\nYet still we seek, with bated breath,\nTo glimpse thee from the shores of death.\nO Mystery, thou endless sea,\nEternity looking back at me."
        ],
        peaceful: [
            "O Peace, thou gentle, quiet guest,\nWho brings the weary soul to rest,\nThou art the calm within the storm,\nThe warmth within the winter's chill.\nIn thee, we find our deepest calm,\nIn thee, we find our truest will.\nO Peace, thou art the sweetest gift,\nThat lifts the soul and gives it lift.",
            "O stillness, thou art the great balm,\nThat heals the wounds of mortal life,\nThou art the sweet, unbroken calm,\nThe end of every inner strife.\nIn thee, we find our deepest rest,\nIn thee, we find our truest best.\nO Peace, thou art the endless shore,\nWhere troubled hearts shall weep no more."
        ]
    }
};

function generatePoem() {
    const style = document.getElementById('poem-style').value;
    const theme = document.getElementById('poem-theme').value.trim() || 'nature';
    const mood = document.getElementById('poem-mood').value;

    const templates = poemTemplates[style];
    const moodTemplates = templates[mood] || templates.joyful;
    const poem = moodTemplates[Math.floor(Math.random() * moodTemplates.length)];

    const title = capitalize(theme) + ' — ' + capitalize(mood);

    document.getElementById('poem-output-title').textContent = title;
    document.getElementById('poem-output-text').textContent = poem;
    document.getElementById('poem-output').classList.remove('hidden');
    document.getElementById('poem-output').scrollIntoView({ behavior: 'smooth' });
}

// ===== Word Meanings =====
function getMeaning() {
    const wordInput = document.getElementById('meaning-word').value.trim().toLowerCase();
    if (!wordInput) {
        showToast('Please enter a word');
        return;
    }

    const result = wordDatabase[wordInput];
    const output = document.getElementById('meaning-output');
    const resultDiv = document.getElementById('meaning-result');

    if (result) {
        resultDiv.innerHTML = `
            <div class="meaning-word-display">${result.word}</div>
            <div class="meaning-phonetic">${result.phonetic} &nbsp;·&nbsp; ${result.partOfSpeech}</div>
            <div class="meaning-section">
                <h4>Definition</h4>
                <p>${result.definition}</p>
            </div>
            <div class="meaning-section">
                <h4>Example</h4>
                <div class="meaning-example">"${result.example}"</div>
            </div>
            <div class="meaning-section">
                <h4>Origin</h4>
                <p>${result.origin}</p>
            </div>
        `;
    } else {
        resultDiv.innerHTML = `
            <div class="meaning-word-display">${capitalize(wordInput)}</div>
            <div class="meaning-section">
                <h4>Definition</h4>
                <p>The word "${capitalize(wordInput)}" is not in our curated database yet. Here's what we can tell you:</p>
                <p style="margin-top: 0.5rem;">This word may be a specialized term, a neologism, or a less common word. We recommend checking a comprehensive dictionary for detailed etymology and usage.</p>
            </div>
            <div class="meaning-section">
                <h4>Suggestion</h4>
                <p>Try looking up words like: serendipity, ephemeral, luminous, petrichor, sonder, hiraeth, saudade, ethereal, or wanderlust.</p>
            </div>
        `;
    }

    output.classList.remove('hidden');
    output.scrollIntoView({ behavior: 'smooth' });
}

// ===== My Works =====
function getWorks() {
    const user = getCurrentUser();
    if (!user) return [];
    try {
        const allWorks = JSON.parse(localStorage.getItem('whimsy_works')) || {};
        return allWorks[user.email] || [];
    } catch {
        return [];
    }
}

function saveWorks(works) {
    const user = getCurrentUser();
    if (!user) return;
    const allWorks = JSON.parse(localStorage.getItem('whimsy_works')) || {};
    allWorks[user.email] = works;
    localStorage.setItem('whimsy_works', JSON.stringify(allWorks));
}

function saveWork(type) {
    const user = getCurrentUser();
    if (!user) {
        showToast('Please login first');
        return;
    }

    let title, content;
    if (type === 'story') {
        title = document.getElementById('story-output-title').textContent;
        content = document.getElementById('story-output-text').textContent;
    } else {
        title = document.getElementById('poem-output-title').textContent;
        content = document.getElementById('poem-output-text').textContent;
    }

    if (!content) {
        showToast('Nothing to save — generate something first!');
        return;
    }

    const works = getWorks();
    works.unshift({
        id: Date.now(),
        type: type,
        title: title,
        content: content,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    });
    saveWorks(works);
    showToast('Saved to My Works!');
    loadMyWorks();
}

function loadMyWorks() {
    const works = getWorks();
    const list = document.getElementById('myworks-list');

    if (works.length === 0) {
        list.innerHTML = `
            <div class="empty-works" style="grid-column: 1 / -1;">
                <div class="empty-works-icon">📝</div>
                <h3>No works yet</h3>
                <p>Start creating! Generate AI stories and poems, or write your own.</p>
            </div>
        `;
        return;
    }

    list.innerHTML = works.map(w => `
        <div class="work-card" onclick="viewWork(${w.id})">
            <div class="work-card-header">
                <span class="work-card-title">${w.title}</span>
                <span class="work-card-type ${w.type}">${w.type}</span>
            </div>
            <div class="work-card-content">${w.content}</div>
            <div class="work-card-date">${w.date}</div>
            <div class="work-card-actions">
                <button class="btn-outline btn-sm" onclick="event.stopPropagation(); deleteWork(${w.id})">🗑️ Delete</button>
            </div>
        </div>
    `).join('');
}

function viewWork(id) {
    const works = getWorks();
    const work = works.find(w => w.id === id);
    if (!work) return;

    const modal = document.getElementById('writer-modal');
    document.getElementById('writer-title').textContent = work.title;
    document.getElementById('writer-work-title').value = work.title;
    document.getElementById('writer-work-content').value = work.content;
    modal.classList.remove('hidden');
}

function deleteWork(id) {
    let works = getWorks();
    works = works.filter(w => w.id !== id);
    saveWorks(works);
    loadMyWorks();
    showToast('Work deleted');
}

function openWriter(type) {
    const modal = document.getElementById('writer-modal');
    document.getElementById('writer-title').textContent = type === 'story' ? 'Write Your Story' : 'Write Your Poem';
    document.getElementById('writer-work-title').value = '';
    document.getElementById('writer-work-content').value = '';
    modal.classList.remove('hidden');
}

function closeWriter() {
    document.getElementById('writer-modal').classList.add('hidden');
}

function saveManualWork() {
    const user = getCurrentUser();
    if (!user) {
        showToast('Please login first');
        return;
    }

    const title = document.getElementById('writer-work-title').value.trim() || 'Untitled';
    const content = document.getElementById('writer-work-content').value.trim();
    const type = document.getElementById('writer-modal').dataset.type || 'story';

    if (!content) {
        showToast('Please write something first');
        return;
    }

    const works = getWorks();
    works.unshift({
        id: Date.now(),
        type: type,
        title: title,
        content: content,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    });
    saveWorks(works);
    closeWriter();
    loadMyWorks();
    showToast('Saved to My Works!');
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function getMeaning() {
    const wordInput = document.getElementById('meaning-word').value.trim().toLowerCase();
    if (!wordInput) {
        showToast('Please enter a word');
        return;
    }

    const result = wordDatabase[wordInput];
    const output = document.getElementById('meaning-output');
    const resultDiv = document.getElementById('meaning-result');

    if (result) {
        resultDiv.innerHTML = `
            <div class="meaning-word-display">${result.word}</div>
            <div class="meaning-phonetic">${result.phonetic} &nbsp;·&nbsp; ${result.partOfSpeech}</div>
            <div class="meaning-section">
                <h4>Definition</h4>
                <p>${result.definition}</p>
            </div>
            <div class="meaning-section">
                <h4>Example</h4>
                <div class="meaning-example">"${result.example}"</div>
            </div>
            <div class="meaning-section">
                <h4>Origin</h4>
                <p>${result.origin}</p>
            </div>
        `;
    } else {
        resultDiv.innerHTML = `
            <div class="meaning-word-display">${capitalize(wordInput)}</div>
            <div class="meaning-section">
                <h4>Definition</h4>
                <p>The word "${capitalize(wordInput)}" is not in our curated database yet. Here's what we can tell you:</p>
                <p style="margin-top: 0.5rem;">This word may be a specialized term, a neologism, or a less common word. We recommend checking a comprehensive dictionary for detailed etymology and usage.</p>
            </div>
            <div class="meaning-section">
                <h4>Suggestion</h4>
                <p>Try looking up words like: serendipity, ephemeral, luminous, petrichor, sonder, hiraeth, saudade, ethereal, or wanderlust.</p>
            </div>
        `;
    }

    output.classList.remove('hidden');
    output.scrollIntoView({ behavior: 'smooth' });
}

// ===== Word Database =====
const wordDatabase = {
    'serendipity': { word: 'Serendipity', phonetic: '/ˌserənˈdipədē/', partOfSpeech: 'noun', definition: 'The occurrence and development of events by chance in a happy or beneficial way.', example: 'A fortunate stroke of serendipity brought the two old friends together at the coffee shop.', origin: 'Coined by Horace Walpole in 1754, from the Persian fairy tale "The Three Princes of Serendip"' },
    'ephemeral': { word: 'Ephemeral', phonetic: '/əˈfem(ə)rəl/', partOfSpeech: 'adjective', definition: 'Lasting for a very short time; transitory.', example: 'The beauty of cherry blossoms is ephemeral, lasting only a few weeks each spring.', origin: 'From Greek "ephēmeros" meaning "lasting only a day"' },
    'luminous': { word: 'Luminous', phonetic: '/ˈlo͞omənəs/', partOfSpeech: 'adjective', definition: 'Full of or shedding light; bright or shining, especially in the dark.', example: 'The luminous moon cast a silver glow over the quiet lake.', origin: 'From Latin "luminosus" meaning "full of light"' },
    'petrichor': { word: 'Petrichor', phonetic: '/ˈpetrīˌkôr/', partOfSpeech: 'noun', definition: 'A pleasant smell that frequently accompanies the first rain after a long period of warm, dry weather.', example: 'The petrichor rising from the dry earth was a welcome scent after the long drought.', origin: 'Coined in 1964 from Greek "petra" (stone) and "ichor" (the fluid that flows in the veins of gods)' },
    'sonder': { word: 'Sonder', phonetic: '/ˈsändər/', partOfSpeech: 'noun', definition: 'The realization that each random passerby is living a life as vivid and complex as your own.', example: 'Standing in the busy station, she was struck by the sonder of all the lives intersecting around her.', origin: 'Coined by John Koenig in "The Dictionary of Obscure Sorrows" (2012)' },
    'ineffable': { word: 'Ineffable', phonetic: '/inˈefəb(ə)l/', partOfSpeech: 'adjective', definition: 'Too great or extreme to be expressed or described in words.', example: 'The ineffable beauty of the sunset left them speechless.', origin: 'From Latin "ineffabilis" meaning "unutterable"' },
    'hiraeth': { word: 'Hiraeth', phonetic: '/ˈhīrˌāth/', partOfSpeech: 'noun', definition: 'A deep longing for something; a homesickness for a home to which you cannot return.', example: 'The old song filled him with hiraeth for his childhood village.', origin: 'Welsh word with no direct English equivalent' },
    'saudade': { word: 'Saudade', phonetic: '/souˈdädə/', partOfSpeech: 'noun', definition: 'A deep emotional state of melancholic longing for something or someone absent.', example: 'She felt saudade for the summers she spent at her grandmother\'s house.', origin: 'Portuguese word describing a nostalgic longing' },
    'eloquent': { word: 'Eloquent', phonetic: '/ˈeləkwənt/', partOfSpeech: 'adjective', definition: 'Fluent or persuasive in speaking or writing; clearly expressing or indicating something.', example: 'Her eloquent speech moved the entire audience to tears.', origin: 'From Latin "eloquens" meaning "speaking out"' },
    'resilience': { word: 'Resilience', phonetic: '/rəˈzilyəns/', partOfSpeech: 'noun', definition: 'The capacity to withstand or to recover quickly from difficulties; toughness.', example: 'The community showed remarkable resilience in the face of the natural disaster.', origin: 'From Latin "resilire" meaning "to leap back"' },
    'enigma': { word: 'Enigma', phonetic: '/əˈnigmə/', partOfSpeech: 'noun', definition: 'A person, thing, or situation that is mysterious, puzzling, or difficult to understand.', example: 'The ancient manuscript remains an enigma to modern scholars.', origin: 'From Greek "ainigma" meaning "riddle"' },
    'ethereal': { word: 'Ethereal', phonetic: '/əˈTHirēəl/', partOfSpeech: 'adjective', definition: 'Extremely delicate and light in a way that seems too perfect for this world; heavenly.', example: 'The ethereal music seemed to float through the air like a gentle breeze.', origin: 'From Greek "aither" meaning "upper air" or "pure, fresh air"' },
    'solitude': { word: 'Solitude', phonetic: '/ˈsäləˌt(y)o͞od/', partOfSpeech: 'noun', definition: 'The state or situation of being alone, often by choice; loneliness.', example: 'She sought solitude in the mountains to find peace and clarity.', origin: 'From Latin "solitudo" meaning "loneliness"' },
    'wanderlust': { word: 'Wanderlust', phonetic: '/ˈwändərˌləst/', partOfSpeech: 'noun', definition: 'A strong desire to travel and explore the world.', example: 'Her wanderlust took her to over fifty countries across six continents.', origin: 'From German "wandern" (to hike) and "Lust" (desire)' }
};

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
    createParticles();

    const user = getCurrentUser();
    if (user) {
        showPage('dashboard');
    }
});
