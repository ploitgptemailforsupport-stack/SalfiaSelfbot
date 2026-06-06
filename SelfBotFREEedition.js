const { Client } = require('discord.js-selfbot-v13');
const client = new Client();


const c = {
  reset: (t) => `\x1b[0m${t}\x1b[0m`,

  // normal colors
  black: (t) => `\x1b[30m${t}\x1b[0m`,
  red: (t) => `\x1b[31m${t}\x1b[0m`,
  green: (t) => `\x1b[32m${t}\x1b[0m`,
  yellow: (t) => `\x1b[33m${t}\x1b[0m`,
  blue: (t) => `\x1b[34m${t}\x1b[0m`,
  magenta: (t) => `\x1b[35m${t}\x1b[0m`,
  cyan: (t) => `\x1b[36m${t}\x1b[0m`,
  white: (t) => `\x1b[37m${t}\x1b[0m`,

  // bright colors
  gray: (t) => `\x1b[90m${t}\x1b[0m`,
  brightRed: (t) => `\x1b[91m${t}\x1b[0m`,
  brightGreen: (t) => `\x1b[92m${t}\x1b[0m`,
  brightYellow: (t) => `\x1b[93m${t}\x1b[0m`,
  brightBlue: (t) => `\x1b[94m${t}\x1b[0m`,
  brightMagenta: (t) => `\x1b[95m${t}\x1b[0m`,
  brightCyan: (t) => `\x1b[96m${t}\x1b[0m`,
  brightWhite: (t) => `\x1b[97m${t}\x1b[0m`,

  // styles
  bold: (t) => `\x1b[1m${t}\x1b[0m`,
  dim: (t) => `\x1b[2m${t}\x1b[0m`,
  italic: (t) => `\x1b[3m${t}\x1b[0m`,
  underline: (t) => `\x1b[4m${t}\x1b[0m`,
};

const TOKEN = "YOUR_TOKEN_HERE";   // ← Put your real user token
const PREFIX = "YOUR_PREFIX_HERE"; // ← Put your desired prefix
const AUTHORIZED_ID = "YOUR_AUTHORIZED_ID_HERE"; // Your ID
const TERROR_MESSAGES = [
    'FUCK YOU',
    'MONKEY',
    'ASSHOLE',
    'WHO GAVE YOU PERMISSION TO SPEAK?',
    'NIGGA ASSHOLE',
    'KEEP CRYING YOUR PINGS OUT',
    'WHAT A CRYBABY',
    'HAHAHA WTF YOU DOIN, YOU CRYING? LOLL',
    'I THINK YOU WERE WARNED MOTHERFUCKER',
    'SUCK MY CUM',
    'NO GIRL WANTS YOUR 1.5CM DICK',
    'BITCH',
    'STUPID FUCKING DOG',
    'KILL YOURSELF RETARD',
    'YOURE A WORTHLESS CUNT',
    'SHUT THE FUCK UP WHORE',
    'YOUR MOM SUCKS DICK FOR ROBUX',
    'PATHETIC LITTLE FAGGOT',
    'HOPE YOU GET CANCER',
    'GET RAPED IN THE ASS',
    'DUMBASS NIGGER',
    'LICK MY ASSHOLE',
    'YOURE SO FUCKING TRASH LMAO',
    'GO DIE IN REAL LIFE',
    'YOUR FAMILY IS ASHAMED OF YOU',
    'YOU DESERVE TO BE BULLIED',
    'MENTALLY ILL FREAK',
    'TOXIC WASTE HUMAN',
    'I HOPE YOUR DOG DIES',
    'YOURE THE REASON YOUR DAD LEFT',
    'UNLOVABLE PIECE OF SHIT',
    'YOUR LIFE IS A JOKE',
    'NO ONE LOVES YOU',
    'GO HANG YOURSELF',
    'YOU SHOULDVE BEEN ABORTED',
    'DISGUSTING HUMAN GARBAGE',
    'YOUR EXISTENCE IS A MISTAKE',
    'KILL YOURSELF ALREADY',
    'YOURE A WASTE OF OXYGEN',
    'NOBODY WOULD MISS YOU',
    'PATHETIC VIRGIN LOSER',
    'YOUR MOM REGRETS BIRTHING YOU',
    'GO CRY IN A CORNER FAGGOT',
    'I HOPE YOU GET BEATEN IRL',
    'YOURE A DISAPPOINTMENT TO HUMANITY',
    'STUPID FUCKING AUTIST',
    'YOUR BLOODLINE ENDS WITH YOU',
    'DIE SLOWLY YOU WORTHLESS CUNT',
    'BLACK ASSHOLE WITH SHIT ON THE FACE',
    'NO WONDER WHY YOUR MOM LEFT YOUR DAD',
    'MAN YOUR ASS CANT EVEN FIT A 5CM DICK',
    'IF YOUR A GIRL GO MAKE YOUR MOM SAD ON ONLYFANS',
    'IF YOUR A BOY YOU TOOK ALL RIGHTS FROM WOMAN',
    'IF YOU WOULD DIE NOT EVEN GOD WOULD WANT YOU',
    'YOUR THE REASON WE ARE DYING OF HUNGER',
    'YOUR SO FAT YOU CANT FIT THROUGH A DOOR',
    'WHY YOU STOPPED POSTING ON PORNHUB',
    'YOUR THE REASON WE DONT HAVE TRASH',
    'YOU SWEAR ON GOD BUT YOUR AN ATHEIST',
    'SHAME ON YOU THAT YOU CANT FUCK',
    'FUCK YOUR MOUTH',
    '5 ON 1 BIG TRASHBAG',
    'YOURE A WALKING STD',
    'YOUR DICK IS SMALLER THAN MY PINKY',
    'GO CRY TO YOUR DEAD GRANDMA',
    'YOUR FACE MAKES ME WANNA VOMIT',
    'I HOPE YOU GET HIT BY A BUS',
    'YOURE THE DEFINITION OF FAILURE',
    'YOUR LIFE IS WORTHLESS',
    'GO DRINK BLEACH',
    'YOURE A HUMAN GARBAGE BAG',
    'YOUR BRAIN IS SMALLER THAN YOUR DICK',
    'I HOPE YOUR FAMILY DIES',
    'YOURE A WORTHLESS PARASITE',
    'DIE IN A FIRE',
    'YOUR BLOOD IS TOXIC',
    'YOURE THE UGLIEST THING ALIVE',
    'GO JUMP OFF A BRIDGE',
    'YOUR MOTHER IS A WHORE',
    'YOUR FATHER IS A LOSER',
    'YOURE A GENETIC FAILURE',
    'I HOPE YOU GET AIDS',
    'YOURE A WALKING ABORTION',
    'FUCK YOUR ENTIRE BLOODLINE',
    'YOURE A WASTE OF SPERM',
    'GO CHOKE ON A DICK',
    'YOUR LIFE IS A JOKE',
    'NOBODY WILL REMEMBER YOU',
    'YOURE A HUMAN ERROR',
    'I HOPE YOU GET CANCER AND DIE SLOWLY',
    'YOURE THE REASON GOD DOESNT EXIST',
    'YOUR FACE MAKES BABIES CRY',
    'GO EAT SHIT AND DIE',
    'YOURE A DISAPPOINTMENT TO EVERYONE',
    'YOUR SOUL IS BLACK',
    'I HOPE YOU ROT IN HELL',
    'YOURE A WORTHLESS COCKROACH',
    'DIE YOU PATHETIC BITCH',
    'YOUR EXISTENCE IS A CURSE',
    'GO FUCK YOURSELF',
    'YOURE A HUMAN DISASTER',
    'I HOPE YOU GET STABBED',
    'YOUR BRAIN IS FUCKED',
    'YOURE A WALKING STD',
    'KILL YOURSELF YOU DISGUSTING PIG',
    'YOUR LIFE HAS NO VALUE',
    'YOURE THE REASON PEOPLE HATE LIFE',
    'GO DRINK POISON',
    'YOURE A WORTHLESS SLUT',
    'YOUR FAMILY WISHES YOU WERE DEAD',
    'I HOPE YOU GET BEATEN TO DEATH',
    'YOURE A HUMAN TRASH CAN',
    'DIE ALONE YOU LONELY BITCH',
    'YOUR BLOODLINE SHOULD END',
    'YOURE A GENETIC MISTAKE',
    'GO JUMP IN FRONT OF A TRAIN',
    'YOUR LIFE IS MEANINGLESS',
    'YOURE A WORTHLESS PARASITE',
    'I HOPE YOU SUFFER',
    'YOURE A DISGUSTING CREATURE',
    'GO DIE IN PAIN',
    'YOUR EXISTENCE IS A BURDEN',
    'YOURE A HUMAN CANCER',
    'KILL YOURSELF ALREADY YOU CUNT',
    'YOURE A WORTHLESS PIECE OF SHIT',
    'YOUR LIFE IS A MISTAKE',
    'YOU SHOULD HAVE NEVER BEEN BORN',
    'YOURE A WALKING JOKE',
    'I HOPE YOU GET RAPED BY 10 NIGGAS',
    'YOUR DAD PROBABLY REGRETS FUCKING YOUR MOM',
    'YOURE THE REASON ABORTION SHOULD BE MANDATORY',
    'GO DRINK BLEACH AND DIE',
    'YOUR EXISTENCE IS A CURSE ON HUMANITY',
    'YOURE SO UGLY EVEN YOUR MIRROR CRACKS',
    'I HOPE YOU GET HIT BY A TRUCK',
    'YOUR BLOODLINE IS CURSED',
    'YOURE A DISGUSTING PARASITE',
    'GO KILL YOURSELF YOU WORTHLESS CUNT',
    'YOUR LIFE HAS ZERO VALUE',
    'YOURE THE REASON PEOPLE COMMIT SUICIDE',
    'I HOPE YOU DIE PAINFULLY',
    'YOUR MOM WISHES SHE ABORTED YOU',
    'YOURE A HUMAN ERROR',
    'GO FUCKING DIE ALREADY',
    'YOUR FACE MAKES ME SICK',
    'YOURE A WORTHLESS HUMAN BEING',
    'I HOPE YOU GET CANCER',
    'YOUR ENTIRE FAMILY IS DISAPPOINTED IN YOU',
    'YOURE A GENETIC FAILURE',
    'GO JUMP OFF A CLIFF',
    'YOUR LIFE IS WORTHLESS',
    'YOURE THE REASON GOD LEFT',
    'DIE YOU PATHETIC BITCH',
    'YOUR EXISTENCE IS A MISTAKE',
    'I HOPE YOU ROT IN HELL',
    'YOURE A WALKING DISASTER',
    'GO DRINK POISON YOU CUNT',
    'YOUR BLOODLINE SHOULD BE ERASED',
    'YOURE A HUMAN CANCER',
    'KILL YOURSELF ALREADY YOU CUNT',
    'YOURE A WORTHLESS PIECE OF SHIT',
    'NO WONDER WHY YOUR MOM CUT HER OWN EYEBALLS',
    'YOUR A PIECE OF GARBAGE',
    'EXPIRED ASS',
    'SHIT THAT NO ONE WANTS',
    'GET RAPED IN THE MOUTH',
'GET SHIT IN YOUR MOUTH',
'MINIASS',
'NORMAL PEOPLE HAS 2-3 HOLES, YOU HAVE 5',
'NORMAL PEOPLE CAN HANDLE 2 AT A TIME BUT YOU CAN HANDLE 5',
'PORNHUB IS YOUR HOME',
'ONLYFANS IS YOUR JOB',
'PEOPLE BE PAYING 50$ ON ONLYFANS TO SEE YOU LEAVE THE ROOM EARLY BECAUSE YOU CANT HANDLE 1',
'NO WONDER WHY YOUR DAD LEFT YOU FOR LOSING YOUR SCHOLARSHIP',
        " STFU JIT DONT CARE",
        " NOT ON MY LVL",
        " STOP DYING HOE",
        " UR MY BITCH",
        " YOU ARE SO ASS LOO",
        " SHUT THE FUCK UP SON",
        " DONT DIE TO ME",
        " UR ARE DOGSHIT",
        " LMFAO PUSSY BOY",
        " UR MY BITCH CUCK",
        " UR MY BITCH",
        " INDIAN ASS JIT",
        " I AINT STOPPING SON",
        " UR MY SON CUCK",
        " TRY EXTRACTING MY FIST FROM UR RIBCAGE",
        " PUSSY DYKE LOSER",
        " DON'T DIE PEDO",
        " SIT THE FUCK DOWN",
        " YOU ARE GETTING HOED LMFAO",
        "UGLY AS TRASH",
        " FOLD DEMON JR",
        " SLOW CUCK",
        ' WHAT BITCH CRY SOME MORE',
            ' GET A LOAD OF THIS SHITTY PACKING LOSER',
            ' YOU THOUGHT 1+1 WAS 5 BITCH',
            ' FUCKING COMMUNITY REJECT LO',
            ' YOU CANT STEP FOR SHIT SON',
            ' SHUT THE FUCK UP CORNBALL SKID PEDO',
            ' YO LOSER DIDNT I BITCH YOU ALREADY? YOURE GARBAGE WTF ',
            ' LOOOOOOOOOOOOOOOOOOOL',
            ' CTRL V DEMON LOLO',
            ' YOU ARE SO DOG SHIT HOW CAN YOU BE THIS ASS WEAK LOSER',
            ' SHUT THE FUCK UP CUCK AND FIGHT BACK',
            ' TRASH ASS IMBECILE THINKS HE CAN COMPETE AGAINST ME LOLLL WEAKLING',
            ' LITTLE DISCORD MOD YOUR DOG SHIT LOL YOU GETTING TIRED ALREADY? WEAK FUCK',
            ' YOU ARE GETTING FLAMED RIGHT NOW FOCUS UP LOSER ASS FEMBOY',
            ' HAHAHAHAHAHAHAHAAH GGS YOU FOLDED WEAK ASS LOSER',
            ' SHUT THE FUCK UP BUM ASS BOY ILL RIP YOUR VEINS IN HALF',
            ' QUIT CRYING BITCH I OWN U',
            ' YOU ARE MY FUCKING SON LAME ASS BOY SHUT THE FUCK UP',
            ' YO DADDY MISSING HIS LEFT TESTICLE LOLO BUMASS BOY',
            ' ITS TIME FOR SCHOOL SON',
            ' YO DOG FECES SNIFFER YOUR A LOSER',
            ' BELT IS COMING ANYTIME SOON NOW',
            ' ZIP THAT FUCKING MOUTH RIGHT NOW SON',
            ' FRAIL WEAK CUCK TRYNA STEP TO A ME LO',
            ' UR EASY TO BEAT THE SHIT OUT OF LOL',
            ' I DIDNT LET YOU SPEAK YET BITCH',
            ' ILL BREAK UR SPINE TF LOLO',
            ' VIRGIN INCEL PEON CUCK DIED LMAOOO',
        " LMFAO YOU ARE GETTING BITCHED SON",
' SHUT THE FUCK UP BITCH',
' UR EASY TO BEAT THE SHIT OUT OF LOL',
' UR SHIT LMAO IM CLOWNING U',
' SLOW FUCK I WIN LMFAOOO',
' BITCH IS SLOW AS FUCK',
' UR ASS',
' SIT THE FUCK DOWN RЕTARD ',
' UR A GAY FAGGОT LMAO',
' U SUCK LOOOO',
' GO FASTER BITCH',
' YOU ARE PUNCHING BAG LMFAO',
' UR A FUCK TOY',
' U WONT DO SHIT',
' STUPID FUCK',
' I DIDNT LET YOU SPEAK YET BITCH',
' UR A FUCKING LOSER',
' UR MY FUCKING SON LOL',
' UR A LITTLE FAGGOT SO FUCKING ASS MY BITCH FAGGOT SLOW ASS BITCH HAHA',
' U CANT OUTLAST ME',
' I WIN U FUCKING RETARD LFMAO UR NOT DOING SHIT',
' U CANT FUCKING PRESSURE',
'  I RUN YOU LOMAAOSODKDJDJ',
'  I HOED YO BITCH ASS LOL',
' MY BITCH UR FUCKIGN RETARDED', 
' KNEEL SON',
' STFU CUCK ASS BITCH',
' WAIT WHO ARE U AGAIN ?',
' HAIRLESS FUCKING DOG INFURIATED GARBAGE UR ASS AS FUCK NAH',
' TRASH BITCH UR UGLY AS FUCK ZOOPHILE INSECURE PREDATOR',
' SHUT THE FUCK UP',
' LOLOL ',
' OUTLAST ME I WONT STOP ',
' SHIT TURD',
' DONT DIE TO ME BITCH',
' HOLY SHIT YOU ARE DOGSHIT', 
' UR A CYBERBULLY VICTIM',
' IM BULLYING YOU RN',
' DONT RUN TO A CLIENT BUDDY',
' WYA? ION SEE U',
' GET DOWN FUCK BITCH',
' HOW TF CAN ANYONE BE THIS SLOW BRO?',
' YOU ARE WEAK AS SHIT',
' KEEP TF UP BITCH',
' UR A RETARD PREDATOR PEDO LMFAO',
' ROSE TOY',
' SUP SEX DOLL',
' PLATYPUS FUCKER',
' WSG BULLDOZER BELLY',
' QUIT BREATHING BITCH',
' HOW DO YOU FEEL IF I MURKED YOU',
' MY FOOT IS ON UR HEAD LMAOOAL',
' YO I WILL BREAK YOUR HEAD DOWN',
' DEADASS UR MY SON UNIMPORTANT DORK',
' SLOW GARBAGE TRASH BITCH UR UGLY AS FUCK',
' WRISTSLITTER',
'CUT FOR ME ',
'CUCK',
'FAG BAG',
'DIE TO ME LOL', 
'U CANT FUCKING MANUAL', 
'KYS LO',
'GARBAGE ASS TRASHCAN PARANOID ZOOPHILE',
'UR WASTE OF MY TIME SON',
'UR A CORNBALL, U CAN STOP TEXTING',
'LOW TIER TRASH',
'STUPID ASS BITCH VANISHED YOU PEDO',
        "DOG SHIT WHORE INCOMPETENT PREDATOR ZOOPHILE DOG SHIT RETARD"
];

const FUCK_GIFS = [
    "https://tenor.com/view/fuck-you-middle-finger-gif-12640869",
    "https://tenor.com/view/fuck-you-gif-13911966",
    "https://tenor.com/view/middle-finger-fuck-you-gif-4786528"
];

const RACIST_MESSAGES = [
    "NIGGER",
    "I DONT THINK YOU STAYED AT THE BEACH, NIGGER",
    "BLACK ASS, NIGGER",
    "NO FUCKING STORE WANTS YOU IN, NIGGER",
    "EVERYONE THINKS YOUR A THEIF, NIGGER",
    'EVERYONE THINGS YOUR A CHILD RAPER, NIGGER',
'EVERYONE KNOWS YOUR A FUCKING ASSHOLE, NIGGER',
'YOUR ASS SO BLACK EVEN THE SUN AVOIDS IT, NIGGER',
'YOUR SO BLACK EVEN THE MOON IS TRYING TO MAKE YOU WHITER, NIGGER',
'YOUR MOM LEFT YOU FOR YOUR APPEARANCE, NIGGER'

];

const EMOJI_MAP = {
    "skull": "💀",
    "fire": "🔥",
    "middlefinger": "🖕",
    "fuck": "🖕",
    "heart": "❤️",
    "laugh": "😂",
    "cry": "😭",
    "angry": "😡",
    "thumbsup": "👍",
    "thumbsdown": "👎",
    "ok": "👌",
    "smile": "😊",
    "rage": "😠",
    "100": "💯",
    "clown": "🤡",
    "poop": "💩",
    "eyes": "👀",
    "knife": "🔪",
    "gun": "🔫",
    "coffin": "⚰️",
    "ghost": "👻",
    "wave": "👋",
    "pray": "🙏",
    "clap": "👏",
    "muscle": "💪",
    "brain": "🧠",
    "bomb": "💣",
    "knife": "🗡️",
    "cross": "❌",
    "check": "✅",
    "warning": "⚠️",
    "radioactive": "☢️",
    "biohazard": "☣️",
    "swords": "⚔️",
    "shield": "🛡️",
    "chains": "⛓️",
    "key": "🔑",
    "lock": "🔒",
    "unlock": "🔓",
    "bell": "🔔",
    "mute": "🔇",
    "speaker": "🔈",
    "loud": "🔊",
    "mega": "📢",
    "alarm": "🚨",
    "siren": "🚨",
    "police": "🚓",
    "ambulance": "🚑",
    "firetruck": "🚒",
    "rocket": "🚀",
    "ufo": "🛸",
    "alien": "👽",
    "robot": "🤖",
    "devil": "👿",
    "angel": "😇",
    "imp": "👿",
    "demon": "👹",
    "ogre": "👺",
    "joker": "🃏",
    "spades": "♠️",
    "hearts": "♥️",
    "diamonds": "♦️",
    "clubs": "♣️",
    "dice": "🎲",
    "slot": "🎰",
    "trophy": "🏆",
    "medal": "🏅",
    "crown": "👑",
    "money": "💰",
    "dollar": "💵",
    "euro": "💶",
    "pound": "💷",
    "yen": "💴",
    "credit": "💳",
    "gem": "💎",
    "diamond": "💠",
    "star": "⭐",
    "glowstar": "🌟",
    "comet": "☄️",
    "sun": "☀️",
    "moon": "🌙",
    "cloud": "☁️",
    "rain": "🌧️",
    "snow": "❄️",
    "fire": "🔥",
    "volcano": "🌋",
    "tornado": "🌪️",
    "tsunami": "🌊",
    "earth": "🌍",
    "globe": "🌐"
};

const BRAINROT_MESSAGES = [
    "Strawberelli Flamingelli",
    "Trippi Trapoppi",
    "Tim Cheese",
    "Strawberry elephant",
    "Meowl",
    "Noobini Pizzanini",
    "Boneca Ambalabu",

    "Tung Tung Sahur",
    "Brr Brr Patapim",
    "Lirili Larila",
    "Bombardiro Crocodilo",
    "Tralalero Tralala",
    "Glorbo Fruttodrillo",
    "Zibidi Zabadu",
    "Garamaramanini",
    "Snailini Brainrotini",
    "Chippu Chippu Banana",
    "Skibidi Rizzlord",
    "Fluffi Muffini",
    "Pizzaroni Tornadino",
    "Capuccino Assassino",
    "Bananini Goofini",
    "Sharkini Dancini",
    "Gorillini Spaghetti",
    "Mango Loco Loco",
    "Croissantini Bomberini",
    "Bing Bong Brainrot",
    "Toiletus Maximus",
    "Sigma Crocodilo",
    "Ratatata Boomini",
    "Gloop Gloop Spaghetti",
    "Womp Womp Wizard",
    "Silly Billy Braincell",
    "Bubblini Popcornini",
    "Ding Ding Dummo",
    "Chimichanga Tornado",
    "Noobini Galaxy Brain",
    "Floppa Rizz Explosion",
    "Skibidini Overload",
    "Meow Meow Chaos",
    "Banana Split Dimension",
    "Ligma Lemonini (💀)",
    "Giga Chad Crocodile",
    "Ultra Instinct Pizzini",
    "Brainrot Supreme Deluxe",
    "Explosioni Memini",
    "Pasta Overload Entity",
    "Glitchy Goblin Mode",
    "Cheesini Maximus",
    "Void Banana King",
    "Chaos Chimera Brainrot",
    "Spaghetti Worm Lord",
    "Rizzpocalypse Now"
];

const BLAZE_MESSAGES = [
    "UR A COMMUNITY REJECT SON",
    "UR GARBAGE PEDO",
    "UR A COMMUNITY REJECT SON",
    "UR GARBAGE PEDO",
    "UR A COMMUNITY REJECT SON",
    "UR GARBAGE PEDO",
    "UR A COMMUNITY REJECT SON",
    "UR GARBAGE PEDO",
    "UR A GARBAGE REJECTED SON"
]

const GLAZE_MESSAGES = [
    "OMG MARRY ME 💖",
    "YOUR THE BEST THING IN THE WORLD 💖",
    "I LOVE YOU SO MUCH 💖",
    "I WANNA MARRY YOU 💖",
    "I CANT LIVE WITHOUT YOU 💖",
    "NO WAY WE MET 💖",
    "I THINK ABOUT YOU ALL THE TIME 💖",
    "I WANNA BE WITH YOU FOREVER 💖",
    "I LOVE YOU MORE THAN ANYTHING 💖",
    "YOU COMPLETE ME 💖",
    "YOU MAKE MY HEART BEAT FASTER 💖",
    "YOU MAKE MY HEART SWEETER 💖",
    "YOUR THE SWEETEST THING I EVER SEEN 💖",
    "YOUR LITERALLY PERFECT 💖",
    "HOW ARE YOU THIS AMAZING 💖",
    "YOUR MY FAVORITE PERSON EVER 💖",
    "I WOULD WRITE A BOOK ABOUT YOU 💖",
    "YOUR SO COOL ITS UNFAIR 💖",
    "EVERYONE SHOULD BE JEALOUS OF YOU 💖",
    "YOUR VOICE IS PEAK 💖",
    "YOUR EXISTENCE IS A BLESSING 💖",
    "I WOULD LISTEN TO YOU FOR HOURS 💖",
    "YOUR THE MAIN CHARACTER 💖",
    "YOUR ACTUALLY GOATED 💖",
    "YOUR TOO GOOD FOR THIS WORLD 💖",
    "I WOULD DEFEND YOU WITH MY LIFE 💖",
    "YOUR THE REASON I WAKE UP 💖",
    "I CAN'T STOP THINKING ABOUT YOU 💖",
    "YOUR A LIVING LEGEND 💖",
    "YOU NEVER MISS 💖",
    "YOUR A MASTERPIECE 💖",
    "I ASPIRE TO BE LIKE YOU 💖",
    "YOUR MY KING 👑💖",
    "YOUR MY GOAT 🐐💖",
    "I WOULD FOLLOW YOUR ADVICE FOREVER 💖",
    "YOUR A 10/10 AND EVERYONE KNOWS IT 💖",
    "YOUR THE SMARTEST PERSON I KNOW 💖",
    "YOUR ACTUALLY BUILT DIFFERENT 💖",
    "YOUR A GIFT TO HUMANITY 💖",
    "I'D CLAP IF YOU BREATHED 💖",
    "YOUR AURA IS INSANE 💖",
    "YOU MAKE EVERYONE ELSE LOOK BAD 💖",
    "I'M YOUR BIGGEST FAN 💖",
    "YOUR JUST BETTER 💖",
    "I WISH I COULD BE AS COOL AS YOU 💖",
    "YOUR PRESENCE IMPROVES THE ROOM 💖",
    "YOUR THE DEFINITION OF PEAK 💖",
    "I DON'T THINK PERFECTION EXISTS EXCEPT FOR YOU 💖",
    "EVERY DAY IS BETTER WHEN YOU'RE HERE 💖",
    "YOU DESERVE YOUR OWN HOLIDAY 💖"
];

client.on('ready', () => {
    console.log(c.green("[+] Selfbot Logged In As: ${client.user.tag}"));
    console.log(c.green("[+] Prefix: $ | Auto-delete enabled"));
    console.log(c.green("[+] Selfbot Salfia Has Loaded."));
    console.log(c.green("[+] Go fuck people dms nigger"));
});

client.on('messageCreate', async message => {
    if (message.author.id !== client.user.id) return;
    if (!message.content.startsWith(PREFIX)) return;

    // Delete the command message
    try {
        await message.delete();
    } catch (e) {}

    const args = message.content.slice(PREFIX.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    // ==================== COMMANDS ====================

    if (command === 'help') {
        message.channel.send("```ansi\n\x1b[1;38;5;93mNeon Futuristic Command Panel (Stole From CONQ HelpText)\x1b[0m\n\x1b[38;5;51m$terror | @user | [amount]\x1b[0m\n\x1b[38;5;51m$blaze | @user | [amount]\x1b[0m\n\x1b[38;5;51m$fuck | @user (doesnt really work)\x1b[0m\n\x1b[38;5;51m$dmbomb\x1b[0m\n\x1b[38;5;51m$rnmgc | [id] | [name]\x1b[0m\n\x1b[38;5;51m$unfriend | @user\x1b[0m\n\x1b[38;5;51m$status [online/dnd/invisible/idle]\x1b[0m\n\x1b[38;5;51m$stopterror\x1b[0m\n\x1b[38;5;51m$autoreact [@user] | [:emoji:]\x1b[0m\n\x1b[38;5;51m$stopautoreact\x1b[0m\n\x1b[38;5;51m$racist | @user | [amount]\x1b[0m\n\x1b[38;5;51m$brainrot | @user | [amount]\x1b[0m\n\x1b[38;5;51m$blaze | @user | [amount]\x1b[0m\n\x1b[38;5;51m$glaze | @user | [amount]\x1b[0m\n\n\x1b[1;38;5;93m⊬⍀⟒⋏ Self Bot\x1b[0m\n\x1b[38;5;51m$help (this msg)\x1b[0m\n```");
    }

       if (command === 'glaze') {
        const user = message.mentions.users.first();
        let amount = parseInt(args[1]) || 15;
        if (!user) return;

        for (let i = 0; i < amount; i++) {
            const msg = GLAZE_MESSAGES[Math.floor(Math.random() * GLAZE_MESSAGES.length)];
            await message.channel.send(`# ${msg} | <@${user.id}>`);
            await new Promise(r => setTimeout(r, 280));
        }
    }

    // TERROR
    if (command === 'terror') {
        const user = message.mentions.users.first();
        let amount = parseInt(args[1]) || 15;
        if (!user) return;

        for (let i = 0; i < amount; i++) {
            const msg = TERROR_MESSAGES[Math.floor(Math.random() * TERROR_MESSAGES.length)];
            await message.channel.send(`# <@${user.id}>\n# ${msg}\n\`\`\`${i+1}\`\`\``);
            await new Promise(r => setTimeout(r, 280));
        }
    }

    if (command === 'brainrot') {
        const user = message.mentions.users.first();
        let amount = parseInt(args[1]) || 15;
        if (!user) return;

        for (let i = 0; i < amount; i++) {
            const msg = BRAINROT_MESSAGES[Math.floor(Math.random() * BRAINROT_MESSAGES.length)];
            await message.channel.send(`# <@${user.id}>\n# ${msg}\n\`\`\`${i+1}\`\`\``);
            await new Promise(r => setTimeout(r, 280));
        }
    }

    if (command === 'blaze') {
        const user = message.mentions.users.first();
        let amount = parseInt(args[1]) || 15;
        if (!user) return;

        for (let i = 0; i < amount; i++) {
            const msg = BLAZE_MESSAGES[Math.floor(Math.random() * BLAZE_MESSAGES.length)];
            await message.channel.send(`# <@${user.id}>\n# ${msg}\n\`\`\`${i+1}\`\`\``);
            await new Promise(r => setTimeout(r, 280));
        }
    }


// ==================== AUTOREACT ====================
    if (command === 'autoreact') {
        const user = message.mentions.users.first();
        let emojiText = args[1] ? args[1].toLowerCase() : null;

        if (!user || !emojiText) {
            return message.channel.send("Usage: $autoreact @user skull");
        }

        const emoji = EMOJI_MAP[emojiText] || emojiText;

        autoReactUser = user.id;
        autoReactEmoji = emoji;

        await message.channel.send(`✅ Auto reacting to <@${user.id}> with **${emoji}**`);
    }

    if (command === 'stopautoreact') {
        autoReactUser = null;
        autoReactEmoji = null;
        await message.channel.send("⛔ Auto react stopped.");
    }

    // RACIST
    if (command === 'racist') {
        const user = message.mentions.users.first();
        let amount = parseInt(args[1]) || 15;
        if (!user) return;
        for (let i = 0; i < amount; i++) {
            const msg = RACIST_MESSAGES[Math.floor(Math.random() * RACIST_MESSAGES.length)];
            await message.channel.send(`# <@${user.id}>\n# ${msg}\n\`\`\`${i+1}\`\`\`n ### Racist Template By tg9ze Main, hxhchc0938 alt`);
            await new Promise(r => setTimeout(r, 250));
        }
    }

    // FUCK
    if (command === 'fuck') {
        const user = message.mentions.users.first();
        if (!user) return;
        const gif = FUCK_GIFS[Math.floor(Math.random() * FUCK_GIFS.length)];
        await message.channel.send({ content: `<@${user.id}>`, embeds: [{ image: { url: gif } }] });
    }

    // RENAME GC
    if (command === 'rnmgc') {
        if (args[0]) {
            const id = args[0];
            const name = args.slice(1).join(" ") || "Renamed";
            try {
                const channel = await client.channels.fetch(id);
                await channel.setName(name);
            } catch (e) {}
        }
    }

    // RESET GC NAME
    if (command === 'dlrnmgc') {
        if (args[0]) {
            try {
                const channel = await client.channels.fetch(args[0]);
                await channel.setName(null);
            } catch (e) {}
        }
    }

    // UNFRIEND
    if (command === 'unfriend') {
        const user = message.mentions.users.first();
        if (user) {
            try {
                await client.users.unfriend(user.id);
            } catch (e) {}
        }
    }

    // DM BOMB
    if (command === 'dmbomb') {
        const dms = client.channels.cache.filter(c => c.type === 'DM');
        dms.forEach(async dm => {
            const user = dm.recipient;
            if (user) {
                for (let i = 0; i < 8; i++) {
                    const msg = TERROR_MESSAGES[Math.floor(Math.random() * TERROR_MESSAGES.length)];
                    await dm.send(`# <@${user.id}>\n# @everyone\n# ${msg}`);
                    await new Promise(r => setTimeout(r, 400));
                }
            }
        });
    }

    if (command === 'stopterror') {
        console.log(c.red("[-] Terror stopped."));
    }
});

client.login(TOKEN);