import { BilingualText, ViewId } from '../types/universe';

export const INTRO_TEXT = {
  eyebrow: {
    ru: 'Для Алисы. С любовью и маленькой частичкой волшебства.',
    en: 'For Alisa. With warmth and a little piece of magic.',
  },
  subline: {
    ru: 'Иногда самые красивые подарки находятся не под ёлкой, а за маленькой дверью в другой мир...',
    en: 'Sometimes the loveliest gifts are not under the tree, but behind a small door into another world...',
  },
  openButton: {
    ru: 'Открыть письмо',
    en: 'Open the letter',
  },
  letter: {
    ru: `Алиса!

Я приготовил для тебя кое-что необычное.

Это маленький мир, наполненный зимним волшебством, неожиданными открытиями, красивыми историями и маленькими подарками.

Здесь можно гулять, играть, мечтать, открывать секреты и просто наслаждаться моментом.

Надеюсь, этот маленький мир подарит тебе хорошее настроение и несколько искренних улыбок.

Добро пожаловать!`,
    en: `Alisa!

I prepared something unusual for you.

This is a little world filled with winter magic, unexpected discoveries, lovely stories, and small gifts.

Here you can wander, play, dream, uncover secrets, and simply enjoy the moment.

I hope this little world brings you a warm mood and a few genuine smiles.

Welcome!`,
  },
  enterButton: {
    ru: 'Отправиться в путешествие',
    en: 'Begin the journey',
  },
};

export interface VillageLocationMeta {
  id: ViewId;
  num: string;
  name: BilingualText;
  subtitle: BilingualText;
  // Coordinates on the interactive village panorama (% left, % top)
  x: number;
  y: number;
  accent: string;
}

export const VILLAGE_LOCATIONS: VillageLocationMeta[] = [
  {
    id: 'castle',
    num: '01',
    name: { ru: 'Рождественский замок', en: 'Christmas Castle' },
    subtitle: { ru: 'Ёлка с посланиями, камин и праздничное письмо', en: 'Tree ornaments, hearth, and holiday letter' },
    x: 68,
    y: 26,
    accent: '#e2c27d',
  },
  {
    id: 'observatory',
    num: '02',
    name: { ru: 'Обсерватория сияния', en: 'Northern Lights Observatory' },
    subtitle: { ru: 'Северное сияние и созвездия твоих желаний', en: 'Aurora borealis and constellations of wishes' },
    x: 50,
    y: 17,
    accent: '#a9e2d2',
  },
  {
    id: 'garden',
    num: '03',
    name: { ru: 'Сад снежинок', en: 'Snowflake Garden' },
    subtitle: { ru: 'Конструктор снежинок и тайная ледяная дверь', en: 'Snowflake creator and a hidden frosted door' },
    x: 16,
    y: 44,
    accent: '#cde4f7',
  },
  {
    id: 'library',
    num: '04',
    name: { ru: 'Волшебная библиотека', en: 'Magical Library' },
    subtitle: { ru: '20 сказок и книга «365 причин улыбаться»', en: '20 tales and “365 Reasons to Smile”' },
    x: 27,
    y: 62,
    accent: '#d5ccf0',
  },
  {
    id: 'cafe',
    num: '05',
    name: { ru: 'Шоколадное кафе', en: 'Chocolate Café' },
    subtitle: { ru: 'Конструктор какао и шесть зимних рецептов', en: 'Hot chocolate creator and six winter recipes' },
    x: 78,
    y: 62,
    accent: '#f0b98d',
  },
  {
    id: 'cinema',
    num: '06',
    name: { ru: 'Рождественский кинотеатр', en: 'Christmas Cinema' },
    subtitle: { ru: 'Пять анимированных зимних историй', en: 'Five animated winter short stories' },
    x: 53,
    y: 53,
    accent: '#ecc7d2',
  },
  {
    id: 'gifts',
    num: '07',
    name: { ru: 'Дом тайных подарков', en: 'Secret Gift House' },
    subtitle: { ru: 'Двенадцать коробок с разными сюрпризами', en: 'Twelve boxes filled with distinct surprises' },
    x: 64,
    y: 68,
    accent: '#f3dfb3',
  },
  {
    id: 'memories',
    num: '08',
    name: { ru: 'Сад памяти', en: 'Memory Garden' },
    subtitle: { ru: 'Небесные фонарики с тёплыми мыслями и мечтами', en: 'Glowing lanterns holding warm thoughts' },
    x: 41,
    y: 73,
    accent: '#ffd89b',
  },
  {
    id: 'music',
    num: '09',
    name: { ru: 'Музыкальная комната', en: 'Music Room' },
    subtitle: { ru: 'Настоящий рояль и пять зимних плейлистов', en: 'Interactive grand piano and winter tracks' },
    x: 84,
    y: 44,
    accent: '#c7c1f2',
  },
  {
    id: 'rooftop',
    num: '10',
    name: { ru: 'Звёздная крыша', en: 'Starry Rooftop' },
    subtitle: { ru: 'Панорама деревни, созвездия и тихий ветер', en: 'Village lookout, constellations, and night breeze' },
    x: 34,
    y: 32,
    accent: '#e4ecf9',
  },
];

export interface CastleOrnament {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  message: BilingualText;
}

export const CASTLE_ORNAMENTS: CastleOrnament[] = [
  {
    id: 1,
    x: 50,
    y: 28,
    color: '#e2c27d',
    size: 26,
    message: {
      ru: 'Пусть в твоей жизни всегда будет место для маленьких чудес.',
      en: 'May there always be room in your life for little wonders.',
    },
  },
  {
    id: 2,
    x: 46,
    y: 41,
    color: '#ecc7d2',
    size: 24,
    message: {
      ru: 'Ты заслуживаешь гораздо больше счастливых дней.',
      en: 'You deserve so many more happy days.',
    },
  },
  {
    id: 3,
    x: 54.5,
    y: 43,
    color: '#d5ccf0',
    size: 25,
    message: {
      ru: 'Пусть каждый новый день приносит что-нибудь хорошее.',
      en: 'May every new day bring something good your way.',
    },
  },
  {
    id: 4,
    x: 43,
    y: 55,
    color: '#cde4f7',
    size: 26,
    message: {
      ru: 'Не забывай радовать себя даже самыми маленькими вещами.',
      en: 'Never forget to treat yourself with even the smallest joys.',
    },
  },
  {
    id: 5,
    x: 51,
    y: 52,
    color: '#f3dfb3',
    size: 28,
    message: {
      ru: 'Хорошие перемены часто начинаются с самого тихого утра.',
      en: 'Good changes often begin on the quietest morning.',
    },
  },
  {
    id: 6,
    x: 58,
    y: 57,
    color: '#ecc7d2',
    size: 24,
    message: {
      ru: 'Пусть тепло домашнего уюта находит тебя даже в самый морозный вечер.',
      en: 'May the warmth of comfort find you on even the frostiest evening.',
    },
  },
  {
    id: 7,
    x: 46.5,
    y: 66,
    color: '#e2c27d',
    size: 27,
    message: {
      ru: 'Улыбка — это самый красивый зимний огонёк, который никогда не гаснет.',
      en: 'A smile is the loveliest winter lantern that never fades.',
    },
  },
  {
    id: 8,
    x: 55,
    y: 67,
    color: '#b2a3dd',
    size: 25,
    message: {
      ru: 'Впереди обязательно будут вечера, которые захочется запомнить навсегда.',
      en: 'Ahead there will surely be evenings you will want to remember forever.',
    },
  },
  {
    id: 9,
    x: 40.5,
    y: 71,
    color: '#cde4f7',
    size: 23,
    message: {
      ru: 'Любая метель однажды стихает, оставляя чистый искрящийся снег.',
      en: 'Every snowstorm settles eventually, leaving clean glittering snow.',
    },
  },
  {
    id: 10,
    x: 59.5,
    y: 71,
    color: '#f3dfb3',
    size: 24,
    message: {
      ru: 'Пусть рядом всегда оказываются те, с кем легко молчать и приятно смеяться.',
      en: 'May you always be surrounded by people easy to share silence and laughter with.',
    },
  },
];

export const CASTLE_LETTER = {
  title: { ru: 'Рождественское письмо', en: 'Christmas Letter' },
  body: {
    ru: `Алиса, пусть это Рождество принесёт тебе уют, тепло и спокойствие.

Пусть рядом будут приятные люди, любимые занятия и множество поводов улыбаться.

Желаю тебе маленьких чудес, которые неожиданно превращают обычный день в особенный.

Счастливого Рождества!`,
    en: `Alisa, may this Christmas bring you comfort, warmth, and peace.

May pleasant people, favorite pastimes, and countless reasons to smile be close by.

I wish you little wonders that unexpectedly turn an ordinary day into something special.

Merry Christmas!`,
  },
};

export interface GiftItem {
  id: number;
  title: BilingualText;
  kind: BilingualText;
  color: string;
  ribbon: string;
  content: BilingualText;
  poem?: boolean;
  isKey?: boolean;
  actionType?: 'stars' | 'bouquet' | 'postcard' | 'confetti' | 'activity';
}

export const SECRET_GIFTS: GiftItem[] = [
  {
    id: 1,
    title: { ru: 'Подарок №1: Искренний комплимент', en: 'Gift 1: A Genuine Compliment' },
    kind: { ru: 'Тёплое слово', en: 'Warm Word' },
    color: '#253459',
    ribbon: '#e2c27d',
    content: {
      ru: 'У тебя удивительная способность делать атмосферу вокруг спокойнее, светлее и добрее. Даже короткий разговор с тобой поднимает настроение лучше самого ароматного зимнего какао.',
      en: 'You have a wonderful way of making the atmosphere around you calmer, brighter, and kinder. Even a brief chat with you lifts the mood better than the richest winter cocoa.',
    },
  },
  {
    id: 2,
    title: { ru: 'Подарок №2: Стихотворение для Алисы', en: 'Gift 2: A Poem for Alisa' },
    kind: { ru: 'Поэзия', en: 'Poem' },
    color: '#4b2d56',
    ribbon: '#f3dfb3',
    poem: true,
    content: {
      ru: `Когда за окном закружится снег,
И звёзды зажгут над крышами свет,
Пусть тихо растает усталость и грусть,
И радость найдёт к тебе верный путь.

Пусть чашка согреет ладони теплом,
Пусть будет светло и уютно кругом.
Алиса, пусть год принесёт чудеса —
Такие, как ясные звёзды в глазах.

Неспешно, легко, будто танец зимы,
Сбываются самые добрые сны.
И пусть каждый день, как подарок судьбы,
Приносит побольше счастливой весны.`,
      en: `When snow begins to turn beyond the pane,
And quiet stars ignite above the roofs,
May weariness dissolve in gentle light,
And happiness find its steady way to you.

May a warm cup cradle your palms in peace,
And soft gold glow inside the winter room.
Alisa, may the coming year hold wonders—
As clear and kind as stars across the sky.

Unhurried, bright, like winter’s silent waltz,
May every gentle dream begin to bloom,
And every day arrive just like a gift,
Carrying the promise of a smiling spring.`,
    },
  },
  {
    id: 3,
    title: { ru: 'Подарок №3: Волшебный кристалл зимы', en: 'Gift 3: Magic Winter Crystal' },
    kind: { ru: 'Иллюстрация', en: 'Animated Art' },
    color: '#1e425e',
    ribbon: '#cde4f7',
    actionType: 'confetti',
    content: {
      ru: 'Этот хрустальный фонарь хранит отражение северного сияния. Нажми кнопку ниже, чтобы рассыпать золотые искорки по экрану.',
      en: 'This crystal lantern holds a reflection of the northern lights. Tap the button below to scatter golden sparks across the screen.',
    },
  },
  {
    id: 4,
    title: { ru: 'Подарок №4: Шкатулка со звёздами', en: 'Gift 4: Box of Collected Stars' },
    kind: { ru: 'Коллекция', en: 'Star Collection' },
    color: '#17223f',
    ribbon: '#ffd89b',
    actionType: 'stars',
    content: {
      ru: 'Внутри семь маленьких звёзд: Покой, Удача, Вдохновение, Уют, Смех, Смелость и Радость. Пусть каждая из них будет с тобой в 2027 году.',
      en: 'Inside are seven tiny stars: Peace, Luck, Inspiration, Comfort, Laughter, Courage, and Joy. May every single one stay with you in 2027.',
    },
  },
  {
    id: 5,
    title: { ru: 'Подарок №5: Записка для улыбки', en: 'Gift 5: A Funny Little Note' },
    kind: { ru: 'Юмор', en: 'Light Humor' },
    color: '#5a3142',
    ribbon: '#ecc7d2',
    content: {
      ru: 'Официальный зимний сертификат:\n\n1. Ты имеешь полное право доесть самую красивую мандаринку первой.\n2. Зефирки в какао можно добавлять без чувства вины.\n3. Если вдруг за окном пасмурно — всегда можно включить рождественскую гирлянду и сделать вид, что сейчас декабрьская сказка.',
      en: 'Official Winter Certificate:\n\n1. You have full rights to pick the prettiest tangerine first.\n2. Extra marshmallows in cocoa require zero justification.\n3. Whenever the sky looks grey, fairy lights instantly turn any afternoon into December magic.',
    },
  },
  {
    id: 6,
    title: { ru: 'Подарок №6: Письмо дружбы', en: 'Gift 6: Note of Friendship' },
    kind: { ru: 'Личное письмо', en: 'Friendship Note' },
    color: '#2c3d4f',
    ribbon: '#e2c27d',
    content: {
      ru: 'Хорошая дружба — это как тёплая лампа у окна в зимнем городе. Не нужно много слов, чтобы почувствовать, что тебя ценят и искренне желают тебе всего самого доброго. Спасибо, что ты такая настоящая и светлая.',
      en: 'Good friendship is like a warm lamp glowing by a window in a snowy town. Not many words are needed to know you are appreciated and wished only the very best. Thank you for being so genuine and bright.',
    },
  },
  {
    id: 7,
    title: { ru: 'Подарок №7: Зимний букет', en: 'Gift 7: Winter Flower Bouquet' },
    kind: { ru: 'Букет', en: 'Virtual Bouquet' },
    color: '#4e2f3d',
    ribbon: '#f7d8e1',
    actionType: 'bouquet',
    content: {
      ru: 'Нежные пионы, белые анемоны, ветки ели и серебристый эвкалипт — букет, который не боится мороза и никогда не завянет.',
      en: 'Soft peonies, white anemones, fir sprigs, and silver eucalyptus — a bouquet that never minds the frost and never fades.',
    },
  },
  {
    id: 8,
    title: { ru: 'Подарок №8: Зимняя открытка', en: 'Gift 8: Winter Postcard' },
    kind: { ru: 'Открытка', en: 'Postcard' },
    color: '#223652',
    ribbon: '#dce6f4',
    actionType: 'postcard',
    content: {
      ru: '«Пусть эта зима запомнится не холодом, а теплом огоньков, хорошими историями и ощущением, что впереди только лучшее.»',
      en: '“May this winter be remembered not for the cold, but for warm lights, good stories, and the feeling that the best is still ahead.”',
    },
  },
  {
    id: 9,
    title: { ru: 'Подарок №9: Пять пожеланий на 2027 год', en: 'Gift 9: Five Wishes for 2027' },
    kind: { ru: 'Пожелания', en: 'New Year Wishes' },
    color: '#342c54',
    ribbon: '#e2c27d',
    content: {
      ru: '• Свободы и лёгкости в каждом плане.\n• Красивых поездок и новых любимых мест.\n• Удивительных книг, фильмов и песен.\n• Искренних встреч, после которых тепло на душе.\n• Спокойной уверенности, что всё складывается отлично.',
      en: '• Freedom and lightness in every plan.\n• Scenic trips and new favorite places.\n• Wonderful books, films, and songs.\n• Warm meetings that linger happily in memory.\n• Quiet confidence that everything is unfolding beautifully.',
    },
  },
  {
    id: 10,
    title: { ru: 'Подарок №10: Тайная кнопка смены искр', en: 'Gift 10: Mini Interactive Game' },
    kind: { ru: 'Интерактив', en: 'Interactive Activity' },
    color: '#1b3e47',
    ribbon: '#9ee7cf',
    actionType: 'activity',
    content: {
      ru: 'Загадай короткое слово настроения на сегодняшний вечер и зажги свой маленький салют из золотых искорок прямо здесь!',
      en: 'Think of a word for tonight’s mood and light up your own little fountain of golden sparks right here!',
    },
  },
  {
    id: 11,
    title: { ru: 'Подарок №11: Таинственный ключ', en: 'Gift 11: The Secret Key' },
    kind: { ru: 'Реликвия', en: 'Secret Key' },
    color: '#3e2d1a',
    ribbon: '#f3dfb3',
    isKey: true,
    content: {
      ru: 'Ты нашла золотой ключ от скрытой комнаты! Теперь в деревне открылась тайная дверь, за которой ждёт особенное письмо от твоего друга.',
      en: 'You found the golden key to the hidden room! A secret door in the village is now unlocked, holding a special letter from your friend.',
    },
  },
  {
    id: 12,
    title: { ru: 'Подарок №12: Главный сюрприз', en: 'Gift 12: The Ultimate Surprise' },
    kind: { ru: 'Особенное', en: 'Grand Surprise' },
    color: '#3a224d',
    ribbon: '#ffd89b',
    actionType: 'confetti',
    content: {
      ru: 'Главный сюрприз — это не одна вещь, а всё это маленькое путешествие. И помни: если исследовать деревню дальше, откроется «Место, которого нет на карте».',
      en: 'The grand surprise is not a single object, but this entire little journey. Keep exploring the village to unlock “The Place Not on Any Map.”',
    },
  },
];

export interface WinterRecipe {
  id: string;
  name: BilingualText;
  time: BilingualText;
  ingredients: BilingualText[];
  steps: BilingualText;
  palette: [string, string];
}

export const WINTER_RECIPES: WinterRecipe[] = [
  {
    id: 'classic_velvet',
    name: { ru: 'Бархатное какао с корицей', en: 'Velvet Cinnamon Cocoa' },
    time: { ru: '8 минут', en: '8 min' },
    ingredients: [
      { ru: '250 мл молока', en: '250 ml milk' },
      { ru: '40 г тёмного шоколада', en: '40 g dark chocolate' },
      { ru: 'Щепотка цейлонской корицы', en: 'Pinch of Ceylon cinnamon' },
      { ru: 'Горсть мини-зефира', en: 'Handful of mini marshmallows' },
    ],
    steps: {
      ru: 'Подогрей молоко с корицей, не доводя до кипения. Растопи в нём шоколад до шелковистого блеска, перелей в любимую кружку и щедро укрась зефирками.',
      en: 'Warm milk with cinnamon without boiling. Melt the chocolate into it until silky, pour into your favorite mug, and top generously with marshmallows.',
    },
    palette: ['#5d3726', '#d8a673'],
  },
  {
    id: 'orange_spiced',
    name: { ru: 'Шоколад с цедрой апельсина', en: 'Orange Zest Hot Chocolate' },
    time: { ru: '10 минут', en: '10 min' },
    ingredients: [
      { ru: '250 мл сливок и молока', en: '250 ml milk & light cream' },
      { ru: '50 г молочного шоколада', en: '50 g milk chocolate' },
      { ru: 'Цедра половины апельсина', en: 'Zest of half an orange' },
      { ru: 'Щепотка морской соли', en: 'Pinch of sea salt' },
    ],
    steps: {
      ru: 'Настой молоко с апельсиновой цедрой 4 минуты, затем процеди, добавь шоколад и каплю морской соли для яркости вкуса.',
      en: 'Steep milk with orange zest for 4 minutes, strain, whisk in chocolate and a tiny pinch of sea salt for bright depth.',
    },
    palette: ['#6d3421', '#f2aa6b'],
  },
  {
    id: 'white_vanilla',
    name: { ru: 'Белоснежный ванильный шоколад', en: 'Snowy White Vanilla Cocoa' },
    time: { ru: '7 минут', en: '7 min' },
    ingredients: [
      { ru: '250 мл молока', en: '250 ml milk' },
      { ru: '45 г белого шоколада', en: '45 g white chocolate' },
      { ru: '1/2 ч. л. экстракта ванили', en: '1/2 tsp vanilla extract' },
      { ru: 'Взбитые сливки и мускат', en: 'Whipped cream & nutmeg' },
    ],
    steps: {
      ru: 'Аккуратно распусти белый шоколад в тёплом молоке, добавь ваниль, укрась шапкой взбитых сливок и лёгким облаком мускатного ореха.',
      en: 'Gently melt white chocolate in warm milk, stir in vanilla, crown with whipped cream and a whisper of nutmeg.',
    },
    palette: ['#8b6f5c', '#f6efe4'],
  },
  {
    id: 'gingerbread_cookies',
    name: { ru: 'Зимнее печенье-звёздочки', en: 'Starlit Gingerbread Cookies' },
    time: { ru: '25 минут', en: '25 min' },
    ingredients: [
      { ru: '200 г муки', en: '200 g flour' },
      { ru: '80 г мёда и 70 г масла', en: '80 g honey & 70 g butter' },
      { ru: 'Имбирь, корица, кардамон', en: 'Ginger, cinnamon, cardamom' },
      { ru: 'Сахарная пудра для узора', en: 'Icing sugar for frosting' },
    ],
    steps: {
      ru: 'Замеси пряное тесто, вырежи звёздочки и снежинки, выпекай 10 минут при 180°C. Когда остынут, нарисуй нежные снежные узоры глазурью.',
      en: 'Knead the spiced dough, cut stars and snowflakes, bake 10 min at 180°C. Once cool, pipe delicate frosted patterns.',
    },
    palette: ['#7f4f2a', '#ecd5b0'],
  },
  {
    id: 'lavender_mocha',
    name: { ru: 'Лавандовый вечерний раф-шоколад', en: 'Lavender Twilight Cocoa' },
    time: { ru: '9 минут', en: '9 min' },
    ingredients: [
      { ru: '250 мл молока', en: '250 ml milk' },
      { ru: '35 г тёмного шоколада', en: '35 g dark chocolate' },
      { ru: 'Щепотка съедобной лаванды', en: 'Pinch of culinary lavender' },
      { ru: 'Ложка цветочного мёда', en: 'Spoon of blossom honey' },
    ],
    steps: {
      ru: 'Прогрей молоко с цветками лаванды 3 минуты, процеди, добавь шоколад и мёд. Идеальный напиток для тихого чтения.',
      en: 'Warm milk with lavender blossoms for 3 minutes, strain, stir in chocolate and honey. Ideal for quiet evening reading.',
    },
    palette: ['#4e416e', '#d5ccf0'],
  },
  {
    id: 'spiced_pear_tea',
    name: { ru: 'Грушевый зимний пунш без алкоголя', en: 'Spiced Winter Pear Tea' },
    time: { ru: '12 минут', en: '12 min' },
    ingredients: [
      { ru: '1 спелая груша', en: '1 ripe pear' },
      { ru: '500 мл зелёного чая', en: '500 ml green tea' },
      { ru: 'Звёздочка бадьяна', en: '1 star anise' },
      { ru: 'Мёд и ломтик лимона', en: 'Honey & lemon slice' },
    ],
    steps: {
      ru: 'Завари чай с бадьяном и тонкими дольками груши, дай настояться 7 минут, добавь немного лимона и ложку тёплого мёда.',
      en: 'Steep green tea with star anise and thin pear slices for 7 minutes, finish with lemon and a spoon of warm honey.',
    },
    palette: ['#725c2f', '#f0dfb4'],
  },
];

export interface CinemaStory {
  id: string;
  title: BilingualText;
  duration: BilingualText;
  palette: [string, string, string];
  motif: 'star' | 'forest' | 'train' | 'snowflake' | 'miracle';
  scenes: {
    caption: BilingualText;
    visualCue: 'intro' | 'journey' | 'wonder' | 'climax' | 'ending';
  }[];
}

export const CINEMA_STORIES: CinemaStory[] = [
  {
    id: 'lost_star',
    title: { ru: 'Звёздочка, потерявшая дорогу домой', en: 'The Little Star Who Lost Her Way Home' },
    duration: { ru: '5 сцен', en: '5 scenes' },
    palette: ['#09122b', '#2c3d75', '#f3dfb3'],
    motif: 'star',
    scenes: [
      {
        caption: {
          ru: 'Однажды перед самым Новым годом крошечная звёздочка засмотрелась на огни рождественской деревни и соскользнула с облака.',
          en: 'One evening right before New Year, a tiny star gazed too closely at the village lights and slipped right off her cloud.',
        },
        visualCue: 'intro',
      },
      {
        caption: {
          ru: 'Она приземлилась на мягкий сугроб у замёрзшего озера и испугалась, что не успеет вернуться на небо к полуночи.',
          en: 'She landed in a soft snowdrift by the frozen lake, worried she might not return to the sky by midnight.',
        },
        visualCue: 'journey',
      },
      {
        caption: {
          ru: 'Но её заметила белая сова, а фонари у мостика по очереди замигали, указывая путь вверх к самой высокой ели.',
          en: 'A snowy owl spotted her, and the bridge lanterns blinked one by one, guiding her up toward the tallest fir tree.',
        },
        visualCue: 'wonder',
      },
      {
        caption: {
          ru: 'Ветер бережно подхватил звёздочку и поднял сквозь переливы северного сияния прямо в тёплые объятия созвездия.',
          en: 'A gentle breeze lifted her right through the shimmering aurora back into the warm embrace of her constellation.',
        },
        visualCue: 'climax',
      },
      {
        caption: {
          ru: 'С тех пор каждая, кто посмотрит на ночное небо в декабре, увидит одну особенно приветливую звёздочку — она подмигивает в благодарность.',
          en: 'Ever since, anyone gazing at the December sky spots one especially friendly star winking in gratitude.',
        },
        visualCue: 'ending',
      },
    ],
  },
  {
    id: 'winter_forest_secret',
    title: { ru: 'Секрет зимнего леса', en: 'Secret of the Winter Forest' },
    duration: { ru: '5 сцен', en: '5 scenes' },
    palette: ['#0d2029', '#25505e', '#b9e3dc'],
    motif: 'forest',
    scenes: [
      {
        caption: {
          ru: 'Говорили, что в самой глубине заснеженного леса есть поляна, где зима хранит свои лучшие краски.',
          en: 'People whispered that deep in the snowy forest lay a clearing where winter kept its finest colors.',
        },
        visualCue: 'intro',
      },
      {
        caption: {
          ru: 'Лисичка с серебристым хвостом шла по узкой тропинке, прислушиваясь к тихому звону ледяных колокольчиков на ветвях.',
          en: 'A silver-tailed fox followed the narrow path, listening to tiny crystal bells chiming softly on the branches.',
        },
        visualCue: 'journey',
      },
      {
        caption: {
          ru: 'За поворотом деревья расступились: в воздухе кружились светящиеся снежные цветы, а снег переливался лавандовым и золотым.',
          en: 'Beyond the bend the pines opened up: luminous snow blossoms drifted in midair, glowing lavender and gold.',
        },
        visualCue: 'wonder',
      },
      {
        caption: {
          ru: 'Секрет оказался простым: лес светится тогда, когда кто-то радуется мелочам и бережёт тишину внутри себя.',
          en: 'The secret was simple: the forest glows whenever someone cherishes small wonders and keeps quiet kindness inside.',
        },
        visualCue: 'climax',
      },
      {
        caption: {
          ru: 'Лисичка улыбнулась, свернулась под старой елью, и лес накрыл её самым мягким и звёздным покрывалом.',
          en: 'The fox smiled and curled beneath an ancient pine as the forest tucked her beneath a starry blanket.',
        },
        visualCue: 'ending',
      },
    ],
  },
  {
    id: 'christmas_train',
    title: { ru: 'Рождественский поезд', en: 'The Christmas Train' },
    duration: { ru: '5 сцен', en: '5 scenes' },
    palette: ['#181028', '#3c254a', '#e2c27d'],
    motif: 'train',
    scenes: [
      {
        caption: {
          ru: 'Ровно в восемь вечера с маленького вокзала в горах отправлялся тёплый поезд с медными фонарями на вагонах.',
          en: 'Promptly at eight o’clock, a warm train lit with brass lanterns departed from the little mountain station.',
        },
        visualCue: 'intro',
      },
      {
        caption: {
          ru: 'Билетом на этот рейс служила одна добрая мечта, написанная на клочке бумаги и спрятанная в карман пальто.',
          en: 'The only ticket required was one kind dream written on a slip of paper and tucked into a coat pocket.',
        },
        visualCue: 'journey',
      },
      {
        caption: {
          ru: 'За окном мелькали ледяные мосты, сонные деревни и леса, усыпанные серебряным инеем, а в вагоне пахло корицей и какао.',
          en: 'Icy bridges, sleepy villages, and frosted forests glided past while the carriage smelled of cinnamon and cocoa.',
        },
        visualCue: 'wonder',
      },
      {
        caption: {
          ru: 'На каждой станции поезд оставлял крошечные подарки тем, кто уже почти перестал ждать чуда.',
          en: 'At every station the train left tiny parcels for people who had almost forgotten to expect a miracle.',
        },
        visualCue: 'climax',
      },
      {
        caption: {
          ru: 'А утром пассажиры просыпались с лёгким сердцем и знанием: лучшая остановка ждёт впереди.',
          en: 'By morning passengers awoke light-hearted, certain that the loveliest station was still waiting ahead.',
        },
        visualCue: 'ending',
      },
    ],
  },
  {
    id: 'curious_snowflake',
    title: { ru: 'Снежинка, которая хотела увидеть мир', en: 'The Snowflake Who Wanted to See the World' },
    duration: { ru: '5 сцен', en: '5 scenes' },
    palette: ['#0f1f3d', '#31548a', '#dceaf8'],
    motif: 'snowflake',
    scenes: [
      {
        caption: {
          ru: 'Маленькая резная снежинка родилась высоко над Альпами и сразу решила: она не просто упадёт — она увидит весь мир.',
          en: 'A finely carved snowflake formed high above the Alps and decided she would not merely fall—she would see the world.',
        },
        visualCue: 'intro',
      },
      {
        caption: {
          ru: 'Ветер прокатил её над сонным городом с черепичными крышами, мимо башни с золотыми часами и сверкающего катка.',
          en: 'The wind carried her over tiled roofs, past a golden clock tower, and right above a glittering ice rink.',
        },
        visualCue: 'journey',
      },
      {
        caption: {
          ru: 'Она заглянула в окно пекарни, где остывали пряники, и рассмеялась, когда пара огоньков отразилась в её кристаллах.',
          en: 'She peeked into a bakery window where gingerbread cooled, laughing as warm lights sparkled inside her crystals.',
        },
        visualCue: 'wonder',
      },
      {
        caption: {
          ru: 'Наконец она мягко опустилась на край тёплого шарфа и услышала искренний звонкий смех.',
          en: 'At last she drifted gently onto the edge of a warm scarf and heard bright, genuine laughter.',
        },
        visualCue: 'climax',
      },
      {
        caption: {
          ru: 'Снежинка поняла: самый красивый пейзаж во всём мире — это счастливый момент, подаренный кому-то.',
          en: 'She realized the finest view in the world was a happy moment shared with someone.',
        },
        visualCue: 'ending',
      },
    ],
  },
  {
    id: 'small_new_year_miracle',
    title: { ru: 'Маленькое новогоднее чудо', en: 'A Small New Year Miracle' },
    duration: { ru: '5 сцен', en: '5 scenes' },
    palette: ['#1a1333', '#49305d', '#ecc7d2'],
    motif: 'miracle',
    scenes: [
      {
        caption: {
          ru: 'Иногда нам кажется, что чудеса бывают только огромными — как фейерверк над целым городом.',
          en: 'Sometimes we assume miracles must be enormous—like fireworks filling the sky over an entire city.',
        },
        visualCue: 'intro',
      },
      {
        caption: {
          ru: 'Но самое настоящее чудо обычно приходит тихо: в виде нужной песни, внезапного звонка или тёплой кружки чая.',
          en: 'Yet real miracles usually arrive quietly: the exact right song, a thoughtful call, or a warm cup of tea.',
        },
        visualCue: 'journey',
      },
      {
        caption: {
          ru: 'В новогодний вечер в деревне погасла старая гирлянда, и все вышли на улицу посмотреть на тёмное небо.',
          en: 'On New Year’s Eve the old square lights flickered out, so everyone stepped outside beneath the open sky.',
        },
        visualCue: 'wonder',
      },
      {
        caption: {
          ru: 'И тогда над горами вспыхнуло небывалое сияние — лавандовое, золотое и нежно-розовое — красивее любых лампочек.',
          en: 'Above the peaks bloomed an aurora of lavender, gold, and pale rose—far brighter than any electric garland.',
        },
        visualCue: 'climax',
      },
      {
        caption: {
          ru: 'Чудеса действительно случаются, стоит лишь оставить окно немного приоткрытым для нового года.',
          en: 'Miracles truly happen whenever you leave a window slightly open to welcome the coming year.',
        },
        visualCue: 'ending',
      },
    ],
  },
];

export interface Door2027 {
  month: number;
  nameRu: string;
  nameEn: string;
  messageRu: string;
  messageEn: string;
  themeColors: [string, string];
  souvenirRu: string;
  souvenirEn: string;
  activityPromptRu: string;
  activityPromptEn: string;
  activityChoices: { ru: string; en: string; replyRu: string; replyEn: string }[];
}

export const DOORS_2027: Door2027[] = [
  {
    month: 1,
    nameRu: 'Январь',
    nameEn: 'January',
    messageRu: 'Пусть начало года принесёт тебе новые надежды.',
    messageEn: 'May the start of the year bring you new hopes.',
    themeColors: ['#13203f', '#9ec5e8'],
    souvenirRu: 'Хрустальный снежный шар',
    souvenirEn: 'Crystal Snow Globe',
    activityPromptRu: 'Выбери девиз для своего января:',
    activityPromptEn: 'Choose a gentle motto for January:',
    activityChoices: [
      { ru: 'Покой и уют', en: 'Peace & cozy days', replyRu: 'Январь шепчет: никуда не спеши, впереди достаточно времени.', replyEn: 'January whispers: no need to rush, there is plenty of time.' },
      { ru: 'Тихие открытия', en: 'Quiet discoveries', replyRu: 'Даже в самый морозный день можно найти что-то удивительное.', replyEn: 'Even the frostiest day holds something surprising.' },
      { ru: 'Лёгкий старт', en: 'A gentle start', replyRu: 'Лучшее начало — это то, которое приносит радость.', replyEn: 'The finest beginning is one that brings you joy.' },
    ],
  },
  {
    month: 2,
    nameRu: 'Февраль',
    nameEn: 'February',
    messageRu: 'Пусть этот месяц будет наполнен приятными неожиданностями.',
    messageEn: 'May this month be filled with pleasant surprises.',
    themeColors: ['#2a1f45', '#e5b8ca'],
    souvenirRu: 'Серебряное перо',
    souvenirEn: 'Silver Quill',
    activityPromptRu: 'Открой одну зимнюю открытку февраля:',
    activityPromptEn: 'Reveal a February postcard:',
    activityChoices: [
      { ru: 'Вечер кино', en: 'Movie evening', replyRu: 'Плед, тёплый свет и любимый фильм — идеальный рецепт февраля.', replyEn: 'A blanket, warm lamp, and favorite film — February perfection.' },
      { ru: 'Сладкий сюрприз', en: 'Sweet surprise', replyRu: 'Кофе с корицей и кусочек любимого десерта делают вечер ярче.', replyEn: 'Cinnamon coffee and a favorite pastry brighten any evening.' },
      { ru: 'Первые лучи', en: 'Early sunbeams', replyRu: 'Дни уже становятся длиннее — весна ближе, чем кажется.', replyEn: 'The days are growing longer — spring is closer than it seems.' },
    ],
  },
  {
    month: 3,
    nameRu: 'Март',
    nameEn: 'March',
    messageRu: 'Пусть вместе с весной в твою жизнь придёт вдохновение.',
    messageEn: 'May spring bring fresh inspiration into your life.',
    themeColors: ['#1e3842', '#d2f0d9'],
    souvenirRu: 'Фарфоровый подснежник',
    souvenirEn: 'Porcelain Snowdrop',
    activityPromptRu: 'Что зацветёт первым в твоём марте?',
    activityPromptEn: 'What blooms first in your March?',
    activityChoices: [
      { ru: 'Новая идея', en: 'A fresh idea', replyRu: 'Пусть она вырастет в проект, которым ты будешь гордиться.', replyEn: 'May it bloom into something you are proud of.' },
      { ru: 'Свежий ветер', en: 'Fresh breeze', replyRu: 'Пусть воздух станет легче, а настроение — солнечнее.', replyEn: 'May the air feel lighter and your mood brighter.' },
      { ru: 'Улыбка без повода', en: 'Unplanned smile', replyRu: 'Самые приятные улыбки приходят неожиданно.', replyEn: 'The best smiles always arrive unannounced.' },
    ],
  },
  {
    month: 4,
    nameRu: 'Апрель',
    nameEn: 'April',
    messageRu: 'Желаю тебе больше ярких красок и интересных открытий.',
    messageEn: 'I wish you brighter colors and interesting discoveries.',
    themeColors: ['#2c2f59', '#f5c4d6'],
    souvenirRu: 'Акварельная кисть',
    souvenirEn: 'Watercolor Brush',
    activityPromptRu: 'Выбери цвет апрельского неба:',
    activityPromptEn: 'Pick your April sky color:',
    activityChoices: [
      { ru: 'Лавандовый рассвет', en: 'Lavender dawn', replyRu: 'Мягкий оттенок вдохновения и неспешного утра.', replyEn: 'A soft hue of inspiration and unhurried mornings.' },
      { ru: 'Весенняя акварель', en: 'Spring watercolor', replyRu: 'Пусть вокруг будет больше красок, музыки и света.', replyEn: 'May life carry more color, music, and light.' },
      { ru: 'Чистое небо', en: 'Clear azure', replyRu: 'Ясные мысли и чудесные прогулки без дождя.', replyEn: 'Clear thoughts and lovely walks under open sky.' },
    ],
  },
  {
    month: 5,
    nameRu: 'Май',
    nameEn: 'May',
    messageRu: 'Пусть каждый день подарит хотя бы один повод улыбнуться.',
    messageEn: 'May every day offer at least one reason to smile.',
    themeColors: ['#1c3b34', '#f2e0a5'],
    souvenirRu: 'Ветка цветущей яблони',
    souvenirEn: 'Apple Blossom Sprig',
    activityPromptRu: 'Забери майскую радость дня:',
    activityPromptEn: 'Pick a May joy:',
    activityChoices: [
      { ru: 'Запах сирени', en: 'Lilac breeze', replyRu: 'Один вдох весны — и вечер уже похож на праздник.', replyEn: 'One breath of spring turns an evening into a holiday.' },
      { ru: 'Тёплый закат', en: 'Warm sunset', replyRu: 'Золотые облака, которые хочется сфотографировать.', replyEn: 'Golden clouds worth pausing to admire.' },
      { ru: 'Любимая музыка', en: 'Favorite song', replyRu: 'Пусть плейлист мая звучит легко и солнечно.', replyEn: 'May your May soundtrack feel airy and bright.' },
    ],
  },
  {
    month: 6,
    nameRu: 'Июнь',
    nameEn: 'June',
    messageRu: 'Пусть лето принесёт красивые моменты и незабываемые впечатления.',
    messageEn: 'May summer bring lovely moments and unforgettable impressions.',
    themeColors: ['#1a3552', '#ffd38c'],
    souvenirRu: 'Янтарный компас',
    souvenirEn: 'Amber Compass',
    activityPromptRu: 'Куда зовёт начало лета?',
    activityPromptEn: 'Where does early summer call?',
    activityChoices: [
      { ru: 'Набережная на закате', en: 'Sunset waterfront', replyRu: 'Тёплый ветер и отражение огней на воде.', replyEn: 'Warm wind and glowing lights across the water.' },
      { ru: 'Пикник в парке', en: 'Park picnic', replyRu: 'Фрукты, смех и мягкая тень старых деревьев.', replyEn: 'Fruit, laughter, and the soft shade of old trees.' },
      { ru: 'Звёздная ночь', en: 'Starlit night', replyRu: 'Когда даже в полночь не хочется заходить домой.', replyEn: 'When even midnight feels too lovely to go inside.' },
    ],
  },
  {
    month: 7,
    nameRu: 'Июль',
    nameEn: 'July',
    messageRu: 'Желаю тебе приключений, свободы и солнечного настроения.',
    messageEn: 'I wish you adventures, freedom, and a sunny mood.',
    themeColors: ['#1b4156', '#ffe3a8'],
    souvenirRu: 'Морская ракушка',
    souvenirEn: 'Golden Seashell',
    activityPromptRu: 'Какое настроение выберешь для июля?',
    activityPromptEn: 'Choose your July mood:',
    activityChoices: [
      { ru: 'Путешествие', en: 'New journey', replyRu: 'Новые улицы, виды и маленькие сувениры на память.', replyEn: 'New streets, views, and little keepsakes.' },
      { ru: 'Море и тишина', en: 'Sea & serenity', replyRu: 'Звук волн успокаивает лучше любого лекарства.', replyEn: 'The sound of waves soothes everything.' },
      { ru: 'Мороженое и смех', en: 'Gelato & laughter', replyRu: 'Самые простые радости всегда самые вкусные.', replyEn: 'The simplest joys are always the sweetest.' },
    ],
  },
  {
    month: 8,
    nameRu: 'Август',
    nameEn: 'August',
    messageRu: 'Пусть впереди будет много новых историй.',
    messageEn: 'May many new stories wait just ahead.',
    themeColors: ['#292248', '#f5b895'],
    souvenirRu: 'Звезда Персеидов',
    souvenirEn: 'August Shooting Star',
    activityPromptRu: 'Загадай августовскую историю:',
    activityPromptEn: 'Pick an August story:',
    activityChoices: [
      { ru: 'Звездопад', en: 'Meteor shower', replyRu: 'В августе небо особенно щедро на желания.', replyEn: 'In August the sky is extra generous with wishes.' },
      { ru: 'Вечерняя веранда', en: 'Evening veranda', replyRu: 'Гирлянды, свежие ягоды и долгие добрые разговоры.', replyEn: 'String lights, berries, and warm long talks.' },
      { ru: 'Закатный альбом', en: 'Sunset album', replyRu: 'Сохраняй самые красивые моменты в памяти.', replyEn: 'Keep your loveliest frames safe in memory.' },
    ],
  },
  {
    month: 9,
    nameRu: 'Сентябрь',
    nameEn: 'September',
    messageRu: 'Пусть новые начинания принесут интересные возможности.',
    messageEn: 'May new beginnings bring exciting opportunities.',
    themeColors: ['#3b2a22', '#e8b97c'],
    souvenirRu: 'Бронзовый лист',
    souvenirEn: 'Bronze Maple Leaf',
    activityPromptRu: 'Какое начало ждёшь в сентябре?',
    activityPromptEn: 'Choose a September spark:',
    activityChoices: [
      { ru: 'Увлекательное дело', en: 'Inspiring project', replyRu: 'Пусть оно сразу захватит тебя с головой.', replyEn: 'May it capture your curiosity from day one.' },
      { ru: 'Новые знакомства', en: 'Kind new faces', replyRu: 'Хорошие люди всегда приходят вовремя.', replyEn: 'The right people always arrive right on time.' },
      { ru: 'Золотой парк', en: 'Golden park', replyRu: 'Хруст листвы и свежий кофе на утренней прогулке.', replyEn: 'Crisp leaves and warm coffee on a morning walk.' },
    ],
  },
  {
    month: 10,
    nameRu: 'Октябрь',
    nameEn: 'October',
    messageRu: 'Пусть осень будет уютной, красивой и доброй к тебе.',
    messageEn: 'May autumn be cozy, lovely, and gentle with you.',
    themeColors: ['#3e2524', '#e3a571'],
    souvenirRu: 'Вязаный шарф-талисман',
    souvenirEn: 'Keepsake Lantern',
    activityPromptRu: 'Собери уют октября:',
    activityPromptEn: 'Gather October comfort:',
    activityChoices: [
      { ru: 'Толстый роман', en: 'A great novel', replyRu: 'История, в которой приятно потеряться на выходные.', replyEn: 'A story lovely to get lost in for a weekend.' },
      { ru: 'Яблочный пирог', en: 'Spiced apple pie', replyRu: 'Аромат корицы делает любой дом настоящим замком.', replyEn: 'Cinnamon aroma turns any room into a cozy castle.' },
      { ru: 'Огни под дождём', en: 'Rain-lit streets', replyRu: 'В лужах отражается целый золотой город.', replyEn: 'Every puddle reflects a whole golden city.' },
    ],
  },
  {
    month: 11,
    nameRu: 'Ноябрь',
    nameEn: 'November',
    messageRu: 'Пусть даже в холодные дни рядом будет немного тепла.',
    messageEn: 'May even the chilly days hold plenty of warmth.',
    themeColors: ['#21283b', '#d8c2a5'],
    souvenirRu: 'Медная свеча',
    souvenirEn: 'Amber Candle',
    activityPromptRu: 'Зажги ноябрьский огонёк:',
    activityPromptEn: 'Light a November spark:',
    activityChoices: [
      { ru: 'Ароматная свеча', en: 'Scented candle', replyRu: 'Один тёплый огонёк меняет настроение всей комнаты.', replyEn: 'One warm flame transforms the entire room.' },
      { ru: 'Горячий чай', en: 'Steaming tea', replyRu: 'Самое уютное время года для долгих чаепитий.', replyEn: 'The coziest season for lingering over tea.' },
      { ru: 'Предвкушение зимы', en: 'Winter anticipation', replyRu: 'Уже совсем скоро зажгутся первые праздничные огни.', replyEn: 'Very soon the first holiday garlands will glow.' },
    ],
  },
  {
    month: 12,
    nameRu: 'Декабрь',
    nameEn: 'December',
    messageRu: 'Пусть год завершится прекрасными воспоминаниями.',
    messageEn: 'May the year close with wonderful memories.',
    themeColors: ['#0d1734', '#f3dfb3'],
    souvenirRu: 'Золотая звезда финала',
    souvenirEn: 'Golden Finale Star',
    activityPromptRu: 'Как завершится этот год?',
    activityPromptEn: 'How will this year close?',
    activityChoices: [
      { ru: 'С гордостью за себя', en: 'Proud of yourself', replyRu: 'Оглянись назад — ты прожила так много ярких моментов.', replyEn: 'Look back — you walked through so many bright moments.' },
      { ru: 'В тёплой компании', en: 'With warm friends', replyRu: 'Смех, гирлянды и самые искренние тосты.', replyEn: 'Laughter, garlands, and the warmest toasts.' },
      { ru: 'С новой мечтой', en: 'With a new dream', replyRu: 'Чтобы следующая дверь снова вела к волшебству.', replyEn: 'So the very next door leads straight back to wonder.' },
    ],
  },
];

export interface DiscoveryMeta {
  id: string;
  title: BilingualText;
  hint: BilingualText;
}

export const ALL_DISCOVERIES: DiscoveryMeta[] = [
  { id: 'star_village_bridge', title: { ru: 'Звезда у мостика', en: 'Star by the Bridge' }, hint: { ru: 'Деревня', en: 'Village' } },
  { id: 'star_village_peak', title: { ru: 'Звезда над горой', en: 'Star Above the Peak' }, hint: { ru: 'Деревня', en: 'Village' } },
  { id: 'star_village_pine', title: { ru: 'Звезда в еловых ветвях', en: 'Star in the Pines' }, hint: { ru: 'Деревня', en: 'Village' } },
  { id: 'star_castle_window', title: { ru: 'Огонёк у окна замка', en: 'Light at the Castle Window' }, hint: { ru: 'Замок', en: 'Castle' } },
  { id: 'castle_letter', title: { ru: 'Письмо под замковой ёлкой', en: 'Castle Christmas Letter' }, hint: { ru: 'Замок', en: 'Castle' } },
  { id: 'castle_all_ornaments', title: { ru: 'Все шары замка', en: 'Every Castle Ornament' }, hint: { ru: 'Замок', en: 'Castle' } },
  { id: 'star_garden_fountain', title: { ru: 'Кристалл у фонтана', en: 'Crystal by the Fountain' }, hint: { ru: 'Сад снежинок', en: 'Snowflake Garden' } },
  { id: 'garden_secret_door', title: { ru: 'Тайная ледяная дверь', en: 'Secret Frosted Door' }, hint: { ru: 'Сад снежинок', en: 'Snowflake Garden' } },
  { id: 'garden_first_flake', title: { ru: 'Мастер снежинок', en: 'Snowflake Artisan' }, hint: { ru: 'Сад снежинок', en: 'Snowflake Garden' } },
  { id: 'star_library_lamp', title: { ru: 'Искра у лампы', en: 'Spark by the Lamp' }, hint: { ru: 'Библиотека', en: 'Library' } },
  { id: 'library_365', title: { ru: 'Книга «365 причин улыбаться»', en: '365 Reasons to Smile' }, hint: { ru: 'Библиотека', en: 'Library' } },
  { id: 'star_observatory_dome', title: { ru: 'Звезда под куполом', en: 'Star Under the Dome' }, hint: { ru: 'Обсерватория', en: 'Observatory' } },
  { id: 'observatory_wish', title: { ru: 'Первое загаданное желание', en: 'First Wish Star' }, hint: { ru: 'Обсерватория', en: 'Observatory' } },
  { id: 'star_cafe_window', title: { ru: 'Искра на подоконнике', en: 'Spark on the Windowsill' }, hint: { ru: 'Кафе', en: 'Café' } },
  { id: 'cafe_first_cocoa', title: { ru: 'Фирменный какао', en: 'Signature Hot Cocoa' }, hint: { ru: 'Кафе', en: 'Café' } },
  { id: 'star_cinema_screen', title: { ru: 'Золотой билет', en: 'Golden Cinema Ticket' }, hint: { ru: 'Кинотеатр', en: 'Cinema' } },
  { id: 'secret_key_found', title: { ru: 'Золотой ключ', en: 'The Golden Key' }, hint: { ru: 'Деревня или Дом подарков', en: 'Village or Gift House' } },
  { id: 'star_gift_rafters', title: { ru: 'Сюрприз под крышей', en: 'Rafter Surprise' }, hint: { ru: 'Дом подарков', en: 'Gift House' } },
  { id: 'star_memory_pond', title: { ru: 'Огонёк желаний', en: 'Wish Pond Spark' }, hint: { ru: 'Сад памяти', en: 'Memory Garden' } },
  { id: 'memory_lantern', title: { ru: 'Первый фонарик памяти', en: 'First Memory Lantern' }, hint: { ru: 'Сад памяти', en: 'Memory Garden' } },
  { id: 'star_music_piano', title: { ru: 'Хрустальная нота', en: 'Crystal Piano Note' }, hint: { ru: 'Музыкальная комната', en: 'Music Room' } },
  { id: 'star_rooftop_chimney', title: { ru: 'Звезда на крыше', en: 'Rooftop Star' }, hint: { ru: 'Звёздная крыша', en: 'Starry Rooftop' } },
  { id: 'doors_halfway', title: { ru: 'Шесть месяцев 2027 года', en: 'Halfway Through 2027' }, hint: { ru: 'Двенадцать дверей', en: 'Twelve Doors' } },
  { id: 'secret_letter_read', title: { ru: 'Письмо от друга', en: 'Letter from a Friend' }, hint: { ru: 'Тайная комната', en: 'Secret Room' } },
];

export const ADVENT_SURPRISES: BilingualText[] = [
  { ru: 'Поставь любимую песню и сделай глубокий спокойный вдох.', en: 'Play a favorite song and take a calm, deep breath.' },
  { ru: 'Пусть сегодня в чашке окажется самый вкусный напиток дня.', en: 'May today hold the tastiest warm drink of the week.' },
  { ru: 'Похвали себя за одну маленькую вещь, которую ты сделала хорошо.', en: 'Praise yourself for one small thing you did well.' },
  { ru: 'Найди три красивых огонька или цвета вокруг себя.', en: 'Spot three lovely lights or colors around you.' },
  { ru: 'Ты заслуживаешь спокойного вечера без лишней спешки.', en: 'You deserve a peaceful evening without any rush.' },
  { ru: 'Сохрани себе в память одну фразу, которая заставит улыбнуться.', en: 'Save one phrase today that makes you smile.' },
  { ru: 'Впереди ещё так много тёплых встреч и лёгких разговоров.', en: 'So many warm meetings and easy talks lie ahead.' },
  { ru: 'Пусть мандарины будут сладкими, а плед — особенно мягким.', en: 'May the tangerines be sweet and the blanket extra soft.' },
  { ru: 'Нарисуй на стекле мысленную снежинку — она обязательно принесёт удачу.', en: 'Picture a snowflake on the glass — it brings gentle luck.' },
  { ru: 'Посмотри на звёзды хотя бы полминуты перед сном.', en: 'Glance at the night sky for half a minute before sleep.' },
  { ru: 'Пусть неожиданная приятная весть найдёт тебя совсем скоро.', en: 'May a pleasant little message find you very soon.' },
  { ru: 'Каждая новая страница может оказаться самой интересной.', en: 'Every new page can turn out to be the best chapter.' },
  { ru: 'Сегодня хороший день для любимого фильма и тишины.', en: 'Today is a lovely day for a favorite film and quiet.' },
  { ru: 'Мир полон мелочей, созданных будто специально для хорошего настроения.', en: 'The world is full of small details made for bright moods.' },
  { ru: 'Если хочется посмеяться над смешной ерундой — смейся смело!', en: 'Whenever something silly is funny, laugh freely!' },
  { ru: 'Пусть зима дарит ощущение сказки, а не холода.', en: 'May winter feel like a fairy tale rather than the cold.' },
  { ru: 'Ты гораздо сильнее и светлее, чем иногда думаешь.', en: 'You are much brighter and stronger than you sometimes realize.' },
  { ru: 'Открой книгу на случайной странице — возможно, там ждёт знак.', en: 'Open any book at random — maybe a little smile awaits.' },
  { ru: 'Выпей стакан воды и улыбнись своему отражению.', en: 'Take a sip of water and offer yourself a quiet smile.' },
  { ru: 'Загадай одну маленькую радость на ближайшие выходные.', en: 'Wish for one little treat for the upcoming weekend.' },
  { ru: 'Пусть рядом будут голоса, которые приносят покой.', en: 'May voices that bring peace stay close by.' },
  { ru: 'Огоньки гирлянды работают круглый год — не только в декабре.', en: 'Fairy lights work wonders all year, not just in December.' },
  { ru: 'Пусть сегодня время идёт приятно и неторопливо.', en: 'May time flow gently and pleasantly today.' },
  { ru: 'Остался всего шаг до волшебного праздника и новых историй.', en: 'Just one step remains until the holiday and fresh stories.' },
  { ru: 'С Новым годом, Алиса! Пусть 2027-й будет к тебе удивительно добр.', en: 'Happy New Year, Alisa! May 2027 be wonderfully kind to you.' },
];

export const SECRET_FRIEND_LETTER = {
  title: {
    ru: 'Письмо, которое я хотел тебе оставить...',
    en: 'A Letter I Wanted to Leave for You...',
  },
  body: {
    ru: `Алиса,

Знаешь, иногда хочется просто подарить человеку немного хорошего настроения, ничего не ожидая взамен.

Именно поэтому я решил создать для тебя этот маленький мир.

Я знаю, что последние дни оказались не совсем такими, какими хотелось бы их видеть. Но я искренне надеюсь, что впереди тебя ждёт много замечательных моментов.

Хочу пожелать тебе не только счастливого Нового года, но и множества прекрасных дней после него.

Пусть у тебя будет больше поводов смеяться, больше интересных приключений, больше приятных встреч и больше моментов, когда ты чувствуешь себя по-настоящему счастливой.

Спасибо за то, что ты есть в моей жизни.

Я рад, что мы познакомились и что могу назвать тебя своим хорошим другом.

Береги себя, Алиса, и никогда не забывай, сколько прекрасного ещё впереди.

С Новым годом!

От твоего друга.`,
    en: `Alisa,

You know, sometimes you simply want to give someone a little good mood, expecting nothing in return.

That is exactly why I decided to create this little world for you.

I know these past days have not been quite what anyone would have wished for. Still, I sincerely hope many wonderful moments lie ahead of you.

I want to wish you not only a happy New Year, but countless lovely days after it as well.

May you have more reasons to laugh, more interesting adventures, more pleasant meetings, and more moments when you feel genuinely happy.

Thank you for being in my life.

I am glad we met and that I can call you my good friend.

Take care of yourself, Alisa, and never forget how much beauty is still ahead.

Happy New Year!

From your friend.`,
  },
};

export const FINAL_SECRET_LOCATION = {
  title: {
    ru: 'Место, которого нет на карте',
    en: 'The Place Not on Any Map',
  },
  body: {
    ru: `Алиса, ты добралась до самого секретного уголка этого мира.

Я надеюсь, тебе понравилось это маленькое путешествие.

Здесь ты нашла истории, подарки, звёзды, музыку и множество маленьких чудес.

Но знаешь, что самое интересное?

Этот мир заканчивается здесь, а твоя настоящая история продолжается.

Впереди ещё столько неизведанного, столько красивых мест, новых впечатлений и счастливых моментов.

Пусть 2027 год станет одной из тех глав твоей жизни, которые однажды захочется перечитать с улыбкой.

С Новым годом, Алиса!`,
    en: `Alisa, you have reached the most secret corner of this world.

I hope you enjoyed this little journey.

Here you found stories, gifts, stars, music, and many small wonders.

And do you know the most interesting part?

This world ends here, while your real story continues.

So much remains unexplored ahead—so many beautiful places, fresh impressions, and happy moments.

May 2027 become one of those chapters in your life that you will one day want to reread with a smile.

Happy New Year, Alisa!`,
  },
};
