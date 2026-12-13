
// Spiele: Name, Farben, beliebt?, Tools (nur eigene Produkte)
const B="FPS-Boost", V="Game-VPN", C="Crosshair", H="Highlights";
const SPIELE=[
 ["Rob Run","#121216","#ff8a3d",1,[B,V,C]],
 ["Fortnite","#140708","#e1262d",1,[B,V,C]],
 ["Spoofer","#0d0b06","#f5b400",1,[]],
].sort((a,b)=>a[0].localeCompare(b[0]));

const KFARBE={"Rob Run": "#e55f04", "Fortnite": "#ea0001", "Spoofer": "#f1b60f"};
const BANNER={"Rob Run":"bilder/robrun.webp","Fortnite":"bilder/fortnite.webp","Spoofer":"bilder/spoofer-kat5.webp"};
const ART={"Rob Run":`<svg class="art" viewBox="0 0 220 150" aria-hidden="true">
 <defs><linearGradient id="rr-g" x1="0" x2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff3d7f"/></linearGradient>
 <radialGradient id="rr-l" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff3d7f" stop-opacity=".55"/><stop offset="1" stop-color="#ff3d7f" stop-opacity="0"/></radialGradient></defs>
 <circle cx="95" cy="70" r="70" fill="url(#rr-l)"/>
 <g stroke="#ffd23f" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M8 62h34M2 80h40M14 98h28"/></g>
 <!-- Beine -->
 <path d="M92 100 74 122 58 120" fill="none" stroke="#1b1424" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M100 98 118 116 112 138" fill="none" stroke="#2a2036" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M50 117h16l2 8H48z M104 134h18l1 8h-20z" fill="#ff3d7f"/>
 <!-- Koerper gestreift -->
 <rect x="80" y="56" width="32" height="48" rx="12" fill="#f2f2f7"/>
 <path d="M80 66h32M80 78h32M80 90h32" stroke="#1b1424" stroke-width="6"/>
 <!-- Arme -->
 <path d="M84 64 66 80 58 72" fill="none" stroke="#f2f2f7" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M108 64 126 70 136 58" fill="none" stroke="#f2f2f7" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
 <!-- Beutel -->
 <path d="M130 52c-4-10 2-16 10-14l2-6 6 4c10 2 18 14 14 26-4 12-26 12-32-10z" fill="#c9a56a" stroke="#1b1424" stroke-width="3"/>
 <text x="146" y="62" font-size="16" font-weight="900" fill="#1b1424" text-anchor="middle" font-family="system-ui">$</text>
 <!-- Kopf mit Maske -->
 <circle cx="96" cy="38" r="18" fill="#f0c9a0"/>
 <path d="M78 34a18 18 0 0 1 36 0z" fill="#1b1424"/>
 <rect x="78" y="34" width="36" height="9" rx="4" fill="#1b1424"/>
 <circle cx="89" cy="38.5" r="3" fill="#fff"/><circle cx="103" cy="38.5" r="3" fill="#fff"/>
 <path d="M90 48q6 4 12 0" fill="none" stroke="#1b1424" stroke-width="2.5" stroke-linecap="round"/>
 <path d="M112 30 130 22 126 34z" fill="#1b1424"/>
</svg>`};
// Produkte pro Spiel (Preis null = Preis im Discord)
// Anbieter pro Spiel: [Produktname, Preis ab, Waehrung]
const PRODUKTE={"Rob Run":[
 ["Fecurity – Rob Run",5.99,"€"],
 ["Ancient – Rob Run",5.49,"€"],
 ["Dullwave – Rob Run",5.99,"€"],
 ["Pussycat – Rob Run",5.99,"€"],
 ["Arcane – Rob Run",4.49,"€"],
 ["Ghost – Rob Run",3.99,"€"],
 ["Phoenix Internal – Rob Run",3.99,"€"],
 ["Phoenix External – Rob Run",3.49,"€"],
],"Fortnite":[
 ["Fecurity – Fortnite",8.99,"€"],
 ["Ancient – Fortnite",4.49,"€"],
 ["Dullwave – Fortnite",5.99,"€"],
 ["Arcane – Fortnite",5.99,"€"],
 ["Ghost – Fortnite",4.49,"€"],
 ["Aptitude – SmartAI",11.99,"€"],
],"Spoofer":[
 ["Reported Spoofer",29.49,"€"],
]};
// Fortnite: Status live vom Waechter (status.json "alle")
const FNSKU={"Fecurity – Fortnite":"FECFN","Ancient – Fortnite":"ANCFN","Dullwave – Fortnite":"DWFN","Arcane – Fortnite":"ARCFNITE","Ghost – Fortnite":"GHSFNE1D","Fecurity – Rob Run":"FECROBRUN","Ancient – Rob Run":"ANCROBRNN","Dullwave – Rob Run":"DWROBRUN","Pussycat – Rob Run":"PUSSROB","Arcane – Rob Run":"ARCROBRN","Ghost – Rob Run":"GHTROBRNF1D","Phoenix Internal – Rob Run":"PHOERBI","Phoenix External – Rob Run":"PHOERBE"};
let ALLE={};try{ALLE=JSON.parse(localStorage.gbSt).alle||{}}catch(e){}
const fnSt=n=>FNSKU[n]?(ALLE[FNSKU[n]]||"update"):null;
const ST=n=>{const t=fnSt(n);return t&&t!=="online"?t:null};
const ROT=n=>{const t=ST(n);return t&&t!=="test"?t:null};
const ICO_U='<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.6 7.6 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.6 7.6 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.6 7.6 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.6 7.6 0 0 0 1.7-1l2.5 1 2-3.5zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/></svg>',ICO_T='<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M22.7 19 13.6 9.9a6 6 0 0 0-7.9-7.6l3.9 3.9-2.8 2.8-4-3.9a6 6 0 0 0 7.7 7.9l9.1 9.1a1 1 0 0 0 1.4 0l1.7-1.7a1 1 0 0 0 0-1.4z"/></svg>';
const ROTTXT={update:ICO_U+"UPDATING",test:ICO_T+"WORKING / TESTING",offline:"● OFFLINE"};
const DC="https://discord.gg/rfyZmTQSS7";
// echte Mitgliederzahl vom Discord-Server (oeffentliche Einladungs-Abfrage)
const dcZeig=d=>{
  const m=d.approximate_member_count,o=d.approximate_presence_count;if(!m)return;
  document.getElementById("online").firstChild.nodeValue=String(o);
  document.querySelectorAll(".dc-live").forEach(x=>x.innerHTML=`<span><i></i>${o} online</span><span><i class="g"></i>${m} Mitglieder</span>`);
};
try{dcZeig(JSON.parse(localStorage.gbDc))}catch(e){}
fetch("https://discord.com/api/v9/invites/rfyZmTQSS7?with_counts=true").then(r=>r.json()).then(d=>{if(d.approximate_member_count)localStorage.gbDc=JSON.stringify({approximate_member_count:d.approximate_member_count,approximate_presence_count:d.approximate_presence_count});dcZeig(d)}).catch(()=>{});
// Details pro Produkt (optional). plaene: [Laufzeit, Preis, beliebt?]
const DETAILS={
 "Pussycat – Rob Run":{chips:["Unterstützt Steam","Unterstützt Intel & AMD","Grafikkarte Nvidia & AMD","Windows 10 & 11"],karte:"bilder/pussycat/banner-v2.webp",bilder:["bilder/pussycat/banner-v2.webp","bilder/pussycat/1.png","bilder/pussycat/2.png","bilder/pussycat/3.png","bilder/pussycat/menue1.png","bilder/pussycat/menue2.png"],plaene:[["1 Tag",5.99],["7 Tage",22.49,1],["30 Tage",36.99]],
  features:{"Aimbot": ["Enable", "Aimbot Mode (Memory / Mouse Aim)", "Memory Aim", "Mouse Aim", "Aimbot Hitbox (Head, Neck, Body)", "Max Distance", "Smoothness", "Aimbot Key", "Draw FOV", "Filled FOV", "Aimbot FOV", "No Recoil", "No Sway", "No Spread"], "Players ESP": ["Show Players", "Draw Box", "Box Style (Full / Cornered)", "Skeleton", "Snapline", "Snaplines Style", "Ignore Dead", "Ignore Knocked", "Ignore Clan", "Player Categories (Cops, Robbers, Civilians)", "Max Distance", "Player Name", "Clan Tag", "Role", "Held Item", "Item Icons", "Armor", "Armor Color", "State", "Health", "Distance", "ID", "Font Size"], "Vehicles ESP": ["Show Vehicles", "Only Occupied Vehicles", "Hide Own Vehicle", "Hide Vehicle I Am In", "Snapline", "3D Box", "Vehicle Name", "Distance", "Owner", "Speed", "Status"], "Bots ESP": ["Show NPC", "Ignore Dead", "Name", "State", "Distance"], "CCTV ESP": ["Show Cameras", "Distance", "Hide Broken Cameras", "Camera Colors", "View Zone", "Zone Fill", "Fill", "Max Distance"], "Items ESP": ["Show Items", "Item Icons", "Distance", "Hide Empty Objects", "Max Distance", "Rarity Filter", "Price Filter", "Min Price", "Max Price", "Weapons", "Ammo", "Armor", "Equipment", "Others", "Base Price", "Sell Price", "Rarity", "Count", "Durability", "Magazine Capacity", "Inventory Size", "Details Color", "Rarity Colors"], "Objects ESP": ["Show Objects", "Item Icons", "Distance", "State", "Hide Empty Objects", "Max Distance", "Loot Nodes", "Cargo", "Cash Chargers", "Cash Nodes", "Player Bags", "Bag Contents", "Vehicle Trunks", "Security Panels", "Alarm State", "Doors", "Safe Doors", "Containers", "Hide Spots", "Others"], "Radar Hack": ["Show Radar", "Rotate with Camera", "Grid", "Role", "Distance", "Show Items", "Item Names", "Local Player", "Size", "Range", "Dot Size", "Opacity", "X / Y Position"], "Sonstiges": ["Overlay FPS", "Player Count", "List Players", "Crosshair", "Save Config", "Load Config", "Battle Mode", "Menu Key", "Language (English / Russian)"]}},
 "Dullwave – Rob Run":{chips:["Unterstützt Intel & AMD","Vollbild, Fenster & Randlos","Windows 10 (1903 – 22H2)","Windows 11 (21H2 – 26H2)"],
  plaene:[["1 Tag",5.99],["3 Tage",10.49],["7 Tage",20.49,1],["30 Tage",34.99]],
  karte:"bilder/dullwave/banner-v5.webp",bilder:["bilder/dullwave/banner-v5.webp","bilder/dullwave/1.webp","bilder/dullwave/2.webp"],
  features:{
   "Aimbot":["Enable","Ignore Knocked","Only Visible","Prediction","Silent Aim","Aim Lock","RCS","Bind","Bone Selection","Draw Snapline","Draw FOV","FOV","Smooth X / Smooth Y","Target Switch Delay","Target Switch Smooth","Distance"],
   "Targets":["On Civilians","On Robbers","On Cops"],
   "Vehicle":["Cars","Helicopters","Show Owner","Show Speed","Show Engine","Show Cargo","Show Trunk"],
   "Player ESP (Cops / Robbers / Civilians)":["Enable","Death Point","Arrow ESP","Draw Box","Weapon","Corpse","Visible Check","Nickname","Skeleton","Clan Tag","Distance","Snapline","Armor","Role","Render Distance"],
   "Loot":["Enable","Containers","Bags Loot","Loot","Render Distance"],
   "Objects":["Enable","Security Cameras","Electrical Panels","Hidden Places","Doors","Bases","NPC","Render Distance"],
   "Skins":["Body","Bag","Mask","Keychain","Hair","Head","Weapon"],
   "Misc":["Instant Loot Reveal","Instant Loot Search","Auto Transfer","Sort Container","Bullet Tracers","FOV Changer","Player List","Free Cam","Radar"],
   "Settings":["Battle Mode","ESP Text Background","ESP Overlay Fade","Menu Text Size","ESP Text Size","Language"]}},
 "Ancient – Rob Run":{karte:"bilder/ancient/banner-v2.webp",bilder:["bilder/ancient/banner-v2.webp","bilder/ancient/1.png","bilder/ancient/2.webp","bilder/ancient/3.webp"],
  features:{
   "Aimbot":["Enable or disable the aimbot","Select the aiming mode (Aim Mode)","Assign the activation key","Choose target bones","Select target character roles","Target visible players only","Lock the selected target (Lock Target)","Adjust the aiming field of view (FOV)","Set the maximum aiming distance","Adjust aiming smoothness","Adjust hit chance","Display the FOV indicator","Display the selected target point"],
   "Player ESP":["ESP for police, robbers and civilians","Enable or disable player ESP","Display player boxes","Display player skeletons","Show character names","Show character roles","Show held weapons","Display distance to players","Display armor information","Show downed-player status","Indicate players inside vehicles","Off-screen player arrows","Hide dead players","Set player ESP render distance"],
   "Model Effects":["Player model highlighting (Chams)","Model glow effect (Glow)","Model effects for police, robbers and civilians"],
   "Vehicle ESP":["Display vehicles","Identify police vehicles","Set vehicle render distance"],
   "Navigation and World Objects":["Display doors","Show exit markers","Set world-object render distance"],
   "Grenades and Police Calls":["Display grenades","Off-screen grenade indicators","Police call timer","Set projectile and alert render distance"],
   "Bullet Tracers":["Enable bullet tracers","Set tracer lifetime"],
   "Item and Storage ESP":["Display items","Container ESP","Bag ESP","Display cash","Display crates and weapon cases","Display shelves","Hide empty objects","Display cargo","Display base cash objects","Set loot render distance"],
   "Loot Filters":["Show item prices","Rarity-based colors","Minimum price filter","Filter items by quality","Select the displayed price type"],
   "Map and Minimap":["In-game minimap","Full map","Vehicle markers on the map","Player labels on the map","Hide ESP elements while viewing the map"],
   "Player Warnings":["Nearby-player warning","Look At You indicator","Set warning distance","Warnings for police","Warnings for robbers","Warnings for civilians"],
   "Gameplay Options":["Instant Search","No Spread","No Recoil","Force Auto option"],
   "Free Camera":["Enable free camera","Adjust camera movement speed","Free-camera boost"],
   "Overlay Settings":["Show FPS","Battle Mode","Overlay FPS limit","Interface language selection"],
   "Configurations":["Enter a configuration name","Create a new config","Import config","Save config","Load config","Delete config","Export config"]},
  plaene:[["1 Tag",5.49],["7 Tage",18.99,1],["30 Tage",36.99]],
  chips:["Unterstützt Windows 10/11","Unterstützt Intel & AMD","Undetected & sicher","Unterstützt Steam"]},
 "Arcane – Rob Run":{karte:"bilder/arcane/banner-v2.webp",bilder:["bilder/arcane/banner-v2.webp",...[1,2,3,4].map(i=>`bilder/arcane/${i}.png`)],plaene:[["1 Tag",4.49],["3 Tage",8.99],["7 Tage",19.99,1],["30 Tage",38.99]],
  chips:["Fenster/Randlos (Stream Proof)","Unterstützt Steam","Unterstützt Intel & AMD","Windows 10 & 11 x64"],
  features:{
   "Aimbot":["Weapon Categories (General, Pistols, Assault Rifles, Other)","Enable","Keybind","Force Aim Key","In Scope","Lock Target","Shift to Head","Max Distance","Target Switch Delay","Humanization System (Strength)","Ignore Dead","Ignore in Vehicle","Ignore Knocked","Target (Police, Robbers, Civilians, NPCs)","Bone Selection Method (Selected Bones, Closest Bone)","Target Bones (Head, Neck, Body, Pelvis)","Activation (Hold, Always)","Prediction (Strength)","Prediction Cross (Crosshair Size)","Adaptive FOV","Draw FOV Border (Thickness)","Draw FOV Background","Draw Locked Target","FOV Size","Smoothness"],
   "Players ESP":["Categories (Police, Robbers, Civilians)","Enable","ESP Preview","ESP Style (No Background, With Background)","Max Distance","Bounding Box (2D, 3D, Box, Corners)","Box Height","Box Width","Fill Box (Solid, Gradient)","Skeleton (Thickness, Head Circle, Distance Fade)","Line to Enemy (Color, Position)","Hide Dead","Hide Team","Team Colors (Box Color, Skeleton Color)","Hide Knocked","Knocked Colors (Box Color, Skeleton Color)","Name","Clan Tag","Role","Held Item","Armor","State","Health","In Vehicle","Vehicle Colors (Box Color, Skeleton Color)","Distance","ID"],
   "NPC ESP":["Enable","ESP Preview","ESP Style (No Background, With Background)","Max Distance","Hide Dead","Bounding Box (2D, 3D, Box, Corners)","Name","State","Distance"],
   "Vehicle ESP":["Enable","ESP Style (No Background, With Background)","Max Distance","Only Occupied","Hide Own Vehicle","Hide Vehicle I Am In","Bounding Box (2D, 3D, Box, Corners)","Front Face (Fill)","Fill Box (Solid, Gradient)","Line to Vehicle (Color, Position)","Vehicle Name","Distance","Owner","Driver","Speed","Status"],
   "Camera ESP":["Enable","Max Distance","Distance","Hide Broken","Colors (Normal Camera, Broken Camera, Alarm)","View Zone (Fill)"],
   "Items ESP":["Enable","Max Distance","Distance","Hide Empty","Objects (Loot, Loot Points, Cargo, Cash Chargers)","Loot Categories (Weapons, Ammo, Armor, Equipment)"],
   "Radar":["Enable","Distance Rings","FOV Cone","Scale by Distance","Zoom","Size","Transparency","Entities (Police, Robbers, Civilians, NPCs)","Max Distance","Show on Rim"],
   "Offscreen Arrows":["Enable","Range","Size","Max Distance"],
   "Misc":["No Recoil","No Sway","No Spread"],
   "Battle Mode":["Keybind","Show Indicator","Compact Info","Hide Dead","Hide Radar","Hide Off-Screen","Hide (Police, Robbers, Others, Vehicles)"],
   "Settings":["Menu Key","Unload Key","DPI Scale (100%, 125%, 150%)","VSync","FPS Limit","Theme (Dark, Light)","Watermark","Layout (Two Columns, One Column)","Language (English, Russian, Chinese)"],
   "Configurations":["Create New","Launch","Save","Edit Name","Remove"]}},
 "Fecurity – Rob Run":{karte:"bilder/fecurity/banner.webp",bilder:["bilder/fecurity/banner.webp",...[1,2,3,4].map(i=>`bilder/fecurity/${i}.webp`)],plaene:[["1 Tag",5.99],["7 Tage",18.99,1],["30 Tage",36.99]],
  chips:["Unterstützt Windows 10/11","Unterstützt Intel & AMD","Undetected & sicher","Unterstützt Steam"],
  features:{
   "Aimbot":["Vectored Aim","Silent Aim","Movement Prediction","Spread Prediction","No Spread (Silent Aim)","At Shoot","Visible Only","Enemy Only","Vertical Aim Speed","Horizontal Aim Speed","FOV","Target Switch Delay","Nearest Coefficient","Maximum Distance","Ignore Knocked","Include NPCs","Aim Keys","Toggle Key","Hitbox Priority Key","Hitbox Priorities","Hand Aim Point"],
   "Visuals":["Enemy Only","Box","Box Outline","Skeleton","Skeleton Thickness","Maximum Distance","Maximum Corpse Distance","Corpses ESP","Nickname","Distance","Held Item","Aiming at You","Reloading Tag","Role Visibility Colors","Enemy / Team ESP Colors","Player Glow","Players Chams","Projectile ESP","NPC ESP","Objects ESP","Items ESP","Cars ESP","Bases ESP"],
   "Misc":["Invisible Opacity","No-Recoil","Auto Pistol","Triggerbot","Radar","HUD","Player List","Free Camera","Screen Protection","Skin Changer"]}},
 "Ghost – Rob Run":{plaene:[["1 Tag",3.99],["7 Tage",15.49,1],["30 Tage",28.99]],karte:"bilder/ghost/banner-v5.webp",chips:["Unterstützt Steam","Unterstützt Intel & AMD","Windows 10 & 11 x64 (21H2 – 26H1)"],bilder:["bilder/ghost/banner-v5.webp",...[1,2,3,4,5,6,7].map(i=>`bilder/ghost/${i}.webp`)],
  features:{"Aimbot":["Enable", "Aim Method (Mouse / Silent / Memory)", "Hitbox", "Target Priority", "Field of View", "Smoothness", "Target Lock", "Prediction", "Team Check", "Max Distance", "Shake", "Dead Zone", "Min / Max Reaction", "Max Speed", "Hit Chance", "Line to Target", "Preview"],
   "Visual":["Box", "Chams", "Skeleton", "Name", "Distance", "Weapon", "Role", "Armor", "Clan Tag", "Line", "View Direction", "Show Factions", "Weapon Selection (Icon / Text)", "Ignore Clan", "Preview"],
   "Radar":["Outline", "Background", "View Direction", "Dot Style", "Size", "Max Distance", "Dot Size", "Zoom"],
   "Loot":["Icons", "Weapon", "Ammo", "Armor", "Medications", "Keys", "Valuables", "Grenades", "Other", "Filter / Search Items", "Summary-Fenster"],
   "World":["Vehicles (Name & Distanz)", "Friends (mit Distanz)", "Containers", "Bags", "Cargo", "Loot Spots", "Cash", "Cameras"],
   "Settings":["Configs: Create, Delete, Save, Load", "Export / Import", "Watermark", "Binds Indicator", "Text Shadow", "Hide From Capture", "Combat Mode", "Crosshair", "V-Sync", "High Performance", "Menu Key", "DPI Scale"],
   "AI Chat":["AI Assistant (eingebauter Chatbot für Hilfe im Menü)"]}},
 "Fecurity – Fortnite":{karte:"bilder/fecurity/fn-banner9.webp",bilder:["bilder/fecurity/fn-banner9.webp",...[1,2,3,4].map(i=>`bilder/fecurity/fn-${i}.webp`)],chips:["Epic Games", "Nur Intel", "Win 10/11 (Pro empfohlen)", "UEFI Boot"],features:{"Visual": ["Granaten", "Fahrzeuge", "Spieler", "Health", "Distanz", "Name", "Skeleton", "Boxen"], "Aim Risk": ["Aimbot aktivieren", "Vector Aim", "FOV", "Distanz"]},plaene:[["1 Tag",8.99],["7 Tage",33.49,1],["30 Tage",71.99]]},
 "Ancient – Fortnite":{karte:"bilder/ancient/fn-banner9.webp",bilder:["bilder/ancient/fn-banner9.webp",...[1,2,3,4,5,6,7,8].map(i=>`bilder/ancient/fn-${i}.webp`)],chips:["Epic Games", "Intel & AMD", "Win 10/11 x64", "External + Spoofer", "Stream Proof"],features:{"Aim": ["Aimbot: Static / Curved", "Aim Bind + zweiter Bind", "Draw FOV, FOV, Smooth", "Aim Only Visible, Lock Target", "Ignore Knocked, Prediction", "Waffen-Kategorien (Rifle, SMG, Sniper …)", "Trigger Bot mit Delays", "Aim Bone: Head / Neck / Body / Nearest"], "Visual": ["Box, Skeleton, Line", "Name, Distance, Team", "Kills, Platform, Rank, Weapon", "Draw AI", "Radar"], "World": ["Loot ESP mit Rarity", "Weapon-Kategorien", "Farben & Distanz"], "Settings": ["FPS-Anzeige & FPS Locker", "Crosshair", "Textgrößen", "Configs: Add, Load, Share"]},plaene:[["1 Tag",4.49],["7 Tage",22.49,1],["30 Tage",44.49]]},
 "Dullwave – Fortnite":{karte:"bilder/dullwave/fn-banner9.webp",bilder:["bilder/dullwave/fn-banner9.webp",...[1,2,3,4].map(i=>`bilder/dullwave/fn-${i}.webp`)],chips:["Epic Games", "Intel & AMD", "Win 10 1903–22H2 / Win 11 21H2–25H2", "Fullscreen, Windowed, Borderless"],features:{"ESP": ["Player ESP", "Loot ESP", "(aktuell nur ESP)"]},plaene:[["1 Tag",5.99],["3 Tage",11.49],["7 Tage",19.99,1],["30 Tage",38.99]]},
 "Phoenix Internal – Rob Run":{karte:"bilder/phoenix/banner-int.webp",bilder:["bilder/phoenix/banner-int.webp",...[4,5,1,2,3].map(i=>`bilder/phoenix/${i}.webp`)],chips:["Steam","Intel & AMD","Nvidia & AMD","Win 10/11"],features:{"Aimbot":["Memory Aim / Silent Aim, Keybind","Targets: Polizei, Räuber, Zivilisten","Bone: Head, Neck, Chest, Pelvis, Random Bones","FOV, Draw FOV, Smooth, Prediction, Lead Time","Target Priority, Max Distance, Switch Delay","Team Check, Ignore Dead, Readiness Check"],"Player ESP":["Box, Skeleton, Head Marker, Screen Glow","Name, Distance, Weapon, State","Wanted Status, HP Bar/Text, Armor","Snaplines, Hide Self/Team/Dead, Max Distance"],"Vehicle ESP":["Name, Driver, Owner, Speed","Engine, Cargo, Trunk, Rental","Box 2D/Corner/3D, Fill, Snaplines","Occupied/Own Only, Max Distance"],"Bots ESP":["Name, State, Box, Distance","Hide Dead, Farben, Max Distance"],"Loot ESP":["Items, Bags, Loot & Money Nodes","Cargo, Charger, Storage, Security Panels","Name, Distance, Count, State, Marker","Kategorien, Rarity-Farben, Hide Empty"],"Camera ESP":["Name, Box, State","Detection Zones mit Fill","Farben pro Status, Hide Broken"],"Radar":["Fraktionen, NPCs, Fahrzeuge","Rotation, Auto Zoom, Range Rings","View Sector, Größe, Opacity, Position"],"Exploits":["No Recoil, No Sway, No Spread","Fast Loot Nodes, Interaction Range","Duration Multiplier, Free Camera"],"HUD":["Fraktions-Warnungen","Aim Arrows","Offene Türen/Tore der Base","Base Direction, Distance, Warning Range"],"Misc":["Skin Changer","Battle Mode, ESP Preview","Visual Presets, Clean Screen","Configs, Performance, Sprache DE/RU"]},plaene:[["1 Tag",3.99],["7 Tage",13.49,1],["30 Tage",26.99]]},
 "Reported Spoofer":{karte:"bilder/spoofer/banner7.webp",bilder:["bilder/spoofer/banner7.webp","bilder/spoofer/seite.webp"],chips:["24 Spiele","Intel & AMD","Win 10/11"],features:{"Spoofer":["1 User","Unlimited Usage","Regelmäßige Updates","Premium Developer Support"],"Voll unterstützt":["Escape from Tarkov & BSG","Wardogs","Arc Raiders","Delta Force (EU/US)","The Finals","Marvel Rivals","Fragpunk","Insurgency: Sandstorm","BattleBit","Ark","DayZ","Deadlock","Rainbow Six Siege","The Division 2","Arma","New World","Dead by Daylight","Scum","Battlefield (ohne BF6)","Hell Let Loose","Paladins"],"Eingeschränkt":["Rust (24h Wartezeit zwischen Bans)","Fortnite & Turniere (24h Wartezeit zwischen Bans)","Apex Legends (in Wartung)"]},plaene:[["15 Tage",29.49],["30 Tage",44.49,1],["90 Tage",104.99],["365 Tage",284.99]]},
 "Phoenix External – Rob Run":{karte:"bilder/phoenix/banner-ext.webp",bilder:["bilder/phoenix/banner-ext.webp",...[1,2,3,4,5,6,7].map(i=>`bilder/phoenix/ext-${i}.webp`)],chips:["Steam","Intel & AMD","Nvidia & AMD","Win 10/11"],features:{"Aimbot":["Smooth, Prediction, Target Point","FOV, FOV Draw, FOV Color, Max Distance","Automatic Roles","Ziele: Robber, Cop, Citizen, Hubber, Settler, Prisoner, Clan Member, Unknown","Ignore Knocked, Dead, Friends"],"Players ESP":["Box (normal/Corner), Width, Outline","Skeleton mit Width & Outline","Name, Distance, Held Item, Role","Text Outline & Text Size, Max Distance","In Vehicle, Friends, Friend Label","Show Knocked / Dead","Farbe pro Rolle"],"Vehicles ESP":["Name, Bounds, Farbe","Max Distance"],"Friends List":["Nickname suchen, Player List","Freunde hinzufügen (Aimbot-Whitelist)"],"Misc":["Font, FPS Limit","Configs: Save, Load, Reset"]},plaene:[["1 Tag",3.49],["7 Tage",12.49,1],["30 Tage",25.49]]},
 "Arcane – Fortnite":{karte:"bilder/arcane/fn-banner9.webp",bilder:["bilder/arcane/fn-banner9.webp","bilder/arcane/fn-1.webp"],chips:["Epic Games", "Intel & AMD", "Win 10/11 x64", "External + Spoofer", "Stream Proof"],features:{"Aimbot": ["Aim Key", "Einstellungen pro Waffe (Pistol, SMG, Rifle, Shotgun, Sniper)", "Targets: Knocked, Bot, Team", "Bone: Head, Neck, Body, Legs", "Smooth, FOV, Draw FOV, Distance", "No Recoil, Visible Check, Prediction", "Triggerbot"], "Player ESP": ["2D Boxes, Line, Skeleton", "Weapon, Distance, Nickname", "Platform, Kill Score, Team ID", "View Line, In Vehicle, Knocked", "Hide Bot, Show Team, Max Distance"], "Loot ESP": ["Items mit Rarity", "Chests, Ammo Box", "Vehicle, Zipline"], "Misc": ["Battle Mode", "Crosshair", "Arrows", "Configs", "Language", "StreamProof"]},plaene:[["1 Tag",5.99],["3 Tage",13.49],["7 Tage",22.49,1],["30 Tage",44.49]]},
 "Ghost – Fortnite":{karte:"bilder/ghost/fn-banner9.webp",bilder:["bilder/ghost/fn-banner9.webp","bilder/ghost/fn-3.webp","bilder/ghost/fn-4.webp"],chips:["Epic Games", "Intel & AMD", "Win 10/11 x64 21H2–26H1"],features:{"Aimbot": ["FOV, Smooth", "Visible Check, Target Lock", "Hitbox, Target Priority", "Humanize: Jitter, Deadzone, Reaction, Max Speed"], "Visual": ["Box, Skeleton, Name", "Distance, Platform, Rank", "SnapLine, Offscreen Arrows", "Preview"], "Radar": ["Outline, Background", "Point Style & Size", "Zoom, Max Distance", "Compass Bar"], "Loot": ["Weapons, Ammo, Shields", "Healing, Throwables", "Consumables, Traps/Utility"], "Settings": ["Configs: Create, Save, Export / Import", "Watermark, Keybind Indicator", "Hide From Capture, Battle Mode", "Crosshair, Spectator List", "VSync, High Performance, DPI Scale"], "AI Chat": ["AI Assistant im Menü"]},plaene:[["1 Tag ESP",4.49],["7 Tage ESP",13.99],["30 Tage ESP",24.99],["1 Tag Full",5.99],["7 Tage Full",17.99,1],["30 Tage Full",35.99]]},
 "Aptitude – SmartAI":{karte:"bilder/aptitude/apt-banner4.webp",bilder:["bilder/aptitude/apt-banner4.webp",...[1,2,3,4,5,6,7,8,9].map(i=>`bilder/aptitude/g${i}.webp`)],chips:["Fortnite", "KI-Aimbot", "Win 10/11 x64", "DirectML & TensorRT", "Stream Proof"],features:{"Smart-AI Aimbot": ["Aim Bone, Aim Speed, Hipfire Speed", "Confidence & Aim Delay", "Hold- und Toggle-Taste", "Aim FOV: Kreis, Größe, ADS FOV"], "Trigger": ["Hold- und Toggle-Taste", "Fire until release", "Delay & Confidence"], "RCS": ["Rückstoß-Kontrolle X / Y", "Stärke einstellbar"], "Drawing": ["Rechteck (Corners), Info, Linie", "Farben frei wählbar"], "AI Settings": ["Deadzone, Detection Filter", "Constant Aiming, Prediction", "Only on use, GPU Capture, FPS Cap", "DirectML oder TensorRT"], "Settings": ["Stream Proof, Status HUD, Controller Mode", "Crosshair mit Gap, Größe, Dicke", "Cloud-Configs & Config Hub", "Themes & Farben"]},plaene:[["7 Tage",11.99],["30 Tage",23.99,1],["Lifetime",59.99]]},
};
const geld=(p,w)=>w==="$"?"$"+p.toFixed(2):p.toFixed(2).replace(".",",")+" €";
const kurz=n=>n.replace(/ ?[–-] ?Rob Run|Rob Run ?/i,"");
// Bestellnummer: GB-<PRODUKT>-<[Menge X]DAUER>-<PREIS>-<Zufall>, z. B. GB-PUSSYCAT-30TAGE-27.59-K7Q9. Der Discord-Bot liest sie aus
// und nimmt Preis und Laufzeit aus seiner eigenen Preisliste (bot/preise.json), nicht von hier.
const HFARBE={"bilder/ancient/banner-v2.webp": "#fc6900", "bilder/ancient/fn-banner9.webp": "#f71917", "bilder/aptitude/apt-banner4.webp": "#f41a18", "bilder/arcane/banner-v2.webp": "#fc6a00", "bilder/arcane/fn-banner9.webp": "#f51a17", "bilder/dullwave/banner-v5.webp": "#fc6a00", "bilder/dullwave/fn-banner9.webp": "#f51a17", "bilder/fecurity/banner.webp": "#f96800", "bilder/fecurity/fn-banner9.webp": "#f51b18", "bilder/ghost/banner-v5.webp": "#fc6b00", "bilder/ghost/fn-banner9.webp": "#f51917", "bilder/phoenix/banner-ext.webp": "#ef4201", "bilder/phoenix/banner-int.webp": "#ef4201", "bilder/pussycat/banner-v2.webp": "#fb6900", "bilder/spoofer/banner7.webp": "#ffc21a"};
const CODE={"Fecurity – Rob Run":"FEC","Ancient – Rob Run":"ANC","Dullwave – Rob Run":"DUL","Pussycat – Rob Run":"PUS","Arcane – Rob Run":"ARC","Ghost – Rob Run":"GHO"};
// WebGL-Shader hinter Element (Popup-Hintergrund bzw. Bezahl-Knopf); stoppt, sobald das Element weg ist.
function bzShader(el,knopf){
  const cv=document.createElement("canvas");cv.className="bz-gl";const gl=cv.getContext("webgl",{premultipliedAlpha:false,alpha:true});if(!gl)return;
  const fs=`precision mediump float;uniform vec2 r;uniform float t;
float n(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float s(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n(i),n(i+vec2(1,0)),f.x),mix(n(i+vec2(0,1)),n(i+1.),f.x),f.y);}
void main(){vec2 u=gl_FragCoord.xy/r;vec2 q=u*vec2(r.x/r.y,1.)*${knopf?"3.":"2."};
float f=s(q+vec2(t*.25,-t*.18))*.6+s(q*2.-vec2(t*.4,t*.12))*.4;
${knopf?`vec3 c=mix(vec3(1.,.8,.22),vec3(1.,.46,.13),u.x*.7+f*.45);c+=vec3(1.,.92,.65)*pow(f,3.)*.55;
float g=smoothstep(.07,0.,abs(u.x-fract(t*.3)*1.6+.3-u.y*.25));c+=g*.45;gl_FragColor=vec4(c,1.);`
:`float top=smoothstep(.35,1.,u.y);float a=(f*.55+.25)*top*.55+pow(f,4.)*.12;
vec3 c=mix(vec3(1.,.55,.15),vec3(1.,.82,.25),f);gl_FragColor=vec4(c*a,a);`}}`;
  const sh=(ty,src)=>{const o=gl.createShader(ty);gl.shaderSource(o,src);gl.compileShader(o);return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}"));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const pl=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
  const ur=gl.getUniformLocation(pr,"r"),ut=gl.getUniformLocation(pr,"t");el.prepend(cv);const t0=performance.now();
  const lauf=()=>{if(!document.body.contains(cv))return;const d=Math.min(devicePixelRatio,2),w=el.clientWidth*d|0,h=(knopf?el.clientHeight:Math.min(el.clientHeight,260))*d|0;
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);gl.uniform2f(ur,w,h);gl.uniform1f(ut,(performance.now()-t0)/1000);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);requestAnimationFrame(lauf)};lauf();
}
// Whop-Checkout im Fenster (Whop Elements); faellt auf Weiterleitung zurueck
function whopLaden(){return window.WhopElements?Promise.resolve():new Promise((ok,nein)=>{const sc=document.createElement("script");
  sc.src="https://cdn.whop.com/elements/amber/elements.js";sc.setAttribute("data-whop-elements","");sc.onload=ok;sc.onerror=nein;document.head.appendChild(sc)})}
function whopPopup(m,d,name,plan,menge,w,nr){
  const box=m.querySelector(".best-box");box.classList.add("bz-pay");
  box.innerHTML=`<button class="best-zu" aria-label="Schließen">×</button>
   <div class="bz-sicher"><span class="bz-schild"><svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="bzg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient></defs><path d="M24 4l16 6v11c0 10.5-6.8 18.6-16 23-9.2-4.4-16-12.5-16-23V10z" fill="url(#bzg)"/><path d="M24 9.5l11 4.1V21c0 7.6-4.6 13.6-11 17.2C17.6 34.6 13 28.6 13 21v-7.4z" fill="#1c1d26" opacity=".18"/><rect x="17.5" y="21" width="13" height="10" rx="2.2" fill="#1c1d26"/><path d="M20 21v-2.5a4 4 0 0 1 8 0V21" stroke="#1c1d26" stroke-width="2.4" fill="none"/><circle cx="24" cy="25.6" r="1.6" fill="#ffd23f"/><path d="M24 27v1.8" stroke="#ffd23f" stroke-width="1.6" stroke-linecap="round"/></svg></span><span>Sichere Zahlung</span><span class="bz-schild bz-sp"><svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="bzh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient></defs><path d="M24 4l16 6v11c0 10.5-6.8 18.6-16 23-9.2-4.4-16-12.5-16-23V10z" fill="url(#bzh)"/><path d="M24 9.5l11 4.1V21c0 7.6-4.6 13.6-11 17.2C17.6 34.6 13 28.6 13 21v-7.4z" fill="#1c1d26" opacity=".18"/><rect x="17.5" y="21" width="13" height="10" rx="2.2" fill="#1c1d26"/><path d="M20 21v-2.5a4 4 0 0 1 8 0V21" stroke="#1c1d26" stroke-width="2.4" fill="none"/><circle cx="24" cy="25.6" r="1.6" fill="#ffd23f"/><path d="M24 27v1.8" stroke="#ffd23f" stroke-width="1.6" stroke-linecap="round"/></svg></span></div><div class="bz-kopf"><div><h3>${name}</h3><span>${plan[0]}${menge>1?" · "+menge+"×":""} · inkl. MwSt.</span></div><b>${geld(plan[1]*menge,w)}</b></div>
   <div class="bz-co"><div class="bz-lade"><i></i>Zahlung wird geladen …</div><div id="whop-co"></div></div>
   <p class="bz-agb">Es gelten die <a href="/agb.html" target="_blank" rel="noopener">AGB von gamebooster-services.de</a>. Die Zahlung wickelt unser Partner Whop ab.</p><div class="bz-fuss"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>SSL-verschlüsselt</span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>Käuferschutz</span><span>#${nr.split("-").pop()}</span></div>`;
  bzShader(box);
  whopLaden().then(()=>{const co=window.WhopElements().checkout.create({checkoutConfiguration:d.id,appearance:{theme:"light"},locale:"de",
     returnUrl:location.origin+"/?bezahlt="+encodeURIComponent(nr),
     onComplete:()=>{location.href=location.origin+"/?bezahlt="+encodeURIComponent(nr)}});
    co.create("checkout").mount("#whop-co");
    const fertig=()=>{const l=box.querySelector(".bz-lade");if(l)l.remove()};
    const f=box.querySelector("#whop-co iframe");if(f)f.addEventListener("load",fertig);setTimeout(fertig,2500)}).catch(()=>{location.href=d.url});
  setTimeout(()=>{if(document.body.contains(box)&&!box.querySelector("#whop-co iframe"))location.href=d.url},12000);
}
function bestellen(name,plan,menge,w){
  const z="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",r=[...crypto.getRandomValues(new Uint8Array(5))].map(x=>z[x%z.length]).join("");
  const d=DETAILS[name]||{},pl=d.plaene||[plan],i=Math.max(0,pl.findIndex(x=>x[0]===plan[0]));
  const prod=name.split(/\s/)[0].toUpperCase(),dauer=plan[0].replace(/\s+/g,"").toUpperCase();
  const nr=`GB-${prod}-${menge>1?menge+"X":""}${dauer}-${(plan[1]*menge).toFixed(2)}-${r.slice(0,4)}`;
  const m=document.createElement("div");m.className="best";
  m.innerHTML=`<div class="best-box"><button class="best-zu" aria-label="Schließen">×</button>
   <div class="bz-sicher"><span class="bz-schild"><svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="bzg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient></defs><path d="M24 4l16 6v11c0 10.5-6.8 18.6-16 23-9.2-4.4-16-12.5-16-23V10z" fill="url(#bzg2)"/><path d="M24 9.5l11 4.1V21c0 7.6-4.6 13.6-11 17.2C17.6 34.6 13 28.6 13 21v-7.4z" fill="#1c1d26" opacity=".18"/><rect x="17.5" y="21" width="13" height="10" rx="2.2" fill="#1c1d26"/><path d="M20 21v-2.5a4 4 0 0 1 8 0V21" stroke="#1c1d26" stroke-width="2.4" fill="none"/><circle cx="24" cy="25.6" r="1.6" fill="#ffd23f"/><path d="M24 27v1.8" stroke="#ffd23f" stroke-width="1.6" stroke-linecap="round"/></svg></span><span>Sichere Zahlung</span><span class="bz-schild bz-sp"><svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="bzh2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient></defs><path d="M24 4l16 6v11c0 10.5-6.8 18.6-16 23-9.2-4.4-16-12.5-16-23V10z" fill="url(#bzh2)"/><path d="M24 9.5l11 4.1V21c0 7.6-4.6 13.6-11 17.2C17.6 34.6 13 28.6 13 21v-7.4z" fill="#1c1d26" opacity=".18"/><rect x="17.5" y="21" width="13" height="10" rx="2.2" fill="#1c1d26"/><path d="M20 21v-2.5a4 4 0 0 1 8 0V21" stroke="#1c1d26" stroke-width="2.4" fill="none"/><circle cx="24" cy="25.6" r="1.6" fill="#ffd23f"/><path d="M24 27v1.8" stroke="#ffd23f" stroke-width="1.6" stroke-linecap="round"/></svg></span></div>
   <div class="bz-wk"><div class="bz-bild" style="background-image:url(${(DETAILS[name]||{}).karte||""})"></div>
    <div class="bz-txt"><b>${name}</b><span>${plan[0]}${menge>1?" · "+menge+"×":""} · Sofort-Key</span></div><div class="bz-summe"><small>Gesamt inkl. MwSt.</small><b>${geld(plan[1]*menge,w)}</b></div></div>
   <button class="kaufen best-whop"><span>Jetzt kaufen</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
   <div class="bz-trust"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3M16 7l3 3M14 9l2 2"/></svg>Key sofort</span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>Sicher bezahlen</span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>Support 24/7</span></div>
   <details class="bz-alt2"><summary>Lieber per Echtzeitüberweisung über Discord?<svg class="bz-pfeil" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></summary>
    <div class="best-nr"><b>${nr}</b><button class="best-kopie">Kopieren</button></div>
    <ol><li>Bestellnummer kopieren.</li><li>Im Discord-Kanal <a class="dc-kanal" href="https://discord.com/channels/1569664961469358201/1579785579946582087" target="_blank" rel="noopener">🛒┃𝗕𝗲𝘀𝘁𝗲𝗹𝗹𝗲𝗻</a> auf <b>Bestellung aufgeben</b> klicken.</li><li>Nummer eingeben – der Bot schickt dir die Zahlungsdaten.</li><li>Sobald das Geld da ist, bekommst du deinen Key.</li></ol>
    <a class="btn-dc" href="${DC}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.3 5.3A17 17 0 0 0 15 4l-.5 1.1a15.6 15.6 0 0 0-5 0L9 4a17 17 0 0 0-4.3 1.3C2 9.4 1.3 13.3 1.6 17.2A17 17 0 0 0 6.9 20l1.1-1.8a11 11 0 0 1-1.7-.8l.4-.3a12 12 0 0 0 10.6 0l.4.3-1.7.8 1.1 1.8a17 17 0 0 0 5.3-2.7c.4-4.5-.7-8.4-3.1-11.9zM8.7 14.8c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm6.6 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z"/></svg>Discord öffnen</a></details></div>`;
  m.onclick=e=>{if(e.target===m||e.target.closest(".best-zu"))m.remove();
    if(e.target.closest(".best-kopie")){navigator.clipboard.writeText(nr);e.target.textContent="Kopiert ✓"}
    const wb=e.target.closest(".best-whop");if(wb&&!wb.disabled){wb.disabled=true;
      const dc=sessionStorage.getItem("gbdc");
      if(!dc){wb.textContent="Mit Discord anmelden …";sessionStorage.setItem("gbkauf",JSON.stringify([name,plan,menge,w]));location.href="/api/discord";return}
      wb.textContent="Weiterleitung …";
      fetch("/api/whop",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:encodeURIComponent(name),plan:encodeURIComponent(plan[0]),menge,nr,dc})})
       .then(r=>{if(r.status===401){sessionStorage.removeItem("gbdc");sessionStorage.setItem("gbkauf",JSON.stringify([name,plan,menge,w]));location.href="/api/discord";throw 1}return r.json()}).then(d=>{if(!d.url)throw 0;whopPopup(m,d,name,plan,menge,w,nr)})
       .catch(x=>{if(x===1)return;wb.textContent="Gerade nicht möglich – bitte Überweisung nutzen";})}};
  document.body.appendChild(m);bzShader(m.querySelector(".best-box"));bzShader(m.querySelector(".best-whop"),1);
}
function detail(kat,name){
  const sp=SPIELE.find(s=>s[0]===kat), pr=(PRODUKTE[kat]||[]).find(x=>x[0]===name);
  if(!pr)return false;
  const [,preis,w]=pr, d=DETAILS[name]||{}, pl=d.plaene||[["Ab",preis]];
  let wahl=0, menge=1, bild=d.karte?0:-1; const bl=d.bilder||[];
  const el=document.getElementById("pd");
  const malen=()=>{el.innerHTML=`<div class="pd-box"><div><div class="pd-bild" style="--c2:${sp[2]}55">${bild<0?`<b>${kurz(name)}<i>${kat}</i></b>`:`<img class="fb" data-p="${name}" data-u="${bl[bild]}" src="${bl[bild]}" style="${fbStil(name,bl[bild])}" alt="${name} Bild ${bild+1}">`}</div>
   ${bl.length?`<div class="thumbs">${d.karte?"":`<button data-b="-1" class="${bild<0?"akt":""}">${kurz(name).toUpperCase()}</button>`}${bl.map((u,i)=>`<button data-b="${i}" class="${i===bild?"akt":""}" style="background-image:url('${u}')"></button>`).join("")}</div>`:""}</div>
   <div><h1>${name}</h1><div class="pd-tags"><span><svg viewBox="0 0 16 16" fill="var(--orange)"><path d="M8 1.2 14.6 4.6 8 8 1.4 4.6z"/><path d="M3.2 7.4 8 9.9l4.8-2.5 1.8.9L8 11.7 1.4 8.3z" opacity=".85"/><path d="M3.2 10.9 8 13.4l4.8-2.5 1.8.9L8 15.2 1.4 11.8z" opacity=".7"/></svg>${kat.toUpperCase()}</span><span><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="var(--orange)"/><path d="M4.9 8.2l2 2 4.2-4.3" fill="none" stroke="#2a2b33" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>SOFORT-LIEFERUNG</span>${ST(name)?`<span class="st-${ST(name)}">${ROTTXT[ST(name)]||"● NICHT VERFÜGBAR"}</span>`:`<span class="gr"><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="currentColor"/><path d="M4.9 8.2l2 2 4.2-4.3" fill="none" stroke="#173d28" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>UNDETECTED</span>`}</div>
   <div class="pd-preis">${geld(pl[wahl][1]*menge,w)}</div>
   <div class="menge"><button data-m="-1">−</button><span>${menge}</span><button data-m="1">+</button></div>
   <div class="plaene">${pl.map(([t,p,b],i)=>`<button class="plan${i===wahl?" akt":""}" data-i="${i}">${b?"<em>BELIEBT</em>":""}<small>${t}</small><b>${geld(p,w)}</b></button>`).join("")}</div>
   ${ROT(name)?`<span class="kaufen rot">${{update:"UPDATING",test:"TESTING"}[ROT(name)]||"NICHT VERFÜGBAR"}</span>`:`<a class="kaufen" href="#" data-kauf="1">JETZT KAUFEN</a>`}</div></div>
   ${d.chips?`<div class="pd-chips">${d.chips.map(c=>`<span><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="currentColor"/><path d="M4.6 8.2l2.2 2.2 4.6-4.8" fill="none" stroke="#1b3527" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${c}</span>`).join("")}</div>`:""}
   ${d.specs?`<div class="specs"><h3>Spezifikationen</h3><dl>${d.specs.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></div>`:""}
   ${d.features?`<div class="feat">${Object.entries(d.features).map(([h,l])=>`<div><h3>${h}</h3><ul>${l.map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>`:""}`;};
  el.onclick=e=>{if(e.target.closest("[data-kauf]")){e.preventDefault();bestellen(name,pl[wahl],menge,w);return}
    const b=e.target.closest("button");if(!b)return;
    if(b.dataset.m)menge=Math.max(1,menge+ +b.dataset.m); if(b.dataset.i)wahl=+b.dataset.i; if(b.dataset.b)bild=+b.dataset.b; malen()};
  malen(); return true;
}
const SORT=[["empf","Empfohlen"],["name","Name"],["auf","Preis: aufsteigend"],["ab","Preis: absteigend"]];
let sortArt="empf", katAkt=null;
function karten(){
  const sp=SPIELE.find(s=>s[0]===katAkt);
  let pr=[...(PRODUKTE[katAkt]||[])];
  if(sortArt==="name")pr.sort((a,b)=>a[0].localeCompare(b[0]));
  if(sortArt==="auf")pr.sort((a,b)=>a[1]-b[1]);
  if(sortArt==="ab")pr.sort((a,b)=>b[1]-a[1]);
  document.getElementById("sort-menu").innerHTML=SORT.map(([k,t])=>`<button data-k="${k}" class="${k===sortArt?"akt":""}"><i></i>${t}</button>`).join("");
  document.getElementById("pk-raster").innerHTML=pr.map(([name,preis,w])=>
   `<a class="pc" href="${prodUrl(name)}" style="--hc:${HFARBE[(DETAILS[name]||{}).karte]||"var(--orange)"}"><div class="pc-bild${(DETAILS[name]||{}).karte?" foto":""}" style="--c2:${sp[2]}55">${(DETAILS[name]||{}).karte?`<img class="fb" data-p="${name}" data-u="${DETAILS[name].karte}" src="${DETAILS[name].karte.replace(/\.webp$/,"-k.webp")}" decoding="async" fetchpriority="high" style="${fbStil(name,DETAILS[name].karte)}" alt="">`:""}<b>${name.split(" – ")[0]}<i>${katAkt}</i></b></div>
    <div class="pc-info"><div class="pc-zeile"><h3>${name}</h3>${ST(name)?`<span class="pc-ok rot ${ST(name)}">${ROTTXT[ST(name)]||"● NICHT VERFÜGBAR"}</span>`:`<span class="pc-ok"><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="currentColor"/><path d="M4.6 8.2l2.2 2.2 4.6-4.8" fill="none" stroke="#0d2e1d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>UNDETECTED</span>`}</div>
    <div class="pc-unten"><div class="pc-preis">AB <span>${w==="$"?"$"+preis.toFixed(2):preis.toFixed(2).replace(".",",")+" €"}</span></div>
    <span class="pc-kauf"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>Buy Now</span></div></div></a>`).join("");
}
// Bildausschnitt pro Bild: [x %, y %, Zoom]. Mit ?bild=1 per Bild-Werkzeug einstellen.
const BANNERPOS=[95.7,42.2,1]; // gleicher Ausschnitt fuer alle Produkt-Banner (wie Fecurity)
const BILDPOS={"Fecurity – Rob Run|bilder/fecurity/banner.webp":[95.7,42.2,1],"Ghost – Fortnite|bilder/ghost/fn-banner9.webp":[94.8,51.3,1],"Aptitude – SmartAI|bilder/aptitude/apt-banner4.webp":[94.8,51.3,1],"Ancient – Fortnite|bilder/ancient/fn-banner9.webp":[94.8,51.3,1],"Fecurity – Fortnite|bilder/fecurity/fn-banner9.webp":[94.8,51.3,1],"Arcane – Fortnite|bilder/arcane/fn-banner9.webp":[88.3,43.5,1]};
const FNPOS=[91.5,47.4,1]; // Fortnite-Banner (fn-banner*)
function fbPos(n,u){const k=n+"|"+u;if(/[?&]bild=1/.test(location.search)){try{const l=JSON.parse(localStorage.bwP||"{}");if(l[k])return l[k]}catch(e){}}return BILDPOS[k]||(/\/fn-banner[^/]*\.webp$/.test(u)?FNPOS:null)||(/\/banner[^/]*\.webp$/.test(u)?BANNERPOS:[50,50,1])}
function fbStil(n,u){const [x,y,z]=fbPos(n,u);return `object-position:${x}% ${y}%;transform:scale(${z});transform-origin:${x}% ${y}%`}
// Saubere Adressen: /store/category/1-rob-run/ und /store/product/fecurity-rob-run/
function slug(t){return t.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
const KATNR={"Rob Run":1,"Fortnite":2};
function katUrl(n){return "/store/category/"+(KATNR[n]||SPIELE.findIndex(s=>s[0]===n)+10)+"-"+slug(n)+"/"}
function prodUrl(p){return "/store/product/"+slug(p)+"/"}
function ausPfad(){
  // alte #-Links weiter unterstuetzen und auf die neue Adresse umschreiben
  if(location.hash.length>1){const [h1,h2]=location.hash.slice(1).split("/").map(decodeURIComponent);
    if(SPIELE.some(s=>s[0]===h1))history.replaceState(null,"",h2?prodUrl(h2):katUrl(h1));}
  const m=location.pathname.match(/^\/store\/(category|product)\/([^/]+)\/?$/);
  if(!m)return[null,null];
  if(m[1]==="category"){const k=SPIELE.find(s=>katUrl(s[0])===location.pathname.replace(/\/?$/,"/"));return[k?k[0]:null,null]}
  for(const [k,l] of Object.entries(PRODUKTE)){const p=l.find(x=>slug(x[0])===m[2]);if(p)return[k,p[0]]}
  return[null,null];
}
function gehe(u){history.pushState(null,"",u);ansicht();scrollTo(0,0)}
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="/store/"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();gehe(a.getAttribute("href"))});
window.addEventListener("popstate",ansicht);
function ansicht(){
  const [h1,h2]=ausPfad();
  const n=h1;
  const prod=n&&h2&&detail(n,h2)?h2:null;
  katAkt=n;
  document.getElementById("pk").classList.toggle("offen",!!n&&!prod);
  document.getElementById("pd").classList.toggle("offen",!!prod);
  document.getElementById("spielbox").hidden=!!n;
  document.getElementById("allebox").hidden=!!n;
  const kk=document.getElementById("kr-kat"), kp=document.getElementById("kr-prod");
  kk.hidden=!n; kp.hidden=!prod;
  kk.classList.toggle("stufe1",!!n); kp.classList.toggle("stufe2",!!prod);
  if(n){kk.textContent=n;kk.href=katUrl(n);
    if(prod){kp.textContent=prod;kp.href=prodUrl(prod)}
    else{document.getElementById("pk-titel").textContent=n;
    document.getElementById("pk-anz").textContent=(PRODUKTE[n]||[]).length+" PRODUKTE";
    karten();}
    document.getElementById("krumen").scrollIntoView();}
}
function produkte(n){gehe(katUrl(n))}
document.getElementById("kr-store").onclick=e=>{e.preventDefault();gehe("/")};
document.getElementById("sort-btn").onclick=e=>{e.stopPropagation();document.getElementById("sort-menu").classList.toggle("offen")};
document.getElementById("sort-menu").onclick=e=>{const b=e.target.closest("button");if(b){sortArt=b.dataset.k;karten()}};
document.addEventListener("click",()=>document.getElementById("sort-menu").classList.remove("offen"));
window.addEventListener("hashchange",()=>{if(location.hash.length>1)ansicht()});
const filter=document.getElementById("filter"), raster=document.getElementById("raster"), q=document.getElementById("q");
let aktiv="beliebt";
const buchst=[...new Set(SPIELE.map(s=>s[0][0].toUpperCase()))].sort();
["beliebt",...buchst].forEach(b=>{
  const el=document.createElement("button"); el.textContent=b==="beliebt"?"Beliebt":b; el.dataset.b=b;
  el.onclick=()=>{aktiv=b; q.value=""; zeigen()}; filter.appendChild(el);
});
function zeigen(){
  const such=q.value.trim().toLowerCase();
  [...filter.children].forEach(x=>x.classList.toggle("akt",x.dataset.b===aktiv));
  const liste=SPIELE.filter(s=>such?s[0].toLowerCase().includes(such):aktiv==="beliebt"?s[3]:s[0][0].toUpperCase()===aktiv);
  raster.innerHTML=liste.length?liste.map(([n,c1,c2,,t])=>
    `<a class="k${BANNER[n]?" bn":""}" style="--c1:${c1};--c2:${c2};--hc:${KFARBE[n]||"var(--orange)"}${BANNER[n]?`;background-image:url(${BANNER[n]})`:""}" href="${katUrl(n)}">
      ${ART[n]||""}<div class="marke">GAME<b>BOOSTER</b></div>
      <div class="tools">${t.map(x=>`<span>${x}</span>`).join("")}</div>
      <div class="titel">${n}</div><div class="name">${n}</div></a>`).join("")
    :`<div class="leer">Kein Spiel gefunden.</div>`;
}
const qArt=document.getElementById("q-art");
const qZiel=()=>qArt.value==="produkte"?"":qArt.value;
q.oninput=()=>{if(!qZiel())zeigen()};
q.onkeydown=e=>{if(e.key==="Enter"&&qZiel()){const v=q.value.trim();location.href="/"+qZiel()+(v?"?q="+encodeURIComponent(v):"")}};
qArt.onchange=()=>{q.placeholder=qZiel()?qArt.options[qArt.selectedIndex].text+" suchen… (Enter)":"Suchen…";if(qZiel()&&q.value.trim())q.onkeydown({key:"Enter"});else{zeigen();q.focus()}};
zeigen(); ansicht();
const STN={online:"Undetected",test:"Testing",update:"Updating",offline:"Detected"};
function stTip(){if(window._stT)return;window._stT=1;const d=document.createElement("div");d.className="st-tip";document.body.appendChild(d);
const pill=document.getElementById("st-pill");
pill.addEventListener("mousemove",e=>{const i=e.target.closest("#st-bars i");
 d.innerHTML=i?`<span class="d ${i.className}"></span><b>${i.dataset.t}</b><em>${STN[i.className]||""}</em>`:`<b>${pill.dataset.t}</b>`;
 const r=(i||pill).getBoundingClientRect();d.style.left=(r.left+r.width/2)+"px";d.style.top=(r.bottom+10)+"px";d.classList.add("an")});
pill.addEventListener("mouseleave",()=>d.classList.remove("an"))}
const stZeig=j=>{
  const v=Object.values(PRODUKTE).flat().map(([k])=>[k,FNSKU[k]?((j.alle||{})[FNSKU[k]]||"update"):((j.produkte||{})[k]||"online")]),ok=v.filter(([,s])=>s==="online"||s==="test").length;
  document.getElementById("st-bars").innerHTML=v.map(([k,s])=>`<i class="${s}" data-t="${k}"></i>`).join("");stTip();
  document.getElementById("st-n").textContent=ok+"/"+v.length;
  document.getElementById("st-pill").dataset.t=ok+" von "+v.length+" Produkten verfügbar";
};
try{stZeig(JSON.parse(localStorage.gbSt))}catch(e){}
fetch("/status.json",{cache:"no-store"}).then(r=>r.json()).then(j=>{localStorage.gbSt=JSON.stringify({produkte:j.produkte,alle:j.alle});const neu=JSON.stringify(j.alle||{})!==JSON.stringify(ALLE);ALLE=j.alle||{};stZeig(j);if(neu&&katAkt)karten()}).catch(()=>{});
const kachel=([n,c1,c2,,t])=>`<a class="k${BANNER[n]?" bn":""}" style="--c1:${c1};--c2:${c2};--hc:${KFARBE[n]||"var(--orange)"}${BANNER[n]?`;background-image:url(${BANNER[n]})`:""}" href="${katUrl(n)}">${ART[n]||""}<div class="marke">GAME<b>BOOSTER</b></div><div class="tools">${t.map(x=>`<span>${x}</span>`).join("")}</div><div class="titel">${n}</div><div class="name">${n}</div></a>`;
document.getElementById("alle").innerHTML=SPIELE.map(kachel).join("");
document.getElementById("fliste").innerHTML=SPIELE.map(s=>`<li>${s[0]}</li>`).join("");

(()=>{const q=new URLSearchParams(location.search).get("bezahlt");if(q===null)return;
 const m=document.createElement("div");m.className="best";
 m.innerHTML=`<div class="best-box"><button class="best-zu" aria-label="Schließen">×</button><h3>Danke für deinen Kauf! ✓</h3>
  ${q?`<div class="best-nr"><b>${q.replace(/[^A-Z0-9.\-]/gi,"")}</b></div>`:""}
  <ol><li>Tritt unserem Discord bei.</li><li>Öffne ein Ticket und schick deine Bestellnummer und die Whop-Quittung (E-Mail).</li><li>Du bekommst deinen Key.</li></ol>
  <a class="btn-dc" href="${DC}" target="_blank" rel="noopener">Discord beitreten</a></div>`;
 m.onclick=e=>{if(e.target===m||e.target.closest(".best-zu"))m.remove()};document.body.appendChild(m);
 history.replaceState(null,"",location.pathname)})();

// Rueckkehr vom Discord-Login: Token merken, Kauf-Fenster wieder oeffnen (Kaeufer-Rolle im Discord)
(()=>{const u=new URL(location.href),dc=u.searchParams.get("dc");if(dc===null)return;
  u.searchParams.delete("dc");history.replaceState(null,"",u.pathname+u.search+u.hash);
  if(dc!=="fehler")sessionStorage.setItem("gbdc",dc);
  const k=sessionStorage.getItem("gbkauf");sessionStorage.removeItem("gbkauf");
  if(k&&dc!=="fehler")try{const[n,p,m,w]=JSON.parse(k);bestellen(n,p,m,w)}catch{}})();
