
{
const C={tbs:['Tbilisi','#8b949e'],sha:['Shanghai','#d7a055'],tyo:['Tokyo','#8fbcc4'],kyo:['Kyoto','#c98496'],nar:['Nara','#a4be8d'],osa:['Osaka','#d2956e'],home:['Home','#8b949e']};
const T='APA+Hotel+Nishishinjuku+Gochome+Ekimae+Tower',KY='Hotel+Resol+Kyoto+Kawaramachi+Sanjo',G='https://www.google.com/maps/dir/';
// block: [start, end, kind, title, note, flags: o=optional b=booked]
const D=[
{id:'25-mar',y:[2027,3,25],dow:'Thu',c:[['tbs',5],['sha',20]],title:'Departure',sub:'Last day at home, then the overnight flight to Shanghai. Flight times to be confirmed.',keys:['Pack + final checks','Visit Japan Web done?','Overnight flight to Shanghai'],b:[
['05:00','18:00','free','Last day at home','Pack, charge everything, passports, cash ¥30,000 each'],
['18:00','20:00','move','To the airport','Times to be confirmed'],
['20:00','29:00','flight','Flight Tbilisi → Shanghai PVG','Overnight; lands about 05:00 China time']],maps:[]},
{id:'26-mar',y:[2027,3,26],dow:'Fri',c:[['sha',5]],title:'Shanghai stopover',sub:'Visa-free day in the city, a 24-hour spa instead of a hotel, then the 02:00 flight to Tokyo.',keys:['Land PVG ~05:00','Full Shanghai day','24h spa: shower, sauna, rest','02:00 flight to Tokyo'],b:[
['05:00','06:30','move','Land PVG, immigration','Visa-free for Georgian passports'],
['06:30','08:00','move','Into the city','Maglev or metro'],
['08:00','19:00','see','Shanghai city day','Route still to be finalized'],
['19:00','23:00','free','24-hour spa / bathhouse','Food, shower, sauna, a few hours of rest. Central or Pudong side, on the way to PVG'],
['23:00','24:00','move','Transfer to PVG',''],
['24:00','26:00','move','Check-in, wait for the flight',''],
['26:00','29:00','flight','Flight PVG → Tokyo Narita','Lands 06:20 Japan time']],maps:[]},
{id:'27-mar',y:[2027,3,27],dow:'Sat',c:[['sha',5],['tyo',6.33]],title:'Arrival mega-day',sub:'Land at Narita and cross the city in one line — gardens, the palace moat, teamLab, then Tokyo Tower glowing. Big day, early night.',keys:['Shinjuku Gyoen','Imperial Palace + Chidorigafuchi','teamLab 17:00','Tokyo Tower lit up'],b:[
['05:00','06:20','flight','Flight landing at Narita',''],
['06:20','08:00','move','Immigration + transit cards','Visit Japan Web QR ready. iPhone: Suica in Wallet. Android: Welcome Suica in arrivals'],
['08:00','09:45','move','N\'EX train to Shinjuku','Direct, ~85 min, ~¥3,250'],
['09:45','10:15','move','Drop luggage at APA Nishishinjuku',''],
['10:45','12:15','see','Shinjuku Gyoen','Cherry-blossom welcome walk. Check 2027 entry-slot system'],
['12:15','13:15','food','Lunch near Gyoen',''],
['13:30','13:55','move','Metro to Otemachi',''],
['14:00','15:00','see','Imperial Palace East Gardens',''],
['15:00','15:45','see','Chidorigafuchi','Cherry trees over the palace moat'],
['16:15','16:45','move','Metro to Azabudai',''],
['17:00','19:00','see','teamLab Borderless','Timed ticket — 17:00 or later protects it from arrival delays','b'],
['19:15','19:30','see','Zojo-ji','Temple gate with Tokyo Tower glowing behind'],
['19:30','20:15','see','Tokyo Tower, lit, from below','Going up is optional, own choice'],
['20:15','21:15','food','Dinner near Shiba / Azabudai',''],
['21:15','21:45','move','Back to the hotel',''],
['22:00','29:00','sleep','Sleep','Early night on purpose']],maps:[['Full day route',G+T+'/Shinjuku+Gyoen+National+Garden/Imperial+Palace+East+Gardens/Chidorigafuchi/teamLab+Borderless+Azabudai+Hills/Zojoji+Temple/Tokyo+Tower']]},
{id:'28-mar',y:[2027,3,28],dow:'Sun',c:[['tyo',5]],title:'Old Tokyo + the singing night',sub:'Senso-ji and Ueno in the morning, your own afternoon, then the Tokyo anchor: Yoimodo dinner under the Godzilla head and open karaoke with locals in Golden Gai.',keys:['Senso-ji + Ueno Park','Shopping / free afternoon','3D cat screen','Yoimodo → Champion Bar'],an:'Yoimodo + Champion Bar',b:[
['05:00','07:30','sleep','Sleep',''],
['07:30','08:00','food','Breakfast',''],
['08:00','08:30','move','Train to Asakusa',''],
['08:30','08:45','see','Kaminarimon + Nakamise','Stalls open from ~09:00'],
['08:45','09:30','see','Senso-ji','Tokyo\'s oldest temple'],
['09:30','09:45','move','To Ueno',''],
['09:45','11:45','see','Ueno Park','Two full hours — peak-bloom Sunday'],
['11:45','12:45','food','Ameyoko Market — lunch','Street market at Ueno\'s south exit'],
['12:45','14:00','shop','Akihabara','One stop away — electronics & anime for whoever wants','o'],
['14:00','17:30','free','Shopping or free time','Shinjuku stores, Don Quijote, Bic Camera, cafes, rest. Regroup at hotel 17:30'],
['17:30','18:00','free','Hotel — drop bags, reset',''],
['18:00','18:45','see','Tokyo Metropolitan Gov\'t Building','Free observatory, night view'],
['19:00','19:30','see','Tokyo Night & Light','Projection mapping on the same building'],
['19:30','19:45','see','Omoide Yokocho','Lantern-alley walk-through — photos, not dinner'],
['19:45','20:00','see','The 3D cat — Cross Shinjuku Vision','Watch from across the East Exit plaza'],
['20:00','22:00','anchor','Yoimodo — booked dinner','Specialty course: 10 dishes + 2h all-you-can-drink, ¥4,950. Free cancel until 05:59 same day','b'],
['22:00','22:15','see','Kabukicho + Godzilla Head','Right outside the restaurant'],
['22:15','24:45','anchor','Champion Bar, Golden Gai — karaoke','Walk-in, no seat charge, ~¥500 drinks, ~¥100/song. One song, pass the mic, cheer everything. Backup: Karaoke Fuji, Ni-chome'],
['24:45','25:15','move','Walk home','~25 min through Kabukicho, or a short taxi'],
['25:15','29:00','sleep','Sleep','']],maps:[['Morning route',G+T+'/Kaminarimon+Gate/Senso-ji/Ueno+Park/Ameyoko+Market'],['Night walk',G+T+'/Tokyo+Metropolitan+Government+Building/Omoide+Yokocho/Cross+Shinjuku+Vision/Godzilla+Head+Shinjuku/Champion+Golden+Gai/Ichiran+Shinjuku']]},
{id:'29-mar',y:[2027,3,29],dow:'Mon',c:[['tyo',5]],title:'Harajuku to Shibuya Sky',sub:'One walking corridor — shrine forest, fashion streets, the scramble — ending 229 m up just as the sun goes down.',keys:['Meiji Jingu','Takeshita + Omotesando','Shibuya Crossing','Shibuya Sky at sunset'],b:[
['05:00','08:30','sleep','Sleep',''],
['08:30','09:00','food','Breakfast',''],
['09:00','09:30','move','To Meiji Jingu',''],
['09:30','10:45','see','Meiji Jingu','Forest shrine; enter by the Harajuku gate'],
['10:25','10:45','see','Yoyogi Park','Cut-through only if blossoms are out','o'],
['10:45','11:45','shop','Takeshita Street','Harajuku fashion + cosmetics'],
['11:45','12:30','shop','Omotesando + side streets',''],
['12:30','13:30','food','Lunch around Cat Street',''],
['13:30','14:00','move','Walk Cat Street to Shibuya',''],
['14:00','14:30','see','Hachiko + Shibuya Crossing',''],
['14:30','16:30','shop','Center-Gai + PARCO','Last shopping block'],
['16:30','17:15','see','Shibuya Stream','Fills the gap before the slot','o'],
['17:15','18:45','see','Shibuya Sky — sunset','Booked slot; be on the roof before ~18:00 sunset','b'],
['19:30','21:00','food','Casual dinner, Shibuya','Unbooked'],
['21:00','22:30','see','Meguro River by night','Only if the bloom report says peak','o'],
['22:30','23:00','move','Home via Fukutoshin line',''],
['23:00','29:00','sleep','Sleep','Alarm 06:30 — train day']],maps:[['Day → sunset route',G+T+'/Meiji+Jingu/Yoyogi+Park/Takeshita+Street/Omotesando/Cat+Street+Shibuya/Hachiko+Statue/Shibuya+Stream/Shibuya+Sky'],['Meguro night (if bloom)',G+'Shibuya+Station/Naka-meguro+Station/Meguro+River+Cherry+Blossoms+Promenade']]},
{id:'30-mar',y:[2027,3,30],dow:'Tue',c:[['tyo',5],['kyo',10.75]],title:'Bullet train, torii, lantern-lit Gion',sub:'Kyoto is squeezed tight — no margin for error. The early train creates the margin. Ends with the Kyoto anchor dinner in a 130-year-old townhouse.',keys:['Nozomi 08:30','Fushimi Inari + climb','Kiyomizu → Yasaka at dusk','Manzaratei dinner'],an:'Manzaratei Pontocho',b:[
['05:00','06:30','sleep','Sleep',''],
['06:30','07:30','free','Pack + check out',''],
['07:30','08:30','move','To Tokyo Station','Marunouchi line direct, ~20 min; allow 60 min with luggage'],
['08:30','10:45','move','Nozomi Shinkansen → Kyoto','Reserved seats + oversized-luggage seats','b'],
['10:45','11:00','see','Kyoto Tower','Outside the station exit — look up, photo, go'],
['11:00','11:30','move','To the hotel, drop luggage','Hotel Resol Kawaramachi Sanjo'],
['11:30','11:45','food','Conbini fuel stop','Onigiri in hand — Nishiki is tomorrow'],
['11:45','12:00','move','Keihan to Fushimi-Inari','6 minutes'],
['12:00','14:15','see','Fushimi Inari + Yotsutsuji climb','Senbon Torii, then 30–40 min up where crowds thin. Summit optional'],
['14:15','15:00','move','Back + up the hill',''],
['15:00','16:00','see','Kiyomizu-dera','If we\'re late, we skip it — rescue slot 1 Apr 06:30'],
['16:00','16:55','see','Sannenzaka + Ninenzaka','Downhill on stone lanes'],
['16:55','17:30','see','Yasaka Pagoda','Golden-light photo'],
['17:30','18:00','see','Yasaka Shrine at dusk','Lanterns coming on'],
['18:25','18:50','see','Hanamikoji — geisha street','Maiko hour. No close-up photos, never block their path'],
['18:50','19:15','see','Gion Shirakawa','Lit willow canal'],
['19:15','19:30','move','Walk to Pontocho',''],
['19:30','21:30','anchor','Manzaratei Pontocho — booked dinner','2F tatami room in a machiya, Kyoto obanzai + all-you-can-drink course. Same-day cancel costs','b'],
['21:30','21:45','move','Walk home','5 minutes'],
['22:30','29:00','sleep','Sleep','Alarm 06:00']],maps:[['Day route',G+KY+'/Fushimi+Inari+Taisha/Kiyomizu-dera/Sannenzaka/Ninenzaka/Hokanji+Temple+Yasaka+Pagoda/Yasaka+Shrine'],['Evening Gion walk',G+'Yasaka+Shrine/Ichiriki+Chaya/Gion+Shirakawa/Pontocho+Alley/'+KY]]},
{id:'31-mar',y:[2027,3,31],dow:'Wed',c:[['kyo',5]],title:'Bamboo, gold, blossoms',sub:'West at dawn for the empty bamboo grove and the Golden Pavilion, Nishiki lunch, then the cherry-blossom canal in afternoon light. The one free Kyoto night.',keys:['Arashiyama bamboo 07:30','Kinkaku-ji','Nishiki Market lunch','Philosopher\'s Path'],b:[
['05:00','06:00','sleep','Sleep',''],
['06:00','06:45','food','Quick breakfast',''],
['06:45','07:30','move','Train west to Arashiyama',''],
['07:30','08:45','see','Arashiyama Bamboo Grove','Nearly empty at this hour'],
['08:45','09:15','see','Togetsukyo Bridge',''],
['09:20','09:45','move','Bus/taxi to Kinkaku-ji','The only long transfer today'],
['09:50','11:00','see','Kinkaku-ji — Golden Pavilion',''],
['11:15','11:45','see','Kitano Tenman-gu','A look, not a headline','o'],
['11:45','12:15','move','Back downtown',''],
['12:30','14:00','food','Nishiki Market — lunch + rest','Eat at the stall, not walking'],
['14:15','14:30','move','Subway to Keage','5 minutes'],
['14:30','15:00','see','Keage Incline','Old railway under the cherry trees'],
['15:00','15:30','see','Nanzen-ji','Sanmon gate + brick aqueduct'],
['15:30','16:45','see','Philosopher\'s Path','2 km canal walk under the blossoms'],
['16:45','17:15','see','Ginkaku-ji','If before last entry — the walk is the prize'],
['17:15','17:45','move','Back to the hotel',''],
['18:30','22:30','free','Free Kyoto night','Pontocho, Gion again, Kamo riverside — or early sleep'],
['23:00','29:00','sleep','Sleep','']],maps:[['Full day route',G+KY+'/Arashiyama+Bamboo+Grove/Togetsukyo+Bridge/Kinkakuji+Temple/Kitano+Tenmangu/Keage+Incline/Nanzenji+Temple/Philosopher\'s+Path/Ginkakuji+Temple']]},
{id:'1-apr',y:[2027,4,1],dow:'Thu',c:[['kyo',5],['osa',11.75]],title:'Easy transfer + the fun night',sub:'Gentle morning, Osaka Castle, then the Osaka anchor: teppanyaki steak and three hours of all-you-can-play Spo-Cha.',keys:['Train to Osaka','Osaka Castle','Oh! My Steak 18:30','Spo-Cha until midnight'],an:'Oh! My Steak + Spo-Cha',b:[
['05:00','08:00','sleep','Sleep',''],
['06:30','08:30','see','Kiyomizu rescue slot','Only if we skipped it yesterday: 15-min taxi, empty stage at dawn','o'],
['08:00','10:00','free','Breakfast, pack, check out',''],
['10:15','11:45','move','Train to Osaka','Bags straight to HOTEL THE FLAG Shinsaibashi'],
['12:00','13:00','food','Lunch around Shinsaibashi',''],
['13:00','13:30','move','To Osaka Castle',''],
['13:30','15:30','see','Osaka Castle + park','Cherry-blossom stroll'],
['15:30','16:00','move','Back to the hotel',''],
['16:00','18:15','free','Check in + free block','Rest or shopping recon'],
['16:30','17:45','see','Kema Sakuranomiya','River cherry promenade, only if peaking','o'],
['18:30','20:15','anchor','Oh! My Steak — booked dinner','Teppanyaki counter, chef grills in front of us. ¥5,800–8,800. Free cancel to day before','b'],
['20:20','20:35','see','Dotonbori','Canal, neon'],
['20:35','20:50','see','Glico Running Man','The photo'],
['21:00','24:00','anchor','Round1 Spo-Cha — all you can play','Walk-in, wristbands at 3F, ~¥2,700–3,200/3h. Arcade, bubble soccer, batting, trampolines, drinks bar'],
['24:00','24:15','move','Walk home','6 minutes'],
['24:30','29:00','sleep','Sleep','']],maps:[['Osaka night route',G+'HOTEL+THE+FLAG+Shinsaibashi/Oh+My+Steak+Shinsaibashi/Dotonbori/Glico+Sign+Osaka/Round1+Stadium+Sennichimae']]},
{id:'2-apr',y:[2027,4,2],dow:'Fri',c:[['osa',5],['nar',9],['osa',17.5]],title:'Nara day trip',sub:'One walking loop: deer, the Great Buddha, lantern paths. Back in Osaka for a casual, unbooked evening.',keys:['Nara Park deer','Todai-ji Great Buddha','Kasuga Taisha','Nakatanidou mochi'],b:[
['05:00','07:15','sleep','Sleep',''],
['07:15','08:00','food','Breakfast',''],
['08:15','09:00','move','Kintetsu train to Nara','Direct, ~40 min'],
['09:00','09:30','see','Kofuku-ji','Five-storey pagoda'],
['09:30','09:45','see','Yoshikien Garden','Free, ten quiet minutes','o'],
['09:45','11:00','see','Nara Park — deer','Official crackers only, flat palm'],
['11:00','12:30','see','Todai-ji — Great Buddha',''],
['12:30','13:30','food','Lunch near the park',''],
['13:30','15:00','see','Kasuga Taisha','Thousands of lanterns'],
['15:00','15:20','see','Mt Wakakusa from the base','We look, we don\'t climb'],
['15:30','16:30','see','Naramachi','Old merchant streets'],
['16:30','17:00','food','Nakatanidou mochi','Pounding show is luck'],
['17:15','18:00','move','Train back to Osaka',''],
['18:00','19:30','free','Rest',''],
['19:30','21:00','food','Casual dinner, Namba','Unbooked'],
['21:00','23:00','free','Free evening',''],
['23:00','29:00','sleep','Sleep','']],maps:[['Nara walking loop',G+'Kintetsu-Nara+Station/Kofukuji+Temple/Yoshikien+Garden/Nara+Park/Todaiji+Temple/Kasuga+Taisha/Mount+Wakakusa/Naramachi/Nakatanidou+Honten']]},
{id:'3-apr',y:[2027,4,3],dow:'Sat',c:[['osa',5]],title:'Markets, retro Osaka, sunset',sub:'South by day, north for the Umeda sunset, a last Dotonbori crawl — and a hard stop at 22:30. The alarm is 04:45.',keys:['Kuromon Market','Shinsekai','Umeda Sky sunset','22:30 hard stop'],b:[
['05:00','08:00','sleep','Sleep',''],
['08:00','08:45','free','Get ready',''],
['09:00','10:30','food','Kuromon Market','Graze breakfast'],
['10:45','11:45','shop','Namba / Den Den Town',''],
['11:45','12:00','see','Namba Parks rooftop','','o'],
['12:15','14:00','food','Shinsekai + Tsutenkaku','Kushikatsu lunch — never double-dip'],
['14:00','16:30','free','Free afternoon','Shopping, cafes, rest'],
['14:15','15:45','see','Tennoji Park + Shitenno-ji','If we want one more sight','o'],
['17:00','17:15','move','Midosuji line north',''],
['17:15','17:30','shop','Grand Front Osaka','Browse en route'],
['17:30','19:00','see','Umeda Sky Building — sunset',''],
['19:00','19:30','move','Back south',''],
['19:30','22:30','food','Final Dotonbori food crawl',''],
['22:30','23:00','free','HARD STOP — pack','Tax-free purchases + passports ready'],
['23:00','28:45','sleep','Sleep','Short night'],
['28:45','29:00','move','Alarm 04:45','']],maps:[['South cluster',G+'Kuromon+Ichiba+Market/Den+Den+Town+Osaka/Namba+Parks/Tsutenkaku'],['North for sunset',G+'Osaka+Station/Grand+Front+Osaka/Umeda+Sky+Building']]},
{id:'4-apr',y:[2027,4,4],dow:'Sun',c:[['osa',5],['home',9.5]],title:'Departure — KIX 09:30',sub:'Short and sharp. Everything was packed last night.',keys:['05:20 check out','Nankai to KIX','Tax-free refund desk','09:30 take-off'],b:[
['05:00','05:20','food','Conbini breakfast',''],
['05:20','05:35','move','Check out, walk to Namba',''],
['05:35','06:20','move','Nankai train to KIX','Verify 2027 first-train times'],
['06:30','09:30','move','Airport: check-in + tax-free refund','Passports + purchases ready'],
['09:30','20:00','flight','Flight home','Times to be confirmed']],maps:[]}
];
// chapters: [start,end,kind,title]  kind: do (city colour) eat move free anchor sleep
const CH={
'25-mar':[['05:00','18:00','free','Last day at home'],['18:00','29:00','move','Airport + flight to Shanghai']],
'26-mar':[['05:00','08:00','move','Land PVG, into the city'],['08:00','19:00','do','Shanghai city day'],['19:00','23:00','free','24-hour spa'],['23:00','29:00','move','PVG + flight to Tokyo']],
'27-mar':[['05:00','10:25','move','Narita → hotel'],['10:25','12:15','do','Shinjuku Gyoen'],['12:15','13:30','eat','Lunch'],['13:30','16:15','do','Imperial Palace + moat'],['16:15','19:05','do','teamLab'],['19:05','20:15','do','Tokyo Tower lit'],['20:15','22:00','eat','Dinner'],['22:00','29:00','sleep','Sleep']],
'28-mar':[['05:00','07:30','sleep','Sleep'],['07:30','11:45','do','Senso-ji + Ueno Park'],['11:45','12:45','eat','Ameyoko lunch'],['12:45','17:30','free','Shopping / free time'],['17:30','20:00','do','Night view + 3D cat'],['20:00','22:00','anchor','Yoimodo'],['22:00','25:15','anchor','Champion Bar karaoke'],['25:15','29:00','sleep','Sleep']],
'29-mar':[['05:00','08:30','sleep','Sleep'],['08:30','12:30','do','Meiji Jingu + Harajuku'],['12:30','13:30','eat','Lunch'],['13:30','16:30','do','Crossing + shopping'],['16:30','18:45','do','Shibuya Sky sunset'],['18:45','23:00','free','Dinner + evening'],['23:00','29:00','sleep','Sleep']],
'30-mar':[['05:00','06:30','sleep','Sleep'],['06:30','12:00','move','Bullet train → Kyoto'],['12:00','15:00','do','Fushimi Inari + climb'],['15:00','18:15','do','Kiyomizu → Yasaka'],['18:15','19:30','do','Gion at lantern hour'],['19:30','22:30','anchor','Manzaratei dinner'],['22:30','29:00','sleep','Sleep']],
'31-mar':[['05:00','06:00','sleep','Sleep'],['06:00','12:15','do','West: bamboo + Kinkaku-ji'],['12:15','14:15','eat','Nishiki lunch + rest'],['14:15','17:45','do','East: Philosopher\'s Path'],['17:45','23:00','free','Free Kyoto night'],['23:00','29:00','sleep','Sleep']],
'1-apr':[['05:00','08:00','sleep','Sleep'],['08:00','12:00','move','Pack + train to Osaka'],['12:00','13:00','eat','Lunch'],['13:00','16:00','do','Osaka Castle'],['16:00','18:30','free','Check in + free'],['18:30','20:15','anchor','Oh! My Steak'],['20:15','21:00','do','Dotonbori'],['21:00','24:30','anchor','Spo-Cha'],['24:30','29:00','sleep','Sleep']],
'2-apr':[['05:00','07:15','sleep','Sleep'],['07:15','09:00','move','Breakfast + train to Nara'],['09:00','12:30','do','Deer + Great Buddha'],['12:30','13:30','eat','Lunch'],['13:30','17:15','do','Lanterns + old town'],['17:15','18:00','move','Train back'],['18:00','23:00','free','Dinner + free evening'],['23:00','29:00','sleep','Sleep']],
'3-apr':[['05:00','08:00','sleep','Sleep'],['08:00','12:15','do','Kuromon + Den Den Town'],['12:15','14:00','eat','Shinsekai lunch'],['14:00','17:00','free','Free afternoon'],['17:00','19:30','do','Umeda Sky sunset'],['19:30','23:00','eat','Dotonbori food crawl + pack'],['23:00','28:45','sleep','Sleep'],['28:45','29:00','move','Alarm']],
'4-apr':[['05:00','06:30','move','Check out → KIX'],['06:30','09:30','move','Airport'],['09:30','20:00','move','Flight home']]
};
const RES=[
['Yoimodo — Tokyo dinner, 28 Mar 20:00','Now (late Dec)','Tabelog EN · ¥4,950 course + 2h drinks · free cancel until 05:59 same day'],
['Manzaratei Pontocho — Kyoto dinner, 30 Mar 19:30','Now (late Dec)','Tabelog EN · ask for the 2F tatami room · same-day cancel costs'],
['Nozomi ×12 — 30 Mar ~08:30 Tokyo → Kyoto','Now in smartEX · latest 1 Mar 05:00 Tbilisi','smartEX takes bookings 1 year ahead, seats confirmed 1 Mar 08:00 JST · normal sale 1 Mar 10:00 JST (no 30 Feb) · max 6 per booking · add oversized-luggage seats'],
['teamLab Borderless — 27 Mar, 17:00 or later','≈ 1 Jan 2027','Sale opens around the 1st of the month, 2 months ahead · late slot protects from arrival delays'],
['Oh! My Steak — Osaka dinner, 1 Apr 18:30','Check 4 Jan, then 1 Feb','gnavi · ¥5,800–8,800 · free cancel until the day before'],
['Sakura night illuminations (optional)','15 Feb (check dates)','No booking needed · Kiyomizu ran 27 Mar–5 Apr in 2026'],
['Shinjuku Gyoen entry-slot check','5 Mar','Only if 2027 runs peak-bloom reservations'],
['Nankai first trains + KIX tax-free procedure','10 Mar','For the 05:35 airport train'],
['Shibuya Sky — 29 Mar sunset, entry ~17:15','14 Mar, 19:00 Tbilisi','Opens 2 weeks ahead at 00:00 JST (15 Mar) · sunset slots sell out in minutes'],
['Umeda Sky Building — 3 Apr sunset','15 Mar','Online or at the door'],
['Visit Japan Web — every person','16–20 Mar','At least 6 h before landing · screenshot the QR codes'],
['Sakura check for the optional stops','18–20 Mar','Meguro · Heian Jingu · Kema Sakuranomiya'],
['Hotels: cancel any unused rooms','By 25 Mar','Free-cancellation windows end 25–29 Mar']];


const $=i=>document.getElementById(i);
const h=t=>{const[a,b]=t.split(':').map(Number);return a+b/60};
const fm=x=>{const m=Math.round(x*60),H=Math.floor(m/60)%24;return String(H).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const dur=x=>{const m=Math.round(x*60);return m>=60?Math.floor(m/60)+'h'+(m%60?' '+(m%60)+'m':''):m+'m'};
const MON=d=>d.y[1]===3?'Mar':'Apr';
let S={};try{S=JSON.parse(localStorage.getItem('jp27')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('jp27',JSON.stringify(S))}catch(e){}};
D.forEach(d=>d.b=d.b.map(([s,e,k,t,n,f],i)=>({i,s:h(s),e:h(e),k,t,n,o:(f||'').includes('o'),bk:(f||'').includes('b')})));
const cityAt=(d,x)=>{let c=d.c[0][0];for(const[k,t]of d.c)if(x>=t)c=k;return c};
const band=d=>{const cs=d.c.map(x=>C[x[0]][1]);if(cs.length===1)return cs[0];const w=100/cs.length;return'linear-gradient(90deg,'+cs.map((c,i)=>c+' '+(i*w)+'% '+((i+1)*w)+'%').join(',')+')'};
const cname=d=>[...new Set(d.c.map(x=>C[x[0]][0]))].join(' → ');
const cities=d=>[...new Set(d.c.map(x=>x[0]))];
const wake=d=>{const s=d.b.find(b=>b.k==='sleep'&&b.s===5);return s?s.e:null};
const bedB=d=>d.b.find(b=>b.k==='sleep'&&b.s>=12);
const night=i=>{const s=bedB(D[i]);if(!s)return null;let t=s.e-s.s;const n=D[i+1];if(s.e>=29&&n){const w=n.b.find(b=>b.k==='sleep'&&b.s===5);if(w)t+=w.e-5}return t};
const upNext=i=>{const s=bedB(D[i]);if(!s)return null;if(s.e<29)return s.e;const n=D[i+1];return n?wake(n):null};
const done=(d,b)=>!!S[d.id+':'+b.i];
const startMs=d=>Date.UTC(d.y[0],d.y[1]-1,d.y[2],5-9);
const live=()=>{const n=Date.now();for(let i=0;i<D.length;i++){const s=startMs(D[i]);if(n>=s&&n<s+864e5)return{i,x:5+(n-s)/36e5}}return null};
const KL={see:'Sight',shop:'Shop',food:'Meal',move:'Travel',flight:'Flight',free:'Free time',anchor:'Booked night'};

$('legend').innerHTML=Object.entries(C).filter(([k])=>k!=='home'&&k!=='tbs').map(([k,[n,c]])=>`<span><i style="background:${c}"></i>${n}</span>`).join('');

function renderLive(){
  const L=live(),el=$('live');
  if(L){const d=D[L.i],main=d.b.filter(b=>!b.o&&b.k!=='sleep'),cur=main.find(b=>L.x>=b.s&&L.x<b.e),nx=main.find(b=>b.s>L.x);
    el.innerHTML=`<div class="micro">Live · Japan time</div><b>${d.dow} ${d.y[2]} ${MON(d)} · ${cname(d)}</b><span class="count num">${fm(L.x)}</span><b>Now: ${cur?cur.t:'free / between stops'}</b><small>Next: ${nx?fm(nx.s)+' — '+nx.t:'nothing scheduled'}</small><button class="btn" style="margin-top:8px" id="today">Open today →</button>`;
    $('today').onclick=()=>go(d.id)}
  else{const days=Math.ceil((startMs(D[0])-Date.now())/864e5);
    el.innerHTML=days>0?`<div class="micro">Countdown</div><span class="count num">${days}</span><b>days to go</b><small>From 26 March this card shows what we're doing right now and what's next.</small>`:`<div class="micro">Trip complete</div><b>おつかれさま — well travelled.</b>`}
}

function renderOverview(){
  const L=live();
  $('cards').innerHTML=D.map((d,i)=>`<button class="daycard${L&&L.i===i?' now':''}" style="--band:${band(d)}" data-go="${d.id}">
    <div class="top"><div class="date num">${d.y[2]} ${MON(d)}</div><div class="route">${d.dow}<br>${cname(d)}</div></div>
    <h3>${d.title}</h3><ul>${d.keys.map(k=>`<li>${k}</li>`).join('')}</ul>
    <div class="ft">${wake(d)?`<span class="tag">wake ${fm(wake(d))}</span>`:''}${d.an?`<span class="tag a">★ ${d.an}</span>`:''}</div></button>`).join('');
  $('ticks').innerHTML=[5,9,13,17,21,25,29].map(x=>`<span class="num" style="left:${(x-5)/24*100}%">${fm(x)}</span>`).join('');
  $('rows').innerHTML=D.map((d,i)=>{const n=night(i),b=bedB(d),u=upNext(i);
    return`<div class="fr"><button class="lb" data-go="${d.id}"><b class="num">${d.y[2]} ${MON(d)}</b>${cname(d)}</button>
    <div class="bar">${CH[d.id].map(([s,e,k,t],j)=>{const a=h(s),z=h(e);return`<button class="chb ${k}" data-ch="${i}:${j}" title="${fm(a)}–${fm(z)} ${t}" style="left:calc(${(a-5)/24*100}% + 2px);width:calc(${(z-a)/24*100}% - 4px);${k==='do'?'background:'+C[cityAt(d,a)][1]:''}">${t}</button>`}).join('')}</div>
    <div class="sl${n!==null&&n<6.5?' warn':''}">${n===null?'on the plane':dur(n)+(n<6.5?' ⚠':'')}${b&&u!==null?`<small>${fm(b.s)} → ${fm(u)}</small>`:''}</div></div><div class="det" id="det-${i}" hidden></div>`}).join('');
  $('keys').innerHTML=[['Sightseeing, in the city colour','linear-gradient(90deg,#8fbcc4,#c98496,#d2956e)'],['Eat','#ecd3b4'],['Booked night','#c1a36d'],['Travel','#d3dfe2'],['Free time','#fbf8f4;border:1px dashed #d4c8bf'],['Sleep','#2a3038']].map(([n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join('');
  $('anchors').innerHTML=D.filter(d=>d.an).map(d=>{const c=cityAt(d,20);return`<button class="an" style="--c:${C[c][1]}" data-go="${d.id}"><small>${d.dow} ${d.y[2]} ${MON(d)} · ${C[c][0]}</small><h3>${d.an}</h3><p>${d.b.filter(b=>b.k==='anchor').map(b=>fm(b.s)+' '+b.t.split(' — ')[0]).join(' → ')}</p></button>`}).join('');
  renderRes();
}
function renderRes(){
  const n=RES.filter((r,i)=>S['res:'+i]).length;
  $('resp').textContent=`${n} of ${RES.length} done. Tick each one off as it's booked — ticks are saved in this browser only.`;
  $('resbar').style.width=n/RES.length*100+'%';
  $('res').innerHTML=RES.map(([t,w,x],i)=>`<label class="rr${S['res:'+i]?' done':''}"><input type="checkbox" id="res-${i}" data-res="${i}"${S['res:'+i]?' checked':''}><span><b>${t}</b><small>${x}</small></span><span class="w">${w}</span></label>`).join('');
}
function openCh(btn){
  const[i,j]=btn.dataset.ch.split(':').map(Number),d=D[i],[cs,ce,,ct]=CH[d.id][j],a=h(cs),z=h(ce),el=$('det-'+i),was=btn.classList.contains('on');
  document.querySelectorAll('.chb.on').forEach(x=>x.classList.remove('on'));document.querySelectorAll('.det').forEach(x=>x.hidden=true);
  if(was)return;
  btn.classList.add('on');
  const st=d.b.filter(b=>b.k!=='sleep'&&b.s>=a-1e-6&&b.s<z-1e-6);
  el.innerHTML=`<h4><span>${fm(a)}–${fm(z)}</span>${ct}</h4>${st.length?`<ul>${st.map(b=>`<li><span>${fm(b.s)}–${fm(b.e)}</span><div>${b.t}${b.o?' <small>· optional</small>':''}${b.bk?' <small>· booked</small>':''}${b.n?`<br><small>${b.n}</small>`:''}</div></li>`).join('')}</ul>`:''}<button class="btn" data-go="${d.id}">Open the full day →</button>`;
  el.hidden=false;
}

function lanes(bs){
  const v=bs.map(b=>({b,a:b.s,z:Math.max(b.e,b.s+.25)})).sort((x,y)=>x.a-y.a||(y.z-y.a)-(x.z-x.a)),ends=[];
  v.forEach(o=>{let l=ends.findIndex(e=>e<=o.a+1e-6);if(l<0){l=ends.length;ends.push(0)}ends[l]=o.z;o.l=l});
  v.forEach(o=>{o.n=1+Math.max(...v.filter(p=>p.a<o.z-1e-6&&p.z>o.a+1e-6).map(p=>p.l))});
  return v;
}
function renderDay(i){
  const d=D[i],L=live(),hh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||68;
  $('hero').style.setProperty('--band',band(d));
  $('hero').innerHTML=`<div class="tl2"><small>${d.dow} ${d.y[2]} ${d.y[1]===3?'March':'April'} · day ${i+1} of ${D.length}</small><div class="pills">${cities(d).map(c=>`<span class="pill"><i style="background:${C[c][1]}"></i>${C[c][0]}</span>`).join('')}</div></div><h2>${d.title}</h2><p>${d.sub}</p>`;
  const n=night(i),w=wake(d),pts=d.b.filter(b=>b.k!=='sleep'),lo=bedB(d);
  const sum=k=>d.b.filter(b=>!b.o&&k.includes(b.k)).reduce((a,b)=>a+b.e-b.s,0);
  const dn=pts.filter(b=>done(d,b)).length;
  $('stats').innerHTML=[['Wake up',w?fm(w):'on the move'],['Lights out',lo?fm(lo.s):'—'],['Sleep that night',n===null?'—':dur(n),n!==null&&n<6.5],['Sightseeing',dur(sum(['see','shop','anchor']))],['Travelling',dur(sum(['move','flight']))],['Done',dn+' / '+pts.length]]
    .map(([a,b,wn])=>`<div class="st${wn?' warn':''}"><small>${a}</small><b>${b}</b></div>`).join('');
  let tl='';for(let x=5;x<29;x++)tl+=`<span class="hl${x===24?' mid':''}" style="top:${(x-5)*hh}px">${x===24?'00:00 +1':fm(x)}</span>`;
  lanes(d.b).forEach(({b,l,n})=>{const top=(b.s-5)*hh,ht=Math.max((b.e-b.s)*hh,18)-2,sh=ht<40,c=C[cityAt(d,b.s)][1];
    tl+=`<button class="bk ${b.k}${b.o?' opt':''}${sh?' short':''}${done(d,b)?' dn':''}" data-b="${b.i}" title="${fm(b.s)}–${fm(b.e)} ${b.t}" style="top:${top}px;height:${ht}px;left:calc(${l/n*100}% + 4px);width:calc(${100/n}% - 8px);${b.k==='see'?`background:color-mix(in srgb,${c} 30%,white);border-color:color-mix(in srgb,${c} 55%,white)`:''}"><span>${fm(b.s)}${sh?'':'–'+fm(b.e)}</span><b>${b.t}</b></button>`});
  if(L&&L.i===i)tl+=`<div class="nowl" style="top:${(L.x-5)*hh}px"></div>`;
  $('tl').innerHTML=tl;
  const cur=L&&L.i===i?pts.find(b=>!b.o&&L.x>=b.s&&L.x<b.e):null;
  $('ag').innerHTML=pts.map(b=>`<li id="a-${b.i}" class="${done(d,b)?'dn ':''}${cur===b?'cur':''}"><input type="checkbox" data-done="${b.i}" aria-label="Done: ${b.t}"${done(d,b)?' checked':''}><div><span class="t">${fm(b.s)}–${fm(b.e)} · ${KL[b.k]}</span><br><b>${b.t}</b>${b.k==='anchor'?'<span class="bd a">★ anchor</span>':''}${b.bk?'<span class="bd b">booked</span>':''}${b.o?'<span class="bd o">optional</span>':''}${b.n?`<p>${b.n}</p>`:''}</div></li>`).join('');
  $('maps').innerHTML=d.maps.length?d.maps.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t} — open in Google Maps</a>`).join(''):'<p>No route for this day — it\'s mostly travel.</p>';
  $('prev').style.visibility=i===0?'hidden':'visible';$('next').style.visibility=i===D.length-1?'hidden':'visible';
}

const Q={
'To the airport':'Tbilisi International Airport','Land PVG, immigration':'Shanghai Pudong International Airport','Shanghai city day':'The Bund, Shanghai','Transfer to PVG':'Shanghai Pudong International Airport',
'Immigration + transit cards':'Narita International Airport','Drop luggage at APA Nishishinjuku':'APA Hotel Nishishinjuku Gochome Eki Tower','Shinjuku Gyoen':'Shinjuku Gyoen National Garden','Imperial Palace East Gardens':'Imperial Palace East Gardens, Tokyo','Chidorigafuchi':'Chidorigafuchi, Tokyo','teamLab Borderless':'teamLab Borderless Azabudai Hills','Zojo-ji':'Zojoji Temple, Tokyo','Tokyo Tower, lit, from below':'Tokyo Tower',
'Kaminarimon + Nakamise':'Kaminarimon Gate, Asakusa','Senso-ji':'Senso-ji, Asakusa','Ueno Park':'Ueno Park, Tokyo','Ameyoko Market — lunch':'Ameyoko Market, Ueno','Akihabara':'Akihabara Electric Town','Tokyo Metropolitan Gov\'t Building':'Tokyo Metropolitan Government Building','Omoide Yokocho':'Omoide Yokocho, Shinjuku','The 3D cat — Cross Shinjuku Vision':'Cross Shinjuku Vision','Yoimodo — booked dinner':'よいもど 新宿東口店','Kabukicho + Godzilla Head':'Godzilla Head, Shinjuku','Champion Bar, Golden Gai — karaoke':'Champion, Golden Gai, Shinjuku',
'Meiji Jingu':'Meiji Jingu, Tokyo','Yoyogi Park':'Yoyogi Park, Tokyo','Takeshita Street':'Takeshita Street, Harajuku','Omotesando + side streets':'Omotesando Hills','Lunch around Cat Street':'Cat Street, Shibuya','Hachiko + Shibuya Crossing':'Shibuya Scramble Crossing','Center-Gai + PARCO':'Shibuya PARCO','Shibuya Stream':'Shibuya Stream','Shibuya Sky — sunset':'Shibuya Sky','Meguro River by night':'Meguro River, Nakameguro',
'Kyoto Tower':'Kyoto Tower','To the hotel, drop luggage':'Hotel Resol Kyoto Kawaramachi Sanjo','Fushimi Inari + Yotsutsuji climb':'Fushimi Inari Taisha','Kiyomizu-dera':'Kiyomizu-dera, Kyoto','Sannenzaka + Ninenzaka':'Sannenzaka, Kyoto','Yasaka Pagoda':'Hokanji Temple Yasaka Pagoda','Yasaka Shrine at dusk':'Yasaka Shrine, Kyoto','Hanamikoji — geisha street':'Hanamikoji Street, Kyoto','Gion Shirakawa':'Gion Shirakawa, Kyoto','Manzaratei Pontocho — booked dinner':'まんざら亭 先斗町店',
'Arashiyama Bamboo Grove':'Arashiyama Bamboo Grove','Togetsukyo Bridge':'Togetsukyo Bridge, Kyoto','Kinkaku-ji — Golden Pavilion':'Kinkaku-ji, Kyoto','Kitano Tenman-gu':'Kitano Tenmangu, Kyoto','Nishiki Market — lunch + rest':'Nishiki Market, Kyoto','Keage Incline':'Keage Incline, Kyoto','Nanzen-ji':'Nanzen-ji Temple, Kyoto','Philosopher\'s Path':'Philosopher\'s Path, Kyoto','Ginkaku-ji':'Ginkaku-ji, Kyoto',
'Kiyomizu rescue slot':'Kiyomizu-dera, Kyoto','Train to Osaka':'HOTEL THE FLAG Shinsaibashi','Osaka Castle + park':'Osaka Castle','Kema Sakuranomiya':'Kema Sakuranomiya Park, Osaka','Oh! My Steak — booked dinner':'Oh! My Steak Shinsaibashi','Dotonbori':'Dotonbori, Osaka','Glico Running Man':'Glico Sign, Osaka','Round1 Spo-Cha — all you can play':'Round1 Stadium Sennichimae',
'Kofuku-ji':'Kofukuji Temple, Nara','Yoshikien Garden':'Yoshikien Garden, Nara','Nara Park — deer':'Nara Park','Todai-ji — Great Buddha':'Todaiji Temple, Nara','Kasuga Taisha':'Kasuga Taisha, Nara','Mt Wakakusa from the base':'Mount Wakakusa, Nara','Naramachi':'Naramachi, Nara','Nakatanidou mochi':'Nakatanidou, Nara',
'Kuromon Market':'Kuromon Ichiba Market, Osaka','Namba / Den Den Town':'Den Den Town, Osaka','Namba Parks rooftop':'Namba Parks, Osaka','Shinsekai + Tsutenkaku':'Tsutenkaku, Osaka','Tennoji Park + Shitenno-ji':'Shitennoji Temple, Osaka','Grand Front Osaka':'Grand Front Osaka','Umeda Sky Building — sunset':'Umeda Sky Building','Final Dotonbori food crawl':'Dotonbori, Osaka',
'Nankai train to KIX':'Kansai International Airport'};
// maps can be embedded only outside claude.ai (downloaded file or own hosting)
let EMB=false;try{EMB=!/claude|anthropic/i.test(location.hostname)&&(location.protocol==='file:'||window.top===window.self)}catch(e){}
const gUrl=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const eUrl=q=>'https://maps.google.com/maps?hl=en&z=15&output=embed&q='+encodeURIComponent(q);
const TM={w:['Walk','walking'],r:['Transit','transit'],d:['Car','driving']};
const en=encodeURIComponent;
let PL=[],mp=0,mapDay=-1,lastSrc='',MM='route';
const did=()=>D[mapDay].id;
const vis=p=>p.bis.some(bi=>S[did()+':'+bi]);
const ex=p=>{const x=S['x:'+did()]||{};return p.q in x?x[p.q]:p.o};
const routeStops=()=>PL.filter(p=>!vis(p)&&!ex(p));
const dirLink=(a,tm)=>'https://www.google.com/maps/dir/?api=1&origin='+en(a[0].q)+'&destination='+en(a[a.length-1].q)+(a.length>2?'&waypoints='+a.slice(1,-1).map(p=>en(p.q)).join('%7C'):'')+'&travelmode='+TM[tm][1];
function parts(a,tm){
  if(tm==='r'){const r=[];for(let k=0;k<a.length-1;k++)r.push(a.slice(k,k+2));return r}
  if(a.length<=10)return[a];const r=[];for(let k=0;k<a.length-1;k+=9)r.push(a.slice(k,k+10));return r;
}
function routeSrc(a,tm){
  const key=S.key,list=tm==='r'?a.slice(0,2):a;
  if(key)return'https://www.google.com/maps/embed/v1/directions?key='+en(key)+'&origin='+en(list[0].q)+'&destination='+en(list[list.length-1].q)+(list.length>2?'&waypoints='+list.slice(1,-1).slice(0,20).map(p=>en(p.q)).join('|'):'')+'&mode='+TM[tm][1];
  return'https://maps.google.com/maps?output=embed&hl=en&saddr='+en(list[0].q)+'&daddr='+list.slice(1).map(p=>en(p.q)).join('+to:')+'&dirflg='+tm;
}
function renderMap(i){
  const d=D[i],idx={};PL=[];mapDay=i;mp=0;lastSrc='';MM='route';
  d.b.forEach(b=>{const q=Q[b.t];if(!q)return;if(!(q in idx)){idx[q]=PL.length;PL.push({q,t:b.t.split(' — ')[0],c:C[cityAt(d,b.s)][1],o:b.o,bis:[]})}PL[idx[q]].bis.push(b.i)});
  $('mapcard').hidden=!PL.length;if(!PL.length)return;
  $('mapbox').innerHTML=EMB?'<iframe id="gmap" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen title="Map of the day"></iframe>':'<div class="ph"><b>The live map opens in the downloaded file</b>Inside claude.ai, Google Maps can\'t be shown in a box. Open the live site and the map appears right here. The Google Maps buttons above work everywhere.<br><a href="https://japantour2027.netlify.app/" target="_blank" rel="noopener" style="display:inline-block;margin-top:10px;padding:8px 14px;border-radius:999px;background:#c98496;color:#fff;text-decoration:none;font-weight:600">Open with live maps →</a></div>';
  $('gkey').value=S.key||'';
  drawMap();
}
function drawMap(){
  if(mapDay<0||!PL.length)return;
  const mm=MM,tm=S.tm||'w';
  document.querySelectorAll('[data-mm]').forEach(b=>b.classList.toggle('on',b.dataset.mm===mm));
  document.querySelectorAll('[data-tm]').forEach(b=>b.classList.toggle('on',b.dataset.tm===tm));
  $('tmrow').hidden=mm!=='route';$('keybox').hidden=mm!=='route'||!EMB;
  $('chips').innerHTML=PL.map((p,k)=>{const v=vis(p),cl=mm==='place'?(k===mp?'on':v?'vis':''):(v?'vis':ex(p)?'out':'on');
    return`<button class="chip ${cl}" data-p="${k}" style="--c:${p.c}" aria-pressed="${cl==='on'}"><i>${v?'✓':k+1}</i>${p.t}${p.o&&!v?' · optional':''}</button>`}).join('');
  let src='';
  if(mm==='place'){const p=PL[mp];
    $('rsum').innerHTML=`<b>${p.t}</b>${vis(p)?' · already visited':''}<div class="go"><a href="${gUrl(p.q)}" target="_blank" rel="noopener">Open in Google Maps ↗</a></div>`;
    src=eUrl(p.q);
  }else{
    const a=routeStops(),vc=PL.filter(vis).length;
    if(a.length<2){$('rsum').innerHTML=`<b>Pick at least two places</b> for a route.${vc?` ${vc} already visited ${vc>1?'are':'is'} left out.`:''}`;src=a[0]?eUrl(a[0].q):eUrl(PL[0].q)}
    else{const ps=parts(a,tm);
      $('rsum').innerHTML=`<b>${a.length} stops · ${TM[tm][0]}</b>${vc?` · ${vc} visited, left out`:''}<br>${a.map(p=>p.t).join(' → ')}
      <div class="go">${ps.map((x,k)=>`<a class="${k?'lite':''}" href="${dirLink(x,tm)}" target="_blank" rel="noopener">${tm==='r'?`${x[0].t} → ${x[1].t}`:ps.length>1?`Open part ${k+1} in Google Maps ↗`:`Open ${TM[tm][0].toLowerCase()} route in Google Maps ↗`}</a>`).join('')}</div>
      ${tm==='r'?'<p style="margin:8px 0 0;font-size:13px;color:#8b7f78">Google plans transit one leg at a time, so each leg has its own button; the box shows the first leg.</p>':''}${ps.length>1&&tm!=='r'?'<p style="margin:8px 0 0;font-size:13px;color:#8b7f78">Google allows 10 stops per route, so the day is split into parts.</p>':''}`;
      src=routeSrc(a,tm)}
  }
  if(EMB&&src!==lastSrc){lastSrc=src;$('gmap').src=src}
}
function setPlace(k){if(!PL[k])return;mp=k;if(MM==='place')drawMap()}
let cur=-1;
const SEC=['days','flow','booked','reservations'];
function route(){
  const hs=location.hash.slice(1),id=hs.replace(/^day-/,''),i=D.findIndex(d=>d.id===id);
  renderLive();
  if(hs.startsWith('day-')&&i>=0){cur=i;$('ov').hidden=true;$('dv').hidden=false;renderDay(i);if(mapDay!==i)renderMap(i)}
  else{const wasDay=cur>=0;cur=-1;mapDay=-1;$('dv').hidden=true;$('ov').hidden=false;renderOverview();if(SEC.includes(hs)&&wasDay)$(hs).scrollIntoView()}
}
const go=id=>{location.hash=id?'day-'+id:'overview';scrollTo(0,0)};
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){go(g.dataset.go);return}
  const c=e.target.closest('.chb');if(c){openCh(c);return}
  const mmb=e.target.closest('[data-mm]');if(mmb){MM=mmb.dataset.mm;drawMap();return}
  const tmb=e.target.closest('[data-tm]');if(tmb){S.tm=tmb.dataset.tm;save();drawMap();return}
  const sel=e.target.closest('[data-sel]');if(sel){const x={};PL.forEach(p=>x[p.q]=sel.dataset.sel!=='all');S['x:'+did()]=x;save();drawMap();return}
  if(e.target.closest('#keysave')){S.key=$('gkey').value.trim()||undefined;save();lastSrc='';drawMap();return}
  const ch=e.target.closest('.chip');if(ch){const k=+ch.dataset.p,p=PL[k];
    if(MM==='route'){if(!vis(p)){const x=S['x:'+did()]||{};x[p.q]=!ex(p);S['x:'+did()]=x;save();drawMap()}}
    else{setPlace(k);if(!EMB){const a=document.createElement('a');a.href=gUrl(p.q);a.target='_blank';a.rel='noopener';a.click()}}
    return}
  const li=e.target.closest('.ag li');if(li&&!e.target.matches('input')&&cur>=0){const b=D[cur].b[+li.id.slice(2)];const k=b&&PL.findIndex(p=>p.q===Q[b.t]);if(k>=0)setPlace(k)}
  const bk=e.target.closest('.bk');if(bk){document.querySelectorAll('.hit').forEach(x=>x.classList.remove('hit'));bk.classList.add('hit');{const b=D[cur].b[+bk.dataset.b];const k=b&&PL.findIndex(p=>p.q===Q[b.t]);if(k>=0)setPlace(k)}const a=$('a-'+bk.dataset.b);if(a){a.classList.add('hit');a.scrollIntoView({behavior:'smooth',block:'nearest'})}}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.done!==undefined&&cur>=0){S[D[cur].id+':'+t.dataset.done]=t.checked||undefined;save();renderDay(cur);drawMap()}
  if(t.dataset.res!==undefined){S['res:'+t.dataset.res]=t.checked||undefined;save();renderRes()}
});
$('back').onclick=()=>go('');
$('prev').onclick=()=>cur>0&&go(D[cur-1].id);
$('next').onclick=()=>cur<D.length-1&&go(D[cur+1].id);
addEventListener('keydown',e=>{if(cur<0||e.target.matches('input'))return;if(e.key==='ArrowLeft'&&cur>0)go(D[cur-1].id);if(e.key==='ArrowRight'&&cur<D.length-1)go(D[cur+1].id);if(e.key==='Escape')go('')});
addEventListener('hashchange',route);
setInterval(()=>{renderLive();if(cur>=0&&live()?.i===cur)renderDay(cur)},60000);
route();
}
