// ===== WhimsyWord Meanings Dictionary =====
// Uses Free Dictionary API (https://dictionaryapi.dev) — no API key needed

const DICT_API = 'https://api.dictionaryapi.dev/api/v2/entries/en/';
const RECENT_KEY = 'whimsy_recent_searches';

function createParticles() {
    const container = document.getElementById('bgParticles');
    if (!container) return;
    for (let i = 0; i < 25; i++) {
        const p = document.createElement('div');
        p.className = 'bg-particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 15 + 's';
        p.style.animationDuration = (10 + Math.random() * 10) + 's';
        container.appendChild(p);
    }
}

const wordOfTheDayList = [
    { word: 'serendipity', phonetic: '/ˌserənˈdipədē/', definition: 'The occurrence and development of events by chance in a happy or beneficial way.' },
    { word: 'ephemeral', phonetic: '/əˈfem(ə)rəl/', definition: 'Lasting for a very short time; transitory.' },
    { word: 'luminous', phonetic: '/ˈlo͞omənəs/', definition: 'Full of or shedding light; bright or shining, especially in the dark.' },
    { word: 'petrichor', phonetic: '/ˈpetrīˌkôr/', definition: 'A pleasant smell that frequently accompanies the first rain after a long period of warm, dry weather.' },
    { word: 'sonder', phonetic: '/ˈsändər/', definition: 'The realization that each random passerby is living a life as vivid and complex as your own.' },
    { word: 'hiraeth', phonetic: '/ˈhīrˌāth/', definition: 'A deep longing for something; a homesickness for a home to which you cannot return.' },
    { word: 'saudade', phonetic: '/souˈdädə/', definition: 'A deep emotional state of melancholic longing for something or someone absent.' },
    { word: 'wanderlust', phonetic: '/ˈwändərˌləst/', definition: 'A strong desire to travel and explore the world.' },
    { word: 'mellifluous', phonetic: '/məˈliflo͞oəs/', definition: 'Sweet or musical; pleasant to hear.' },
    { word: 'ineffable', phonetic: '/inˈefəb(ə)l/', definition: 'Too great or extreme to be expressed or described in words.' },
    { word: 'ethereal', phonetic: '/əˈTHirēəl/', definition: 'Extremely delicate and light in a way that seems too perfect for this world.' },
    { word: 'solitude', phonetic: '/ˈsäləˌt(y)o͞od/', definition: 'The state or situation of being alone, often by choice.' },
    { word: 'eloquent', phonetic: '/ˈeləkwənt/', definition: 'Fluent or persuasive in speaking or writing.' },
    { word: 'resilience', phonetic: '/rəˈzilyəns/', definition: 'The capacity to withstand or to recover quickly from difficulties.' },
    { word: 'enigma', phonetic: '/əˈnigmə/', definition: 'A person, thing, or situation that is mysterious, puzzling, or difficult to understand.' }
];

function setWordOfTheDay() {
    const dayIndex = new Date().getDate() % wordOfTheDayList.length;
    const wod = wordOfTheDayList[dayIndex];
    document.getElementById('wod-word').textContent = wod.word;
    document.getElementById('wod-phonetic').textContent = wod.phonetic;
    document.getElementById('wod-definition').textContent = wod.definition;
}

function lookupWord() {
    const input = document.getElementById('search-input');
    const word = input.value.trim().toLowerCase();
    if (!word) return;
    fetchWord(word);
}

async function fetchWord(word) {
    showLoading();
    hideError();
    hideResult();

    try {
        const response = await fetch(DICT_API + encodeURIComponent(word));
        if (!response.ok) {
            if (response.status === 404) {
                showError(`The word "${word}" was not found in our dictionary.`);
            } else {
                showError('Something went wrong. Please try again.');
            }
            return;
        }
        const data = await response.json();
        displayResult(data[0]);
        addToRecent(word);
    } catch (error) {
        showError('Unable to connect to the dictionary. Check your internet connection.');
    }
}

function displayResult(entry) {
    hideLoading();
    const resultSection = document.getElementById('search-result');

    document.getElementById('result-word').textContent = entry.word;
    document.getElementById('result-phonetic').textContent = entry.phonetic || '';

    const audioBtn = document.getElementById('audio-btn');
    const audioUrl = entry.phonetics?.find(p => p.audio)?.audio;
    if (audioUrl) {
        audioBtn.style.display = 'inline-block';
        audioBtn.onclick = () => new Audio(audioUrl).play();
    } else {
        audioBtn.style.display = 'none';
    }

    const body = document.getElementById('result-body');
    let html = '';

    entry.meanings?.forEach(meaning => {
        html += '<div class="meaning-section">';
        html += `<span class="part-of-speech">${meaning.partOfSpeech}</span>`;
        html += '<ul class="definition-list">';

        meaning.definitions?.slice(0, 3).forEach(def => {
            html += '<li>';
            html += `<span class="definition-text">${def.definition}</span>`;
            if (def.example) {
                html += `<div class="example-text">"${def.example}"</div>`;
            }
            html += '</li>';
        });

        html += '</ul>';

        if (meaning.synonyms && meaning.synonyms.length > 0) {
            html += '<div class="synonyms-box">';
            meaning.synonyms.slice(0, 8).forEach(syn => {
                html += `<span class="synonym-tag" onclick="quickSearch('${syn}')">${syn}</span>`;
            });
            html += '</div>';
        }

        if (meaning.antonyms && meaning.antonyms.length > 0) {
            html += '<div class="antonyms-box">';
            meaning.antonyms.slice(0, 5).forEach(ant => {
                html += `<span class="antonym-tag">${ant}</span>`;
            });
            html += '</div>';
        }

        html += '</div>';
    });

    body.innerHTML = html;
    resultSection.classList.remove('hidden');
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function quickSearch(word) {
    document.getElementById('search-input').value = word;
    fetchWord(word);
}

const categoryWords = {
    beautiful: [
        { word: 'mellifluous', phonetic: '/məˈliflo͞oəs/', definition: 'Sweet or musical; pleasant to hear.' },
        { word: 'ethereal', phonetic: '/əˈTHirēəl/', definition: 'Extremely delicate and light in a way that seems too perfect for this world.' },
        { word: 'luminous', phonetic: '/ˈlo͞omənəs/', definition: 'Full of or shedding light; bright or shining.' },
        { word: 'serendipity', phonetic: '/ˌserənˈdipədē/', definition: 'The occurrence of events by chance in a happy way.' },
        { word: 'effervescent', phonetic: '/ˌefərˈves(ə)nt/', definition: 'Vivacious and enthusiastic; bubbling with joy.' },
        { word: 'halcyon', phonetic: '/ˈhalēən/', definition: 'Denoting a period of time in the past that was idyllically happy and peaceful.' },
        { word: 'resplendent', phonetic: '/riˈsplendənt/', definition: 'Attractive and impressive through being richly colorful or sumptuous.' },
        { word: 'sonorous', phonetic: '/ˈsänərəs/', definition: 'Imposingly deep and full; having a powerful, resonant sound.' }
    ],
    emotions: [
        { word: 'sonder', phonetic: '/ˈsändər/', definition: 'The realization that each passerby has a life as vivid as your own.' },
        { word: 'saudade', phonetic: '/souˈdädə/', definition: 'A deep emotional state of melancholic longing for something absent.' },
        { word: 'hiraeth', phonetic: '/ˈhīrˌāth/', definition: 'A homesickness for a home to which you cannot return.' },
        { word: 'mono no aware', phonetic: '/ˌmōnō nō äˈwäre/', definition: 'The bittersweet awareness of the impermanence of all things.' },
        { word: 'toska', phonetic: '/ˈtōskə/', definition: 'A great spiritual anguish, often without any specific cause.' },
        { word: 'mamihlapinatapai', phonetic: '/mämēhläpēnätäˈpī/', definition: 'A wordless, meaningful look shared by two people who desire to initiate something.' },
        { word: 'sobremesa', phonetic: '/sōbrāˈmāsä/', definition: 'The time spent talking after a meal with the people you shared it with.' },
        { word: 'komorebi', phonetic: '/kōmōˈrēbē/', definition: 'The light filtering through the leaves of trees.' }
    ],
    nature: [
        { word: 'petrichor', phonetic: '/ˈpetrīˌkôr/', definition: 'The pleasant smell that accompanies the first rain after dry weather.' },
        { word: 'komorebi', phonetic: '/kōmōˈrēbē/', definition: 'The light filtering through the leaves of trees.' },
        { word: 'tsundoku', phonetic: '/tsoonˈdōkoo/', definition: 'Buying books and letting them pile up without reading them.' },
        { word: 'yūgen', phonetic: '/ˈyo͞oˌɡen/', definition: 'A profound, mysterious sense of the beauty of the universe.' },
        { word: 'sillage', phonetic: '/sēˈyäzh/', definition: 'The trail of scent left behind by a person wearing perfume.' },
        { word: 'apricity', phonetic: '/əˈprisədē/', definition: 'The warmth of the sun in the winter.' },
        { word: 'crepuscular', phonetic: '/krəˈpəskyələr/', definition: 'Of, resembling, or occurring in twilight; active at dawn and dusk.' },
        { word: 'verdant', phonetic: '/ˈvərd(ə)nt/', definition: 'Green with grass or other rich vegetation; lush and flourishing.' }
    ],
    philosophy: [
        { word: 'ineffable', phonetic: '/inˈefəb(ə)l/', definition: 'Too great or extreme to be expressed in words.' },
        { word: 'ephemeral', phonetic: '/əˈfem(ə)rəl/', definition: 'Lasting for a very short time; transitory.' },
        { word: 'solitude', phonetic: '/ˈsäləˌt(y)o͞od/', definition: 'The state of being alone, often by choice.' },
        { word: 'ennui', phonetic: '/änˈwē/', definition: 'A feeling of listlessness and dissatisfaction arising from a lack of occupation.' },
        { word: 'sisyphean', phonetic: '/ˌsisəˈfēən/', definition: 'Denoting a task that can never be completed, like Sisyphus rolling his boulder.' },
        { word: 'quixotic', phonetic: '/kwikˈsädik/', definition: 'Exceedingly idealistic; unrealistic and impractical, like Don Quixote.' },
        { word: 'magnanimous', phonetic: '/maɡˈnanəməs/', definition: 'Very generous or forgiving, especially toward a rival or less powerful person.' },
        { word: 'perspicacious', phonetic: '/ˌpərsəˈkāSHəs/', definition: 'Having a ready insight into and understanding of things; shrewd.' }
    ],
    japanese: [
        { word: 'tsundoku', phonetic: '/tsoonˈdōkoo/', definition: 'Buying books and letting them pile up without reading them.' },
        { word: 'komorebi', phonetic: '/kōmōˈrēbē/', definition: 'The light filtering through the leaves of trees.' },
        { word: 'yūgen', phonetic: '/ˈyo͞oˌɡen/', definition: 'A profound, mysterious sense of the beauty of the universe.' },
        { word: 'mono no aware', phonetic: '/ˌmōnō nō äˈwäre/', definition: 'The bittersweet awareness of the impermanence of all things.' },
        { word: 'wabi-sabi', phonetic: '/ˈwäbē ˈsäbē/', definition: 'Finding beauty in imperfection and impermanence.' },
        { word: 'kintsugi', phonetic: '/kinˈtso͞oɡē/', definition: 'The art of repairing pottery with gold, embracing flaws.' },
        { word: 'ikigai', phonetic: '/ˌikēˈɡī/', definition: 'A reason for being; the thing that gets you up in the morning.' },
        { word: 'shinrin-yoku', phonetic: '/ˈshinrin ˈyōkoo/', definition: 'Forest bathing; taking in the forest atmosphere for health.' }
    ],
    old: [
        { word: 'mellifluous', phonetic: '/məˈliflo͞oəs/', definition: 'Sweet or musical; pleasant to hear.' },
        { word: 'perspicacious', phonetic: '/ˌpərsəˈkāSHəs/', definition: 'Having a ready insight into and understanding of things.' },
        { word: 'defenestration', phonetic: '/dēˌfenəˈstrāSH(ə)n/', definition: 'The act of throwing someone out of a window.' },
        { word: 'callipygian', phonetic: '/ˌkaləˈpijēən/', definition: 'Having beautifully shaped buttocks.' },
        { word: 'mumpsimus', phonetic: '/ˈməm(p)səməs/', definition: 'A person who obstinately adheres to old customs or ideas despite evidence against them.' },
        { word: 'widdershins', phonetic: '/ˈwidərˌSHinz/', definition: 'In a direction contrary to the sun\'s course; counterclockwise.' },
        { word: 'collywobbles', phonetic: '/ˈkälēˌwäbəlz/', definition: 'A feeling of nervousness or unease in the stomach.' },
        { word: 'discombobulate', phonetic: '/ˌdiskəˈbäbyəˌlāt/', definition: 'To confuse or disconcert someone; to throw into a state of confusion.' }
    ]
};

function browseCategory(category) {
    const words = categoryWords[category];
    if (!words) return;

    const titles = {
        beautiful: '🌸 Beautiful Words',
        emotions: '💫 Emotions',
        nature: '🌿 Nature',
        philosophy: '🔮 Philosophy',
        japanese: '🎌 Japanese Concepts',
        old: '📜 Archaic & Rare'
    };

    document.getElementById('cat-results-title').textContent = titles[category] || category;
    const grid = document.getElementById('cat-words-grid');

    grid.innerHTML = words.map(w => `
        <div class="cat-word-card" onclick="quickSearch('${w.word}')">
            <div class="cat-word-title">${w.word}</div>
            <div class="cat-word-phonetic">${w.phonetic}</div>
            <div class="cat-word-def">${w.definition}</div>
        </div>
    `).join('');

    document.getElementById('category-results').classList.remove('hidden');
    document.getElementById('category-results').scrollIntoView({ behavior: 'smooth' });
}

function hideCategoryResults() {
    document.getElementById('category-results').classList.add('hidden');
}

function getRecent() {
    try {
        return JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
    } catch {
        return [];
    }
}

function saveRecent(recent) {
    localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
}

function addToRecent(word) {
    let recent = getRecent();
    recent = recent.filter(w => w !== word);
    recent.unshift(word);
    if (recent.length > 10) recent = recent.slice(0, 10);
    saveRecent(recent);
    displayRecent();
}

function displayRecent() {
    const recent = getRecent();
    const list = document.getElementById('recent-list');

    if (recent.length === 0) {
        list.innerHTML = '<p class="no-recent">Your search history will appear here</p>';
        return;
    }

    list.innerHTML = recent.map(w => `
        <span class="recent-item" onclick="quickSearch('${w}')">
            ${w}
            <span class="recent-remove" onclick="event.stopPropagation(); removeRecent('${w}')">×</span>
        </span>
    `).join('');
}

function removeRecent(word) {
    let recent = getRecent();
    recent = recent.filter(w => w !== word);
    saveRecent(recent);
    displayRecent();
}

function showLoading() {
    document.getElementById('loading-state').classList.remove('hidden');
    document.getElementById('search-result').classList.add('hidden');
    document.getElementById('error-state').classList.add('hidden');
}

function hideLoading() {
    document.getElementById('loading-state').classList.add('hidden');
}

function showError(msg) {
    hideLoading();
    document.getElementById('error-message').textContent = msg;
    document.getElementById('error-state').classList.remove('hidden');
}

function hideError() {
    document.getElementById('error-state').classList.add('hidden');
}

function showResult() {
    document.getElementById('search-result').classList.remove('hidden');
}

function hideResult() {
    document.getElementById('search-result').classList.add('hidden');
}

function setWordOfTheDay() {
    const dayIndex = new Date().getDate() % wordOfTheDayList.length;
    const wod = wordOfTheDayList[dayIndex];
    document.getElementById('wod-word').textContent = wod.word;
    document.getElementById('wod-phonetic').textContent = wod.phonetic;
    document.getElementById('wod-definition').textContent = wod.definition;
}

document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    setWordOfTheDay();
    displayRecent();

    const input = document.getElementById('search-input');
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') lookupWord();
    });
});
