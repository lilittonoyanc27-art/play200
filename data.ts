import { TheoryPoint, PrepositionExercise, TranslationExercise, SentenceExercise } from './types';

export const PREPOSITION_THEORY: TheoryPoint[] = [
  {
    title: "Նախդիր 'A'",
    explanation: "Օգտագործվում է ուղղություն (դեպի), ժամանակ կամ անձնական հավելվածի դեպքում (a + persona):",
    example: "Voy a casa. Llamo a María.",
    translation: "Գնում եմ տուն: Զանգում եմ Մարիային:"
  },
  {
    title: "DE vs EN",
    explanation: "De-ն ցույց է տալիս ծագում կամ պատկանելություն: En-ը՝ գտնվելու վայր (մեջ, վրա) կամ տրանսպորտ:",
    example: "Soy de Armenia. Estoy en el tren.",
    translation: "Ես Հայաստանից եմ: Ես գնացքի մեջ եմ:"
  },
  {
    title: "Տեղակայման Նախդիրներ",
    explanation: "Sobre/Encima de - վրա\nDebajo de/Bajo - տակ\nDelante de - առջևում\nDetrás de - հետևում",
    example: "Encima de la mesa. Debajo de la silla.",
    translation: "Սեղանի վրա: Աթոռի տակ:"
  },
  {
    title: "ADALANTE vs ATRÁS",
    explanation: "Adelante - դեպի առաջ (շարժում): Atrás - դեպի հետ (շարժում):",
    example: "¡Adelante! Mira hacia atrás.",
    translation: "Առա՛ջ: Նայիր հետ:"
  }
];

export const PREP_QUIZ_DATA: PrepositionExercise[] = [
  { id: 1, sentence: "Voy ___ la biblioteca.", translation: "Գնում եմ գրադարան:", options: ["a", "de", "en"], correctAnswer: "a", explanation: "'A'-ն օգտագործվում է ուղղություն (դեպի) ցույց տալու համար:" },
  { id: 2, sentence: "El libro es ___ Gayane.", translation: "Գիրքը Գայանեինն է:", options: ["de", "por", "en"], correctAnswer: "de", explanation: "'De'-ն ցույց է տալիս պատկանելություն:" },
  { id: 3, sentence: "Vivo ___ Madrid.", translation: "Ապրում եմ Մադրիդում:", options: ["en", "a", "con"], correctAnswer: "en", explanation: "'En'-ը օգտագործվում է տեղանքի ներսում գտնվելը ցույց տալու համար:" },
  { id: 4, sentence: "Hablo ___ teléfono.", translation: "Խոսում եմ հեռախոսով:", options: ["por", "para", "en"], correctAnswer: "por", explanation: "'Por'-ն օգտագործվում է կապի միջոցը (հեռախոսով) ցույց տալու համար:" },
  { id: 5, sentence: "Este regalo es ___ ti.", translation: "Այս նվերը քեզ համար է:", options: ["para", "por", "de"], correctAnswer: "para", explanation: "'Para'-ն ցույց է տալիս հասցեատիրոջը (ում համար):" },
  { id: 6, sentence: "Vengo ___ Armenia.", translation: "Ես Հայաստանից եմ:", options: ["de", "a", "en"], correctAnswer: "de", explanation: "'De'-ն ցույց է տալիս ծագումը:" },
  { id: 7, sentence: "Mañana voy ___ trabajar.", translation: "Վաղը գնում եմ աշխատելու:", options: ["a", "de", "con"], correctAnswer: "a", explanation: "'A' + infinitivo ցույց է տալիս նպատակային ուղղություն դեպի գործողություն:" },
  { id: 8, sentence: "Estamos ___ el coche.", translation: "Մենք մեքենայի մեջ ենք:", options: ["en", "con", "de"], correctAnswer: "en", explanation: "Տրանսպորտային միջոցի ներսում լինելը ցույց ենք տալիս 'en'-ով:" },
  { id: 9, sentence: "El gato está ___ la mesa.", translation: "Կատուն սեղանի վրա է:", options: ["sobre", "en", "a"], correctAnswer: "sobre", explanation: "'Sobre'-ն նշանակում է 'վրա' (մակերեսին):" },
  { id: 10, sentence: "La pelota está ___ de la silla.", translation: "Գնդակը աթոռի տակ է:", options: ["debajo", "bajo", "detrás"], correctAnswer: "debajo", explanation: "'Debajo de' նշանակում է 'տակ' (+ de):" },
  { id: 11, sentence: "El coche está ___ de la casa.", translation: "Մեքենան տան հետևում է:", options: ["detrás", "atrás", "delante"], correctAnswer: "detrás", explanation: "'Detrás de' նշանակում է 'հետևում': 'Atrás'-ը ուղղություն է, ոչ թե դիրք:" },
  { id: 12, sentence: "Ella está ___ de mí.", translation: "Նա իմ առջևում է:", options: ["delante", "adelante", "detrás"], correctAnswer: "delante", explanation: "'Delante de' նշանակում է 'առջևում':" },
  { id: 13, sentence: "Pone el libro ___ de la mesa.", translation: "Գիրքը դնում է սեղանի վրա:", options: ["encima", "sobre", "debajo"], correctAnswer: "encima", explanation: "'Encima de' նշանակում է 'վրա' (մակերեսի վերևում):" },
  { id: 14, sentence: "El perro duerme ___ la cama.", translation: "Շունը քնում է մահճակալի տակ:", options: ["bajo", "debajo", "sobre"], correctAnswer: "bajo", explanation: "'Bajo'-ն նույնպես նշանակում է 'տակ', բայց առանց 'de'-ի:" },
  { id: 15, sentence: "Mira hacia ___.", translation: "Նայիր դեպի հետ:", options: ["atrás", "detrás", "adelante"], correctAnswer: "atrás", explanation: "'Atrás'-ը ցույց է տալիս ուղղություն դեպի հետ:" },
  { id: 16, sentence: "¡Sigue ___!", translation: "Շարունակիր (գնալ) առաջ:", options: ["adelante", "delante", "atrás"], correctAnswer: "adelante", explanation: "'Adelante'-ն ցույց է տալիս ուղղություն դեպի առաջ:" },
  { id: 17, sentence: "Estudio ___ aprender.", translation: "Սովորում եմ սովորելու համար:", options: ["para", "por", "a"], correctAnswer: "para", explanation: "'Para'-ն նպատակն է:" },
  { id: 18, sentence: "Lo hago ___ amor.", translation: "Անում եմ սիրուց դրդված:", options: ["por", "para", "de"], correctAnswer: "por", explanation: "'Por'-ը ցույց է տալիս շարժառիթը կամ պատճառը:" },
  { id: 19, sentence: "El cuadro está ___ la pared.", translation: "Նկարը պատի վրա է:", options: ["en", "sobre", "a"], correctAnswer: "en", explanation: "Պատին կախված լինելը ցույց է տրվում 'en'-ով (իսպաներենում):" },
  { id: 20, sentence: "Estudio ___ la noche.", translation: "Սովորում եմ գիշերը:", options: ["por", "para", "a"], correctAnswer: "por", explanation: "'Por' + ժամանակի հատված (առավոտ, երեկո, գիշեր):" }
];

export const TRANSLATION_DATA: TranslationExercise[] = [
  { id: 1, spanish: "Cerca de", armenian: "Մոտակայքում", hint: "Տարածություն" },
  { id: 2, spanish: "Lejos de", armenian: "Հեռու", hint: "Տարածություն" },
  { id: 3, spanish: "Delante de", armenian: "Առջևում", hint: "Տեղ" },
  { id: 4, spanish: "Detrás de", armenian: "Հետևում", hint: "Տեղ" },
  { id: 5, spanish: "Debajo de", armenian: "Տակ", hint: "Տեղ" },
  { id: 6, spanish: "Encima de", armenian: "Վրա", hint: "Տեղ" },
  { id: 7, spanish: "Al lado de", armenian: "Կողքին", hint: "Տեղ" },
  { id: 8, spanish: "Entre", armenian: "Միջև", hint: "Տեղ" },
  { id: 9, spanish: "Dentro de", armenian: "Ներսում", hint: "Տեղ" },
  { id: 10, spanish: "Fuera de", armenian: "Դրսում", hint: "Տեղ" }
];

export const SENTENCE_DATA: SentenceExercise[] = [
  { id: 1, words: ["a", "Voy", "casa", "mi"], correctSentence: "Voy a mi casa", translation: "Գնում եմ իմ տուն" },
  { id: 2, words: ["en", "Madrid", "Vivo"], correctSentence: "Vivo en Madrid", translation: "Ապրում եմ Մադրիդում" },
  { id: 3, words: ["de", "Soy", "Armenia"], correctSentence: "Soy de Armenia", translation: "Ես Հայաստանից եմ" },
  { id: 4, words: ["con", "Hablo", "Gor"], correctSentence: "Hablo con Gor", translation: "Խոսում եմ Գոռի հետ" },
  { id: 5, words: ["ti", "para", "Es"], correctSentence: "Es para ti", translation: "Սա քեզ համար է" }
];
