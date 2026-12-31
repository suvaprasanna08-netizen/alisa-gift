import { BilingualText } from '../types/universe';

export type BookCategoryId = 'fairy_tales' | 'magic_stories' | 'kind_words' | 'letters' | 'small_dreams';

export interface BookCategoryMeta {
  id: BookCategoryId;
  name: BilingualText;
}

export const BOOK_CATEGORIES: BookCategoryMeta[] = [
  { id: 'fairy_tales', name: { ru: 'Маленькие сказки', en: 'Little Fairy Tales' } },
  { id: 'magic_stories', name: { ru: 'Волшебные истории', en: 'Magical Stories' } },
  { id: 'kind_words', name: { ru: 'Добрые слова', en: 'Kind Words' } },
  { id: 'letters', name: { ru: 'Письма', en: 'Letters' } },
  { id: 'small_dreams', name: { ru: 'Маленькие мечты', en: 'Small Dreams' } },
];

export interface LibraryBook {
  id: string;
  category: BookCategoryId;
  title: BilingualText;
  coverFrom: string;
  coverTo: string;
  accent: string;
  symbol: 'star' | 'moon' | 'feather' | 'flower' | 'lantern' | 'key' | 'snowflake' | 'crown';
  pages: BilingualText[];
}

export const LIBRARY_BOOKS: LibraryBook[] = [
  // Category 1: Маленькие сказки (4)
  {
    id: 'tale_1',
    category: 'fairy_tales',
    title: { ru: 'Фонарщик зимнего неба', en: 'The Winter Sky Lamplighter' },
    coverFrom: '#172347',
    coverTo: '#31497d',
    accent: '#e2c27d',
    symbol: 'lantern',
    pages: [
      {
        ru: 'Каждый вечер, когда сумерки опускаются на заснеженную долину, высоко над облаками выходит тихий фонарщик с золотой лесенкой.',
        en: 'Every evening as twilight settles over the snowy valley, a quiet lamplighter steps above the clouds with a golden ladder.',
      },
      {
        ru: 'Он бережно протирает каждую звезду мягким облаком и зажигает маленькие огоньки, чтобы никому внизу не было темно и одиноко.',
        en: 'He gently polishes each star with a soft cloud and lights tiny flames so no one below feels alone in the dark.',
      },
      {
        ru: 'А одну звезду он всегда оставляет немного ярче остальных — для тех, кто сегодня особенно нуждается в добром знаке.',
        en: 'And one star he always leaves a little brighter—for anyone hoping for a kind sign tonight.',
      },
    ],
  },
  {
    id: 'tale_2',
    category: 'fairy_tales',
    title: { ru: 'Секрет белой камелии', en: 'Secret of the White Camellia' },
    coverFrom: '#3a2247',
    coverTo: '#63406d',
    accent: '#ecc7d2',
    symbol: 'flower',
    pages: [
      {
        ru: 'В оранжерее под стеклянным куполом росла камелия, которая не распускалась летом, а ждала первого снега.',
        en: 'Inside a glass conservatory grew a camellia that never bloomed in summer, waiting patiently for the first snow.',
      },
      {
        ru: 'Когда за окном закружились снежинки, её лепестки раскрылись и наполнили комнату тонким ароматом весны и покоя.',
        en: 'When snowflakes began dancing outside, her petals unfurled, filling the room with calm hints of spring.',
      },
      {
        ru: 'Некоторые прекрасные вещи просто ждут своего тихого, подходящего времени.',
        en: 'Some lovely things simply wait for their quiet, rightful season.',
      },
    ],
  },
  {
    id: 'tale_3',
    category: 'fairy_tales',
    title: { ru: 'Часы, которые дарят минуты', en: 'The Clock That Gifts Minutes' },
    coverFrom: '#233245',
    coverTo: '#475c70',
    accent: '#f3dfb3',
    symbol: 'key',
    pages: [
      {
        ru: 'На башне старой ратуши жили удивительные часы: в полночь они не забирали время, а дарили лишние пять минут счастья.',
        en: 'Atop the old town hall stood a curious clock: at midnight it never stole time, but gifted five extra happy minutes.',
      },
      {
        ru: 'В эти минуты горячий шоколад не остывал, музыка звучала особенно чисто, а смех становился громче.',
        en: 'During those minutes cocoa stayed warm, music rang crystal clear, and laughter lingered longer.',
      },
      {
        ru: 'Говорили, что эти минуты всегда можно найти в хороших воспоминаниях.',
        en: 'Townsfolk said those minutes could always be revisited inside warm memories.',
      },
    ],
  },
  {
    id: 'tale_4',
    category: 'fairy_tales',
    title: { ru: 'Сова и серебряное перо', en: 'The Owl and the Silver Quill' },
    coverFrom: '#16303d',
    coverTo: '#2c5a68',
    accent: '#cde4f7',
    symbol: 'feather',
    pages: [
      {
        ru: 'Мудрая белая сова собирала потерянные улыбки и записывала их серебряным пером на снежных облаках.',
        en: 'A wise snowy owl gathered misplaced smiles and wrote them with a silver quill across winter clouds.',
      },
      {
        ru: 'Весной эти облака превращались в лёгкий тёплый дождь, возвращая людям забытую радость.',
        en: 'In spring those clouds turned into gentle rain, returning forgotten joys to everyone below.',
      },
      {
        ru: 'Так ни одна улыбка никогда не пропадает напрасно.',
        en: 'That is why no genuine smile is ever truly lost.',
      },
    ],
  },

  // Category 2: Волшебные истории (4)
  {
    id: 'magic_1',
    category: 'magic_stories',
    title: { ru: 'Магазин утреннего света', en: 'The Shop of Morning Light' },
    coverFrom: '#3d2d1d',
    coverTo: '#705532',
    accent: '#f3dfb3',
    symbol: 'star',
    pages: [
      {
        ru: 'На самой узкой улочке зимнего города стояла лавка без вывески. Внутри на полках мерцали стеклянные флаконы.',
        en: 'Along the narrowest lane of the winter town stood a signless shop glowing with glass vials.',
      },
      {
        ru: 'В них хранились ясное июльское утро, аромат лаванды, первая снежинка и спокойный смех у камина.',
        en: 'Inside were a clear July morning, lavender breeze, a first snowflake, and quiet hearthside laughter.',
      },
      {
        ru: 'Продавец отдавал их бесплатно — в обмен на обещание однажды поделиться теплом с кем-то ещё.',
        en: 'The keeper gifted them freely in exchange for sharing warmth with someone else someday.',
      },
    ],
  },
  {
    id: 'magic_2',
    category: 'magic_stories',
    title: { ru: 'Мост между двумя зимами', en: 'Bridge Between Two Winters' },
    coverFrom: '#1f234b',
    coverTo: '#40487e',
    accent: '#d5ccf0',
    symbol: 'moon',
    pages: [
      {
        ru: 'Каждую новогоднюю ночь над замёрзшим озером появлялся воздушный мост из лунного света.',
        en: 'Every New Year’s Eve a bridge woven of moonlight appeared above the frozen lake.',
      },
      {
        ru: 'На одном его берегу оставались прошлые заботы, а на другом ждали новые дороги, книги и добрые встречи.',
        en: 'On one shore rested yesterday’s worries; on the other waited new roads, books, and warm meetings.',
      },
      {
        ru: 'Стоило сделать лишь шаг — и сердце снова становилось лёгким.',
        en: 'One gentle step was all it took for the heart to feel light again.',
      },
    ],
  },
  {
    id: 'magic_3',
    category: 'magic_stories',
    title: { ru: 'Скрипка, звучащая снегом', en: 'The Violin Made of Snowlight' },
    coverFrom: '#291e3e',
    coverTo: '#554173',
    accent: '#e2c27d',
    symbol: 'snowflake',
    pages: [
      {
        ru: 'Один мастер вырезал скрипку из старого кедра, который сто лет слушал зимние метели.',
        en: 'A craftsman carved a violin from cedar wood that had listened to winter storms for a century.',
      },
      {
        ru: 'Когда смычок касался струн, в комнате словно начинался тихий снегопад из золотых искорок.',
        en: 'Whenever the bow touched the strings, a silent snowfall of golden motes seemed to fill the room.',
      },
      {
        ru: 'Её музыка напоминала всем, что даже суровая зима умеет быть нежной.',
        en: 'Its melody reminded everyone that even deep winter knows how to be tender.',
      },
    ],
  },
  {
    id: 'magic_4',
    category: 'magic_stories',
    title: { ru: 'Компас хороших событий', en: 'Compass of Good Moments' },
    coverFrom: '#17383f',
    coverTo: '#2c666e',
    accent: '#a9e2d2',
    symbol: 'crown',
    pages: [
      {
        ru: 'Вместо севера стрелка этого латунного компаса всегда указывала туда, где человека ждёт что-то хорошее.',
        en: 'Instead of north, this brass compass pointed toward whatever pleasant moment waited next.',
      },
      {
        ru: 'Однажды она показала на старую скамейку, где ждал красивый закат, а потом — на окно уютного кафе.',
        en: 'One day it pointed to a bench facing a vivid sunset; the next, straight to a cozy café window.',
      },
      {
        ru: 'Оказалось, чудеса живут совсем рядом — нужно только оглядеться.',
        en: 'Good things often dwell nearby—you simply have to look around.',
      },
    ],
  },

  // Category 3: Добрые слова (4)
  {
    id: 'kind_1',
    category: 'kind_words',
    title: { ru: 'О тишине, которая лечит', en: 'On Quietness That Restores' },
    coverFrom: '#233040',
    coverTo: '#3d516b',
    accent: '#dce6f4',
    symbol: 'moon',
    pages: [
      {
        ru: 'Не каждый день обязан быть громким и грандиозным. Иногда самые важные перемены происходят в спокойной тишине.',
        en: 'Not every day has to be loud or grand. Sometimes the most meaningful shifts happen in calm quiet.',
      },
      {
        ru: 'Позволь себе идти в своём темпе, отдыхать без вины и радоваться маленьким светлым паузам.',
        en: 'Let yourself move at your own pace, rest without guilt, and savor quiet pauses.',
      },
    ],
  },
  {
    id: 'kind_2',
    category: 'kind_words',
    title: { ru: 'Заметки о доброте', en: 'Notes on Kindness' },
    coverFrom: '#452b3b',
    coverTo: '#734a62',
    accent: '#ecc7d2',
    symbol: 'flower',
    pages: [
      {
        ru: 'Добрые слова похожи на зимние фонари: они не меняют весь мир сразу, но точно освещают дорогу рядом с тобой.',
        en: 'Kind words resemble winter lanterns: they cannot change the whole world at once, yet they brightly light the path beside you.',
      },
      {
        ru: 'И помни: говорить добрые слова важно не только другим, но и самой себе.',
        en: 'And remember: speaking gently matters just as much when speaking to yourself.',
      },
    ],
  },
  {
    id: 'kind_3',
    category: 'kind_words',
    title: { ru: 'Почему всё сложится хорошо', en: 'Why Things Unfold Well' },
    coverFrom: '#2a362f',
    coverTo: '#495f50',
    accent: '#e2c27d',
    symbol: 'star',
    pages: [
      {
        ru: 'После самых длинных ночей рассвет всегда приходит вовремя — спокойный, чистый и уверенный.',
        en: 'After the longest winter nights, dawn always arrives right on time—calm, clear, and certain.',
      },
      {
        ru: 'Впереди обязательно будут дни, когда ты улыбнёшься и подумаешь: «Как же хорошо, что я дошла до этой главы».',
        en: 'Ahead lie days when you will smile and think: “How glad I am to have reached this chapter.”',
      },
    ],
  },
  {
    id: 'kind_4',
    category: 'kind_words',
    title: { ru: 'Тёплый список напоминаний', en: 'A Warm List of Reminders' },
    coverFrom: '#3a2f4d',
    coverTo: '#62507d',
    accent: '#f3dfb3',
    symbol: 'feather',
    pages: [
      {
        ru: 'Ты не обязана успевать всё сразу. Одна маленькая радость в день уже делает жизнь богаче.',
        en: 'You never have to accomplish everything at once. One small joy a day already enriches life.',
      },
      {
        ru: 'Есть люди, которые искренне желают тебе счастья, лёгкости и много светлых поводов для улыбок.',
        en: 'There are people who genuinely wish you happiness, lightness, and plenty of reasons to smile.',
      },
    ],
  },

  // Category 4: Письма (4)
  {
    id: 'letter_1',
    category: 'letters',
    title: { ru: 'Письмо в январское утро', en: 'Letter to a January Morning' },
    coverFrom: '#162742',
    coverTo: '#2c4a75',
    accent: '#e2c27d',
    symbol: 'snowflake',
    pages: [
      {
        ru: 'Привет, январь! Будь, пожалуйста, мягким, солнечным и неторопливым. Подари много уютного света и хороших новостей.',
        en: 'Dear January, please be gentle, sunny, and unhurried. Bring cozy light and glad news.',
      },
      {
        ru: 'Пусть каждое утро начинается легко, а каждый вечер заканчивается спокойным теплом.',
        en: 'May every morning open softly and every evening close in peaceful warmth.',
      },
    ],
  },
  {
    id: 'letter_2',
    category: 'letters',
    title: { ru: 'Письмо из заснеженной деревни', en: 'Letter from the Snowy Village' },
    coverFrom: '#2c2240',
    coverTo: '#55416f',
    accent: '#f3dfb3',
    symbol: 'lantern',
    pages: [
      {
        ru: 'У нас здесь тихо падает снег, на площади светится большая ёлка, а из кафе доносится аромат горячего шоколада.',
        en: 'Snow drifts quietly here, the grand square tree glows brightly, and cocoa drifts from the café.',
      },
      {
        ru: 'Мы всегда рады тебе — возвращайся в любой вечер, когда захочется немного сказки.',
        en: 'You are always welcome here—return any evening you feel like stepping into a story.',
      },
    ],
  },
  {
    id: 'letter_3',
    category: 'letters',
    title: { ru: 'Письмо будущей себе', en: 'Letter to Your Future Self' },
    coverFrom: '#3d2834',
    coverTo: '#6d4758',
    accent: '#ecc7d2',
    symbol: 'key',
    pages: [
      {
        ru: 'Однажды ты перечитаешь эти строки и с теплом вспомнишь, сколько всего хорошего успело случиться с тех пор.',
        en: 'One day you will reread these lines and warmly notice how much goodness unfolded since then.',
      },
      {
        ru: 'Надеюсь, ты всё так же бережёшь свою улыбку и умеешь радоваться красивым мелочам.',
        en: 'I hope you still guard your smile and delight in lovely small details.',
      },
    ],
  },
  {
    id: 'letter_4',
    category: 'letters',
    title: { ru: 'Письмо под шум дождя', en: 'Letter Under Soft Rain' },
    coverFrom: '#1b3644',
    coverTo: '#316073',
    accent: '#cde4f7',
    symbol: 'moon',
    pages: [
      {
        ru: 'Даже когда за окном идёт серый дождь, внутри может быть тепло, словно в доме с камином и любимой музыкой.',
        en: 'Even when grey rain taps the glass, inside can stay as warm as a hearthside room with favorite music.',
      },
      {
        ru: 'Пусть никакая погода не сможет затушить твой внутренний свет.',
        en: 'May no weather ever dim your inner warmth.',
      },
    ],
  },

  // Category 5: Маленькие мечты (4)
  {
    id: 'dream_1',
    category: 'small_dreams',
    title: { ru: 'Города, которые ждут впереди', en: 'Cities Waiting Ahead' },
    coverFrom: '#1a2f4a',
    coverTo: '#355c82',
    accent: '#f3dfb3',
    symbol: 'star',
    pages: [
      {
        ru: 'Узкие мощёные улочки, огни вечерних набережных, уютные пекарни и смотровые площадки с видом на закат.',
        en: 'Narrow cobbled lanes, glowing waterfronts, cozy bakeries, and overlooks facing golden sunset.',
      },
      {
        ru: 'Столько красивых мест ещё только ждут, чтобы ты увидела их своими глазами.',
        en: 'So many lovely places are still waiting to be seen with your own eyes.',
      },
    ],
  },
  {
    id: 'dream_2',
    category: 'small_dreams',
    title: { ru: 'Атлас закатов', en: 'Atlas of Sunsets' },
    coverFrom: '#45283d',
    coverTo: '#7d4a5b',
    accent: '#ffd89b',
    symbol: 'crown',
    pages: [
      {
        ru: 'Каждый закат — это уникальная картина, которую небо рисует только один раз и никогда не повторяет.',
        en: 'Every sunset is a one-of-a-kind painting the sky sketches once and never repeats.',
      },
      {
        ru: 'Пусть в твоей коллекции 2027 года их будет особенно много.',
        en: 'May your 2027 collection hold countless golden skies.',
      },
    ],
  },
  {
    id: 'dream_3',
    category: 'small_dreams',
    title: { ru: 'Вечерняя коллекция песен', en: 'Evening Song Collection' },
    coverFrom: '#232048',
    coverTo: '#4b457d',
    accent: '#d5ccf0',
    symbol: 'feather',
    pages: [
      {
        ru: 'Есть мелодии, которые превращают обычную поездку в кадр из красивого европейского кино.',
        en: 'Some melodies turn an ordinary ride into a frame from a serene European film.',
      },
      {
        ru: 'Пусть в новом году найдутся десятки таких любимых песен.',
        en: 'May the coming year bring dozens of such favorite tracks.',
      },
    ],
  },
  {
    id: 'dream_4',
    category: 'small_dreams',
    title: { ru: 'Сад маленьких радостей', en: 'Garden of Small Joys' },
    coverFrom: '#1f3b35',
    coverTo: '#3d695b',
    accent: '#ecc7d2',
    symbol: 'flower',
    pages: [
      {
        ru: 'Любимые книги, тёплый чай, смешные истории, новые платья, красивая посуда, живые цветы и свободное время.',
        en: 'Good books, warm tea, funny stories, fresh flowers, lovely ceramics, and unhurried time.',
      },
      {
        ru: 'Ухаживай за своим садом маленьких радостей — и он расцветёт круглый год.',
        en: 'Tend your garden of small joys and it will bloom through every season.',
      },
    ],
  },
];
