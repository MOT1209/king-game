/** English game guides. Same structure as src/i18n/guides.js (ar): keep them in step. */
export const GUIDES_EN = {
  moto: {
    title: 'Bike Racing 3D: controls, scoring and tips',
    description: 'A guide to Bike Racing 3D on King Game: keyboard and touch controls, points and combos, the five worlds, and tips for longer runs. Free in your browser.',
    lead: 'A motorbike, a rider with a crown, and a road that never ends. You set off at night between mountains and trees, jump over pits, dodge barriers and land straight after every flip. The first crash ends the run. How far will you get?',
    sections: [
      { h: 'How to play', blocks: [
        { p: 'The bike rolls on its own, and the throttle makes it faster. The first 90 metres or so are clear, so you can get used to steering. Then come the pits, walls and barriers. The further you ride, the faster it gets and the wider the pits become.' },
        { img: '/guides/moto-ride.webp', alt: 'Red motorbike passing a golden arch on a glowing road at night', cap: 'The start: an open road with coins down the middle.' },
        { p: 'Every obstacle has one clear answer:' },
        { ul: [
          'Pit: jump at the orange strip. Jump much earlier and you land in the hole.',
          'Purple wall: it blocks the whole road, so jump over it.',
          'Barrier: it blocks one side only. Steer to the open side; the coins show you which one.',
          'Moving barrier: it appears later and slides from side to side. Watch it before you pick a side.',
        ] },
        { img: '/guides/moto-barrier.webp', alt: 'Red and white barrier on one side of the road with a hint to steer away', cap: 'Early in the run the game points you to the safe side.' },
      ] },
      { h: 'Controls', blocks: [
        { table: [
          ['Action', 'Computer', 'Phone'],
          ['Throttle', '↑ or W', 'Throttle button, right side'],
          ['Brake', '↓ or S', 'Brake button, left side'],
          ['Steer', '← and →', 'Two buttons, left side'],
          ['Jump', 'Space', 'Jump button, or swipe up'],
          ['Flip or wheelie', 'Shift', 'Flip button, right side'],
          ['Pause', 'P or Esc', 'Pause button at the top'],
        ] },
        { p: 'In the settings you can swap the button sides, change their size, or steer by tilting your phone. New to the game? Turn on auto throttle: the bike speeds up by itself and you only jump and steer.' },
      ] },
      { h: 'How scoring works', blocks: [
        { table: [
          ['What you do', 'Points'],
          ['Every 10 metres', '1'],
          ['Coin', '5'],
          ['Near miss', '15'],
          ['Wheelie', '12 per second'],
          ['Full backflip', '50'],
          ['Full front flip', '70'],
        ] },
        { p: 'High scores come from the combo. Each flip or near miss raises the multiplier by one, up to ×8, and it applies to everything except distance. A front flip worth 70 becomes 560 at ×8. Go five seconds without a new trick and the combo drops back to ×1.' },
      ] },
      { h: 'Five worlds', blocks: [
        { p: 'The world changes every 1000 metres, and three of them change how the bike handles:' },
        { ul: [
          'Royal night: the starting point, no surprises.',
          'Golden desert: gusts of side wind push you towards the edge. Steer against them.',
          'Neon city: normal riding, but you are already going faster.',
          'Ice valley: the road is slippery and the bike reacts late, so turn early.',
          'Space road: gravity is weaker, so jumps are longer and flips are easier.',
        ] },
      ] },
      { h: 'Power-ups and the garage', blocks: [
        { p: 'There are three power-ups on the road: the shield saves you from one crash, the magnet pulls in coins for eight seconds, and slow motion calms things down for four. Boost arrows on the ground give you a burst of speed for just over a second.' },
        { p: 'Spend your coins in the garage on colours for the bike, suit and crown, and on three upgrades with three levels each: engine for speed, suspension for higher jumps, and nitro for a longer boost. Three new missions a day help you earn more.' },
        { img: '/guides/moto-menu.webp', alt: 'Bike Racing 3D main menu with play, daily track, garage and missions', cap: 'The main menu: endless mode, daily track, garage and missions.' },
      ] },
      { h: 'The daily track', blocks: [
        { p: 'In endless mode the road is different every time. The daily track is the same for every player and changes at midnight UTC. Upgrades do not work there, so only skill counts. Your best run is saved as a ghost that races beside you, which shows exactly where you lose time.' },
      ] },
      { h: 'Tips for a higher score', blocks: [
        { ul: [
          'Release the flip button just before the ground. The bike straightens itself in the air.',
          'Do not flip on every jump. Narrow pits leave you too little time.',
          'Combo about to run out on a flat road? Do a wheelie to keep it alive.',
          'Pass close to barriers instead of far away. You gain 15 points and a higher multiplier.',
          'If you keep falling into pits, buy suspension first. If you already get far, buy the engine.',
        ] },
      ] },
    ],
    faqTitle: 'Questions and answers',
    faq: [
      ['Is the game free?', 'Yes. It runs in the browser with nothing to download, and you earn coins by playing.'],
      ['Do I need an account?', 'No, you can play right away. Without an account your scores stay on your device; sign in to link them to your account.'],
      ['The game is slow on my phone. What can I do?', 'Open the game settings and set graphics to “Fast”. There is less scenery and the game runs more smoothly.'],
      ['Why do I crash after a flip?', 'The bike touched the ground at too steep an angle. Start the flip early in the jump and let go before landing.'],
    ],
  },
  arena: {
    title: 'Royal Arena 3D: monsters, combat and upgrades',
    description: 'A guide to Royal Arena 3D: the six monsters, sword, shield, dodge and special attack, the best upgrades, and the daily challenge. Free in your browser.',
    lead: 'One knight in a round arena, a full crowd, and monsters walking in from the edges. There is nowhere to hide, but you have a sword, a shield and quick feet. Every five monsters you beat bring a harder wave.',
    sections: [
      { h: 'How a run works', blocks: [
        { p: 'You start with 100 health against a few slow monsters. A normal monster only hurts you by touching you, so distance is your best weapon: let it come, strike before it arrives, then step back. Each new wave gives you back 15 health.' },
        { img: '/guides/arena-fight.webp', alt: 'The knight swinging his sword at colourful monsters in front of the crowd', cap: 'Wave four: the pale arc shows how far the sword reaches.' },
        { p: 'The sword hits a wide arc in front of you, not a full circle. The way you face matters: a monster behind you is only hit if it is right up against you.' },
      ] },
      { h: 'Controls', blocks: [
        { table: [
          ['Action', 'Computer', 'Phone'],
          ['Move', 'WASD or arrow keys', 'A stick appears under your finger'],
          ['Attack', 'Left mouse button', 'The large button'],
          ['Shield', 'Hold the right mouse button', 'Hold the shield button'],
          ['Dodge', 'Space', 'Dodge button'],
          ['Special attack', 'E', 'Special button, once the ring is full'],
          ['Pause', 'P', 'Pause button'],
        ] },
        { p: 'On a phone the attack aims at the nearest monster for you. You can turn this off in the settings if you prefer to aim yourself.' },
      ] },
      { h: 'Know your enemies', blocks: [
        { table: [
          ['Monster', 'From', 'What it does', 'Points'],
          ['Standard, purple', 'Wave 1', 'Falls to one hit early on', '10'],
          ['Fast, red', 'Wave 2', 'Much quicker than the standard one', '15'],
          ['Shooter, orange', 'Wave 3', 'Attacks from a distance', '20'],
          ['Tank, green', 'Wave 4', 'Slow, takes three hits', '25'],
          ['Bomber, yellow', 'Wave 6', 'Explodes near you, so back off', '18'],
          ['Boss', 'Every 5 waves', 'Huge, slams the ground around it', '200'],
        ] },
        { p: 'Points grow with the wave number. Beat the next monster within two and a half seconds and your multiplier climbs, up to ×1.9.' },
      ] },
      { h: 'Shield, dodge and special attack', blocks: [
        { ul: [
          'The shield only covers your front, slows you down and drains energy. Raise it as the attack comes, then lower it.',
          'A dodge is a quick dash during which nothing can hit you, and it is ready again in under a second. Save it for breaking out of a crowd.',
          'The special attack hits everyone around you. Hits, kills and blocks charge it, so keep it for when you are surrounded.',
          'A well-timed swing also destroys the shooters’ projectiles.',
        ] },
      ] },
      { h: 'Which upgrade should you take?', blocks: [
        { p: 'Every two waves, and after every boss, the fight stops and you pick one of three upgrades. They last until the end of the run.' },
        { img: '/guides/arena-upgrade.webp', alt: 'Upgrade screen offering healing, faster steps and a stronger sword', cap: 'One of three. Check your health before you choose.' },
        { ul: [
          'Stronger sword: the safe early choice, because tanks need fewer hits.',
          'Longer reach: 20% more distance, so you strike before you are touched.',
          'Life steal: two health per monster. It pays off more the longer you last.',
          'Heal: 40 health at once. Take it when you are in trouble, not at full health.',
        ] },
      ] },
      { h: 'The armoury and the daily challenge', blocks: [
        { p: 'Each coin you pick up is worth two in your balance, and each wave you clear adds three. Spend them on colours for armour, sword and crown, and on three permanent upgrades: Vitality for more health, Edge for a chance of double damage, and Agility for a faster dodge.' },
        { img: '/guides/arena-armory.webp', alt: 'The armoury showing armour and sword colours with their prices', cap: 'Colours are for looks, upgrades are for strength.' },
        { p: 'The daily challenge has a single rule that changes every day, such as monsters that are 30% faster, a boss every three waves, or half health in return for ×1.5 points. Permanent upgrades are switched off, so everyone is equal.' },
      ] },
      { h: 'Tips from the arena floor', blocks: [
        { ul: [
          'Run in a wide circle. The monsters bunch up behind you, then you turn and hit several at once.',
          'Take out shooters first, since they can hurt you from far away.',
          'Stay off the edge. You lose half of your escape routes there.',
          'A heart restores 10 health. If you are fine and the spot is safe, leave it for later.',
        ] },
      ] },
    ],
    faqTitle: 'Questions and answers',
    faq: [
      ['Does the arena have an end?', 'No. The waves keep getting harder. The goal is a later wave and a higher score.'],
      ['Do I lose my coins when the knight falls?', 'No, the coins from that run are added to your balance even if you lose.'],
      ['Why does my shield sometimes fail?', 'Either the hit came from behind, or the energy ran out. Give it a moment to recover.'],
    ],
  },
  farm: {
    title: '3D Farming Simulator: crops, profit and seasons',
    description: 'A guide to the King Game farm: prices and growing times for all six crops, seasons and rain, animals and buildings, and a first-week plan. Free in your browser.',
    lead: 'You start with 25 squares of grass, 40 gold and four seeds. A day on the farm lasts only four minutes, and how you use it decides whether you are still selling radishes next season or own a barn full of cows.',
    sections: [
      { h: 'A day on the farm', blocks: [
        { p: 'Everything comes down to four steps: plant, water, end the day, harvest. A plant only grows if you watered it before the day ended. Leave it dry for two days in a row and it withers.' },
        { img: '/guides/farm-field.webp', alt: 'The farmer standing between planted and watered squares', cap: 'Dark squares are planted and watered; the white frame marks the selected one.' },
        { p: 'You do not have to wait the full four minutes. Once half the day has passed, you can press “End day” and move on to the next morning.' },
      ] },
      { h: 'Controls', blocks: [
        { table: [
          ['Action', 'Computer', 'Phone'],
          ['Move', 'WASD or arrow keys', 'Stick, or direction buttons in the settings'],
          ['Plant', '1', 'Plant button'],
          ['Water', '2', 'Water button'],
          ['Harvest', '3', 'Harvest button'],
          ['Select a square', 'Walk onto it or click it', 'Walk onto it or tap it'],
        ] },
      ] },
      { h: 'Which crop pays best?', blocks: [
        { table: [
          ['Crop', 'Seed', 'Sells for', 'Grows in', 'Unlocks at'],
          ['Radish', '5', '14', '2 days', 'Level 1'],
          ['Carrot', '12', '34', '3 days', 'Level 1'],
          ['Wheat', '18', '52', '3 days', 'Level 2'],
          ['Tomato', '30', '88', '4 days', 'Level 3'],
          ['Pumpkin', '28', '85', '4 days', 'Level 3'],
          ['Corn', '45', '135', '5 days', 'Level 5'],
        ] },
        { p: 'Prices are in gold, and the selling price moves by up to 10% each day. Divide the profit by the growing time and carrots beat radishes from day one: about 7 gold per square per day against 4.5. Corn reaches 18, but it ties up your money for five days.' },
        { img: '/guides/farm-plant.webp', alt: 'The first seedling in the field just after watering', cap: 'Your first seedling. The three tools are on the right.' },
      ] },
      { h: 'Seasons and rain', blocks: [
        { p: 'The season changes every seven days and so does the growing speed. Spring is the fastest, summer is normal, autumn is a little slower, and winter cuts the speed in half. Plant slow crops in spring, and keep winter for quick ones and for your animals.' },
        { p: 'It rains on roughly one day in three, and rain waters the whole field for free. Check the weather in the top bar before you reach for the watering can.' },
      ] },
      { h: 'Where should your gold go?', blocks: [
        { ul: [
          'Well (180, from level 2): waters your crops every morning. The biggest time saver in the game.',
          'Silo (180, from level 2): raises your storage from 40 to 120.',
          'Barn (250, from level 2): you need it before you can buy animals.',
          'Chicken (100): about 16 gold a day for feed costing 4. Four chickens at most.',
          'Cow (300, from level 4): about 34 gold a day for feed costing 8. Three cows at most.',
          'More land: up to 8×8 squares in three steps, starting at level 3.',
        ] },
        { p: 'An animal you forget to feed earns nothing that day, so make feeding a habit before you end the day.' },
      ] },
      { h: 'Contracts, quests and points', blocks: [
        { p: 'Each day brings a contract for a set amount of one crop, paying 1.6 times its base price. Keep some of your harvest in storage instead of selling it all, because tomorrow’s contract may ask for it. There are also three daily quests: harvest 10 crops, water 12 squares and earn 200 gold.' },
        { p: 'Your score is the value of what you sold, plus 3 for each crop harvested, plus 50 for each level. Days are not counted, so skipping through them gains you nothing.' },
      ] },
      { h: 'A plan for your first week', blocks: [
        { ul: [
          'Day 1: plant and water your four seeds, then spend your gold on more carrot seeds.',
          'Days 2 to 4: harvest, sell and replant at once. An empty square earns nothing.',
          'Level 2: the well first, then the barn and a chicken.',
          'Level 3: tomatoes and pumpkins, then your first piece of extra land.',
        ] },
      ] },
    ],
    faqTitle: 'Questions and answers',
    faq: [
      ['What happens to my farm when I close the game?', 'At most three days pass while you are away, then the farm waits for you. A well keeps your crops safe during that time.'],
      ['Why can’t I harvest?', 'Either the crop is not ripe yet or your storage is full. Sell something in the shop and try again.'],
      ['Will I lose my farm if I change devices?', 'Sign in and the farm is linked to your account instead of just this device.'],
    ],
  },
  hotel: {
    title: 'The King Hotel: from two rooms to a new floor',
    description: 'A guide to The King Hotel: checking in guests, the order and price of every room, hiring staff, VIP guests, and moving up a floor. Free in your browser.',
    lead: 'A king in his crown, cleaning the rooms himself. You begin with two rooms, a queue of guests and an empty till. You end with staff doing the work while you decide what to build next.',
    sections: [
      { h: 'The idea in one minute', blocks: [
        { p: 'The game is all about movement, with hardly any buttons. Stand in the right place and the work does itself: behind the desk to check a guest in, in front of a dirty room to clean it, on the money to collect it. A yellow arrow points to your next step.' },
        { img: '/guides/hotel-lobby.webp', alt: 'The king in the lobby while guests queue at the reception desk', cap: 'The first guests at the desk, with the arrow showing the way.' },
        { p: 'A guest pays for the night, sleeps for about eight seconds, leaves a tip and goes, and the room is left dirty. Nobody can use it until it is clean, so the quicker you move between desk and rooms, the more you earn.' },
      ] },
      { h: 'Controls', blocks: [
        { table: [
          ['Action', 'Computer', 'Phone'],
          ['Move', 'Arrow keys, or drag with the mouse', 'Drag your finger on the screen'],
          ['Work', 'Stand on the circle', 'Stand on the circle'],
          ['Open a room', 'Stand on the golden square', 'Stand on the golden square'],
        ] },
        { p: 'While you stand on a golden square your money flows into it bit by bit. You can pay part of the price, run to an impatient guest, and come back to finish. The text inside the game is in Arabic.' },
      ] },
      { h: 'What opens when on the first floor', blocks: [
        { table: [
          ['Facility', 'Price', 'What you gain'],
          ['Room 3', '$150', 'One more guest at the same time'],
          ['Bathroom 1', '$250', 'A small income from departing guests'],
          ['Room 4', '$300', 'Lets you hire a receptionist'],
          ['Water cooler', '$400', 'Guests wait 30% longer'],
          ['Room 5', '$600', 'Lets you hire a cleaner'],
          ['Room 6', '$1000', 'The last standard room'],
          ['Bathroom 2', '$700', 'Lets you hire a bathroom attendant'],
          ['Waiting area', '$900', 'Room for 7 in the queue instead of 4'],
          ['Royal suite', '$3500', 'Welcomes VIP guests'],
          ['Lift', '$5000', 'Takes you to the next floor'],
        ] },
        { p: 'Facilities open in this order, so there is no wrong choice. The real decision is when to stop expanding and buy an upgrade.' },
      ] },
      { h: 'Staff and upgrades', blocks: [
        { p: 'The cleaner ($500) and the receptionist ($800) change everything, because you stop running between the desk and the rooms. A bathroom attendant ($1200) refills the paper, which only lasts for five guests.' },
        { img: '/guides/hotel-rooms.webp', alt: 'Two hotel rooms and a golden square priced at 150 dollars for room three', cap: 'Two rooms at the start. The golden square shows the price of room three.' },
        { ul: [
          'King’s speed: 10% faster per level, and the first level costs only $40.',
          'Work speed: you clean and check guests in 15% faster per level.',
          'Room quality: 25% more per night and 50% more in tips per level. The strongest upgrade for income.',
          'Reception and staff speed: useful once you have plenty of rooms.',
        ] },
      ] },
      { h: 'Angry guests and VIPs', blocks: [
        { p: 'A normal guest waits about 25 seconds. A red mark appears overhead when patience is running out, and after that the guest leaves without paying. For the first two minutes everyone is twice as patient, so you can learn in peace.' },
        { p: 'Once the royal suite is open, a VIP turns up now and then. VIPs wait half as long but pay far more. Keep the suite clean at all times, because no VIP comes unless it is ready.' },
      ] },
      { h: 'The next floor and your crown', blocks: [
        { p: 'The lift takes you to a new floor where you buy rooms and staff again, but prices and income are two and a half times higher. Your crown also gains a gem that raises all income by 10% for good. From the second floor there is a kitchen: guests order breakfast and tip well if you deliver it before they wake up.' },
        { p: 'Your hotel earns a little while you are away, as long as you have a cleaner or a receptionist. The limit is half an hour on the first floor and two hours after that.' },
      ] },
      { h: 'Management tips', blocks: [
        { ul: [
          'Buy two levels of king’s speed early. They are cheap and help on every trip.',
          'Clean the room before you pick up the money. Money waits, guests do not.',
          'Check the quest list often: opening a new facility gives you double income for three minutes.',
          'If dirty rooms pile up, hire the cleaner before you buy room six.',
        ] },
      ] },
    ],
    faqTitle: 'Questions and answers',
    faq: [
      ['Why can’t I check the guest in?', 'There is no clean, empty room. Clean one first, then go back to the desk.'],
      ['Do I lose my upgrades on a new floor?', 'Speed and quality upgrades stay. You buy staff and facilities again.'],
      ['Loading takes a while. Is that normal?', 'Yes, the first time, because the whole game engine is downloaded. It opens faster after that.'],
    ],
  },
  kingcraft: {
    title: 'King Craft: a beginner’s guide to surviving and building',
    description: 'A guide to King Craft: getting through the first night, where each ore is found, keyboard and touch controls, survival or creative. Free in your browser.',
    lead: 'A world made of blocks, and you are standing in it empty-handed. Chop a tree, make a pickaxe, dig, and build a shelter before the sun goes down. Nobody tells you what to build, and that is the fun of it.',
    sections: [
      { h: 'Choose how to play', blocks: [
        { ul: [
          'Survival: you gather everything yourself, get hungry and face monsters at night. This is the only mode that scores points.',
          'Creative: every block is available and you can fly. Good for building without pressure.',
        ] },
        { img: '/guides/kingcraft-menu.webp', alt: 'King Craft main menu in front of a block world at sunset', cap: 'The main menu: play, encyclopedia, worlds and achievements.' },
        { p: 'When you create a world you choose the mode and difficulty. Peaceful has no monsters and no hunger, which makes it the best start for younger players. On Hard, creatures hit one and a half times as hard as on Normal. Type in a seed to get the same world as a friend.' },
      ] },
      { h: 'Controls', blocks: [
        { table: [
          ['Action', 'Computer', 'Phone'],
          ['Move', 'WASD', 'Stick on the left'],
          ['Look around', 'Mouse', 'Drag the screen'],
          ['Break a block', 'Hold the left mouse button', 'Long press on the block'],
          ['Place or use', 'Right mouse button', 'Single tap'],
          ['Jump', 'Space', 'Jump button'],
          ['Sprint', 'Double-tap W', 'Sprint button'],
          ['Inventory', 'E', 'Bag button'],
          ['Encyclopedia', 'J', 'From the menu'],
        ] },
        { p: 'On a phone the game is played in landscape. In the settings you can change the keys or use a gamepad.' },
      ] },
      { h: 'Your first day', blocks: [
        { p: 'A full day lasts ten minutes: five of daylight and five of night. These steps will get you ready before sunset:' },
        { img: '/guides/kingcraft-beach.webp', alt: 'Sandy beach with an animal by the water at sunrise', cap: 'Starting on a beach. The red bar is your health and the yellow one is your food.' },
        { ul: [
          'Break two or three logs from the nearest tree by hand.',
          'Open your bag, turn the logs into planks, then make a crafting table and sticks.',
          'Make a wooden pickaxe, dig some stone, and make a stone pickaxe from it.',
          'Look for coal in the hills and make torches. Monsters do not appear in the light.',
          'Dig a small room into the side of a hill and close it up. You do not need a palace on the first night.',
        ] },
        { p: 'With a bed you can sleep through the night and set your spawn point. If you die, your items stay where you fell, so go back for them.' },
      ] },
      { h: 'Where to find ores', blocks: [
        { table: [
          ['Ore', 'Height', 'Notes'],
          ['Coal', 'Below 58', 'Common, for fuel and torches'],
          ['Copper', 'Below 46', 'Comes in large veins'],
          ['Ferrite', 'Below 40', 'Needs a stone pickaxe; the basis of strong tools'],
          ['Ember', 'Below 30', 'Deep down'],
          ['Aurum', 'Below 24', 'Rare, needs a ferrite pickaxe'],
          ['Aetherite', 'Below 15', 'The rarest, for the strongest tools'],
        ] },
        { p: 'Most ores have to be smelted in a furnace before you can use them. If a block breaks and drops nothing, your tool is too weak.' },
        { img: '/guides/kingcraft-bag.webp', alt: 'The inventory with armour slots, the character and a small crafting grid', cap: 'The bag: a small crafting grid and four armour slots.' },
      ] },
      { h: 'The world around you', blocks: [
        { p: 'There are seven landscapes: plains, forest, desert, mountains, snowy taiga, beach and ocean. Peaceful animals give you food and materials, and you can breed them with wheat or seeds. Monsters come out at night and in dark places, and some of them burn when the sun rises.' },
        { p: 'Press J to open the encyclopedia. It lists every block, tool and creature, where to find it and how to make it, so there are no recipes to memorise.' },
      ] },
      { h: 'Points and final tips', blocks: [
        { p: 'In survival you earn 10 points for each block you break, 50 for each enemy you defeat and 100 for each day you survive.' },
        { ul: [
          'Never dig straight down. You might drop into a cave.',
          'Keep your torches on one side of the tunnel, so you always know the way back.',
          'Plant wheat near water early. Bread is the easiest steady food.',
          'Always carry some dirt, to block a passage or climb out of a hole.',
        ] },
      ] },
    ],
    faqTitle: 'Questions and answers',
    faq: [
      ['Where is my world saved?', 'Without an account: in your browser on this device, so clearing your browser data may lose it. When you sign in, your worlds are also kept in your account and appear on your other devices.'],
      ['Can I have more than one world?', 'Yes. Open “Worlds” in the menu to switch between them or delete one.'],
      ['The game is slow. What can I do?', 'Lower the view distance and image quality in the settings. View distance helps the most.'],
    ],
  },
  referee: {
    title: 'The King Referee: decisions, cards and VAR',
    description: 'A guide to The King Referee: when to give a penalty, a yellow or a red, where to stand for the best view, and how to reach the grand final. Free in your browser.',
    lead: 'In football games you are usually the striker. Here you are the man everyone shouts at. You run with the play, see the challenge, and then have a few seconds to say: foul or dive? Yellow or red?',
    sections: [
      { h: 'How a match works', blocks: [
        { p: 'The ball moves and you follow. Suddenly something happens: a tackle, a handball, an offside or a suspicious fall. Play stops and you watch the replay, then pick a decision and a card. Get it right and the ground stays calm. Get it wrong and the players and crowd turn on you.' },
        { img: '/guides/referee-replay.webp', alt: 'Replay of a tackle with buttons for the decision and the cards', cap: 'The replay on top, then decision, card and the green confirm button.' },
        { p: 'The crowd shouts its opinion during the replay, and the crowd can be wrong. Do not referee with your ears.' },
      ] },
      { h: 'Controls', blocks: [
        { table: [
          ['Action', 'Computer', 'Phone'],
          ['Move', 'WASD', 'Stick on the left'],
          ['Sprint', 'Shift', 'Sprint button'],
          ['Whistle', 'Space', 'Whistle button'],
          ['Decision', '1 to 4', 'Decision buttons'],
          ['Card', '5 to 7', 'Card buttons'],
          ['Change camera', 'C', 'Camera button'],
          ['VAR room', 'V', 'VAR button'],
          ['Confirm', 'Enter', 'Green button'],
        ] },
        { p: 'The text inside the game is in Arabic, so keep this page handy for the buttons and rules.' },
      ] },
      { h: 'The rules in brief', blocks: [
        { table: [
          ['What you see', 'The right call'],
          ['Tackle touches the ball first', 'Play on'],
          ['Tackle hits the man outside the box', 'Free kick'],
          ['Tackle hits the man inside the box', 'Penalty'],
          ['Arm tight against the body', 'Play on'],
          ['Outstretched arm stops the ball', 'Foul; inside the box, penalty and yellow'],
          ['Attacker ahead of the last defender when the ball is played', 'Offside'],
          ['Fall without contact', 'Play on, and yellow for the diver'],
          ['Violent shove with the ball far away', 'Foul and red'],
        ] },
        { p: 'For tackles the card depends on the force: light contact means no card, a boot on the shin is yellow, a boot on the knee is red. A hard challenge from behind makes it worse. A second yellow for the same player sends him off.' },
      ] },
      { h: 'Good position, good decision', blocks: [
        { p: 'The game measures how well you saw the incident. Aim to be 10 to 20 metres from the ball, side-on to the players and with nobody blocking your view. The bar at the bottom tells you whether your view is poor, fair or excellent.' },
        { ul: [
          'Excellent view: five replay cameras.',
          'Fair view: two cameras.',
          'Poor view: one camera and less time to decide.',
        ] },
        { p: 'Sprinting uses stamina and makes your view slightly worse. Sprint to catch up with the attack, then slow down before the ball reaches the box.' },
      ] },
      { h: 'How you score', blocks: [
        { table: [
          ['Reason', 'Points'],
          ['Correct decision', '60'],
          ['Correct card for the right player', '40'],
          ['Good position', 'up to 20'],
          ['Quick and correct', '20'],
          ['Using VAR', '−5'],
          ['Called to the monitor after a big mistake', '−30'],
        ] },
        { p: 'The most you can earn from one incident is 140. Together, the incidents give you one to five stars, which decide your reputation and coins. Each star is worth 50 coins.' },
        { img: '/guides/referee-verdict.webp', alt: 'Verdict screen for a wrong decision with the correct rule and the points', cap: 'After every call you see the right answer and why, so you learn from it.' },
      ] },
      { h: 'The career ladder', blocks: [
        { table: [
          ['League', 'Reputation', 'Incidents', 'VAR', 'Time'],
          ['Street league', '0', '5', 'none', '20 s'],
          ['Local league', '300', '6', '1', '16 s'],
          ['First division', '900', '6', '2', '14 s'],
          ['Top league', '2000', '7', '2', '12 s'],
          ['Grand final', '4000', '8', '3', '10 s'],
        ] },
        { p: 'Three weak matches in a row can send you down a level, though you can switch relegation off in the settings. Short on time? A quick match has three incidents and gives half the reputation.' },
        { img: '/guides/referee-menu.webp', alt: 'The King Referee main menu with career and quick match', cap: 'From the menu: career, quick match, and the king’s rule book.' },
      ] },
      { h: 'Tips for a good referee', blocks: [
        { ul: [
          'Watch the first touch: ball or foot? That settles most tackles.',
          'Suspicious fall? Change camera and look for a gap between the players. If there is one, it was a dive.',
          'Use VAR when you are unsure about a penalty. Losing 5 points is far cheaper than a big mistake.',
          'Keep an eye on the match temperature. As it rises there is more violence, and at chaos the match is abandoned.',
        ] },
      ] },
    ],
    faqTitle: 'Questions and answers',
    faq: [
      ['Do I need to know the rules of football?', 'No. The rule book in the menu explains them, and the first league is easy and gives you plenty of time.'],
      ['Who is the “last defender” for offside?', 'The second-last opponent, because the last one is usually the goalkeeper.'],
      ['How do I get the royal crown?', 'Reach the grand final. The golden whistle takes ten matches with five stars.'],
    ],
  },
}
