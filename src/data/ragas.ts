/**
 * The 24-raga library (README §5), in progressive learning order.
 *
 * Musical accuracy note: structures follow the widely taught
 * Bhatkhande-based convention. Where schools differ (Bageshri's Dha,
 * Pilu's flexible swaras, Khamaj/Desh/Miyan Malhar's two Nishads,
 * Bihag's two Mas), the chosen convention is stated in each raga's
 * `conventionNote` rather than silently picked.
 *
 * Tokens use engine/swaraMapping.ts notation: "M#" = tivra Ma,
 * ".N" = komal Ni below Sa, "S'" = upper Sa.
 */
import type { Raga } from '../types/raga';

export const RAGAS: Raga[] = [
  {
    id: 'yaman',
    order: 1,
    name: 'Yaman',
    hindiName: 'यमन',
    thaat: 'Kalyan',
    jati: 'Sampurna – Sampurna',
    vadi: 'G',
    samvadi: 'N',
    aroha: ['N', 'R', 'G', 'M#', 'D', 'N', "S'"],
    avaroha: ["S'", 'N', 'D', 'P', 'M#', 'G', 'R', 'S'],
    pakad: ['N', 'R', 'G', 'M#', 'D', 'N', "S'"],
    pakadLabel: 'Ni Re Ga Ma♯ Dha Ni Sa′ — the tivra Ma ascent',
    characteristicPhrases: [
      {
        id: 'yaman-1',
        label: 'The luminous ascent',
        swaras: ['N', 'R', 'G', 'M#', 'D', 'N', "S'"],
        description: 'Ni to upper Sa with tivra Ma — Yaman\'s signature lift into the taar saptak.',
      },
      {
        id: 'yaman-2',
        label: 'Evening settling',
        swaras: ['P', 'M#', 'G', 'R', 'S', 'N', 'R', 'G'],
        description: 'Pa descends through tivra Ma and Ga, then curls back up from mandra Ni.',
      },
      {
        id: 'yaman-3',
        label: 'Ga–Ma♯ embrace',
        swaras: ['G', 'M#', 'D', "S'", 'N', 'D', 'P', 'M#', 'G'],
        description: 'Ga (vadi) and tivra Ma interlock over Pa — the heart of Yaman\'s serenity.',
      },
    ],
    time: 'Evening, around sunset to early night (6–9 pm)',
    timeOfDay: 'Evening',
    mood: 'Serene, devotional, quietly joyful',
    moodTags: ['Serene', 'Devotional', 'Evening glow'],
    difficulty: 1,
    introduction:
      'Yaman is often the first raga a student falls in love with. Its tivra Ma gives the scale a lifted, luminous quality, and its phrases seem to breathe out calm. Tradition places it in the early evening, as light lowers and the mind settles.',
    conventionNote:
      'Āroha begins on Ni and omits Pa going up; Pa appears in the descent. This is the standard teaching form.',
    identifyingFeatures:
      'Listen for tivra Ma (Ma♯) between shuddha Ga and shuddha Dha, and for Pa resting below that bright ascent. No other common evening raga combines tivra Ma with this Ni–Sa′ opening.',
    listeningExamples: [
      { title: 'Kishori Amonkar — Raga Yaman', detail: 'Hear how long she dwells on Ga and tivra Ma, letting Yaman unfold without hurry.' },
      { title: 'Any slow vilambit khayal in Yaman', detail: 'Follow the descent Pa–Ma♯–Ga–Re–Sa and notice how completely different it feels from the ascent.' },
    ],
    practiceExercises: [
      {
        id: 'yaman-ex1',
        title: 'Climb and settle',
        instruction: 'Play the āroha slowly, then the avaroha back to Sa. Repeat until Pa feels like a resting place, not a passing note.',
        phraseSwaras: ['N', 'R', 'G', 'M#', 'D', 'N', "S'", 'N', 'D', 'P', 'M#', 'G', 'R', 'S'],
      },
      {
        id: 'yaman-ex2',
        title: 'Ga and Ma♯, by ear',
        instruction: 'Listen to the Ga–Ma♯ embrace phrase with your eyes closed, then reproduce it on the harmonium.',
        phraseSwaras: ['G', 'M#', 'D', "S'", 'N', 'D', 'P', 'M#', 'G'],
      },
    ],
    hue: '#b9975b',
  },
  {
    id: 'bhupali',
    order: 2,
    name: 'Bhupali',
    hindiName: 'भूपाली',
    thaat: 'Kalyan',
    jati: 'Audav – Audav',
    vadi: 'G',
    samvadi: 'D',
    aroha: ['S', 'R', 'G', 'P', 'D', "S'"],
    avaroha: ["S'", 'D', 'P', 'G', 'R', 'S'],
    pakad: ['G', 'P', 'D', "S'", 'D', 'P', 'G', 'R', 'S'],
    pakadLabel: 'Ga Pa Dha Sa′ Dha Pa Ga Re Sa — the pentatonic arc',
    characteristicPhrases: [
      {
        id: 'bhupali-1',
        label: 'The open arc',
        swaras: ['G', 'P', 'D', "S'", 'D', 'P', 'G', 'R', 'S'],
        description: 'Ga rises through Pa and Dha to upper Sa, then falls back home.',
      },
      {
        id: 'bhupali-2',
        label: 'Two-note breathing',
        swaras: ['S', 'R', 'G', 'R', 'S', 'R', 'G', 'P'],
        description: 'Sa–Re–Ga rocking, then opening to Pa — Bhupali\'s calm lower-octave play.',
      },
    ],
    time: 'Evening to early night (7–10 pm)',
    timeOfDay: 'Evening',
    mood: 'Calm, joyful, innocent serenity',
    moodTags: ['Calm', 'Joyful', 'Serene'],
    difficulty: 1,
    introduction:
      'Bhupali is one of the oldest and most beloved ragas — five notes, no Ma, no Ni, and an enormous amount of music inside them. Its open fifths (Sa–Pa) and bright Ga make it feel like clear evening air. Children often learn it first, yet masters spend lifetimes inside it.',
    conventionNote: 'Also spelled Bhoopali / Bhupali. Audav–Audav: five distinct swaras in both directions.',
    identifyingFeatures:
      'Five shuddha notes only — Sa Re Ga Pa Dha — with no Ma or Ni at all. The Ga–Pa–Dha arc to upper Sa is unmistakable.',
    listeningExamples: [
      { title: 'Pt. Bhimsen Joshi — Raga Bhupali', detail: 'A masterclass in how much melody five notes can hold.' },
      { title: 'Any devotional rendition', detail: 'Bhupali\'s phrases suit bhajan and prayer alike; listen for the Pa–Ga descent to Sa.' },
    ],
    practiceExercises: [
      {
        id: 'bhupali-ex1',
        title: 'Five notes, endless play',
        instruction: 'Play S–R–G–P–D–Sa′ and back until you can move between any two notes without looking.',
        phraseSwaras: ['S', 'R', 'G', 'P', 'D', "S'", 'D', 'P', 'G', 'R', 'S'],
      },
      {
        id: 'bhupali-ex2',
        title: 'Hear Ga, find Pa',
        instruction: 'Play only Ga, then find Pa and Dha above it by ear. Repeat from Re and from Sa.',
        phraseSwaras: ['G', 'P', 'D', "S'", 'D', 'P', 'G', 'R', 'S'],
      },
    ],
    hue: '#7a9e7e',
  },
  {
    id: 'bhairav',
    order: 3,
    name: 'Bhairav',
    hindiName: 'भैरव',
    thaat: 'Bhairav',
    jati: 'Sampurna – Sampurna',
    vadi: 'M',
    samvadi: 'S',
    aroha: ['S', 'r', 'G', 'M', 'P', 'd', 'N', "S'"],
    avaroha: ["S'", 'N', 'd', 'P', 'M', 'G', 'r', 'S'],
    pakad: ['M', 'P', 'd', 'N', "S'", 'N', 'd', 'P', 'M', 'G', 'r', 'S'],
    pakadLabel: 'Ma Pa Dha(komal) Ni Sa′ … Ga Ma Re(komal) Sa',
    characteristicPhrases: [
      {
        id: 'bhairav-1',
        label: 'Dawn ascent',
        swaras: ['S', 'r', 'G', 'M', 'P', 'd', 'N', "S'"],
        description: 'Komal Re and komal Dha colour the whole ascent with dawn solemnity.',
      },
      {
        id: 'bhairav-2',
        label: 'The oscillating return',
        swaras: ['M', 'G', 'r', 'S', 'r', 'G', 'M', 'G', 'r', 'S'],
        description: 'In performance komal Re is oscillated (andolit) — here we play its outline.',
      },
    ],
    time: 'Early morning, at dawn (first prahar of the day)',
    timeOfDay: 'Morning',
    mood: 'Solemn, contemplative, deeply devotional',
    moodTags: ['Solemn', 'Contemplative', 'Dawn'],
    difficulty: 2,
    introduction:
      'Bhairav is the raga of first light. Its two komal notes — Re and Dha — pull the melody down toward the tonic with a gravitational, prayer-like pull. Singers begin the day with Bhairav the way temples begin with bells.',
    conventionNote:
      'Ragam follows the Bhatkhande convention Ma (vadi) – Sa (samvadi). Some schools name Dha as vadi; the swaras are the same.',
    identifyingFeatures:
      'Komal Re plus komal Dha with a shuddha Ni, and a slow, sinking descent through Ma–Ga–komal Re to Sa. The komal Re is treated with a gentle oscillation in real singing.',
    listeningExamples: [
      { title: 'Ustad Amir Khan — Raga Bhairav', detail: 'Slow, architectural alap; notice how Pa and Ma become resting towers.' },
      { title: 'Morning concert renditions', detail: 'Listen for the unhurried descent and the weight given to komal Dha.' },
    ],
    practiceExercises: [
      {
        id: 'bhairav-ex1',
        title: 'Feel the two komals',
        instruction: 'Play the āroha very slowly, lingering on komal Re and komal Dha. Sing along quietly.',
        phraseSwaras: ['S', 'r', 'G', 'M', 'P', 'd', 'N', "S'"],
      },
      {
        id: 'bhairav-ex2',
        title: 'The sinking return',
        instruction: 'From upper Sa, descend to Sa and stop on Ma midway. That pause is Bhairav\'s centre of gravity.',
        phraseSwaras: ["S'", 'N', 'd', 'P', 'M', 'G', 'r', 'S'],
      },
    ],
    hue: '#5a6b9e',
  },
  {
    id: 'kafi',
    order: 4,
    name: 'Kafi',
    hindiName: 'काफ़ी',
    thaat: 'Kafi',
    jati: 'Sampurna – Sampurna',
    vadi: 'P',
    samvadi: 'S',
    aroha: ['S', 'R', 'g', 'M', 'P', 'D', 'n', "S'"],
    avaroha: ["S'", 'n', 'D', 'P', 'M', 'g', 'R', 'S'],
    pakad: ['M', 'P', 'D', 'n', "S'", 'n', 'D', 'P'],
    pakadLabel: 'Ma Pa Dha Ni(komal) Sa′ Ni Dha Pa — leaning on Pa',
    characteristicPhrases: [
      {
        id: 'kafi-1',
        label: 'The lilting lean',
        swaras: ['M', 'P', 'D', 'n', "S'", 'n', 'D', 'P', 'M', 'g', 'R', 'S'],
        description: 'Pa is home base; the phrase leans on shuddha Dha and komal Ni before settling.',
      },
      {
        id: 'kafi-2',
        label: 'Soft Ga shading',
        swaras: ['S', 'R', 'g', 'M', 'P', 'M', 'g', 'R', 'S'],
        description: 'Komal Ga between Re and Ma gives Kafi its tender, folk-inflected colour.',
      },
    ],
    time: 'Evening to night (traditional evening association)',
    timeOfDay: 'Evening',
    mood: 'Romantic, tender, gently joyous',
    moodTags: ['Romantic', 'Tender', 'Lilting'],
    difficulty: 1,
    introduction:
      'Kafi is the thaat of thumri and light-classical song — sweet, swaying and intimate. Komal Ga and komal Ni soften the scale, while shuddha Dha keeps it bright. If Bhairav is dawn prayer, Kafi is the evening breeze.',
    conventionNote: 'Tikhi contrast to note: Kafi has shuddha Dha with komal Ga and komal Ni.',
    identifyingFeatures:
      'Komal Ga + komal Ni, but shuddha Dha — and phrases that keep returning to rest on Pa. Compare Khamaj, which inverts ascent/descent Ni.',
    listeningExamples: [
      { title: 'Begum Akhtar — thumri in Kafi / Bhairavi family', detail: 'Hear how light-classical singing phrases around Pa and komal Ga.' },
      { title: 'Any thumri or dadra rendition', detail: 'Notice the swaying descent Sa′–Ni(komal)–Dha–Pa.' },
    ],
    practiceExercises: [
      {
        id: 'kafi-ex1',
        title: 'Rest on Pa',
        instruction: 'Play the pakad, ending every repetition on Pa. Let Pa feel like home.',
        phraseSwaras: ['M', 'P', 'D', 'n', "S'", 'n', 'D', 'P'],
      },
      {
        id: 'kafi-ex2',
        title: 'Komal Ga, shuddha Dha',
        instruction: 'Alternate S–R–g–M and P–D–n–Sa′ until the ear knows which notes are softened.',
        phraseSwaras: ['S', 'R', 'g', 'M', 'P', 'D', 'n', "S'", 'n', 'D', 'P', 'M', 'g', 'R', 'S'],
      },
    ],
    hue: '#c98a5a',
  },
  {
    id: 'khamaj',
    order: 5,
    name: 'Khamaj',
    hindiName: 'खमाज',
    thaat: 'Khamaj',
    jati: 'Shadav – Sampurna',
    vadi: 'G',
    samvadi: 'N',
    aroha: ['S', 'G', 'M', 'P', 'D', 'N', "S'"],
    avaroha: ["S'", 'n', 'D', 'P', 'M', 'G', 'R', 'S'],
    pakad: ['.n', 'D', 'M', 'P', 'D', 'M', 'G'],
    pakadLabel: 'Ni(komal, mandra) Dha Ma Pa Dha Ma Ga — the famous Khamaj turn',
    characteristicPhrases: [
      {
        id: 'khamaj-1',
        label: 'The Khamaj turn',
        swaras: ['.n', 'D', 'M', 'P', 'D', 'M', 'G'],
        description: 'Mandra komal Ni lifts into Dha–Ma–Pa and settles on Ga (vadi).',
      },
      {
        id: 'khamaj-2',
        label: 'Two-Ni shimmer',
        swaras: ['S', 'G', 'M', 'P', 'D', 'N', "S'", 'n', 'D', 'P', 'M', 'G', 'R', 'S'],
        description: 'Shuddha Ni going up, komal Ni coming down — Khamaj\'s defining asymmetry.',
      },
    ],
    time: 'Late evening to night (9 pm – 12 am)',
    timeOfDay: 'Night',
    mood: 'Romantic, playful, light-classical charm',
    moodTags: ['Romantic', 'Playful', 'Light classical'],
    difficulty: 2,
    introduction:
      'Khamaj is one of the most sung ragas in the light-classical world — thumri, bhajan, ghazal and film song all draw from it. Its trick is elegant: climb with shuddha Ni, descend with komal Ni, and the same scale seems to change its mood mid-phrase.',
    conventionNote:
      'Teaching form used here: āroha omits Re and uses shuddha Ni; avaroha adds Re and uses komal Ni. Both Ni forms belong to Khamaj.',
    identifyingFeatures:
      'No Re in the ascent. Shuddha Ni up, komal Ni down, and phrases that turn around Ga–Ma–Pa–Dha below the octave.',
    listeningExamples: [
      { title: 'Ustad Bade Ghulam Ali Khan — thumri tradition', detail: 'Khamaj played with a smile; listen for the two shapes of Ni.' },
      { title: 'Any Khamaj thumri or bhajan', detail: 'Track the pakad .Ni–Dha–Ma–Pa–Dha–Ma–Ga in the melody.' },
    ],
    practiceExercises: [
      {
        id: 'khamaj-ex1',
        title: 'Up bright, down soft',
        instruction: 'Play the full aroha–avaroha pair three times, exaggerating the difference between the two Nis.',
        phraseSwaras: ['S', 'G', 'M', 'P', 'D', 'N', "S'", 'n', 'D', 'P', 'M', 'G', 'R', 'S'],
      },
      {
        id: 'khamaj-ex2',
        title: 'Turn on Ga',
        instruction: 'Loop the pakad slowly: mandra komal Ni, Dha, Ma, Pa, Dha, Ma, Ga.',
        phraseSwaras: ['.n', 'D', 'M', 'P', 'D', 'M', 'G'],
      },
    ],
    hue: '#a86a8e',
  },
  {
    id: 'durga',
    order: 6,
    name: 'Durga',
    hindiName: 'दुर्गा',
    thaat: 'Bilawal',
    jati: 'Audav – Audav',
    vadi: 'M',
    samvadi: 'S',
    aroha: ['S', 'R', 'M', 'P', 'D', "S'"],
    avaroha: ["S'", 'D', 'P', 'M', 'R', 'S'],
    pakad: ['M', 'P', 'D', "S'", 'D', 'P', 'M', 'R', 'S'],
    pakadLabel: 'Ma Pa Dha Sa′ Dha Pa Ma Re Sa — the open-fifth arc',
    characteristicPhrases: [
      {
        id: 'durga-1',
        label: 'Fifth to octave',
        swaras: ['M', 'P', 'D', "S'", 'D', 'P', 'M', 'R', 'S'],
        description: 'Ma–Pa–Dha–Sa′ is Durga\'s spine; no Ga or Ni ever interrupts it.',
      },
      {
        id: 'durga-2',
        label: 'Mandra grounding',
        swaras: ['.P', '.D', 'S', 'R', 'M', 'P', 'M', 'R', 'S'],
        description: 'The mandra Pa–Dha approach grounds the phrases below Sa.',
      },
    ],
    time: 'Afternoon to evening (also sung at night)',
    timeOfDay: 'Afternoon',
    mood: 'Devotional, heroic serenity',
    moodTags: ['Devotional', 'Heroic', 'Serene'],
    difficulty: 1,
    introduction:
      'Durga\'s five shuddha notes — Sa Re Ma Pa Dha — make it feel open and brave, like a temple courtyard at dusk. With no Ga and no Ni, the melody leans entirely on the Ma–Pa–Dha ascent to upper Sa. It is named for the goddess Durga and carries that invocation\'s steadiness.',
    conventionNote: 'Pentatonic subset of Bilawal thaat; Ga and Ni are varjya (omitted) throughout.',
    identifyingFeatures:
      'All-shuddha pentatonic with Ma instead of Ga as the third degree: Sa–Re–Ma–Pa–Dha. That missing Ga is the giveaway against Bhupali.',
    listeningExamples: [
      { title: 'Bhajan and devotional renditions', detail: 'Durga\'s phrases sit naturally in prayer; follow Ma–Pa–Dha–Sa′.' },
      { title: 'Any khayal in Durga', detail: 'Notice how Pa and Ma, not Ga, do the expressive work.' },
    ],
    practiceExercises: [
      {
        id: 'durga-ex1',
        title: 'No Ga allowed',
        instruction: 'Improvise for one minute using only S R M P D Sa′. If your hand reaches for Ga or Ni, stop and listen again.',
        phraseSwaras: ['S', 'R', 'M', 'P', 'D', "S'", 'D', 'P', 'M', 'R', 'S'],
      },
      {
        id: 'durga-ex2',
        title: 'Mandra approach',
        instruction: 'Play the mandra-grounding phrase, feeling Sa land like a footstep.',
        phraseSwaras: ['.P', '.D', 'S', 'R', 'M', 'P', 'M', 'R', 'S'],
      },
    ],
    hue: '#b0552f',
  },
  {
    id: 'bageshri',
    order: 7,
    name: 'Bageshri',
    hindiName: 'बागेश्री',
    thaat: 'Kafi',
    jati: 'Audav – Sampurna',
    vadi: 'M',
    samvadi: 'S',
    aroha: ['S', 'g', 'M', 'P', 'n', "S'"],
    avaroha: ["S'", 'n', 'D', 'P', 'M', 'g', 'R', 'S'],
    pakad: ['g', 'M', 'D', 'n', 'D', 'M', 'g', 'M', 'R', 'S'],
    pakadLabel: 'Ga(komal) Ma Dha Ni(komal) Dha Ma Ga Ma Re Sa',
    characteristicPhrases: [
      {
        id: 'bageshri-1',
        label: 'Midnight curve',
        swaras: ['S', 'g', 'M', 'P', 'n', "S'", 'n', 'D', 'P', 'M', 'g', 'R', 'S'],
        description: 'Up without Re or Dha; down through both — the ascent and descent are different shapes.',
      },
      {
        id: 'bageshri-2',
        label: 'Pa held back',
        swaras: ['M', 'P', 'n', "S'", 'n', 'P', 'M', 'g', 'M', 'R', 'S'],
        description: 'Pa is touched lightly; Ma and komal Ga carry the yearning.',
      },
    ],
    time: 'Late night, second prahar (9 pm – 12 am)',
    timeOfDay: 'Night',
    mood: 'Introspective, tender, yearning',
    moodTags: ['Introspective', 'Tender', 'Yearning'],
    difficulty: 2,
    introduction:
      'Bageshri is a night raga with a whisper in it — komal Ga and komal Ni, a softened Pa, and a descent that suddenly admits Re and Dha. It is beloved in thumri, where its curves feel like a sentence half-spoken.',
    conventionNote:
      'Ragam teaches the Bhatkhande/Kafi form: āroha omits Re and Dha; avaroha is sampurna with shuddha Dha. Some schools sing komal Dha in descent — treat that as a documented variant, not a mistake.',
    identifyingFeatures:
      'Asymmetric: five notes up (S g M P n Sa′), seven down. Komal Ga + komal Ni with Ma as vadi, and Dha appearing only on the way down.',
    listeningExamples: [
      { title: 'Traditional thumri in Bageshri', detail: 'Listen for how rarely Pa is rested on, and how Ma keeps returning.' },
      { title: 'Any vilambit khayal in Bageshri', detail: 'Compare the spare ascent with the fuller descent.' },
    ],
    practiceExercises: [
      {
        id: 'bageshri-ex1',
        title: 'Two different shapes',
        instruction: 'Play āroha alone, then avaroha alone. The raga lives in the difference.',
        phraseSwaras: ['S', 'g', 'M', 'P', 'n', "S'", 'n', 'D', 'P', 'M', 'g', 'R', 'S'],
      },
      {
        id: 'bageshri-ex2',
        title: 'Whisper the pakad',
        instruction: 'Play the pakad at slow tempo, keeping Pa gentle and Ma prominent.',
        phraseSwaras: ['g', 'M', 'D', 'n', 'D', 'M', 'g', 'M', 'R', 'S'],
      },
    ],
    hue: '#6b5b95',
  },
  {
    id: 'malkauns',
    order: 8,
    name: 'Malkauns',
    hindiName: 'मालकौंस',
    thaat: 'Bhairavi',
    jati: 'Audav – Audav',
    vadi: 'M',
    samvadi: 'S',
    aroha: ['S', 'g', 'M', 'd', 'n', "S'"],
    avaroha: ["S'", 'n', 'd', 'M', 'g', 'S'],
    pakad: ['M', 'g', 'M', 'd', 'n', 'd', 'M', 'g', 'S'],
    pakadLabel: 'Ma Ga(komal) Ma Dha(komal) Ni(komal) Dha Ma Ga Sa',
    characteristicPhrases: [
      {
        id: 'malkauns-1',
        label: 'Mandra meditation',
        swaras: ['.n', 'S', 'g', 'M', 'd', 'n', "S'", 'n', 'd', 'M', 'g', 'S'],
        description: 'Often begun from mandra Ni. The melody dwells low and slow, in mandra and madhya.',
      },
      {
        id: 'malkauns-2',
        label: 'Ma–Dha axis',
        swaras: ['M', 'd', 'n', "S'", 'n', 'd', 'M', 'g', 'M', 'g', 'S'],
        description: 'Ma and komal Dha form the contemplative axis; Sa is home, never rushed.',
      },
    ],
    time: 'Late night, third prahar (12 – 3 am)',
    timeOfDay: 'Night',
    mood: 'Meditative, introspective, solemn devotion',
    moodTags: ['Meditative', 'Introspective', 'Solemn'],
    difficulty: 2,
    introduction:
      'Malkauns is one of the oldest ragas in the tradition, and it still sounds like midnight thinks. Five notes — Sa, komal Ga, Ma, komal Dha, komal Ni — with no Re and no Pa at all. Everything slows down; every note is a resting note.',
    conventionNote:
      'Thaat is listed as Bhairavi (some texts say Asavari). The swara set is the same either way: S g M d n Sa′.',
    identifyingFeatures:
      'Three komal notes (Ga, Dha, Ni), no Re, no Pa. If a phrase feels like low, slow meditation with those softened notes, it is Malkauns.',
    listeningExamples: [
      { title: 'Ali Akbar Khan — Raga Malkauns (sarod)', detail: 'Hear the mandra saptak — how the raga lives in the lower octave.' },
      { title: 'Any vilambit vocal rendition', detail: 'Notice that phrases keep returning to Ma and Sa, never hurrying upward.' },
    ],
    practiceExercises: [
      {
        id: 'malkauns-ex1',
        title: 'Stay low',
        instruction: 'Play the pakad in the mandra octave only (octave −1), very slowly.',
        phraseSwaras: ['M', 'g', 'M', 'd', 'n', 'd', 'M', 'g', 'S'],
      },
      {
        id: 'malkauns-ex2',
        title: 'Five resting places',
        instruction: 'Play S, g, M, d, n in turn, holding each for four counts. All five can be pauses.',
        phraseSwaras: ['S', 'g', 'M', 'd', 'n', "S'", 'n', 'd', 'M', 'g', 'S'],
      },
    ],
    hue: '#3c4a6b',
  },
  {
    id: 'bhairavi',
    order: 9,
    name: 'Bhairavi',
    hindiName: 'भैरवी',
    thaat: 'Bhairavi',
    jati: 'Sampurna – Sampurna',
    vadi: 'M',
    samvadi: 'S',
    aroha: ['S', 'r', 'g', 'M', 'P', 'd', 'n', "S'"],
    avaroha: ["S'", 'n', 'd', 'P', 'M', 'g', 'r', 'S'],
    pakad: ['.n', 'S', 'g', 'M', 'd', 'P', 'g', 'M', 'g', 'r', 'S'],
    pakadLabel: 'Ni(komal, mandra) Sa Ga(komal) Ma Dha(komal) Pa …',
    characteristicPhrases: [
      {
        id: 'bhairavi-1',
        label: 'The tender descent',
        swaras: ['.n', 'S', 'g', 'M', 'd', 'P', 'g', 'M', 'g', 'r', 'S'],
        description: 'Four komal notes soften the whole descent into something close to prayer.',
      },
      {
        id: 'bhairavi-2',
        label: 'Ma as home',
        swaras: ['M', 'g', 'r', 'S', 'r', 'g', 'M', 'P', 'd', 'n', "S'"],
        description: 'Phrases gather around Ma and Sa, Bhairavi\'s vadi–samvadi pair.',
      },
    ],
    time: 'Any time; traditionally morning and as a concert finale',
    timeOfDay: 'Any time',
    mood: 'Devotional, tender pathos, peaceful surrender',
    moodTags: ['Devotional', 'Tender', 'Peaceful'],
    difficulty: 2,
    introduction:
      'Bhairavi is the raga singers reach for at the end of a concert — and for bhajans at any hour. Four komal swaras (Re, Ga, Dha, Ni) wrap the melody in softness, yet Pa keeps it standing upright. It can hold both a cry and a caress.',
    conventionNote:
      'Sampurna in both directions in this teaching form. Bhairavi is permissive in practice — many notes can be ornamented — but the komal skeleton above is the reference.',
    identifyingFeatures:
      'The full Bhairavi thaat: komal Re, Ga, Dha, Ni with shuddha Ma and Pa. Versus Malkauns: Bhairavi has Re and Pa; Malkauns omits both.',
    listeningExamples: [
      { title: 'Begum Akhtar — Bhairavi thumri/bhajan', detail: 'Hear devotion and longing held in the same breath.' },
      { title: 'A concert-closing Bhairavi', detail: 'Notice how the final descent to Sa feels like a benediction.' },
    ],
    practiceExercises: [
      {
        id: 'bhairavi-ex1',
        title: 'Four soft notes',
        instruction: 'Play the scale slowly, marking r, g, d, n as you pass them without pressing harder.',
        phraseSwaras: ['S', 'r', 'g', 'M', 'P', 'd', 'n', "S'", 'n', 'd', 'P', 'M', 'g', 'r', 'S'],
      },
      {
        id: 'bhairavi-ex2',
        title: 'End on Sa, softly',
        instruction: 'Play the tender-descent phrase and let the final Sa arrive without emphasis.',
        phraseSwaras: ['.n', 'S', 'g', 'M', 'd', 'P', 'g', 'M', 'g', 'r', 'S'],
      },
    ],
    hue: '#8e6b4f',
  },
  {
    id: 'desh',
    order: 10,
    name: 'Desh',
    hindiName: 'देश',
    thaat: 'Khamaj',
    jati: 'Audav – Sampurna Vakra',
    vadi: 'R',
    samvadi: 'P',
    aroha: ['S', 'R', 'M', 'P', 'N', "S'"],
    avaroha: ["S'", 'n', 'D', 'P', 'M', 'G', 'R', 'S'],
    pakad: ['R', 'M', 'P', 'N', "S'", 'n', 'D', 'P'],
    pakadLabel: 'Re Ma Pa Ni Sa′ Ni(komal) Dha Pa — two Nis, one longing',
    characteristicPhrases: [
      {
        id: 'desh-1',
        label: 'The Desh lift',
        swaras: ['R', 'M', 'P', 'N', "S'", 'n', 'D', 'P', 'M', 'G', 'R', 'S'],
        description: 'Shuddha Ni lifts to Sa′ in ascent; komal Ni, Dha and Ga return only on the way down.',
      },
      {
        id: 'desh-2',
        label: 'Pa–Re axis',
        swaras: ['S', 'R', 'M', 'P', 'M', 'R', 'S', 'R', 'M', 'P'],
        description: 'Vadi Re and samvadi Pa rock against each other in the lower octave.',
      },
    ],
    time: 'Night, late evening (9 pm – 12 am)',
    timeOfDay: 'Night',
    mood: 'Romantic longing, patriotic tenderness',
    moodTags: ['Longing', 'Romantic', 'Tender'],
    difficulty: 2,
    introduction:
      'Desh is Khamaj\'s homesick cousin — the raga of the song "Vande Mataram"\'s spirit, of distance and belonging. Ga and Dha are withheld on the way up, then flood back in the descent, which is exactly the feeling of a journey home.',
    conventionNote:
      'Audav in āroha (Ga, Dha varjya), sampurna-vakra in avaroha. Both Ni forms are essential and appear as shown.',
    identifyingFeatures:
      'Āroha: Sa Re Ma Pa Ni Sa′ (no Ga, no Dha). Avaroha brings back komal Ni, Dha, Ga. That withheld-then-returned shape separates Desh from Khamaj.',
    listeningExamples: [
      { title: 'Semi-classical and patriotic renditions', detail: 'Desh\'s light touch makes it a favourite outside the khayal stage.' },
      { title: 'Any Desh bandish', detail: 'Track the moment komal Ni replaces shuddha Ni in descent.' },
    ],
    practiceExercises: [
      {
        id: 'desh-ex1',
        title: 'Withhold, then return',
        instruction: 'Play āroha (no Ga/Dha), pause, then avaroha. Feel what the return adds.',
        phraseSwaras: ['S', 'R', 'M', 'P', 'N', "S'", 'n', 'D', 'P', 'M', 'G', 'R', 'S'],
      },
      {
        id: 'desh-ex2',
        title: 'Re–Pa rocking',
        instruction: 'Loop S–R–M–P–M–R–S, resting the ear on Re and Pa.',
        phraseSwaras: ['S', 'R', 'M', 'P', 'M', 'R', 'S', 'R', 'M', 'P'],
      },
    ],
    hue: '#7d5a80',
  },
  {
    id: 'hamsadhwani',
    order: 11,
    name: 'Hamsadhwani',
    hindiName: 'हंसध्वनि',
    thaat: 'Bilawal',
    jati: 'Audav – Audav',
    vadi: 'S',
    samvadi: 'P',
    aroha: ['S', 'R', 'G', 'P', 'N', "S'"],
    avaroha: ["S'", 'N', 'P', 'G', 'R', 'S'],
    pakad: ['R', 'G', 'P', 'N', "S'", 'N', 'P', 'G', 'R', 'S'],
    pakadLabel: 'Re Ga Pa Ni Sa′ Ni Pa Ga Re Sa — the swan call',
    characteristicPhrases: [
      {
        id: 'hamsadhwani-1',
        label: 'Swan call ascent',
        swaras: ['S', 'R', 'G', 'P', 'N', "S'", 'N', 'P', 'G', 'R', 'S'],
        description: 'Sa–Re–Ga–Pa–Ni–Sa′: the wide leap from Ga to Pa is the signature.',
      },
      {
        id: 'hamsadhwani-2',
        label: 'Vakra descent jewel',
        swaras: ["S'", 'N', 'P', 'G', 'R', '.N', '.P', '.N', 'R', 'S'],
        description: 'The descent curls into mandra Ni–Pa–Ni–Re–Sa — a small, prized turn.',
      },
    ],
    time: 'Evening to night (auspicious opening raga)',
    timeOfDay: 'Evening',
    mood: 'Bright, joyful, auspicious',
    moodTags: ['Bright', 'Joyful', 'Auspicious'],
    difficulty: 2,
    introduction:
      'Hamsadhwani — "the call of the swan" — travelled from Carnatic music into Hindustani concert life and became a favourite opening raga. Five shuddha notes, but that Ga–Pa gap instead of stepwise Ma–Pa gives it a soaring, ceremonial brightness.',
    conventionNote:
      'Bilawal thaat (all shuddha); Ma and Dha varjya. Some texts list Kalyan thaat — the swaras taught here are identical either way.',
    identifyingFeatures:
      'Sa Re Ga Pa Ni Sa′ — note the leap Ga→Pa and shuddha Ni where Bhupali has Dha. No Ma, no Dha, ever.',
    listeningExamples: [
      { title: 'Concert-opening renditions', detail: 'Hamsadhwani is often sung first; hear its auspicious lift.' },
      { title: 'Carnatic–Hindustani exchanges', detail: 'Compare treatments while the pentatonic skeleton stays the same.' },
    ],
    practiceExercises: [
      {
        id: 'hamsadhwani-ex1',
        title: 'Mind the Ga–Pa gap',
        instruction: 'Play S–R–G, pause, then leap to Pa. Sing the gap until it feels natural.',
        phraseSwaras: ['S', 'R', 'G', 'P', 'N', "S'", 'N', 'P', 'G', 'R', 'S'],
      },
      {
        id: 'hamsadhwani-ex2',
        title: 'The vakra curl',
        instruction: 'Finish the scale with the mandra curl: .Ni .Pa .Ni Re Sa.',
        phraseSwaras: ["S'", 'N', 'P', 'G', 'R', '.N', '.P', '.N', 'R', 'S'],
      },
    ],
    hue: '#4f8a8b',
  },
  {
    id: 'bihag',
    order: 12,
    name: 'Bihag',
    hindiName: 'बिहाग',
    thaat: 'Bilawal',
    jati: 'Audav – Sampurna',
    vadi: 'G',
    samvadi: 'N',
    aroha: ['.N', 'S', 'G', 'M#', 'P', 'N', "S'"],
    avaroha: ["S'", 'N', 'D', 'P', 'M#', 'M', 'G', 'R', 'S'],
    pakad: ['.N', 'S', 'G', 'M', 'P', 'M#', 'P', 'M', 'G', 'M', 'R', 'S'],
    pakadLabel: 'Ni(mandra) Sa Ga Ma Pa Ma♯ Pa Ma Ga Ma Re Sa — both Mas',
    characteristicPhrases: [
      {
        id: 'bihag-1',
        label: 'Both-Ma shimmer',
        swaras: ['.N', 'S', 'G', 'M', 'P', 'M#', 'P', 'M', 'G', 'M', 'R', 'S'],
        description: 'Shuddha Ma and tivra Ma appear side by side around Pa — Bihag\'s fingerprint.',
      },
      {
        id: 'bihag-2',
        label: 'Night ascent',
        swaras: ['.N', 'S', 'G', 'M#', 'P', 'N', "S'", 'N', 'D', 'P', 'M#', 'M', 'G', 'R', 'S'],
        description: 'Tivra Ma in ascent; both Ma forms and a gentle Dha in descent.',
      },
    ],
    time: 'Night, second prahar (9 pm – 12 am)',
    timeOfDay: 'Night',
    mood: 'Romantic, luminous, serene',
    moodTags: ['Romantic', 'Luminous', 'Serene'],
    difficulty: 2,
    introduction:
      'Bihag glows. It belongs to Bilawal on paper, yet it borrows Yaman\'s tivra Ma for its climb — and keeps shuddha Ma too, so the two Mas shimmer against each other around Pa. A monsoon-night raga of sweetness and light.',
    conventionNote:
      'Both Ma forms are used: tivra Ma prominent in āroha phrases, shuddha Ma in the classic pakad. Dha is weak/occasional in descent. Schools phrase the aroha slightly differently; the pakad above is the widely taught one.',
    identifyingFeatures:
      'Bilawal base plus tivra Ma, with shuddha Ma also present. If you hear Pa–Ma♯–Pa–Ma–Ga, you are in Bihag, not Yaman.',
    listeningExamples: [
      { title: 'Ustad Rashid Khan — Raga Bihag', detail: 'Romance at late-night tempo; track the two Mas.' },
      { title: 'Any monsoon-season Bihag', detail: 'Listen for Ga as the resting vadi under the shimmer.' },
    ],
    practiceExercises: [
      {
        id: 'bihag-ex1',
        title: 'Two Mas, one Pa',
        instruction: 'Loop P–M–P–M♯–P slowly until both Mas feel like neighbours, not strangers.',
        phraseSwaras: ['M', 'P', 'M#', 'P', 'M', 'G', 'M', 'R', 'S'],
      },
      {
        id: 'bihag-ex2',
        title: 'Full pakad',
        instruction: 'Play the pakad from mandra Ni to Sa, keeping Ga steady.',
        phraseSwaras: ['.N', 'S', 'G', 'M', 'P', 'M#', 'P', 'M', 'G', 'M', 'R', 'S'],
      },
    ],
    hue: '#5f7fb8',
  },
  {
    id: 'todi',
    order: 13,
    name: 'Todi',
    hindiName: 'तोड़ी',
    thaat: 'Todi',
    jati: 'Sampurna – Sampurna',
    vadi: 'd',
    samvadi: 'g',
    aroha: ['S', 'r', 'g', 'M#', 'P', 'd', 'N', "S'"],
    avaroha: ["S'", 'N', 'd', 'P', 'M#', 'g', 'r', 'S'],
    pakad: ["S'", 'N', 'd', 'P', 'M#', 'g', 'r', 'S'],
    pakadLabel: 'Sa′ Ni Dha(komal) Pa Ma♯ Ga(komal) Re(komal) Sa',
    characteristicPhrases: [
      {
        id: 'todi-1',
        label: 'The Todi descent',
        swaras: ["S'", 'N', 'd', 'P', 'M#', 'g', 'r', 'S'],
        description: 'Komal Dha (vadi) falls through tivra Ma to komal Ga — pathos in four notes.',
      },
      {
        id: 'todi-2',
        label: 'Mandra approach',
        swaras: ['.d', '.N', 'S', 'r', 'g', 'M#', 'P', 'd'],
        description: 'From mandra komal Dha, the ascent gathers its distinctive tension.',
      },
    ],
    time: 'Morning, second prahar (9 am – 12 pm)',
    timeOfDay: 'Morning',
    mood: 'Pathos, yearning, introspective devotion',
    moodTags: ['Pathos', 'Yearning', 'Introspective'],
    difficulty: 3,
    introduction:
      'Todi carries a famous ache. Komal Re, komal Ga and komal Dha lean against tivra Ma and shuddha Ni, and the melody seems to reach and not quite arrive. It is a morning raga of deep feeling — grief, devotion and beauty inseparable.',
    conventionNote:
      'Todi thaat: S r g M♯ P d N Sa′. Miyan ki Todi is a related but different raga; this is the thaat-defining Todi.',
    identifyingFeatures:
      'Tivra Ma surrounded by three komal notes (Re, Ga, Dha) with shuddha Ni. The d–M♯–g neighbourhood in descent is instantly Todi.',
    listeningExamples: [
      { title: 'Pt. Jasraj — Raga Todi', detail: 'Hear how komal Dha is dwelt on like a held breath.' },
      { title: 'Any slow alap in Todi', detail: 'Follow Pa–Ma♯–Ga–Re–Sa and feel the ache resolve.' },
    ],
    practiceExercises: [
      {
        id: 'todi-ex1',
        title: 'Sit with komal Dha',
        instruction: 'Play P–d–N–Sa′ slowly, resting on komal Dha (vadi) each time.',
        phraseSwaras: ['P', 'd', 'N', "S'", 'N', 'd', 'P', 'M#', 'g', 'r', 'S'],
      },
      {
        id: 'todi-ex2',
        title: 'Tivra Ma between soft notes',
        instruction: 'Alternate g–M♯–g and M♯–P–M♯. Todi lives in that friction.',
        phraseSwaras: ['g', 'M#', 'P', 'M#', 'g', 'r', 'S'],
      },
    ],
    hue: '#94555d',
  },
  {
    id: 'darbari-kanada',
    order: 14,
    name: 'Darbari Kanada',
    hindiName: 'दरबारी कान्हडा',
    thaat: 'Asavari',
    jati: 'Sampurna (vakra avaroha)',
    vadi: 'R',
    samvadi: 'P',
    aroha: ['S', 'R', 'g', 'M', 'P', 'd', 'n', "S'"],
    avaroha: ["S'", 'n', 'd', 'n', 'P', 'M', 'P', 'g', 'M', 'R', 'S'],
    pakad: ['.n', 'S', 'R', 'g', 'M', 'g', 'M', 'R', 'S'],
    pakadLabel: 'Ni(komal, mandra) Sa Re Ga(komal) Ma Ga Ma Re Sa — Kanada ang',
    characteristicPhrases: [
      {
        id: 'darbari-1',
        label: 'Kanada oscillation',
        swaras: ['.n', 'S', 'R', 'g', 'M', 'g', 'M', 'R', 'S'],
        description: 'Komal Ga oscillates with Ma (and a Re kan in singing) — the Kanada touch.',
      },
      {
        id: 'darbari-2',
        label: 'Majestic descent',
        swaras: ["S'", 'n', 'd', 'n', 'P', 'M', 'P', 'g', 'M', 'R', 'S'],
        description: 'Dha is touched via Ni in descent; shuddha Re (vadi) anchors the fall.',
      },
    ],
    time: 'Late night (12 – 3 am is commonly cited)',
    timeOfDay: 'Night',
    mood: 'Majestic, grave, introspective grandeur',
    moodTags: ['Majestic', 'Grave', 'Grandeur'],
    difficulty: 3,
    introduction:
      'Darbari Kanada is court music in raga form — regal, slow-moving, and said to have been shaped at the court of Akbar. Its Asavari notes (komal Ga, Dha, Ni; shuddha Re) are sung with a Kanada oscillation: Ga rocks toward Ma, Dha toward Ni, like a throne swaying almost imperceptibly.',
    conventionNote:
      'Re is SHUDDHA here (unlike Asavari thaat proper) — a common point of confusion. Avaroha is vakra with Dha approached through komal Ni, as taught above.',
    identifyingFeatures:
      'Shuddha Re with komal Ga–Dha–Ni, plus the Ga–Ma oscillation. Against Jaunpuri: Darbari has shuddha Re and full āroha; Jaunpuri omits Ga going up and uses komal Dha as vadi.',
    listeningExamples: [
      { title: 'Ustad Amir Khan — Raga Darbari Kanada', detail: 'Architecture you can hear; every note placed like stone.' },
      { title: 'Any dhrupad-inflected rendition', detail: 'Listen for the slow rocking on Ga and Dha.' },
    ],
    practiceExercises: [
      {
        id: 'darbari-ex1',
        title: 'Rock Ga gently',
        instruction: 'Alternate g–M–g–M–R–S slowly, as if the Ga were swinging on a hinge.',
        phraseSwaras: ['S', 'R', 'g', 'M', 'g', 'M', 'R', 'S'],
      },
      {
        id: 'darbari-ex2',
        title: 'Vakra descent',
        instruction: 'Play the avaroha and notice Dha arriving through Ni, not straight down.',
        phraseSwaras: ["S'", 'n', 'd', 'n', 'P', 'M', 'P', 'g', 'M', 'R', 'S'],
      },
    ],
    hue: '#4a3f6b',
  },
  {
    id: 'jaunpuri',
    order: 15,
    name: 'Jaunpuri',
    hindiName: 'जौनपुरी',
    thaat: 'Asavari',
    jati: 'Shadav – Sampurna',
    vadi: 'd',
    samvadi: 'g',
    aroha: ['S', 'R', 'M', 'P', 'd', 'n', "S'"],
    avaroha: ["S'", 'n', 'd', 'P', 'M', 'g', 'R', 'S'],
    pakad: ['M', 'P', 'd', 'n', "S'", 'n', 'd', 'P', 'M', 'g', 'R', 'S'],
    pakadLabel: 'Ma Pa Dha(komal) Ni(komal) Sa′ … Ga(komal) appears only descending',
    characteristicPhrases: [
      {
        id: 'jaunpuri-1',
        label: 'The withheld Ga',
        swaras: ['S', 'R', 'M', 'P', 'd', 'n', "S'", 'n', 'd', 'P', 'M', 'g', 'R', 'S'],
        description: 'No Ga going up; komal Ga (samvadi) blooms only in descent.',
      },
      {
        id: 'jaunpuri-2',
        label: 'Dha-centred turn',
        swaras: ['P', 'd', 'n', "S'", 'n', 'd', 'P', 'M', 'g', 'R', 'S'],
        description: 'Phrases circle komal Dha, the vadi, before falling home.',
      },
    ],
    time: 'Late morning (second prahar of the day)',
    timeOfDay: 'Morning',
    mood: 'Serene gravity, devotion and longing',
    moodTags: ['Serene', 'Devotional', 'Longing'],
    difficulty: 2,
    introduction:
      'Jaunpuri, born in the 15th-century court of Jaunpur, is Asavari\'s gentle sibling. It withholds komal Ga on the way up — so the ascent feels suspended — then lets Ga arrive in descent like a resolution. Quiet, grave and very singable.',
    conventionNote:
      'Āroha omits Ga (Shadav); avaroha is sampurna as shown. Vadi is komal Dha, samvadi komal Ga in this teaching convention.',
    identifyingFeatures:
      'Asavari notes with no Ga in āroha. Versus Darbari Kanada: Jaunpuri\'s Re is shuddha too, but its vadi is komal Dha and it lacks the Ga oscillation.',
    listeningExamples: [
      { title: 'Any vilambit khayal in Jaunpuri', detail: 'Hear the suspended ascent open into descent.' },
      { title: 'Asavari-family comparisons', detail: 'Play Jaunpuri and Darbari phrases back to back and listen for Dha vs Re emphasis.' },
    ],
    practiceExercises: [
      {
        id: 'jaunpuri-ex1',
        title: 'No-Ga climb',
        instruction: 'Play the āroha three times, then the avaroha. Mark where Ga first appears.',
        phraseSwaras: ['S', 'R', 'M', 'P', 'd', 'n', "S'", 'n', 'd', 'P', 'M', 'g', 'R', 'S'],
      },
      {
        id: 'jaunpuri-ex2',
        title: 'Circle Dha',
        instruction: 'Loop P–d–n–Sa′–n–d–P, resting on komal Dha.',
        phraseSwaras: ['P', 'd', 'n', "S'", 'n', 'd', 'P', 'M', 'g', 'R', 'S'],
      },
    ],
    hue: '#6e7f5c',
  },
  {
    id: 'pilu',
    order: 16,
    name: 'Pilu',
    hindiName: 'पीलू',
    thaat: 'Kafi',
    jati: 'Audav – Sampurna',
    vadi: 'G',
    samvadi: 'N',
    aroha: ['S', 'g', 'M', 'P', 'D', "S'"],
    avaroha: ["S'", 'N', 'D', 'P', 'M', 'G', 'M', 'P', 'g', 'R', 'S', '.N', 'S'],
    pakad: ['S', 'g', 'R', 'S', '.N', 'S', '.N', '.P', '.d', '.P', '.N', 'S', 'g', 'R', 'g', '.N', 'S'],
    pakadLabel: 'Sa Ga(komal) Re Sa Ni(mandra) Sa … mandra P–Dha turn',
    characteristicPhrases: [
      {
        id: 'pilu-1',
        label: 'Mandra signature',
        swaras: ['S', 'g', 'R', 'S', '.N', 'S', '.N', '.P', '.d', '.P', '.N', 'S'],
        description: 'The mandra Ni–Pa–komal Dha curl is Pilu\'s instantly recognisable signature.',
      },
      {
        id: 'pilu-2',
        label: 'Both-Ga shading',
        swaras: ["S'", 'N', 'D', 'P', 'M', 'G', 'M', 'P', 'g', 'R', 'S'],
        description: 'Shuddha Ga in descent against komal Ga elsewhere — Pilu happily mixes colours.',
      },
    ],
    time: 'Any time; most often evening in thumri and bhajan',
    timeOfDay: 'Any time',
    mood: 'Light, romantic, devotional sweetness',
    moodTags: ['Light', 'Romantic', 'Devotional'],
    difficulty: 2,
    introduction:
      'Pilu is a tune-based raga: musicians know it by its phrases, not by a strict scale. It welcomes both forms of Ga, Dha and Ni, which is why it is the beloved home of thumri and bhajan. The mandra pakad below is its calling card.',
    conventionNote:
      'Pilu is deliberately flexible. Ragam teaches the widely cited core above (komal Ga and both Nis/Dha colours in descent phrases, after Wikipedia/Bhatkhande listings) and flags variants rather than forcing one scale.',
    identifyingFeatures:
      'Listen for the mandra .Ni–.Pa–.Dha(komal) turn and for shuddha Ga and Ni colouring a Kafi base. Pilu is recognised by gesture, not by note inventory.',
    listeningExamples: [
      { title: 'Begum Akhtar — Pilu thumri', detail: 'Pilu as intimate conversation; phrases curl below Sa.' },
      { title: 'Bhajans in Pilu', detail: 'Hear how the mandra pakad opens many compositions.' },
    ],
    practiceExercises: [
      {
        id: 'pilu-ex1',
        title: 'Mandra curl',
        instruction: 'Play the mandra signature phrase slowly, below Sa, until it feels like a bow.',
        phraseSwaras: ['S', 'g', 'R', 'S', '.N', 'S', '.N', '.P', '.d', '.P', '.N', 'S'],
      },
      {
        id: 'pilu-ex2',
        title: 'Two Gas',
        instruction: 'Alternate …M–G–M–P–g… in descent and feel shuddha Ga give way to komal Ga.',
        phraseSwaras: ["S'", 'N', 'D', 'P', 'M', 'G', 'M', 'P', 'g', 'R', 'S'],
      },
    ],
    hue: '#c2a15a',
  },
  {
    id: 'marwa',
    order: 17,
    name: 'Marwa',
    hindiName: 'मारवा',
    thaat: 'Marwa',
    jati: 'Shadav – Shadav',
    vadi: 'r',
    samvadi: 'D',
    aroha: ['S', 'r', 'G', 'M#', 'D', 'N', "S'"],
    avaroha: ["S'", 'N', 'D', 'M#', 'G', 'r', 'S'],
    pakad: ['N', "S'", 'N', 'D', 'M#', 'G', 'r', 'S'],
    pakadLabel: 'Ni Sa′ Ni Dha Ma♯ Ga Re(komal) Sa — Pa-less tension',
    characteristicPhrases: [
      {
        id: 'marwa-1',
        label: 'Pa-less ascent',
        swaras: ['S', 'r', 'G', 'M#', 'D', 'N', "S'", 'N', 'D', 'M#', 'G', 'r', 'S'],
        description: 'Pa never appears; komal Re (vadi) and shuddha Dha (samvadi) pull against each other.',
      },
      {
        id: 'marwa-2',
        label: 'Dusk teasing',
        swaras: ['G', 'M#', 'D', 'N', "S'", 'N', 'D', 'M#', 'G', 'r', 'S'],
        description: 'Phrases reach for Sa′ and fall back toward Ga–Re without Pa\'s support.',
      },
    ],
    time: 'Dusk, at sunset (sandhi-prakash)',
    timeOfDay: 'Evening',
    mood: 'Longing, restless yearning, separation',
    moodTags: ['Longing', 'Restless', 'Yearning'],
    difficulty: 3,
    introduction:
      'Marwa is the raga of twilight unrest. Pa — the note that usually offers rest — is entirely absent, so every phrase leans forward, searching. Komal Re is its vadi: a note that sounds like a question the evening refuses to answer.',
    conventionNote:
      'Marwa thaat: S r G M♯ P̸ D N (Pa varjya). Puriya and Sohni share Marwa\'s notes; they differ in vadi and chalan — see Puriya, next in sequence.',
    identifyingFeatures:
      'No Pa at all, with komal Re + tivra Ma. Versus Puriya (same notes): Marwa\'s vadi is komal Re, Puriya\'s is Ga.',
    listeningExamples: [
      { title: 'Pt. Nikhil Banerjee — Raga Marwa (sitar)', detail: 'The Pa-less tension, played with patience.' },
      { title: 'Any dusk rendition', detail: 'Listen for how phrases avoid settling on a fifth.' },
    ],
    practiceExercises: [
      {
        id: 'marwa-ex1',
        title: 'Live without Pa',
        instruction: 'Improvise one minute on S r G M♯ D N Sa′ only. Notice where your hand wants Pa.',
        phraseSwaras: ['S', 'r', 'G', 'M#', 'D', 'N', "S'", 'N', 'D', 'M#', 'G', 'r', 'S'],
      },
      {
        id: 'marwa-ex2',
        title: 'Re pulls, Dha answers',
        instruction: 'Alternate r–G–M♯–D and D–M♯–G–r, resting on komal Re.',
        phraseSwaras: ['r', 'G', 'M#', 'D', 'M#', 'G', 'r', 'S'],
      },
    ],
    hue: '#b05a3a',
  },
  {
    id: 'puriya',
    order: 18,
    name: 'Puriya',
    hindiName: 'पूरिया',
    thaat: 'Marwa',
    jati: 'Shadhav – Shadhav',
    vadi: 'G',
    samvadi: 'N',
    aroha: ['.N', 'r', 'G', 'M#', 'D', 'N', "S'"],
    avaroha: ["S'", 'N', 'D', 'M#', 'G', 'M#', 'D', 'G', 'M#', 'G', 'r', 'S'],
    pakad: ['N', 'M#', 'G', 'G', 'M#', 'D', 'G', 'M#', 'G', 'r', 'S'],
    pakadLabel: 'Ni Ma♯ Ga … Ga Ma♯ Dha Ga Ma♯ Ga Re Sa',
    characteristicPhrases: [
      {
        id: 'puriya-1',
        label: 'Ga–Ma♯–Dha weave',
        swaras: ['G', 'M#', 'D', 'N', 'M#', 'G', 'G', 'M#', 'G', 'r', 'S'],
        description: 'Phrases weave Ga–Ma♯–Dha and return to Ga (vadi) again and again.',
      },
      {
        id: 'puriya-2',
        label: 'Mandra opening',
        swaras: ['.N', 'r', 'G', 'M#', 'D', 'N', "S'", 'N', 'D', 'M#', 'G', 'r', 'S'],
        description: 'Begins from mandra Ni; poorvang-pradhan — the lower octave leads.',
      },
    ],
    time: 'Early night, second prahar (9 pm – 12 am)',
    timeOfDay: 'Night',
    mood: 'Pious, sobering, nocturnal devotion',
    moodTags: ['Pious', 'Sobering', 'Nocturnal'],
    difficulty: 3,
    introduction:
      'Puriya is often called the king of night ragas. It shares Marwa\'s notes exactly, yet by resting on Ga and Ni instead of komal Re, it sounds settled and prayerful where Marwa sounds restless. Same scale family, opposite weather.',
    conventionNote:
      'Pa varjya, komal Re, tivra Ma (Marwa thaat). Avaroha above follows the vakra teaching descent. Not to be confused with Puriya Dhanashree (Purvi thaat).',
    identifyingFeatures:
      'No Pa; the Ga–Ma♯ and Dha–Ga neighbourhoods with Ga as resting vadi. Against Marwa: same notes, different centre of gravity.',
    listeningExamples: [
      { title: 'Any vilambit khayal in Puriya', detail: 'Hear Ga treated as home, not komal Re.' },
      { title: 'Marwa back-to-back with Puriya', detail: 'The finest ear-training pair in this library — identical notes, different soul.' },
    ],
    practiceExercises: [
      {
        id: 'puriya-ex1',
        title: 'Rest on Ga',
        instruction: 'Loop G–M♯–D–G and G–M♯–G–r–S, letting Ga be home each time.',
        phraseSwaras: ['G', 'M#', 'D', 'G', 'M#', 'G', 'r', 'S'],
      },
      {
        id: 'puriya-ex2',
        title: 'Same notes as Marwa',
        instruction: 'Play the mandra opening, then finish a phrase on komal Re — feel it become Marwa. Return to Ga for Puriya.',
        phraseSwaras: ['.N', 'r', 'G', 'M#', 'D', 'N', "S'", 'N', 'D', 'M#', 'G', 'r', 'S'],
      },
    ],
    hue: '#546e8a',
  },
  {
    id: 'shree',
    order: 19,
    name: 'Shree',
    hindiName: 'श्री',
    thaat: 'Purvi',
    jati: 'Sampurna – Sampurna',
    vadi: 'r',
    samvadi: 'P',
    aroha: ['S', 'r', 'G', 'M#', 'P', 'd', 'N', "S'"],
    avaroha: ["S'", 'N', 'd', 'P', 'M#', 'G', 'r', 'S'],
    pakad: ['G', 'M#', 'P', 'd', 'N', "S'", 'N', 'd', 'P', 'M#', 'G', 'r', 'S'],
    pakadLabel: 'Ga Ma♯ Pa Dha(komal) Ni Sa′ … Re(komal) as vadi',
    characteristicPhrases: [
      {
        id: 'shree-1',
        label: 'Purvi quartet gravity',
        swaras: ['S', 'r', 'G', 'M#', 'P', 'd', 'N', "S'", 'N', 'd', 'P', 'M#', 'G', 'r', 'S'],
        description: 'Komal Re, tivra Ma and komal Dha under shuddha Ga, Pa, Ni — dusk-weight notes.',
      },
      {
        id: 'shree-2',
        label: 'Pa and komal Re',
        swaras: ['P', 'M#', 'G', 'r', 'S', 'r', 'G', 'M#', 'P'],
        description: 'Vadi komal Re and samvadi Pa trade emphasis over the tonic.',
      },
    ],
    time: 'Dusk, at sunset (sandhi-prakash)',
    timeOfDay: 'Evening',
    mood: 'Grave, introspective, devotional pathos',
    moodTags: ['Grave', 'Introspective', 'Devotional'],
    difficulty: 3,
    introduction:
      'Shree belongs to the Purvi quartet sung at dusk, when day and night overlap. Komal Re is its king — a softened second degree that pulls every phrase downward into contemplation, while Pa stands opposite as samvadi. It is one of the gravest ragas in this collection.',
    conventionNote:
      'Purvi thaat: S r G M♯ P d N Sa′. Singing treats komal Re with special emphasis and oscillation; the outline above is the reference.',
    identifyingFeatures:
      'Purvi thaat with Pa present (unlike Marwa/Puriya) and komal Re as vadi. Versus Purvi itself: Shree rests on Re–Pa; Purvi\'s gravity sits lower.',
    listeningExamples: [
      { title: 'Pt. Jasraj — Raga Shree', detail: 'Dusk gravity; hear komal Re dwelt upon.' },
      { title: 'Purvi-family renditions', detail: 'Compare Shree with Puriya Dhanashree\'s brighter Pa.' },
    ],
    practiceExercises: [
      {
        id: 'shree-ex1',
        title: 'Komal Re is king',
        instruction: 'Play S–r–G–M♯–P slowly, resting on komal Re after each pass.',
        phraseSwaras: ['S', 'r', 'G', 'M#', 'P', 'd', 'N', "S'"],
      },
      {
        id: 'shree-ex2',
        title: 'Pa answers Re',
        instruction: 'Alternate r–S and M♯–P–d phrases, ending on Sa.',
        phraseSwaras: ['P', 'M#', 'G', 'r', 'S', 'r', 'G', 'M#', 'P'],
      },
    ],
    hue: '#8a4f5a',
  },
  {
    id: 'ahir-bhairav',
    order: 20,
    name: 'Ahir Bhairav',
    hindiName: 'अहिर भैरव',
    thaat: 'Bhairav',
    jati: 'Sampurna – Sampurna',
    vadi: 'M',
    samvadi: 'S',
    aroha: ['S', 'r', 'G', 'M', 'P', 'D', 'n', "S'"],
    avaroha: ["S'", 'n', 'D', 'P', 'M', 'G', 'r', 'S'],
    pakad: ['G', 'M', 'P', 'D', 'n', 'D', 'P', 'M', 'G', 'M', 'r', 'S'],
    pakadLabel: 'Ga Ma Pa Dha Ni(komal) Dha Pa Ma Ga Ma Re(komal) Sa',
    characteristicPhrases: [
      {
        id: 'ahir-bhairav-1',
        label: 'Bhairav below, Kalyan above',
        swaras: ['S', 'r', 'G', 'M', 'P', 'D', 'n', "S'", 'n', 'D', 'P', 'M', 'G', 'M', 'r', 'S'],
        description: 'Komal Re and komal Ni with shuddha Dha — Bhairav\'s bottom, a brighter top.',
      },
      {
        id: 'ahir-bhairav-2',
        label: 'Cowbell dawn',
        swaras: ['M', 'G', 'r', 'S', 'r', 'G', 'M', 'P', 'D', 'n', "S'"],
        description: 'Folklore links it to cattle bells at dawn; phrases climb patiently from Ma.',
      },
    ],
    time: 'Early morning, at dawn',
    timeOfDay: 'Morning',
    mood: 'Peaceful, devotional, dawn fresh',
    moodTags: ['Peaceful', 'Devotional', 'Dawn'],
    difficulty: 2,
    introduction:
      'Ahir Bhairav is a beloved modern classic of the morning — a true blend of Bhairav and the older Ahiri. Komal Re keeps Bhairav\'s devotional pull, but shuddha Dha and komal Ni lift the upper octave toward light. Few ragas sound so instantly kind.',
    conventionNote:
      'Note well: Dha is SHUDDHA and Ni is KOMAL — the reverse of Bhairav thaat. Avaroha variant "…Ma Ga Ma Re Sa" is also taught.',
    identifyingFeatures:
      'Komal Re + shuddha Dha + komal Ni. Against Bhairav (komal Dha, shuddha Ni): Ahir Bhairav swaps those two notes\' colours.',
    listeningExamples: [
      { title: 'Pt. Bhimsen Joshi — Raga Ahir Bhairav', detail: 'Devotion with a smile in it.' },
      { title: 'Morning bhajan renditions', detail: 'Follow the patient climb from Ma to upper Sa.' },
    ],
    practiceExercises: [
      {
        id: 'ahir-bhairav-ex1',
        title: 'Swap test vs Bhairav',
        instruction: 'Play Bhairav\'s scale, then Ahir Bhairav\'s. Mark Dha and Ni — they trade colours.',
        phraseSwaras: ['S', 'r', 'G', 'M', 'P', 'D', 'n', "S'", 'n', 'D', 'P', 'M', 'G', 'r', 'S'],
      },
      {
        id: 'ahir-bhairav-ex2',
        title: 'Patient climb',
        instruction: 'From Ma, climb M–P–D–n–Sa′ very slowly, singing each note.',
        phraseSwaras: ['M', 'P', 'D', 'n', "S'", 'n', 'D', 'P', 'M', 'G', 'M', 'r', 'S'],
      },
    ],
    hue: '#7c8a4f',
  },
  {
    id: 'miyan-ki-malhar',
    order: 21,
    name: 'Miyan Ki Malhar',
    hindiName: 'मियाँ की मल्हार',
    thaat: 'Khamaj',
    jati: 'Sampurna – Sampurna (vakra)',
    vadi: 'P',
    samvadi: 'S',
    aroha: ['S', 'R', 'g', 'M', 'P', 'N', "S'"],
    avaroha: ["S'", 'n', 'D', 'P', 'M', 'g', 'R', 'S'],
    pakad: ['R', 'g', 'M', 'P', 'N', "S'", 'n', 'D', 'P'],
    pakadLabel: 'Re Ga(komal) Ma Pa Ni Sa′ Ni(komal) Dha Pa — both Nis',
    characteristicPhrases: [
      {
        id: 'miyan-1',
        label: 'Cloud-gathering turn',
        swaras: ['R', 'g', 'M', 'P', 'N', "S'", 'n', 'D', 'P', 'M', 'g', 'R', 'S'],
        description: 'Shuddha Ni up, komal Ni + Dha down; Pa (vadi) holds the centre like gathering cloud.',
      },
      {
        id: 'miyan-2',
        label: 'Monsoon swing',
        swaras: ['S', 'R', 'g', 'M', 'P', 'M', 'g', 'R', 'S', 'R', 'g', 'M', 'P'],
        description: 'The lower-octave swing around Ma–Pa that adult Malhar singing returns to.',
      },
    ],
    time: 'Night (9 pm – 12 am); any time during the monsoon rains',
    timeOfDay: 'Night',
    mood: 'Monsoon longing, romance, gathering clouds',
    moodTags: ['Monsoon', 'Longing', 'Romantic'],
    difficulty: 3,
    introduction:
      'Tradition credits Miyan Tansen with this great rain raga. Komal Ga softens the climb, both Nis flicker at the top like lightning giving way to cloud, and Pa sits at the centre — thunder, then rain, then release. In the rains it may be sung at any hour.',
    conventionNote:
      'Kafi/Khamaj borderland: āroha omits Dha and uses shuddha Ni; avaroha uses komal Ni and shuddha Dha, as above. Thaat is listed as Kafi in many texts, Khamaj in others — the swaras are what matter and are taught here in full.',
    identifyingFeatures:
      'Both Nis + komal Ga + Pa-central phrases that swing in the lower octave. Versus Megh: this Malhar has Ga, Dha and both Nis; Megh omits Ga and Dha entirely.',
    listeningExamples: [
      { title: 'Ustad Amir Khan — Raga Miyan Ki Malhar', detail: 'Clouds arriving note by note.' },
      { title: 'Monsoon-season renditions', detail: 'Listen for the Ni flicker at the top of phrases.' },
    ],
    practiceExercises: [
      {
        id: 'miyan-ex1',
        title: 'Two Nis, one Pa',
        instruction: 'Play P–N–Sa′–n–D–P repeatedly; let Pa be the eye of the storm.',
        phraseSwaras: ['P', 'N', "S'", 'n', 'D', 'P', 'M', 'g', 'R', 'S'],
      },
      {
        id: 'miyan-ex2',
        title: 'Lower-octave swing',
        instruction: 'Loop S–R–g–M–P–M–g–R–S in the mandra octave, unhurried.',
        phraseSwaras: ['S', 'R', 'g', 'M', 'P', 'M', 'g', 'R', 'S'],
      },
    ],
    hue: '#4a6b7c',
  },
  {
    id: 'megh',
    order: 22,
    name: 'Megh',
    hindiName: 'मेघ',
    thaat: 'Kafi',
    jati: 'Audav – Audav',
    vadi: 'S',
    samvadi: 'P',
    aroha: ['S', 'R', 'M', 'P', 'n', "S'"],
    avaroha: ["S'", 'n', 'P', 'M', 'R', 'S'],
    pakad: ['R', 'M', 'P', 'n', "S'", 'n', 'P', 'M', 'R', 'S'],
    pakadLabel: 'Re Ma Pa Ni(komal) Sa′ Ni Pa Ma Re Sa',
    characteristicPhrases: [
      {
        id: 'megh-1',
        label: 'Five-note rain',
        swaras: ['S', 'R', 'M', 'P', 'n', "S'", 'n', 'P', 'M', 'R', 'S'],
        description: 'No Ga, no Dha — just Sa Re Ma Pa komal Ni, light as first rain.',
      },
      {
        id: 'megh-2',
        label: 'Pa–Ni shimmer',
        swaras: ['M', 'P', 'n', "S'", 'n', 'P', 'M', 'R', 'S'],
        description: 'Pa and komal Ni shimmer at the top before the gentle fall.',
      },
    ],
    time: 'Night; any time during the monsoon',
    timeOfDay: 'Night',
    mood: 'Fresh, expectant, monsoon lightness',
    moodTags: ['Fresh', 'Monsoon', 'Expectant'],
    difficulty: 1,
    introduction:
      'Megh — "cloud" — is the lightest of the rain ragas: five notes, no Ga and no Dha, with komal Ni drooping softly into Sa. Where Miyan Ki Malhar is a storm gathering, Megh is the first cool drops on dust.',
    conventionNote:
      'Thaat classification varies by text (often filed under Kafi as a Ga/Dha-omitted subset). The five swaras above are the stable core.',
    identifyingFeatures:
      'Sa Re Ma Pa komal Ni only. The komal Ni (not shuddha) separates Megh from a Durga/Hamsadhwani shape.',
    listeningExamples: [
      { title: 'Any Megh Malhar-family rendition', detail: 'Hear freshness rather than storm.' },
      { title: 'Light-classical rain songs', detail: 'Track how phrases avoid Ga and Dha completely.' },
    ],
    practiceExercises: [
      {
        id: 'megh-ex1',
        title: 'Five notes of rain',
        instruction: 'Play the pentatonic up and down three times, keeping komal Ni soft.',
        phraseSwaras: ['S', 'R', 'M', 'P', 'n', "S'", 'n', 'P', 'M', 'R', 'S'],
      },
      {
        id: 'megh-ex2',
        title: 'Shimmer and fall',
        instruction: 'Loop M–P–n–Sa′–n–P–M–R–S, letting the fall relax.',
        phraseSwaras: ['M', 'P', 'n', "S'", 'n', 'P', 'M', 'R', 'S'],
      },
    ],
    hue: '#6b8a9e',
  },
  {
    id: 'basant',
    order: 23,
    name: 'Basant',
    hindiName: 'बसंत',
    thaat: 'Purvi',
    jati: 'Audav – Sampurna Vakra',
    vadi: "S'",
    samvadi: 'P',
    aroha: ['S', 'G', 'M#', 'd', 'N', "S'"],
    avaroha: ["S'", 'N', 'd', 'P', 'M#', 'G', 'M#', 'N', 'd', 'M#', 'G', 'r', 'S'],
    pakad: ["S'", 'N', 'd', 'P', 'M#', 'G', 'r', 'S'],
    pakadLabel: 'Sa′ Ni Dha(komal) Pa Ma♯ Ga Re(komal) Sa — uttarang-led',
    characteristicPhrases: [
      {
        id: 'basant-1',
        label: 'Uttarang spring',
        swaras: ['S', 'G', 'M#', 'd', 'N', "S'", 'N', 'd', 'P', 'M#', 'G', 'r', 'S'],
        description: 'Āroha leaps S–G–Ma♯–komal Dha–Ni–Sa′ (no Re, no Pa up); upper Sa is vadi.',
      },
      {
        id: 'basant-2',
        label: 'Spring descent curl',
        swaras: ["S'", 'N', 'd', 'P', 'M#', 'G', 'M#', 'N', 'd', 'M#', 'G', 'r', 'S'],
        description: 'The vakra descent curls Ma♯–Ga–Ma♯–Ni–komal Dha before home.',
      },
    ],
    time: 'Late night; any time during spring (Basant ritu)',
    timeOfDay: 'Night',
    mood: 'Spring freshness, romantic yearning, renewal',
    moodTags: ['Spring', 'Fresh', 'Renewal'],
    difficulty: 3,
    introduction:
      'Basant is spring\'s raga — an uttarang-pradhan (upper-octave-led) melody where upper Sa itself is the vadi. Re and Pa are withheld in ascent, so the climb S–Ga–Ma♯–komal Dha–Ni–Sa′ feels like buds opening all at once in the top octave.',
    conventionNote:
      'Purvi thaat. Āroha omits Re and Pa; avaroha is sampurna-vakra as above. Some renditions shade shuddha Ma — tivra Ma is the taught core here.',
    identifyingFeatures:
      'Upper-octave emphasis, no Re/Pa in āroha, komal Dha + tivra Ma. Versus Shree: Basant omits Re going up and centres upper Sa.',
    listeningExamples: [
      { title: 'Pt. Jasraj — Raga Basant (seasonal)', detail: 'Spring rendered in sound; upper-octave bloom.' },
      { title: 'Any Holi-season rendition', detail: 'Listen for the vakra Ma♯–Ga curl in descent.' },
    ],
    practiceExercises: [
      {
        id: 'basant-ex1',
        title: 'Leap to spring',
        instruction: 'Play S–G–M♯–d–N–Sa′ slowly, landing on upper Sa each time.',
        phraseSwaras: ['S', 'G', 'M#', 'd', 'N', "S'", 'N', 'd', 'P', 'M#', 'G', 'r', 'S'],
      },
      {
        id: 'basant-ex2',
        title: 'Descent curl',
        instruction: 'Practise M♯–G–M♯–N–d–M♯–G–r–S until the curl is smooth.',
        phraseSwaras: ['P', 'M#', 'G', 'M#', 'N', 'd', 'M#', 'G', 'r', 'S'],
      },
    ],
    hue: '#8a9e4f',
  },
  {
    id: 'shuddha-kalyan',
    order: 24,
    name: 'Shuddha Kalyan',
    hindiName: 'शुद्ध कल्याण',
    thaat: 'Kalyan',
    jati: 'Audav – Sampurna',
    vadi: 'G',
    samvadi: 'D',
    aroha: ['S', 'R', 'G', 'P', 'D', "S'"],
    avaroha: ["S'", 'N', 'D', 'P', 'M', 'G', 'R', 'S'],
    pakad: ['G', 'P', 'D', "S'", 'N', 'D', 'P', 'M', 'G', 'R', 'S'],
    pakadLabel: 'Ga Pa Dha Sa′ Ni Dha Pa Ma Ga Re Sa',
    characteristicPhrases: [
      {
        id: 'shuddha-kalyan-1',
        label: 'Bhupali up, Kalyan down',
        swaras: ['S', 'R', 'G', 'P', 'D', "S'", 'N', 'D', 'P', 'M', 'G', 'R', 'S'],
        description: 'Ascent is Bhupali (no Ma, no Ni); descent is Kalyan (shuddha Ma and Ni return).',
      },
      {
        id: 'shuddha-kalyan-2',
        label: 'Evening settling',
        swaras: ['P', 'M', 'G', 'R', 'S', 'R', 'G', 'P', 'D', "S'"],
        description: 'Shuddha Ma appears only on the way down, softening the close.',
      },
    ],
    time: 'Evening to night (Kalyan-family evening time)',
    timeOfDay: 'Evening',
    mood: 'Serene, devotional, calm evening joy',
    moodTags: ['Serene', 'Devotional', 'Calm'],
    difficulty: 2,
    introduction:
      'Shuddha Kalyan is a quiet bridge between two beloved ragas: Bhupali going up, Yaman coming down (with shuddha Ma doing Yaman\'s job more gently). It closes our 24-raga journey where we began — in Kalyan\'s evening calm, but hearing it with trained ears.',
    conventionNote:
      'Āroha omits Ma and Ni (Audav, Bhupali-like); avaroha is sampurna Kalyan with shuddha Ma. Also taught as Bhoop-Kalyan in some texts.',
    identifyingFeatures:
      'Pentatonic ascent + heptatonic descent with shuddha Ma. Against Bhupali: the descent\'s Ma and Ni give it away. Against Yaman: no tivra Ma, no Ni in ascent.',
    listeningExamples: [
      { title: 'Kalyan-family comparisons', detail: 'Play Bhupali, Shuddha Kalyan and Yaman ascents in sequence.' },
      { title: 'Any evening rendition', detail: 'Listen for Ma arriving only on the way down.' },
    ],
    practiceExercises: [
      {
        id: 'shuddha-ex1',
        title: 'Two ragas in one',
        instruction: 'Play āroha, pause, then avaroha. Name which parent each half resembles.',
        phraseSwaras: ['S', 'R', 'G', 'P', 'D', "S'", 'N', 'D', 'P', 'M', 'G', 'R', 'S'],
      },
      {
        id: 'shuddha-ex2',
        title: 'Gentle Ma',
        instruction: 'Loop P–M–G–R–S, keeping shuddha Ma unhurried.',
        phraseSwaras: ['P', 'M', 'G', 'R', 'S', 'R', 'G', 'P', 'D', "S'"],
      },
    ],
    hue: '#b9975b',
  },
];

export function getRagaById(id: string): Raga | undefined {
  return RAGAS.find((r) => r.id === id);
}

/**
 * Daily raga (README §9): rotates through the 24 in learning order,
 * one per calendar day. Deterministic from the date — no server needed.
 */
export function getDailyRaga(date: Date = new Date()): Raga {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const epochDay = Math.floor(start.getTime() / 86_400_000);
  const index = ((epochDay % RAGAS.length) + RAGAS.length) % RAGAS.length;
  return RAGAS[index];
}

/** The raga shown on a given past date (for the practice calendar). */
export function getRagaForDate(date: Date): Raga {
  return getDailyRaga(date);
}

export function dateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
