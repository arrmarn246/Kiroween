import type { CategoryId, Costume } from '../types'

export const CATEGORIES: { id: CategoryId; label: string; emoji: string }[] = [
  { id: 'spooky', label: 'Spooky', emoji: '💀' },
  { id: 'cute', label: 'Cute', emoji: '🎀' },
  { id: 'horror', label: 'Horror Movie', emoji: '🔪' },
  { id: 'anime', label: 'Anime', emoji: '⚔️' },
  { id: 'couples', label: 'Couples', emoji: '🖤' },
  { id: 'kids', label: 'Kids', emoji: '🎃' },
  { id: 'diy', label: 'Last-Minute DIY', emoji: '✂️' },
]

export const STARTERS = [
  'Scary but cheap',
  'Cute couple costume',
  'Easy vampire look',
]

const c = (
  id: string,
  name: string,
  vibe: string,
  pieces: string[],
  diyTip: string,
): Costume => ({ id, name, vibe, pieces, diyTip })

export const COSTUMES: Record<CategoryId, Costume[]> = {
  spooky: [
    c('sp-reaper', 'Midnight Reaper', 'Dark & Ominous',
      ['Black hooded robe', 'Skeleton gloves', 'Foam scythe', 'Pale face paint'],
      'Cut a black bedsheet into a hooded cloak and fray the hem with scissors for a tattered look.'),
    c('sp-vampire', 'Velvet Vampire', 'Gothic Elegance',
      ['Black high-collar cape', 'Blood-red lining', 'Fangs', 'Slicked hair'],
      'Line a thrift-store black cape with red fabric and use dark lipstick for a blood drip at the lip.'),
    c('sp-witch', 'Hexed Witch', 'Moody Mystic',
      ['Pointed hat', 'Layered black dress', 'Purple stockings', 'Broom or wand'],
      'Roll black poster board into a cone, tape it onto a cardboard brim and spray it matte black.'),
    c('sp-ghost', 'Haunted Bride', 'Eerie Romantic',
      ['Tattered white dress', 'Veil', 'Gray makeup', 'Dark under-eyes'],
      'Dab tea-stained water and a little black eyeshadow on a white dress to age it.'),
  ],
  cute: [
    c('cu-bee', 'Little Ghost Cafe', 'Sweet & Spooky',
      ['White oversized tee', 'Black felt eyes', 'Pastel bow', 'Sneakers'],
      'Cut two eye holes in a sheet, or glue black felt circles to a white tee. No sewing needed.'),
    c('cu-cat', 'Moonlit Black Cat', 'Cozy & Playful',
      ['Black hoodie', 'Cat ears headband', 'Pink nose paint', 'Tail'],
      'Stuff a black sock or tights leg with newspaper and safety-pin it behind you as a tail.'),
    c('cu-pumpkin', 'Pumpkin Patch Sprite', 'Cheery Autumn',
      ['Orange tutu or sweater', 'Green leaf crown', 'Brown tights', 'Freckle makeup'],
      'Stuff an orange sweater with a few balloons or pillows for a round pumpkin look.'),
    c('cu-bat', 'Baby Bat', 'Soft Gothic',
      ['Purple hoodie', 'Felt wings', 'Bat ear hat', 'Glitter cheeks'],
      'Cut wings from black felt and attach them to the sleeves with safety pins.'),
  ],
  horror: [
    c('ho-ghostface', 'Ghostface Night', 'Slasher Classic',
      ['Black robe', 'Ghostface mask', 'Prop phone', 'Rubber knife'],
      'Pair a thrift robe with a mask and a toy phone. Skip the real-looking knife for safety.'),
    c('ho-pennywise', 'Dancing Clown', 'Creepy Carnival',
      ['Ruffled collar', 'Silver-white suit', 'Red balloon', 'White face paint'],
      'Make the collar from a paper plate ring and white tissue ruffles. Add a single red balloon.'),
    c('ho-wednesday', 'Gothic Prodigy', 'Deadpan Dark',
      ['Black pinafore dress', 'White collar shirt', 'Braids', 'Pale makeup'],
      'Wear a black dress over a white collared shirt, then braid two tight pigtails.'),
    c('ho-freddy', 'Dream Stalker', 'Nightmare Fuel',
      ['Striped red-green sweater', 'Brown fedora', 'Claw glove', 'Scar makeup'],
      'Glue craft knives cut from cardboard and foil onto a garden glove for the claw.'),
  ],
  anime: [
    c('an-ninja', 'Shadow Shinobi', 'Stealthy Cool',
      ['Dark hoodie', 'Face wrap', 'Forehead band', 'Toy kunai'],
      'Wrap a black scarf over your face and cut a metal-look plate from cardboard and foil for the headband.'),
    c('an-witch', 'Delivery Witch', 'Wholesome Magic',
      ['Black dress', 'Red hair bow', 'Plush black cat', 'Broomstick'],
      'Use a cheap broom and tie a big red ribbon on your hair for an instant look.'),
    c('an-reaper', 'Soul Reaper Swordsman', 'Epic Battle',
      ['Black kimono robe', 'White sash', 'Foam sword', 'Spiky wig'],
      'Wrap a white sheet strip around a black robe for the sash and spray a cardboard sword silver.'),
    c('an-mage', 'Frost Mage', 'Cool & Powerful',
      ['Long white cloak', 'Silver wig', 'Blue sparkle makeup', 'Staff'],
      'Hot-glue clear beads to a dowel and spray it silver to make a magic staff.'),
  ],
  couples: [
    c('co-morticia', 'Gothic Power Couple', 'Dark Romance',
      ['Long black gown', 'Pinstripe suit', 'Pale makeup', 'Dark lipstick'],
      'Raid your formalwear. A black dress and a striped suit already read as a spooky pair.'),
    c('co-vamp', 'Vampire & Victim', 'Playful Drama',
      ['Cape and fangs', 'White nightgown', 'Neck "bite" marks', 'Candle prop'],
      'Draw two small red dots on the neck with eyeliner and lip gloss.'),
    c('co-pb', 'Ghost & Ghost Hunter', 'Funny & Spooky',
      ['White sheet', 'Khaki jumpsuit', 'Toy flashlight', 'Backpack gadget'],
      'Make a gadget backpack from a cardboard box painted gray with foil details.'),
    c('co-witch', 'Witch & Black Cat', 'Cute Duo',
      ['Witch hat and dress', 'Cat ears', 'Black outfit', 'Tail'],
      'Use matching purple accents like ribbons and glitter to pull the duo together.'),
  ],
  kids: [
    c('ki-dino', 'Friendly Ghost Hero', 'Giggly Spooky',
      ['White tee', 'Cape', 'Glow-in-the-dark stickers', 'Cozy shoes'],
      'Stick glow stickers on a plain white hoodie. Safe, simple and visible at night.'),
    c('ki-pumpkin', 'Pumpkin Pal', 'Warm & Silly',
      ['Orange sweatsuit', 'Green hat stem', 'Felt face', 'Sneakers'],
      'Use felt pieces and double-sided tape to make a face that can be changed.'),
    c('ki-wizard', 'Tiny Spell Caster', 'Magical Fun',
      ['Star-patterned robe', 'Wizard hat', 'Wand', 'Glitter dust'],
      'Cut yellow construction paper stars and glue them on a dark robe or blanket.'),
    c('ki-bat', 'Bat Squad Recruit', 'Brave & Cute',
      ['Black leggings', 'Bat wings', 'Mask', 'Cape'],
      'Make a mask from craft foam with an elastic string. It is comfortable and kid-safe.'),
  ],
  diy: [
    c('di-mummy', 'Toilet Paper Mummy', 'Fast & Funny',
      ['White or gray clothes', 'Toilet paper or gauze', 'Googly eyes', 'Tape'],
      'Wrap loosely with strips of gauze or cloth and tie them off. 10 minutes with no cost.'),
    c('di-ghost', 'Bedsheet Ghost 2.0', 'Classic Minimal',
      ['Old white sheet', 'Scissors', 'Black marker', 'Sunglasses'],
      'Cut eye holes while wearing it, then add sunglasses so it looks stylish.'),
    c('di-cat', 'Instant Black Cat', 'Zero Effort',
      ['Black outfit', 'Headband ears', 'Eyeliner whiskers', 'Tail'],
      'Make ears from black paper glued to any headband and draw whiskers with eyeliner.'),
    c('di-skeleton', 'Tape Skeleton', 'Glow Up',
      ['Black hoodie and pants', 'White tape or paint', 'Face paint'],
      'Use white masking tape to make ribs and bones on your dark clothes and shape them as you go.'),
  ],
}

/** Teen movie / rom-com / retro looks. Used by the local fallback, not shown as a pill. */
export const RETRO_MOVIES: Costume[] = [
  c('rm-kat', 'Kat Stratford: Riot Girl Rom-Com', "'90s Rebel Heroine",
    ['Band tee', 'Oversized cardigan or flannel', 'Black jeans', 'Combat boots', 'Messy low ponytail', 'Paperback book prop'],
    'Thrift a flannel and a band tee, then tuck a paperback into your back pocket as the prop.'),
  c('rm-bianca', 'Bianca Stratford: Homecoming Sweetheart', "'90s Girly Pop",
    ['Pastel baby tee', 'Plaid mini skirt', 'Butterfly clips', 'Strappy sandals', 'Glossy lip'],
    'Use a plaid skirt you already own and make butterfly clips from craft foam and hair clips.'),
  c('rm-patrick', 'Patrick Verona: Leather Jacket Heartthrob', "'90s Brooding Charmer",
    ['Black leather jacket', 'White tee', 'Dark jeans', 'Boots', 'Tousled hair', 'Acoustic guitar prop'],
    'A thrifted jacket and plain tee do the work. Cut a guitar from cardboard if you need a prop.'),
  c('rm-katpatrick', 'Kat & Patrick: Rom-Com Duo', "Teen Movie Couple",
    ['Flannel and band tee (Kat)', 'Leather jacket and white tee (Patrick)', 'Boots for both', 'Paperback and guitar props'],
    'Swap props at the party: one holds the paperback, the other holds a cardboard guitar.'),
  c('rm-regina', 'Regina George: Queen Bee', 'Teen Movie Royalty',
    ['Pink top', 'Plaid mini skirt', 'Burn Book prop', 'Sleek blowout', 'Glossy pink lip'],
    'Make the Burn Book from a pink notebook with magazine cutouts glued on the cover.'),
  c('rm-cher', 'Cher Horowitz: Plaid Power Set', "'90s Rich Girl Rom-Com",
    ['Yellow plaid blazer', 'Matching plaid mini skirt', 'Knee socks', 'Headband', 'Flip phone prop'],
    'Find yellow plaid at a thrift store, or tape a yellow-and-black plaid scarf into a vest.'),
  c('rm-prom', 'Retro Prom Queen', 'Teen Movie Glam',
    ['Thrifted pastel prom dress', 'Tiara', 'Corsage', '"Prom Queen" sash', 'Glitter eyeshadow'],
    'Cut a sash from satin ribbon, write the title in glitter glue, and pin it on.'),
  c('rm-varsity', 'Varsity Letterman Crush', "'80s-'90s Jock",
    ['Letterman jacket', 'White tee', 'Jeans', 'High-top sneakers', 'Sweatband'],
    'Borrow a jacket and iron on a felt letter. Add a foam football or pennant as a prop.'),
]

/** Exact anime / manga characters. Also added to the Anime category pool below. */
export const ANIME_EXACT: Costume[] = [
  c('an-kiki', "Kiki (Kiki's Delivery Service)", 'Cozy Witch Courier',
    ['Navy blue dress', 'Large red hair bow', 'Short dark hair or bob wig', 'Broomstick', 'Black cat plush (Jiji)', 'Delivery satchel'],
    'Pin a big red ribbon to a navy dress and tie a black plush cat to your bag. A craft-store broom works as the prop.'),
  c('an-kaonashi', 'No-Face / Kaonashi (Spirited Away)', 'Silent Spirit',
    ['Long black hooded robe or bedsheet', 'White oval mask with purple markings', 'Wide dark sleeves', 'Gold coin prop'],
    'Paint a paper plate white, add purple eye and mouth lines, attach elastic, and wear it over a black bedsheet.'),
  c('an-usagi', 'Usagi Tsukino / Sailor Moon (Sailor Moon)', 'Magical Girl Icon',
    ['White sailor top with blue collar', 'Red chest bow', 'Blue pleated skirt', 'Gold tiara with red gem', 'Blonde wig in odango buns with long pigtails', 'Red boots and white gloves'],
    'Make the odango buns by wrapping two sock buns onto a blonde wig, and cut the tiara from gold craft foam with a red sticker gem.'),
  c('an-tanjiro', 'Tanjiro Kamado (Demon Slayer)', 'Demon Slayer Corps',
    ['Black Corps uniform', 'Green-and-black checkered haori', 'Dark red-brown hair or wig', 'Red scar on forehead', 'Hanafuda earrings', 'Black foam katana'],
    'Draw a green and black checkerboard on cloth with markers or tape, drape it over black clothes, and paint the scar with red face paint.'),
  c('an-luffy', 'Monkey D. Luffy (One Piece)', 'Straw Hat Captain',
    ['Straw hat with red band', 'Red open vest', 'Blue shorts', 'Sandals', 'Short black hair', 'Small scar under left eye'],
    'Wrap a red ribbon around a cheap straw hat and draw the scar with eyeliner.'),
  c('an-chopper', 'Tony Tony Chopper (One Piece)', 'Reindeer Doctor',
    ['Pink hat with white cross', 'Reindeer antlers headband', 'Blue nose paint', 'Brown fluffy hoodie', 'Doctor satchel'],
    'Glue a white cross onto a pink beanie, cut antlers from brown felt or foam, and dab your nose blue.'),
  c('an-ichigo', 'Ichigo Kurosaki (Bleach)', 'Substitute Soul Reaper',
    ['Black shihakusho robe', 'Spiky orange wig', 'Giant cleaver-style sword (Zangetsu)', 'Black sash', 'Fierce scowl'],
    'Cut an oversized cleaver from cardboard, wrap the handle in white tape, and spray the blade silver and black.'),
  c('an-kaneki', 'Ken Kaneki (Tokyo Ghoul)', 'Ghoul Anguish',
    ['Black eyepatch mask', 'White or silver wig', 'Black shirt and ripped jeans', 'Red-and-black eye makeup (kakugan)', 'Chain accessory'],
    'Use a black eye patch plus red and black eyeshadow for the ghoul eye. Spray a cheap wig white or silver.'),
  c('an-juuzou', 'Juuzou Suzuya (Tokyo Ghoul:re)', 'Playful Ghoul Investigator',
    ['Pale or white wig', 'Dark investigator-style coat', 'Black stitch marks drawn at mouth and cheeks', 'Black eyeliner', 'Toy scythe prop'],
    'Draw stitch lines from the corners of your mouth with black eyeliner, then add small cross-stitches.'),
  c('an-deku', 'Izuku Midoriya / Deku (My Hero Academia)', 'Hero in Training',
    ['Green jumpsuit with white and red details', 'Red shoes', 'Messy green wig', 'Freckles', 'Mask-like lower face guard', 'White gloves'],
    'Start with a green hoodie and sweatpants, add white tape for the stripes, and dot freckles with brown eyeliner.'),
  c('an-mimikyu', 'Mimikyu (Pokémon)', 'Disguised Ghost Pokémon',
    ['Yellow hooded cloth or poncho', 'Hand-drawn Pikachu face on the hood', 'Two black stick arms', 'Ragged black tail'],
    'Draw a Pikachu face on yellow felt, cut a ragged hem, and add two black sticks. Hide your real arms inside the cloth.'),
  c('an-ash', 'Ash Ketchum (Pokémon)', 'Trainer Journey',
    ['Red-and-white Poké Ball cap', 'Blue jacket with white sleeves', 'Fingerless gloves', 'Pikachu plush on shoulder', 'Mini Poké Balls on belt', 'Zigzag cheek marks'],
    'Velcro a Pikachu plush to your shoulder and paint plastic balls red and white for Poké Balls.'),
  c('an-naruto', 'Naruto Uzumaki (Naruto)', 'Hidden Leaf Ninja',
    ['Orange jumpsuit with blue accents', 'Forehead protector headband', 'Spiky blond wig', 'Whisker marks on cheeks', 'Kunai pouch'],
    'Wear an orange tracksuit, cut a metal-look plate from foil and cardboard for the headband, and draw three whiskers per cheek.'),
  c('an-goku', 'Son Goku (Dragon Ball Z)', 'Super Saiyan Warrior',
    ['Orange gi with blue undershirt and sash', 'Spiky black wig or gold Super Saiyan wig', 'Blue wristbands and boots', 'Power Pole staff prop'],
    'Gel your hair up into spikes or spray a wig gold, then use a painted stick as the Power Pole.'),
  c('an-gojo', 'Satoru Gojo (Jujutsu Kaisen)', 'Overpowered Sorcerer',
    ['Black high-collar jacket and pants', 'White spiky wig', 'Black blindfold or dark sunglasses', 'Hand-sign pose'],
    'Wear all black with a high collar, and tie a black bandana over your eyes or wear dark sunglasses.'),
  c('an-anya', 'Anya Forger (Spy x Family)', 'Pint-Sized Telepath',
    ['Pink wig', 'Two small black hair horns', 'Dark school uniform with gold trim', 'Bag of peanuts', 'Mischievous smirk'],
    'Clip two small black felt cones to a pink wig and carry a bag of peanuts as the prop.'),
  c('an-totoro', 'Totoro (My Neighbor Totoro)', 'Gentle Forest Spirit',
    ['Gray hoodie or onesie', 'White belly patch with chevron marks', 'Pointed ears on hood', 'Leaf umbrella prop', 'Whisker face paint'],
    'Stick a white oval patch on a gray hoodie, add felt ears, and carry a big green leaf cut from foam as a prop.'),
  c('an-sakura', 'Sakura Kinomoto (Cardcaptor Sakura)', 'Card Mistress',
    ['Pink and white magical girl dress', 'Star wand with wings', 'Short light-brown wig', 'Cute hair clips', 'Card prop deck'],
    'Glue a foam star and paper wings onto a dowel and paint it pink for the wand.'),
]

/** Cartoons and animated series. */
export const CARTOONS: Costume[] = [
  c('ct-wednesday', 'Wednesday Addams (The Addams Family)', 'Deadpan Gothic',
    ['Black pinafore dress', 'White collared shirt', 'Two tight braids', 'Pale makeup with dark lips', 'Black tights and Mary Janes', 'Thing hand prop'],
    'Braid tightly, wear a black dress over a white shirt, and make Thing from a stuffed glove.'),
  c('ct-scooby', 'Mystery Inc.: Fred, Daphne, Velma & Shaggy (Scooby-Doo)', 'Saturday Morning Mystery',
    ['Fred: white shirt, blue pants, orange ascot', 'Daphne: purple dress, green scarf, orange hair', 'Velma: orange turtleneck, red skirt, glasses', 'Shaggy: green tee, brown pants', 'Scooby ears headband'],
    'Split roles with friends and use a scarf, a sweater and one prop each. Scooby can be a brown hoodie with felt ears.'),
  c('ct-ppg', 'Powerpuff Girls: Blossom, Bubbles & Buttercup', "'90s Cartoon Trio",
    ['Blossom: pink dress, red bow', 'Bubbles: blue dress, blonde pigtails', 'Buttercup: green dress, black bob', 'Black belts', 'Large painted eyes'],
    'Use solid color dresses with black ribbon belts and match hair accessories to each color.'),
  c('ct-aang', 'Aang (Avatar: The Last Airbender)', 'Airbender Monk',
    ['Orange and yellow robes', 'Blue arrow tattoos on head and hands', 'Bald or white swim cap', 'Glider staff', 'Bare feet or sandals'],
    'Draw blue arrows with face paint, wear a swim cap, and decorate a stick as the glider staff.'),
  c('ct-zuko', 'Prince Zuko (Avatar: The Last Airbender)', 'Exiled Fire Prince',
    ['Red and black Fire Nation outfit', 'Scar around left eye (makeup)', 'Topknot ponytail', 'Dual foam swords', 'Gold fire emblem'],
    'Draw the scar with red lipstick, tie your hair into a topknot, and cut the dual swords from cardboard.'),
  c('ct-spongebob', 'SpongeBob SquarePants (SpongeBob SquarePants)', 'Underwater Optimist',
    ['Yellow square sponge tunic with holes', 'White shirt and red tie', 'Brown square pants', 'Big round eyes patch', 'Tall white socks'],
    'Cut a yellow foam square, mark holes with brown marker, and add big felt eyes.'),
  c('ct-bluey', 'Bluey & Bingo Heeler (Bluey)', 'Playful Pup Siblings',
    ['Blue-gray hoodie with dog ears', 'Tan felt paws and muzzle details', 'Dog tail', 'Red-orange hoodie for Bingo', 'Sneakers'],
    'Pin felt ears and a tail onto hoodies, and add tan patches for the markings.'),
  c('ct-zootopia', 'Judy Hopps & Nick Wilde (Zootopia)', 'Cop & Con-Fox Duo',
    ['Judy: light blue police-style shirt, gray bunny ears, badge', 'Nick: green Hawaiian-style shirt, loose tie, orange fox ears', 'Carrot pen prop', 'Fluffy fox tail'],
    'Make ears from felt on headbands and use a carrot-shaped pen as the prop.'),
  c('ct-toystory', 'Woody, Buzz & Jessie (Toy Story)', 'Toy Box Trio',
    ['Woody: yellow plaid shirt, cow-print vest, brown cowboy hat, sheriff badge', 'Buzz Lightyear: white and green space suit, purple accents, plastic wings', 'Jessie: red cowboy hat, white-and-yellow shirt, red braid, cow-print chaps'],
    'Make wings from cardboard and cow print on white felt with black marker.'),
]

/** Trendy pop-culture and era looks (80s through 2026). */
export const TRENDS: Costume[] = [
  c('tr-huntrx', 'HUNTR/X: Rumi, Mira & Zoey (KPop Demon Hunters)', 'K-pop Idol Demon Hunters',
    ["Glam stage jackets in each member's signature color (check a reference image for exact colors)", "Wigs in each member's hairstyle", 'Glittery eye makeup', 'Toy demon-hunting weapons', 'Idol-style microphone'],
    'Pick one signature color per friend and match jackets, hair accessories and eye glitter to it.'),
  c('tr-elphaba', 'Elphaba (Wicked)', 'Wicked Green Witch',
    ['Black dress with structured collar', 'Green face paint', 'Pointed black hat', 'Black cape', 'Broomstick'],
    'Mix green face paint with moisturizer for even coverage, and build the hat from black poster board.'),
  c('tr-glinda', 'Glinda (Wicked)', 'Pink Bubble Queen',
    ['Pink sparkly gown with full skirt', 'Blonde curled wig', 'Silver tiara', 'Magic wand', 'Sparkle blush'],
    'Layer tulle over a pink dress, curl a blonde wig and glue glitter to a wand.'),
  c('tr-barbie', 'Barbie & Ken (Barbie)', 'Dreamhouse Duo',
    ['Barbie: pink gingham dress, blonde ponytail', 'Ken: bright beach-style outfit, matching sunglasses', 'Pink box packaging prop'],
    'Make a box from cardboard painted pink with a clear plastic window, and pose inside it.'),
  c('tr-y2k', 'Y2K Pop Princess', 'Y2K Early 2000s',
    ['Low-rise jeans or mini skirt', 'Rhinestone baby tee', 'Butterfly clips', 'Tiny shoulder bag', 'Flip phone prop', 'Glossy pink lip'],
    'Thrift low-rise jeans, add a tiny bag, and clip small butterfly barrettes into your hair.'),
  c('tr-emo', '2000s Scene Kid', 'Early 2000s Emo',
    ['Striped arm warmers', 'Skinny jeans', 'Studded belt', 'Side-swept bangs wig', 'Heavy black eyeliner'],
    'Cut sock tubes into arm warmers, draw stripes with fabric marker, and add heavy eyeliner.'),
  c('tr-tumblr', '2014 Tumblr Girl', '2010s Throwback',
    ['Flower crown', 'High-waisted shorts', 'Band tee', 'Choker', 'Polaroid camera prop'],
    'Make a flower crown from craft flowers and wire, and use a cardboard Polaroid for the prop.'),
  c('tr-grunge', '90s Grunge Slacker', "'90s Alt",
    ['Plaid flannel', 'Band tee', 'Ripped jeans', 'Combat boots', 'Choker'],
    'Tie a flannel around your waist and rip jeans at the knees with scissors.'),
  c('tr-80s', '80s Neon Aerobics Star', "'80s Pop",
    ['Neon spandex or leotard', 'Leg warmers', 'Sweatband', 'Side ponytail with scrunchie', 'Bright blue eyeshadow'],
    'Cut the feet off bright socks for leg warmers and use a scrunchie for the side ponytail.'),
  c('tr-gothvamp', 'Gothic Vampire Revival', 'Modern Vampire Romance',
    ['Black velvet blazer or corset', 'Lace gloves', 'Silver rings and chains', 'Dark burgundy lips', 'Pale base makeup'],
    'Thrift a velvet blazer and layer silver jewelry for a polished vampire look.'),
  c('tr-mobwife', 'Mob Wife Glam', '2024 Trend',
    ['Faux fur coat', 'Animal print dress', 'Oversized sunglasses', 'Gold jewelry', 'Big voluminous curls'],
    'Thrift a fur coat and layer gold chains. Big curls come from rollers or a curling iron.'),
  c('tr-brat', 'Brat Summer Lime Green', '2024 Internet Trend',
    ['Lime green tee with blurry black lowercase text', 'Slicked messy hair', 'Jeans', 'Sunglasses'],
    'Print or write lowercase text on a lime green tee with fabric marker, then smudge it for the blur.'),
  c('tr-distracted', 'Distracted Boyfriend Meme Trio', 'Meme Costume',
    ['Three people: boyfriend, girlfriend, passerby', 'Casual shirt and jeans', 'Red dress for passerby', 'Paper labels pinned on each person'],
    'Print funny labels like "Me", "My responsibilities", "A new thing" and pin them on.'),
  c('tr-amongus', 'Among Us Crewmate', 'Internet Game Trend',
    ['Colored sweatsuit', 'Light blue visor patch', 'Backpack', 'Dead crewmate prop (optional)'],
    'Use a hoodie and sweatpants in one color, and add a visor shape from light blue felt.'),
]

// Add the new characters to the existing category pools so pills show them too.
COSTUMES.anime.push(...ANIME_EXACT)
{
  const byId = (list: Costume[], ids: string[]) => list.filter((x) => ids.includes(x.id))
  const extra = [...ANIME_EXACT, ...CARTOONS, ...TRENDS]
  COSTUMES.kids.push(...byId(extra, ['ct-bluey', 'ct-spongebob', 'ct-toystory', 'ct-ppg', 'ct-aang', 'ct-scooby', 'an-totoro', 'an-mimikyu']))
  COSTUMES.cute.push(...byId(extra, ['an-kiki', 'an-totoro', 'an-mimikyu', 'an-anya', 'tr-glinda', 'ct-bluey', 'tr-y2k']))
  COSTUMES.spooky.push(...byId(extra, ['ct-wednesday', 'an-kaonashi', 'tr-elphaba', 'tr-gothvamp', 'an-kaneki', 'an-gojo']))
  COSTUMES.couples.push(...byId(extra, ['ct-zootopia', 'tr-barbie', 'tr-huntrx', 'ct-scooby', 'ct-toystory']))
  COSTUMES.diy.push(...byId(extra, ['an-mimikyu', 'tr-amongus', 'tr-distracted', 'tr-brat', 'an-luffy', 'an-gojo']))
}

interface Rule {
  keys: string[]
  pool: Costume[]
  intro: string
  /** Match whole words only (use for short names like "kat"). */
  exact?: boolean
}

// One entry per id, even when a costume appears in several pools.
const all: Costume[] = [
  ...new Map(
    [...Object.values(COSTUMES).flat(), ...RETRO_MOVIES, ...CARTOONS, ...TRENDS, ...ANIME_EXACT].map((x) => [x.id, x] as const),
  ).values(),
]
const find = (ids: string[]) => all.filter((x) => ids.includes(x.id))

export const KEYWORD_RULES: Rule[] = [
  { keys: ['vampire', 'dracula', 'fang'], pool: find(['sp-vampire', 'co-vamp', 'sp-reaper']), intro: 'The night belongs to you:' },
  { keys: ['witch', 'wizard', 'magic', 'hex'], pool: find(['sp-witch', 'an-witch', 'co-witch', 'ki-wizard']), intro: 'Brew up something wicked:' },
  // Horror only when the user actually asks for it.
  { keys: ['horror', 'slasher', 'scary movie', 'ghostface', 'scream', 'killer', 'zombie', 'gore'], pool: COSTUMES.horror, intro: 'Straight out of a nightmare reel:' },
  // Specific characters from 10 Things I Hate About You (whole words only).
  { keys: ['kat', 'bianca', 'patrick', 'verona', 'stratford', 'cameron', '10 things', 'ten things'], pool: find(['rm-kat', 'rm-bianca', 'rm-patrick', 'rm-katpatrick']), intro: 'Teen rom-com royalty:', exact: true },
  { keys: ['mean girls', 'regina', 'plastics', 'burn book', 'queen bee'], pool: find(['rm-regina', 'rm-prom', 'rm-cher', 'rm-bianca']), intro: 'On Wednesdays we wear pink:' },
  { keys: ['clueless', 'cher'], pool: find(['rm-cher', 'rm-regina', 'rm-bianca']), intro: "As if! Here are some '90s icons:", exact: true },
  { keys: ['rom-com', 'rom com', 'romcom', 'teen', '90s', "'90s", 'nineties', '80s', 'retro', 'vintage', 'school', 'prom', 'homecoming', 'varsity', 'letterman', 'cheer', 'party', 'dance', 'crush', 'high school'], pool: [...RETRO_MOVIES, ...find(['tr-grunge', 'tr-80s', 'tr-y2k'])], intro: 'Straight from a teen movie:' },
  { keys: ['cartoon', 'animated', 'animation', 'nickelodeon', 'saturday morning', 'childhood', 'disney', 'pixar'], pool: CARTOONS, intro: 'Saturday-morning favorites:' },
  { keys: ['y2k', '2000s', '00s', 'noughties', 'emo', 'scene kid'], pool: find(['tr-y2k', 'tr-emo', 'rm-cher', 'rm-bianca']), intro: 'Early-2000s throwbacks:' },
  { keys: ['2010s', '2014', 'tumblr', 'hipster'], pool: find(['tr-tumblr', 'tr-y2k', 'tr-emo']), intro: '2010s throwbacks:' },
  { keys: ['trend', 'trending', 'viral', 'meme', 'internet', 'tiktok', '2023', '2024', '2025', '2026', 'brat', 'mob wife', 'aesthetic'], pool: find(['tr-brat', 'tr-mobwife', 'tr-distracted', 'tr-amongus', 'tr-barbie', 'tr-huntrx']), intro: 'Right now on the timeline:' },
  { keys: ['musical', 'broadway', 'kpop', 'k-pop', 'idol', 'pop star', 'popstar'], pool: find(['tr-huntrx', 'tr-elphaba', 'tr-glinda', 'tr-barbie']), intro: 'Center-stage looks:' },
  { keys: ['budget', 'cheap', 'free', 'easy', 'quick', 'last', 'diy', 'minute'], pool: COSTUMES.diy, intro: 'Cheap, fast, and still frightening:' },
  { keys: ['couple', 'partner', 'boyfriend', 'girlfriend', 'date', 'duo'], pool: COSTUMES.couples, intro: 'Two souls, one haunting:' },
  { keys: ['anime', 'manga', 'otaku', 'shonen', 'shojo', 'cosplay'], pool: COSTUMES.anime, intro: 'Straight from the anime realm:' },
  { keys: ['kid', 'child', 'toddler', 'baby', 'boy', 'girl'], pool: COSTUMES.kids, intro: 'Tiny terrors approved:' },
  // Generic movie/show requests get recognizable screen characters, not slashers.
  { keys: ['movie', 'film', 'show', 'tv', 'series', 'character'], pool: [...RETRO_MOVIES, ...CARTOONS, ...COSTUMES.anime], intro: 'Straight from the screen:' },
  { keys: ['cute', 'sweet', 'adorable', 'pastel', 'cozy'], pool: COSTUMES.cute, intro: 'Adorably eerie picks:' },
  { keys: ['scary', 'spooky', 'creepy', 'dark', 'gothic', 'ghost', 'skeleton'], pool: COSTUMES.spooky, intro: 'Dark and delicious picks:' },
]

export const CATEGORY_INTROS: Record<CategoryId, string> = {
  spooky: 'Let the shadows dress you:',
  cute: 'Adorably eerie picks:',
  horror: 'Straight out of a nightmare reel:',
  anime: 'Straight from the anime realm:',
  couples: 'Two souls, one haunting:',
  kids: 'Tiny terrors approved:',
  diy: 'Cheap, fast, and still frightening:',
}

/** Pick up to `n` random items from a pool. */
export function pick<T>(pool: T[], n = 3): T[] {
  const copy = [...pool]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, Math.min(n, copy.length))
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Does `text` contain the keyword at a word start (or as a whole word when `exact`)? */
function hasKeyword(text: string, key: string, exact: boolean): boolean {
  const k = escapeRe(key)
  // \b does not work before an apostrophe, so use a start-of-word lookbehind instead.
  return new RegExp(`(?<![a-z0-9])${k}${exact ? '(?![a-z0-9])' : ''}`, 'i').test(text)
}

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const words = (s: string) => norm(s).split(/[^a-z0-9]+/).filter(Boolean)

/** Generic words that should not trigger a character-name match. */
const STOP = new Set([
  'the', 'and', 'for', 'with', 'from', 'that', 'this', 'want', 'need', 'like', 'costume', 'costumes', 'idea',
  'ideas', 'halloween', 'something', 'looking', 'give', 'show', 'some', 'cute', 'scary', 'easy', 'cheap',
  'quick', 'little', 'night', 'baby', 'dark', 'kid', 'kids', 'group', 'duo', 'couple', 'party', 'best', 'good',
  'great', 'make', 'have', 'what', 'outfit', 'dress', 'girl', 'boy', 'girls', 'boys', 'movie', 'film', 'anime',
  'manga', 'cartoon', 'last', 'minute', 'diy', 'budget', 'trio', 'meme',
])

/**
 * Character-name search: if the message names a character or series that appears in a costume
 * name (for example "kiki", "pokemon", "one piece", "wicked"), return those costumes first,
 * topped up with related looks from the same group.
 */
function findByName(text: string): Rule | undefined {
  const q = words(text).filter((w) => w.length >= 3 && !STOP.has(w))
  if (q.length === 0) return undefined

  const scored = all
    .map((cs) => {
      const nameWords = words(cs.name)
      const score = q.filter((w) => nameWords.some((n) => n === w || (w.length >= 4 && n.startsWith(w)))).length
      return { cs, score }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
  if (scored.length === 0) return undefined

  const matches = scored.slice(0, 3).map((x) => x.cs)
  const group = matches[0].id.split('-')[0]
  const fill = all.filter((x) => x.id.split('-')[0] === group && !matches.some((m) => m.id === x.id))
  return {
    keys: [],
    pool: [...matches, ...pick(fill, 3 - matches.length)],
    intro: 'Spotted a favorite! Here are looks from that world:',
  }
}

/**
 * Match free text to the best rule. A character/series name wins first. Otherwise the keyword
 * rule with the most matches wins, ties go to the rule listed first. Undefined if nothing matches.
 */
export function matchKeywords(text: string): Rule | undefined {
  const named = findByName(text)
  if (named) return named

  let best: Rule | undefined
  let bestScore = 0
  for (const rule of KEYWORD_RULES) {
    const score = rule.keys.filter((k) => hasKeyword(text, k, rule.exact ?? false)).length
    if (score > bestScore) {
      best = rule
      bestScore = score
    }
  }
  return best
}

/** Random picks when nothing matches. Skips slasher/horror cards so they never appear unasked. */
export function randomCostumes(n = 3) {
  const horrorIds = new Set(COSTUMES.horror.map((x) => x.id))
  return pick(all.filter((x) => !horrorIds.has(x.id)), n)
}
