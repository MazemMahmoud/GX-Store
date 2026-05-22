// ====== GX STORE - Shared Database & Utilities ======

// Default fallback image
const DEFAULT_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjE2IiBoZWlnaHQ9IjM1MyIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWUxZTJhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';

// ====== COMPREHENSIVE GAMES DATABASE ======
const gamesData = [
    // ====== ACTION GAMES ======
    { id: 1, name: "Elden Ring", genre: "action", price: 59.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/capsule_616x353.jpg", category: "Action RPG", platform: "Steam", developer: "FromSoftware", description: "Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between." },
    { id: 2, name: "God of War Ragnarok", genre: "action", price: 69.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/capsule_616x353.jpg", category: "Action Adventure", platform: "Steam", developer: "Santa Monica Studio", description: "Kratos and Atreus embark on a mythic journey for answers before Ragnarok arrives." },
    { id: 3, name: "Marvel's Spider-Man 2", genre: "action", price: 69.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2702430/capsule_616x353.jpg", category: "Action Adventure", platform: "Steam", developer: "Insomniac Games", description: "Swing, jump and utilize the new Web Wings to travel across Marvel's New York." },
    { id: 4, name: "Sekiro: Shadows Die Twice", genre: "action", price: 59.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/814380/capsule_616x353.jpg", category: "Action Adventure", platform: "Steam", developer: "FromSoftware", description: "Carve your own clever path to vengeance in this action-adventure from developer FromSoftware." },
    { id: 5, name: "Devil May Cry 5", genre: "action", price: 29.99, rating: 4.7, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/601150/capsule_616x353.jpg", category: "Hack and Slash", platform: "Steam", developer: "CAPCOM", description: "The ultimate Devil Hunter is back in style, in the game action fans have been waiting for." },
    { id: 6, name: "Batman: Arkham Knight", genre: "action", price: 19.99, rating: 4.6, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/208650/capsule_616x353.jpg", category: "Action Adventure", platform: "Steam", developer: "Rocksteady Studios", description: "Batman faces the ultimate threat against the city he is sworn to protect." },
    { id: 7, name: "Nier: Automata", genre: "action", price: 39.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/524220/capsule_616x353.jpg", category: "Action RPG", platform: "Steam", developer: "PlatinumGames", description: "NieR: Automata tells the story of androids and their battle to reclaim the planet." },
    { id: 8, name: "Monster Hunter: World", genre: "action", price: 29.99, rating: 4.7, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/582010/capsule_616x353.jpg", category: "Action RPG", platform: "Steam", developer: "CAPCOM", description: "Welcome to a new world! Take on the role of a hunter and slay ferocious monsters." },
    { id: 9, name: "Star Wars Jedi: Survivor", genre: "action", price: 69.99, rating: 4.5, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1774580/capsule_616x353.jpg", category: "Action Adventure", platform: "Steam", developer: "Respawn Entertainment", description: "The story of Cal Kestis continues in Star Wars Jedi: Survivor." },
    { id: 10, name: "Hades II", genre: "action", price: 29.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145350/capsule_616x353.jpg", category: "Roguelike Action", platform: "Steam", developer: "Supergiant Games", description: "The first-ever sequel from Supergiant Games builds on the best aspects of the original." },
    
    // ====== RPG GAMES ======
    { id: 11, name: "The Witcher 3: Wild Hunt", genre: "rpg", price: 39.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/capsule_616x353.jpg", category: "Open World RPG", platform: "Steam", developer: "CD PROJEKT RED", description: "The Witcher: Wild Hunt is a story-driven open world RPG set in a visually stunning fantasy universe." },
    { id: 12, name: "Baldur's Gate 3", genre: "rpg", price: 59.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/capsule_616x353.jpg", category: "CRPG", platform: "Steam", developer: "Larian Studios", description: "Gather your party and return to the Forgotten Realms in this award-winning RPG." },
    { id: 13, name: "Cyberpunk 2077", genre: "rpg", price: 59.99, rating: 4.5, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/capsule_616x353.jpg", category: "Open World RPG", platform: "Steam", developer: "CD PROJEKT RED", description: "Cyberpunk 2077 is an open-world action-adventure RPG set in the megalopolis of Night City." },
    { id: 14, name: "Final Fantasy XVI", genre: "rpg", price: 59.99, rating: 4.6, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2515010/capsule_616x353.jpg", category: "Action RPG", platform: "Steam", developer: "Square Enix", description: "An epic dark fantasy world where the weights of the past lie heavy on the present." },
    { id: 15, name: "Persona 5 Royal", genre: "rpg", price: 59.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1687950/capsule_616x353.jpg", category: "JRPG", platform: "Steam", developer: "ATLUS", description: "Don the mask of Joker and join the Phantom Thieves of Hearts." },
    { id: 16, name: "Dragon's Dogma 2", genre: "rpg", price: 69.99, rating: 4.4, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2054970/capsule_616x353.jpg", category: "Action RPG", platform: "Steam", developer: "CAPCOM", description: "Dragon's Dogma 2 is a single player, narrative-driven action-RPG." },
    { id: 17, name: "Divinity: Original Sin 2", genre: "rpg", price: 44.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/435150/capsule_616x353.jpg", category: "CRPG", platform: "Steam", developer: "Larian Studios", description: "The Divine is dead. The Void approaches. And the powers lying dormant within you are soon to awaken." },
    { id: 18, name: "Mass Effect Legendary Edition", genre: "rpg", price: 59.99, rating: 4.7, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1328670/capsule_616x353.jpg", category: "Sci-Fi RPG", platform: "Steam", developer: "BioWare", description: "The Mass Effect Legendary Edition includes single-player base content and over 40 DLC." },
    { id: 19, name: "Diablo IV", genre: "rpg", price: 69.99, rating: 4.3, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2361300/capsule_616x353.jpg", category: "Action RPG", platform: "Steam", developer: "Blizzard Entertainment", description: "Diablo IV is the ultimate action RPG experience with endless evil to slaughter." },
    { id: 20, name: "Path of Exile", genre: "rpg", price: 0, rating: 4.7, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/238960/capsule_616x353.jpg", category: "Free to Play RPG", platform: "Steam", developer: "Grinding Gear Games", description: "You are an Exile, struggling to survive on the dark continent of Wraeclast." },
    
    // ====== SHOOTER GAMES ======
    { id: 21, name: "Counter-Strike 2", genre: "shooter", price: 0, rating: 4.6, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/capsule_616x353.jpg", category: "Tactical FPS", platform: "Steam", developer: "Valve", description: "Counter-Strike 2 is the largest technical leap forward in Counter-Strike's history." },
    { id: 22, name: "Call of Duty: Modern Warfare III", genre: "shooter", price: 69.99, rating: 4.2, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1938090/capsule_616x353.jpg", category: "FPS", platform: "Steam", developer: "Activision", description: "Experience a modern reimagining of the Modern Warfare series." },
    { id: 23, name: "DOOM Eternal", genre: "shooter", price: 39.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/782330/capsule_616x353.jpg", category: "FPS", platform: "Steam", developer: "id Software", description: "Hell's armies have invaded Earth. Become the Slayer in an epic single-player campaign." },
    { id: 24, name: "Valorant", genre: "shooter", price: 0, rating: 4.5, image: "https://cdn2.unrealengine.com/social-image-chapter4-s3-3840x2160-d35912cc25ad.jpg", category: "Tactical FPS", platform: "Epic Games", developer: "Riot Games", description: "A 5v5 character-based tactical shooter where precise gunplay meets unique agent abilities." },
    { id: 25, name: "Apex Legends", genre: "shooter", price: 0, rating: 4.4, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/capsule_616x353.jpg", category: "Battle Royale", platform: "Steam", developer: "Respawn Entertainment", description: "Apex Legends is a free-to-play battle royale game with unique characters." },
    { id: 26, name: "Overwatch 2", genre: "shooter", price: 0, rating: 4.1, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2357570/capsule_616x353.jpg", category: "Hero Shooter", platform: "Steam", developer: "Blizzard Entertainment", description: "Overwatch 2 is a free-to-play, team-based action game set in the optimistic future." },
    { id: 27, name: "Halo Infinite", genre: "shooter", price: 0, rating: 4.3, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1240440/capsule_616x353.jpg", category: "FPS", platform: "Steam", developer: "343 Industries", description: "The legendary Halo series returns with the most expansive Master Chief story yet." },
    { id: 28, name: "Rainbow Six Siege", genre: "shooter", price: 19.99, rating: 4.5, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/359550/capsule_616x353.jpg", category: "Tactical FPS", platform: "Steam", developer: "Ubisoft Montreal", description: "Master the art of destruction and gadgetry in Tom Clancy's Rainbow Six Siege." },
    { id: 29, name: "Destiny 2", genre: "shooter", price: 0, rating: 4.3, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1085660/capsule_616x353.jpg", category: "FPS MMO", platform: "Steam", developer: "Bungie", description: "Destiny 2 is an action MMO with a single, evolving world that you and your friends can enjoy." },
    { id: 30, name: "Battlefield 2042", genre: "shooter", price: 59.99, rating: 3.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1517290/capsule_616x353.jpg", category: "FPS", platform: "Steam", developer: "DICE", description: "Battlefield 2042 is a first-person shooter that marks the return to iconic all-out warfare." },
    
    // ====== ADVENTURE GAMES ======
    { id: 31, name: "Red Dead Redemption 2", genre: "adventure", price: 59.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/capsule_616x353.jpg", category: "Open World", platform: "Steam", developer: "Rockstar Games", description: "Winner of over 175 Game of the Year Awards and recipient of over 250 perfect scores." },
    { id: 32, name: "Grand Theft Auto V", genre: "adventure", price: 29.99, rating: 4.7, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/capsule_616x353.jpg", category: "Open World", platform: "Steam", developer: "Rockstar Games", description: "Grand Theft Auto V is an open-world crime epic set in the fictional city of Los Santos." },
    { id: 33, name: "Horizon Forbidden West", genre: "adventure", price: 59.99, rating: 4.7, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2420110/capsule_616x353.jpg", category: "Open World", platform: "Steam", developer: "Guerrilla Games", description: "Join Aloy as she braves a majestic but dangerous new frontier." },
    { id: 34, name: "Uncharted: Legacy of Thieves", genre: "adventure", price: 49.99, rating: 4.6, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2050570/capsule_616x353.jpg", category: "Action Adventure", platform: "Steam", developer: "Naughty Dog", description: "Seek your fortune and leave your mark on the map in the Uncharted: Legacy of Thieves Collection." },
    { id: 35, name: "Subnautica", genre: "adventure", price: 29.99, rating: 4.7, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/264710/capsule_616x353.jpg", category: "Survival Adventure", platform: "Steam", developer: "Unknown Worlds", description: "Descend into the depths of an alien underwater world filled with wonder and peril." },
    { id: 36, name: "Stray", genre: "adventure", price: 29.99, rating: 4.6, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1332010/capsule_616x353.jpg", category: "Adventure", platform: "Steam", developer: "BlueTwelve Studio", description: "Lost, alone and separated from family, a stray cat must untangle an ancient mystery." },
    { id: 37, name: "Kena: Bridge of Spirits", genre: "adventure", price: 39.99, rating: 4.5, image: "https://cdn2.unrealengine.com/social-image-kena-1920x1080-773a32dc28ad.jpg", category: "Action Adventure", platform: "Epic Games", developer: "Ember Lab", description: "Kena: Bridge of Spirits is a story-driven action-adventure game." },
    { id: 38, name: "Death Stranding", genre: "adventure", price: 39.99, rating: 4.4, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1190460/capsule_616x353.jpg", category: "Action Adventure", platform: "Steam", developer: "Kojima Productions", description: "From legendary game creator Hideo Kojima comes an all-new, genre-defying experience." },
    { id: 39, name: "Outer Wilds", genre: "adventure", price: 24.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/753640/capsule_616x353.jpg", category: "Exploration", platform: "Steam", developer: "Mobius Digital", description: "Outer Wilds is an open world mystery about a solar system trapped in an endless time loop." },
    { id: 40, name: "Hogwarts Legacy", genre: "adventure", price: 59.99, rating: 4.6, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/990080/capsule_616x353.jpg", category: "Action RPG", platform: "Steam", developer: "Avalanche Software", description: "Hogwarts Legacy is an immersive, open-world action RPG set in the world of Harry Potter." },
    
    // ====== HORROR GAMES ======
    { id: 41, name: "Resident Evil 4 Remake", genre: "horror", price: 59.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/capsule_616x353.jpg", category: "Survival Horror", platform: "Steam", developer: "CAPCOM", description: "Survival is just the beginning. A thrilling reimagining of the legendary survival horror." },
    { id: 42, name: "Resident Evil Village", genre: "horror", price: 39.99, rating: 4.6, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1196590/capsule_616x353.jpg", category: "Survival Horror", platform: "Steam", developer: "CAPCOM", description: "Experience survival horror like never before in Resident Evil Village." },
    { id: 43, name: "Alan Wake 2", genre: "horror", price: 59.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/capsule_616x353.jpg", category: "Psychological Horror", platform: "Steam", developer: "Remedy Entertainment", description: "A string of ritualistic murders brings FBI Agent Saga Anderson to Bright Falls." },
    { id: 44, name: "Dead Space Remake", genre: "horror", price: 59.99, rating: 4.7, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1693940/capsule_616x353.jpg", category: "Survival Horror", platform: "Steam", developer: "Motive Studio", description: "The sci-fi survival horror classic Dead Space returns, completely rebuilt from the ground up." },
    { id: 45, name: "Outlast", genre: "horror", price: 19.99, rating: 4.5, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/238320/capsule_616x353.jpg", category: "Survival Horror", platform: "Steam", developer: "Red Barrels", description: "Hell is an experiment you can't survive in Outlast, a first-person survival horror game." },
    { id: 46, name: "Amnesia: The Bunker", genre: "horror", price: 24.99, rating: 4.4, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1944230/capsule_616x353.jpg", category: "Survival Horror", platform: "Steam", developer: "Frictional Games", description: "Amnesia: The Bunker is a first-person horror game from the makers of SOMA and Amnesia." },
    { id: 47, name: "Lethal Company", genre: "horror", price: 9.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1966720/capsule_616x353.jpg", category: "Co-op Horror", platform: "Steam", developer: "Zeekerss", description: "A co-op horror about scavenging at abandoned moons to sell scrap to the Company!" },
    { id: 48, name: "Phasmophobia", genre: "horror", price: 13.99, rating: 4.6, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/739630/capsule_616x353.jpg", category: "Co-op Horror", platform: "Steam", developer: "Kinetic Games", description: "Phasmophobia is a 4 player online co-op psychological horror game." },
    
    // ====== SPORTS GAMES ======
    { id: 49, name: "EA Sports FC 24", genre: "sports", price: 69.99, rating: 4.0, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2195250/capsule_616x353.jpg", category: "Football", platform: "Steam", developer: "EA Sports", description: "EA Sports FC 24 is a new era for The World's Game." },
    { id: 50, name: "NBA 2K24", genre: "sports", price: 69.99, rating: 3.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2411890/capsule_616x353.jpg", category: "Basketball", platform: "Steam", developer: "Visual Concepts", description: "NBA 2K24 celebrates basketball culture with unmatched authenticity." },
    { id: 51, name: "Forza Horizon 5", genre: "sports", price: 59.99, rating: 4.7, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/capsule_616x353.jpg", category: "Racing", platform: "Steam", developer: "Playground Games", description: "Explore the vibrant open world landscapes of Mexico with unlimited, fun driving action." },
    { id: 52, name: "F1 24", genre: "sports", price: 69.99, rating: 4.2, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2488620/capsule_616x353.jpg", category: "Racing", platform: "Steam", developer: "Codemasters", description: "Be one of the 20 with EA Sports F1 24, the official video game of the 2024 FIA Formula One World Championship." },
    { id: 53, name: "Rocket League", genre: "sports", price: 0, rating: 4.5, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/252950/capsule_616x353.jpg", category: "Soccer Racing", platform: "Steam", developer: "Psyonix", description: "Rocket League is a high-powered hybrid of arcade-style soccer and vehicular mayhem." },
    { id: 54, name: "Madden NFL 24", genre: "sports", price: 69.99, rating: 3.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2498940/capsule_616x353.jpg", category: "American Football", platform: "Steam", developer: "EA Tiburon", description: "Experience the most realistic gameplay yet with new FieldSENSE features." },
    
    // ====== STRATEGY GAMES ======
    { id: 55, name: "Civilization VI", genre: "strategy", price: 59.99, rating: 4.6, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/289070/capsule_616x353.jpg", category: "4X Strategy", platform: "Steam", developer: "Firaxis Games", description: "Civilization VI offers new ways to interact with your world and expand your empire." },
    { id: 56, name: "Age of Empires IV", genre: "strategy", price: 39.99, rating: 4.5, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1466860/capsule_616x353.jpg", category: "RTS", platform: "Steam", developer: "Relic Entertainment", description: "One of the most beloved real-time strategy games returns to glory with Age of Empires IV." },
    { id: 57, name: "Total War: Warhammer III", genre: "strategy", price: 59.99, rating: 4.4, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1142710/capsule_616x353.jpg", category: "Strategy", platform: "Steam", developer: "CREATIVE ASSEMBLY", description: "The cataclysmic conclusion to the Total War: WARHAMMER trilogy is here." },
    { id: 58, name: "Crusader Kings III", genre: "strategy", price: 49.99, rating: 4.7, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1158310/capsule_616x353.jpg", category: "Grand Strategy", platform: "Steam", developer: "Paradox Development Studio", description: "Crusader Kings III is the heir to a long legacy of historical grand strategy experiences." },
    { id: 59, name: "XCOM 2", genre: "strategy", price: 39.99, rating: 4.7, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/268500/capsule_616x353.jpg", category: "Turn-Based Strategy", platform: "Steam", developer: "Firaxis Games", description: "XCOM 2 is the sequel to the award-winning strategy game, XCOM: Enemy Unknown." },
    { id: 60, name: "Cities: Skylines II", genre: "strategy", price: 49.99, rating: 4.0, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/949230/capsule_616x353.jpg", category: "City Builder", platform: "Steam", developer: "Colossal Order", description: "Raise a city from the ground up and transform it into the thriving metropolis only you can imagine." },
    
    // ====== INDIE GAMES ======
    { id: 61, name: "Hollow Knight", genre: "action", price: 14.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/capsule_616x353.jpg", category: "Metroidvania", platform: "Steam", developer: "Team Cherry", description: "Forge your own path in Hollow Knight! An epic action adventure through a vast ruined kingdom." },
    { id: 62, name: "Stardew Valley", genre: "adventure", price: 14.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/capsule_616x353.jpg", category: "Farming Sim", platform: "Steam", developer: "ConcernedApe", description: "Stardew Valley is an open-ended country-life RPG with support for 1-8 players." },
    { id: 63, name: "Hades", genre: "action", price: 24.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/capsule_616x353.jpg", category: "Roguelike", platform: "Steam", developer: "Supergiant Games", description: "Defy the god of the dead as you hack and slash out of the Underworld in this rogue-like dungeon crawler." },
    { id: 64, name: "Celeste", genre: "action", price: 19.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/504230/capsule_616x353.jpg", category: "Platformer", platform: "Steam", developer: "Maddy Makes Games", description: "Help Madeline survive her demons on her journey to the top of Celeste Mountain." },
    { id: 65, name: "Dead Cells", genre: "action", price: 24.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/588650/capsule_616x353.jpg", category: "Roguelike", platform: "Steam", developer: "Motion Twin", description: "Dead Cells is a roguelike, Castlevania-inspired action-platformer." },
    { id: 66, name: "Undertale", genre: "rpg", price: 9.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/391540/capsule_616x353.jpg", category: "RPG", platform: "Steam", developer: "tobyfox", description: "The RPG game where you don't have to destroy anyone." },
    { id: 67, name: "Terraria", genre: "adventure", price: 9.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/capsule_616x353.jpg", category: "Sandbox", platform: "Steam", developer: "Re-Logic", description: "Dig, fight, explore, build! Nothing is impossible in this action-packed adventure game." },
    { id: 68, name: "Vampire Survivors", genre: "action", price: 4.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1794680/capsule_616x353.jpg", category: "Roguelike", platform: "Steam", developer: "poncle", description: "Vampire Survivors is a gothic horror casual game with rogue-lite elements." },
    { id: 69, name: "Balatro", genre: "strategy", price: 14.99, rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2379780/capsule_616x353.jpg", category: "Roguelike", platform: "Steam", developer: "LocalThunk", description: "Balatro is a hypnotically satisfying deckbuilder where you play illegal poker hands." },
    { id: 70, name: "Inscryption", genre: "strategy", price: 19.99, rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1092790/capsule_616x353.jpg", category: "Card Game", platform: "Steam", developer: "Daniel Mullins Games", description: "Inscryption is an inky black card-based odyssey that blends deckbuilding roguelike elements." }
];

const dealsData = [
    { id: 1, name: "Red Dead Redemption 2", originalPrice: 59.99, salePrice: 23.99, discount: 60, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/capsule_616x353.jpg", platform: "Steam", description: "Winner of over 175 Game of the Year Awards." },
    { id: 2, name: "Cyberpunk 2077", originalPrice: 59.99, salePrice: 29.99, discount: 50, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/capsule_616x353.jpg", platform: "Steam", description: "Open-world action-adventure RPG set in Night City." },
    { id: 3, name: "The Witcher 3 GOTY", originalPrice: 49.99, salePrice: 14.99, discount: 70, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/capsule_616x353.jpg", platform: "Steam", description: "The complete edition of the award-winning RPG." },
    { id: 4, name: "DOOM Eternal", originalPrice: 39.99, salePrice: 13.99, discount: 65, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/782330/capsule_616x353.jpg", platform: "Steam", description: "Hell's armies have invaded Earth. Become the Slayer." },
    { id: 5, name: "Resident Evil Village", originalPrice: 39.99, salePrice: 15.99, discount: 60, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1196590/capsule_616x353.jpg", platform: "Steam", description: "Experience survival horror like never before." },
    { id: 6, name: "Monster Hunter: World", originalPrice: 29.99, salePrice: 14.99, discount: 50, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/582010/capsule_616x353.jpg", platform: "Steam", description: "Welcome to a new world of monster hunting." },
    { id: 7, name: "Hades", originalPrice: 24.99, salePrice: 12.49, discount: 50, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/capsule_616x353.jpg", platform: "Steam", description: "Defy the god of the dead in this rogue-like." },
    { id: 8, name: "Dead Cells", originalPrice: 24.99, salePrice: 8.74, discount: 65, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/588650/capsule_616x353.jpg", platform: "Steam", description: "A roguelike, Castlevania-inspired action-platformer." },
    { id: 9, name: "Sekiro: Shadows Die Twice", originalPrice: 59.99, salePrice: 29.99, discount: 50, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/814380/capsule_616x353.jpg", platform: "Steam", description: "Carve your path to vengeance in this action-adventure." },
    { id: 10, name: "Devil May Cry 5", originalPrice: 29.99, salePrice: 11.99, discount: 60, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/601150/capsule_616x353.jpg", platform: "Steam", description: "The ultimate Devil Hunter is back in style." },
    { id: 11, name: "Batman: Arkham Knight", originalPrice: 19.99, salePrice: 4.99, discount: 75, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/208650/capsule_616x353.jpg", platform: "Steam", description: "Batman faces the ultimate threat against Gotham." },
    { id: 12, name: "Nier: Automata", originalPrice: 39.99, salePrice: 15.99, discount: 60, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/524220/capsule_616x353.jpg", platform: "Steam", description: "Androids battle to reclaim the planet." }
];

const comingSoonData = [
    { id: 1, name: "Grand Theft Auto VI", releaseDate: "2025-12-31", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/capsule_616x353.jpg", description: "The next chapter in the legendary Grand Theft Auto series. Set in Vice City.", platform: "Steam" },
    { id: 2, name: "Death Stranding 2", releaseDate: "2025-06-15", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1190460/capsule_616x353.jpg", description: "Hideo Kojima's next masterpiece continues the journey.", platform: "Steam" },
    { id: 3, name: "Fable", releaseDate: "2025-09-20", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2909300/capsule_616x353.jpg", description: "Return to Albion in this magical open-world RPG adventure.", platform: "Steam" },
    { id: 4, name: "Avowed", releaseDate: "2025-02-18", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1182400/capsule_616x353.jpg", description: "A first-person fantasy RPG from Obsidian Entertainment.", platform: "Steam" },
    { id: 5, name: "Civilization VII", releaseDate: "2025-02-11", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/289070/capsule_616x353.jpg", description: "The next evolution in the legendary strategy series.", platform: "Steam" },
    { id: 6, name: "Monster Hunter Wilds", releaseDate: "2025-02-28", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/582010/capsule_616x353.jpg", description: "Hunt massive monsters in a dynamic, ever-changing world.", platform: "Steam" }
];

const blogData = [
    { id: 1, title: "Best Games of 2025: Complete Guide", category: "Reviews", date: "Jan 15, 2025", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/capsule_616x353.jpg", excerpt: "Discover the most anticipated games coming this year and why they should be on your radar.", content: "2025 is shaping up to be an incredible year for gaming..." },
    { id: 2, title: "Steam Winter Sale: Best Deals Under $20", category: "Deals", date: "Jan 12, 2025", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/capsule_616x353.jpg", excerpt: "Our picks for the best gaming deals you can grab right now.", content: "Looking for great games on a budget? We've got you covered..." },
    { id: 3, title: "Elden Ring DLC: Shadow of the Erdtree Review", category: "Reviews", date: "Jan 10, 2025", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/capsule_616x353.jpg", excerpt: "A comprehensive review of the massive expansion.", content: "FromSoftware has done it again with Shadow of the Erdtree..." },
    { id: 4, title: "Best Gaming Setups of 2024", category: "Hardware", date: "Jan 8, 2025", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/capsule_616x353.jpg", excerpt: "Get inspired by these incredible gaming setups.", content: "Check out the most impressive gaming setups from the community..." },
    { id: 5, title: "Free to Play Games Worth Your Time", category: "Guides", date: "Jan 5, 2025", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/capsule_616x353.jpg", excerpt: "The best free games that offer premium experiences.", content: "Who says you need to spend money to have fun?..." },
    { id: 6, title: "Co-op Games to Play With Friends", category: "Guides", date: "Jan 3, 2025", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1426210/capsule_616x353.jpg", excerpt: "Top picks for gaming sessions with friends.", content: "Looking for the perfect game to play with friends?..." }
];

const categoriesData = [
    { name: "Action", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/capsule_616x353.jpg", count: 25, description: "Fast-paced combat, epic battles, and adrenaline-pumping action." },
    { name: "RPG", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/capsule_616x353.jpg", count: 20, description: "Deep stories, character progression, and immersive worlds." },
    { name: "Adventure", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/capsule_616x353.jpg", count: 18, description: "Explore vast worlds and uncover hidden secrets." },
    { name: "Shooter", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/capsule_616x353.jpg", count: 15, description: "Test your aim in tactical shooters and battle royales." },
    { name: "Strategy", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/289070/capsule_616x353.jpg", count: 12, description: "Plan, build, and conquer in strategic gameplay." },
    { name: "Horror", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/capsule_616x353.jpg", count: 8, description: "Face your fears in terrifying survival horror." },
    { name: "Sports", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/capsule_616x353.jpg", count: 6, description: "Experience the thrill of competitive sports." },
    { name: "Indie", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/capsule_616x353.jpg", count: 30, description: "Unique and creative games from independent developers." }
];

// ====== UTILITY FUNCTIONS ======

// Get URL parameters
function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Format price
function formatPrice(price) {
    return price === 0 ? '<span class="free-price">Free to Play</span>' : '$' + price.toFixed(2);
}

// Render stars
function renderStars(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        if (i < Math.floor(rating)) {
            stars += '★';
        } else if (i < rating) {
            stars += '⭑';
        } else {
            stars += '☆';
        }
    }
    return stars;
}

// Show toast notification
function showToast(message, type) {
    type = type || 'success';
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    toast.innerHTML = '<span>' + message + '</span>';
    toastContainer.appendChild(toast);
    
    setTimeout(function() {
        toast.classList.add('show');
    }, 10);
    
    setTimeout(function() {
        toast.classList.remove('show');
        setTimeout(function() {
            toast.remove();
        }, 300);
    }, 3000);
}

// Handle image error - use default image
function handleImageError(img) {
    img.onerror = null;
    img.src = DEFAULT_IMAGE;
}

// ====== CART FUNCTIONS ======
function getCart() {
    return JSON.parse(localStorage.getItem('gxstore_cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('gxstore_cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(game) {
    let cart = getCart();
    const existingItem = cart.find(function(item) { return item.id === game.id; });
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: game.id,
            name: game.name,
            price: game.salePrice || game.price,
            image: game.image,
            quantity: 1
        });
    }
    
    saveCart(cart);
    showToast(game.name + ' added to cart!', 'success');
}

function addToCartRaw(item) {
    let cart = getCart();
    // For gift cards, each different amount is unique but same denomination stacks
    const existingItem = cart.find(function(i) { return i.id === item.id; });
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(item);
    }
    saveCart(cart);
    const emoji = item.isGiftCard ? ' 🎁' : '';
    showToast(item.name + ' added to cart!' + emoji, 'success');
}

function removeFromCart(gameId) {
    let cart = getCart();
    cart = cart.filter(function(item) { return item.id != gameId; });
    saveCart(cart);
    showToast('Item removed from cart', 'info');
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce(function(sum, item) { return sum + item.quantity; }, 0);
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) {
        cartCountEl.textContent = count;
    }
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce(function(sum, item) { return sum + (item.price * item.quantity); }, 0);
}

// ====== WISHLIST FUNCTIONS ======
function getWishlist() {
    return JSON.parse(localStorage.getItem('gxstore_wishlist')) || [];
}

function saveWishlist(wishlist) {
    localStorage.setItem('gxstore_wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

function toggleWishlist(game) {
    let wishlist = getWishlist();
    const index = wishlist.findIndex(function(item) { return item.id == game.id; });
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(game.name + ' removed from wishlist', 'info');
    } else {
        wishlist.push({
            id: game.id,
            name: game.name,
            price: game.price,
            image: game.image,
            rating: game.rating
        });
        showToast(game.name + ' added to wishlist!', 'success');
    }
    
    saveWishlist(wishlist);
}

function isInWishlist(gameId) {
    const wishlist = getWishlist();
    return wishlist.some(function(item) { return item.id == gameId; });
}

function updateWishlistCount() {
    const wishlist = getWishlist();
    const wishlistCountEl = document.getElementById('wishlistCount');
    if (wishlistCountEl) {
        wishlistCountEl.textContent = wishlist.length;
    }
}

// ====== THEME FUNCTIONS ======
function getTheme() {
    return localStorage.getItem('gxstore_theme') || 'light';
}

function setTheme(theme) {
    localStorage.setItem('gxstore_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
}

function toggleTheme() {
    const currentTheme = getTheme();
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// ====== POPUP FUNCTIONS - SHOW ONLY ONCE ======
function hasSeenPopup() {
    return sessionStorage.getItem('gxstore_popup_seen') === 'true';
}

function markPopupSeen() {
    sessionStorage.setItem('gxstore_popup_seen', 'true');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    const theme = getTheme();
    document.documentElement.setAttribute('data-theme', theme);
    updateCartCount();
    updateWishlistCount();
});
