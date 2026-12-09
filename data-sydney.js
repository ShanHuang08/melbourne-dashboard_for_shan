// Shared data for Sydney NYE 12/30–1/2 Travel Dashboard & Full-Screen OpenStreetMap
window.SYDNEY_DATA = {
  CBD_CENTER: [-33.8688, 151.2093], // Sydney CBD / Wynyard–Circular Quay
  GMAP_QUERIES: {
    // NYE Events & Sights
    'syd-ev-pirrama': 'Pirrama Park, Pirrama Rd, Pyrmont NSW 2009',
    'syd-ev-giba': 'Giba Park, Point St, Pyrmont NSW 2009',
    'syd-si-hydepark': 'Hyde Park, Elizabeth St, Sydney NSW 2000',
    'syd-si-operahouse': 'Sydney Opera House, Bennelong Point, Sydney NSW 2000',
    'syd-si-fishmarket': 'Sydney Fish Market, Corner Pyrmont Bridge Rd & Bank St, Pyrmont NSW 2009',
    // Dulwich Hill
    'syd-di-calibre': 'Cafe Calibre, 66 Constitution Rd, Dulwich Hill NSW 2203',
    'syd-di-general': 'The General Eatery and Supplies, 514 Marrickville Rd, Dulwich Hill NSW 2203',
    'syd-di-sideways': 'Sideways Deli Cafe, 37 Constitution Rd, Dulwich Hill NSW 2203',
    'syd-di-goldies': "Goldie's Dulwich Hill, 492 Marrickville Rd, Dulwich Hill NSW 2203",
    // Marrickville
    'syd-di-porkroll': 'Marrickville Pork Roll, 236A Illawarra Rd, Marrickville NSW 2204',
    'syd-di-phophd': 'Pho PHD, 260 Marrickville Rd, Marrickville NSW 2204',
    'syd-di-helloauntie': 'Hello Auntie, 278 Illawarra Rd, Marrickville NSW 2204',
    'syd-di-ona': 'ONA Coffee Marrickville, 140 Marrickville Rd, Marrickville NSW 2204',
    'syd-di-bourkest': 'Bourke Street Bakery Marrickville, 2 Mitchell St, Marrickville NSW 2204',
    // Newtown
    'syd-di-thaipothong': 'Thai Pothong, 294 King St, Newtown NSW 2042',
    'syd-di-risingsun': 'Rising Sun Workshop, 1C Whateley St, Newtown NSW 2042',
    'syd-di-mapo': 'Mapo Newtown, 123 King St, Newtown NSW 2042',
    // Pyrmont
    'syd-di-coles-pyrmont': 'Coles Pyrmont, 62-72 Harris St, Pyrmont NSW 2009',
    'syd-di-quickbrownfox': 'Quick Brown Fox Eatery, 22 Union St, Pyrmont NSW 2009',
    'syd-di-pioik': 'Pioik Bakery, 176-178 Harris St, Pyrmont NSW 2009',
    // CBD & Haymarket
    'syd-di-gumshara': 'Gumshara Ramen, 25-29 Dixon St, Haymarket NSW 2000',
    'syd-di-marketcity': 'Market City, 9-13 Hay St, Haymarket NSW 2000',
    'syd-di-porkfat': 'Porkfat, 33 Ultimo Rd, Haymarket NSW 2000',
    'syd-di-emperors': "Emperor's Garden Cakes & Bakery, 96-100 Hay St, Haymarket NSW 2000",
    // Mascot / Airport
    'syd-di-hongha': 'Hong Ha Bakery, 1151 Botany Rd, Mascot NSW 2020',
    'syd-di-mascotcentral': 'Mascot Central, 19-33 Kent Rd, Mascot NSW 2020',
    'syd-di-kingship': 'Kingship Coffee, 526 Botany Rd, Alexandria NSW 2015'
  },
  STAYS: [
    {
      id: 'stay-dulwich',
      name: 'Dulwich Hill Airbnb（22 Ness Ave）',
      dates: '12/30 – 1/2（3 晚）',
      lat: -33.9095,
      lng: 151.1403,
      desc: '內西區 Dulwich Hill，緊鄰 L1 輕軌站！搭 L1 直達 Pyrmont 跨年（Pirrama / Giba Park）與 Chinatown，完全避開 Central 人潮。'
    },
    {
      id: 'stay-mantra',
      name: 'Mantra on Sydney Airport（3 Ross Smith Ave, Mascot）',
      dates: '1/2 – 1/3（1 晚）',
      lat: -33.9324,
      lng: 151.1873,
      desc: '雪梨機場旁飯店，步行 9 分鐘到國內航廈 T2/T3，距國際航廈 T1 約 10 分鐘車程，1/3 13:25 搭 Scoot 飛新加坡超從容。'
    }
  ],
  PLACES: [
    // --- NYE EVENTS ---
    {
      id: 'syd-ev-pirrama', cat: 'event', name: 'Pirrama Park 跨年煙火主戰場（Pyrmont）',
      zone: 'Pyrmont 跨年區', distCBD: 1.7, distStay: 7.0, lat: -33.8634, lng: 151.1924,
      dates: '12/31 建議 14:00–15:00（約 16:30 滿員）', price: '免費｜允許 BYO（鋁罐，禁玻璃瓶）',
      transport: '住宿搭 L1 輕軌直達 John Street Square 站步行 5 分鐘',
      desc: 'Dulwich Hill 住客專屬「免爆肝」首選！空間大、有餐車與 DJ，可看雪梨大橋西側與海面駁船煙火（看不到歌劇院，人潮比東側少非常多）。',
      tags: ['跨年煙火', 'L1直達', 'BYO'],
      suggestedDay: '12/31'
    },
    {
      id: 'syd-ev-giba', cat: 'event', name: 'Giba Park 跨年神祕備案（Pyrmont 懸崖高地）',
      zone: 'Pyrmont 跨年區', distCBD: 1.8, distStay: 6.7, lat: -33.8662, lng: 151.1905,
      dates: '12/31 16:00 開門（約 21:00–23:40 才滿員！）', price: '免費｜允許 BYO（鋁罐，禁玻璃瓶）',
      transport: '距 Pirrama Park 步行僅 2 分鐘 / L1 John Street Square 站',
      desc: '最晚宣告滿員的隱藏版備案！因 16:00 才開門且看不到歌劇院，篩掉 80% 觀光客。懸崖高地第一排視野極佳，Pirrama 若滿立刻轉來這裡。',
      tags: ['跨年備案', 'L1直達', 'BYO'],
      suggestedDay: '12/31'
    },

    // --- ESSENTIAL SIGHTS ---
    {
      id: 'syd-si-hydepark', cat: 'sight', name: 'George St & Hyde Park（12/31 上午散步區）',
      zone: 'CBD & Haymarket', distCBD: 0.5, distStay: 7.7, lat: -33.8731, lng: 151.2113,
      dates: '全天候開放', price: '免費',
      transport: 'L1 輕軌至 Central / Capitol Square 轉步行',
      desc: '12/31 上午想感受雪梨市區跨年氣氛的最佳範圍！記得千萬不要走進 Circular Quay 或歌劇院周邊，早上 8–9 點安檢人龍就已塞爆。',
      tags: ['市區散步', '避開管制'],
      suggestedDay: '12/31'
    },
    {
      id: 'syd-si-operahouse', cat: 'sight', name: '雪梨歌劇院 & Circular Quay 港灣散步',
      zone: 'CBD & Haymarket', distCBD: 1.4, distStay: 9.1, lat: -33.8568, lng: 151.2153,
      dates: '建議 12/30 傍晚或 01/01 元旦悠閒走（12/31 避開！）', price: '免費散步',
      transport: 'L1 輕軌至 Central 轉火車 T2/T3/T8 至 Circular Quay',
      desc: '跨年夜看不到歌劇院沒關係，安排在 1/1 元旦睡飽後再來拍港灣大橋與歌劇院經典同框，人少又舒服！',
      tags: ['經典地標', '元旦散步'],
      suggestedDay: '01/01'
    },
    {
      id: 'syd-si-fishmarket', cat: 'sight', name: 'Sydney Fish Market 雪梨魚市場',
      zone: 'Pyrmont 跨年區', distCBD: 1.6, distStay: 6.3, lat: -33.8732, lng: 151.1927,
      dates: '每日 07:00–16:00（1/1 元旦依各攤位公告）', price: 'A$15–40 視海鮮而定',
      transport: 'L1 輕軌 Fish Market 站下車即達',
      desc: '南半球最大海鮮市場，搭 L1 輕軌直達！可買新鮮生蠔、熟甜蝦、生魚片或炸魚薯條，12/31 上午探路或 1/2 退房前來大吃一頓都很順。',
      tags: ['海鮮必吃', 'L1直達'],
      suggestedDay: '01/02'
    },

    // --- DINING: DULWICH HILL (WALKING FROM STAY) ---
    {
      id: 'syd-di-calibre', cat: 'dining', name: 'Café Calibre（Dulwich Hill 人氣第一早午餐）',
      zone: 'Dulwich Hill 住宿圈', distCBD: 7.7, distStay: 0.7, lat: -33.9041, lng: 151.1422,
      dates: '每日 07:00–15:00（週三至六晚間亦營業）', price: 'A$16–26',
      transport: '22 Ness Ave 步行約 8 分鐘',
      desc: '4.8★ 當地口碑第一名！早午餐份量實在、咖啡水準極高，戶外座位悠閒，12/31 睡飽出發跨年前來吃一頓超完美。',
      tags: ['早午餐', '步行可達'],
      budget: 'cafe', nyOpen: true, suggestedDay: '12/31'
    },
    {
      id: 'syd-di-general', cat: 'dining', name: 'The General Eatery & Supplies',
      zone: 'Dulwich Hill 住宿圈', distCBD: 7.6, distStay: 0.8, lat: -33.9036, lng: 151.1408,
      dates: '每日 07:00/07:30–15:00', price: 'A$15–24',
      transport: '22 Ness Ave 步行約 9 分鐘（Marrickville Rd 上）',
      desc: 'Dulwich Hill 必訪精品咖啡與早午餐店！招牌酥脆玉米煎餅（Corn Fritters）配香草醬與酪梨，以及酸種烤餅都超受當地人喜愛。',
      tags: ['咖啡', '早午餐'],
      budget: 'cafe', nyOpen: false, suggestedDay: '12/30'
    },
    {
      id: 'syd-di-sideways', cat: 'dining', name: 'Sideways Deli Cafe（歐風街邊咖啡館）',
      zone: 'Dulwich Hill 住宿圈', distCBD: 7.9, distStay: 0.6, lat: -33.9047, lng: 151.1394,
      dates: '每日 07:00–17:00', price: 'A$14–22',
      transport: '22 Ness Ave 步行約 7 分鐘',
      desc: '條紋遮陽棚的巴黎街邊氛圍，招牌 Ricotta 鬆餅佐藍莓柳橙果醬與各款現做三明治，很適合外帶當 12/31 跨年野餐乾糧！',
      tags: ['早午餐', '外帶野餐'],
      budget: 'cafe', nyOpen: true, suggestedDay: '12/31'
    },
    {
      id: 'syd-di-goldies', cat: 'dining', name: "Goldie's Dulwich Hill（手打薯餅早餐漢堡）",
      zone: 'Dulwich Hill 住宿圈', distCBD: 7.5, distStay: 0.9, lat: -33.9039, lng: 151.1419,
      dates: '週三至日 07:00–14:30（週一二公休）', price: 'A$14–22',
      transport: '22 Ness Ave 步行約 10 分鐘',
      desc: 'Reddit 雪梨吃貨激推！現做手打薯餅早餐漢堡（Breaky Burger）超罪惡超滿足，12/30（三）– 1/2（六）剛好都在營業日內。',
      tags: ['漢堡', '在地激推'],
      budget: 'budget', nyOpen: false, suggestedDay: '01/02'
    },

    // --- DINING: MARRICKVILLE (INNER WEST FOOD MECCA) ---
    {
      id: 'syd-di-porkroll', cat: 'dining', name: 'Marrickville Pork Roll（雪梨神級越式法國麵包）',
      zone: 'Marrickville 內西區', distCBD: 6.8, distStay: 1.7, lat: -33.9116, lng: 151.1558,
      dates: '每日 06:30–17:30', price: 'A$9–11（超高 CP 值）',
      transport: '住宿搭公車 418 / 428 約 6 分鐘，或步行 18 分鐘',
      desc: '雪梨公認最強 Banh Mi 之一！脆皮法棍夾入五花脆皮燒肉、豬肝醬與醃蘿蔔，排隊消化極快。強烈建議 12/31 外帶兩條帶去 Pirrama Park 野餐！',
      tags: ['平價必吃', '外帶野餐', '越式'],
      budget: 'budget', nyOpen: true, suggestedDay: '12/31'
    },
    {
      id: 'syd-di-phophd', cat: 'dining', name: 'Pho PHD（內西區必吃越式生牛肉河粉）',
      zone: 'Marrickville 內西區', distCBD: 6.7, distStay: 1.8, lat: -33.9107, lng: 151.1563,
      dates: '週一至四 17:30–21:30；週五至日 11:30–21:30', price: 'A$16–20',
      transport: '距 Marrickville Pork Roll 步行 2 分鐘',
      desc: 'Marrickville 越式一條街的經典老字號！招牌紅碗生牛肉河粉湯頭清甜濃郁，12/30 剛飛抵雪梨晚上想喝熱湯首選。',
      tags: ['越式河粉', '晚餐'],
      budget: 'budget', nyOpen: true, suggestedDay: '12/30'
    },
    {
      id: 'syd-di-helloauntie', cat: 'dining', name: 'Hello Auntie（摩登越式餐酒館）',
      zone: 'Marrickville 內西區', distCBD: 6.8, distStay: 1.7, lat: -33.9126, lng: 151.1553,
      dates: '午餐 11:00/12:00–14:00；晚餐 17:00–20:30/21:00', price: 'A$24–42',
      transport: 'Illawarra Rd 上，距住宿約 1.7 km',
      desc: '母子檔經營的摩登越式名店！秘方河粉、越式脆煎餅（Banh Xeo）與創意調酒都非常有水準，適合 12/30 或 1/1 好好吃頓正餐。',
      tags: ['人氣正餐', '越式'],
      budget: 'mid', nyOpen: false, suggestedDay: '12/30'
    },
    {
      id: 'syd-di-ona', cat: 'dining', name: 'ONA Coffee Marrickville（冠軍烘焙咖啡）',
      zone: 'Marrickville 內西區', distCBD: 6.2, distStay: 2.3, lat: -33.9089, lng: 151.1618,
      dates: '每日 07:00–15:00', price: 'A$6–22',
      transport: 'Marrickville Rd 上，距住宿公車約 10 分鐘',
      desc: '世界咖啡師冠軍創立的精品烘焙名店！單品手沖與義式選擇超齊全，搭配招牌熱壓吐司或鮮蝦堡，咖啡控必朝聖。',
      tags: ['精品咖啡', '早午餐'],
      budget: 'cafe', nyOpen: false, suggestedDay: '01/01'
    },
    {
      id: 'syd-di-bourkest', cat: 'dining', name: 'Bourke Street Bakery（雪梨必吃烘焙名店）',
      zone: 'Marrickville 內西區', distCBD: 6.4, distStay: 2.1, lat: -33.9102, lng: 151.1592,
      dates: '每日 07:00–16:00', price: 'A$7–15',
      transport: '2 Mitchell St, Marrickville',
      desc: '雪梨最具代表性的手工麵包坊！必買招牌薑汁布蕾塔（Ginger Brûlée Tart）、豬肉茴香香腸捲與酸種麵包，外帶野餐或早餐都超讚。',
      tags: ['烘焙必吃', '外帶野餐'],
      budget: 'cafe', nyOpen: false, suggestedDay: '12/31'
    },

    // --- DINING: NEWTOWN (KING STREET) ---
    {
      id: 'syd-di-thaipothong', cat: 'dining', name: 'Thai Pothong（Newtown 6,000+ 好評泰菜）',
      zone: 'Newtown 潮流街', distCBD: 4.5, distStay: 3.7, lat: -33.8980, lng: 151.1786,
      dates: '每日 12:00–15:30、17:30–22:00', price: 'A$22–38',
      transport: '住宿搭公車 428 直達 King St（約 15 分鐘）',
      desc: 'Newtown 最知名的泰式老字號，4.7★ 超高人氣！紅咖哩烤鴨、打拋脆豬與檳榔葉鮮蝦捲幾乎零踩雷，適合 12/30 或 1/1 晚餐。',
      tags: ['人氣正餐', '泰式'],
      budget: 'mid', nyOpen: true, suggestedDay: '01/01'
    },
    {
      id: 'syd-di-risingsun', cat: 'dining', name: 'Rising Sun Workshop（車庫拉麵＆早午餐）',
      zone: 'Newtown 潮流街', distCBD: 4.2, distStay: 4.1, lat: -33.8938, lng: 151.1815,
      dates: '平日 12:00–21:00；週末 10:00–21:00', price: 'A$20–28',
      transport: 'Newtown Station 步行 7 分鐘',
      desc: '把重機工坊改裝成的超酷餐廳！招牌「The Darkness」黑蒜豚骨拉麵與早午餐限定培根蛋拉麵，吃飯順便逛 King St 選物店。',
      tags: ['拉麵', '特色名店'],
      budget: 'mid', nyOpen: false, suggestedDay: '01/01'
    },
    {
      id: 'syd-di-mapo', cat: 'dining', name: 'Mapo Gelato Newtown（4.7★ 手工義式冰淇淋）',
      zone: 'Newtown 潮流街', distCBD: 4.1, distStay: 4.0, lat: -33.8950, lng: 151.1811,
      dates: '每日 12:00–22:00/23:00', price: 'A$7–10',
      transport: 'King St 上，距 Newtown Station 步行 5 分鐘',
      desc: 'Newtown 甜點王者！天然食材小批製作，西西里開心果、烤黑芝麻與夏日雪酪濃郁不甜膩，逛街消暑必來一球。',
      tags: ['甜點消暑', '平價'],
      budget: 'cafe', nyOpen: true, suggestedDay: '01/01'
    },

    // --- DINING: PYRMONT (NYE SUPPLY & CAFE) ---
    {
      id: 'syd-di-coles-pyrmont', cat: 'dining', name: 'Coles Pyrmont（12/31 跨年野餐補給站）',
      zone: 'Pyrmont 跨年區', distCBD: 1.5, distStay: 6.8, lat: -33.8686, lng: 151.1941,
      dates: '每日 06:00–22:00（12/31 跨年營業，1/1 縮短時段）', price: 'A$10–30（超省錢補給）',
      transport: 'L1 輕軌 John Street Square 站步行 3 分鐘，距 Pirrama Park 步行 6 分鐘',
      desc: '你 Google Doc 特別提到的跨年補給點！進 Pirrama / Giba Park 前來這裡買足 1.5–2L 飲水、烤雞、沙拉、冰飲與零食，避開公園餐車大排長龍。',
      tags: ['跨年補給', 'L1直達', '超市'],
      budget: 'budget', nyOpen: true, suggestedDay: '12/31'
    },
    {
      id: 'syd-di-quickbrownfox', cat: 'dining', name: 'Quick Brown Fox Eatery（Pyrmont 人氣咖啡）',
      zone: 'Pyrmont 跨年區', distCBD: 1.3, distStay: 6.9, lat: -33.8699, lng: 151.1959,
      dates: '每日 07:00–15:00', price: 'A$16–26',
      transport: 'L1 輕軌 Pyrmont Bay / John Street Square 站步行 5 分鐘',
      desc: 'Pyrmont 在地人最愛早午餐！12/31 上午若先來探路 Pirrama Park，發現人還不多時可先來這裡吹冷氣喝 Gabriel 咖啡等進場。',
      tags: ['咖啡', '避暑休息'],
      budget: 'cafe', nyOpen: true, suggestedDay: '12/31'
    },
    {
      id: 'syd-di-pioik', cat: 'dining', name: 'Pioik Bakery（手工酸種麵包＆外帶三明治）',
      zone: 'Pyrmont 跨年區', distCBD: 1.6, distStay: 6.6, lat: -33.8712, lng: 151.1945,
      dates: '週二至日 07:00–14:00（售完為止）', price: 'A$10–18',
      transport: 'L1 輕軌 John Street Square 站步行 4 分鐘',
      desc: '雪梨烘焙圈超有名的小店！現烤埃及風味酸種麵包、肉桂捲與紮實三明治，買了直接帶進 Pirrama Park 當跨年野餐主食。',
      tags: ['烘焙', '外帶野餐'],
      budget: 'budget', nyOpen: false, suggestedDay: '12/31'
    },

    // --- DINING: CBD & HAYMARKET (CHINATOWN, L1 DIRECT) ---
    {
      id: 'syd-di-gumshara', cat: 'dining', name: 'Gumshara Ramen（唐人街傳奇濃厚豚骨拉麵）',
      zone: 'CBD & Haymarket', distCBD: 1.2, distStay: 6.9, lat: -33.8772, lng: 151.2039,
      dates: '每日 11:30–20:30（跨年／元旦多數照常營業）', price: 'A$17–21',
      transport: 'L1 輕軌 Paddy\'s Markets / Haymarket 站步行 3 分鐘',
      desc: '被譽為日本以外最濃厚的豚骨拉麵之一！用超過 120 公斤豬骨慢熬的膠質濃湯，位於 Eating World 美食街內，快速又飽足。',
      tags: ['平價必吃', 'L1直達', '元旦備案'],
      budget: 'budget', nyOpen: true, suggestedDay: '01/01'
    },
    {
      id: 'syd-di-marketcity', cat: 'dining', name: 'Market City 1909 美食區 & Food Court',
      zone: 'CBD & Haymarket', distCBD: 1.3, distStay: 6.8, lat: -33.8794, lng: 151.2041,
      dates: '每日 11:00–22:00（12/31、1/1 照常營業率最高！）', price: 'A$14–32',
      transport: 'L1 輕軌 Paddy\'s Markets 站正上方',
      desc: '元旦找不到餐廳開門的終極保險！3 樓 1909 Dining Precinct 集結多家正宗中餐、燒臘、火鍋與港點，樓下也有平價美食街。',
      tags: ['元旦有開', 'L1直達', '亞洲料理'],
      budget: 'budget', nyOpen: true, suggestedDay: '01/01'
    },
    {
      id: 'syd-di-porkfat', cat: 'dining', name: 'Porkfat（Haymarket 人氣精緻泰菜）',
      zone: 'CBD & Haymarket', distCBD: 1.4, distStay: 6.8, lat: -33.8805, lng: 151.2038,
      dates: '週二至日 12:00–14:30、17:30–21:30', price: 'A$28–48',
      transport: 'L1 輕軌 Paddy\'s Markets 站步行 2 分鐘',
      desc: '只有 30 個座位的超人氣泰國小館，主廚出身名店，咖哩與炭烤串香氣層次極強，強烈建議提早線上訂位。',
      tags: ['人氣正餐', '泰式'],
      budget: 'mid', nyOpen: false, suggestedDay: '01/01'
    },
    {
      id: 'syd-di-emperors', cat: 'dining', name: "Emperor's Garden 皇冠泡芙（唐人街必買）",
      zone: 'CBD & Haymarket', distCBD: 1.2, distStay: 6.9, lat: -33.8789, lng: 151.2046,
      dates: '每日 09:00–21:00', price: 'A$1–8（超平價點心）',
      transport: 'L1 輕軌 Paddy\'s Markets 站步行 2 分鐘',
      desc: '唐人街排隊地標！窗口現擠溫熱香濃的卡士達奶油泡芙，路過買一盒邊走邊吃或帶去跨年野餐當甜點超幸福。',
      tags: ['甜點', '平價必吃', 'L1直達'],
      budget: 'budget', nyOpen: true, suggestedDay: '12/31'
    },

    // --- DINING: MASCOT / AIRPORT (1/2 STAY) ---
    {
      id: 'syd-di-hongha', cat: 'dining', name: 'Hong Ha Bakery（Mascot 傳奇老字號越式麵包）',
      zone: 'Mascot 機場圈', distCBD: 7.4, distStay: 2.1, lat: -33.9278, lng: 151.1945,
      dates: '每日 06:00–15:30', price: 'A$8–11',
      transport: '距 Mantra 機場飯店車程 5 分鐘 / 步行 20 分鐘',
      desc: '雪梨最具歷史的越式熱麵包名店之一！1/2 搬來機場飯店或 1/3 早上退房前買條脆皮豬肉麵包上飛機前吃，超滿足又省機場餐費。',
      tags: ['平價必吃', '機場周邊'],
      budget: 'budget', nyOpen: true, suggestedDay: '01/02'
    },
    {
      id: 'syd-di-mascotcentral', cat: 'dining', name: 'Mascot Central 商圈 & Woolworths（1/2 晚餐最方便）',
      zone: 'Mascot 機場圈', distCBD: 6.6, distStay: 1.8, lat: -33.9228, lng: 151.1869,
      dates: '每日 07:00–22:00（各餐廳約至 21:00）', price: 'A$15–32',
      transport: '距 Mantra 飯店車程 5 分鐘（Mascot 火車站旁）',
      desc: '機場周邊覓食首選！集結拉麵、韓式炸雞、泰式、中餐館、手搖飲與大型 Woolworths 超市，1/2 晚上吃飯兼買澳洲伴手禮一次搞定。',
      tags: ['機場周邊', '晚餐', '超市採買'],
      budget: 'budget', nyOpen: true, suggestedDay: '01/02'
    },
    {
      id: 'syd-di-kingship', cat: 'dining', name: 'Kingship Coffee（機場前最後一杯精品澳白）',
      zone: 'Mascot 機場圈', distCBD: 6.1, distStay: 2.2, lat: -33.9182, lng: 151.1966,
      dates: '每日 07:00–15:00', price: 'A$6–22',
      transport: '距 Mantra 機場飯店車程 6 分鐘',
      desc: '口碑極佳的在地社區咖啡廳，1/3 上午退房後、前往 T1 國際航廈搭 13:25 Scoot 班機前，喝完澳洲旅程最後一杯 Flat White。',
      tags: ['咖啡', '機場周邊'],
      budget: 'cafe', nyOpen: false, suggestedDay: '01/02'
    }
  ],
  DAYS: [
    {
      date: '12/30', weekday: '週三', title: '✈️ 飛抵雪梨 × Dulwich Hill 內西區美食暖身',
      stay: '入住 Dulwich Hill Airbnb（22 Ness Ave｜近 L1 輕軌）',
      alert: 'JetStar JQ520 墨爾本飛雪梨！抵達後先放行李，順便買好明天跨年的野餐墊與乾糧',
      alertColor: '#2B5B84',
      docPlans: [
        { time: '白天', text: '搭 JetStar JQ520 從墨爾本飛抵雪梨（SYD），前往 Dulwich Hill Airbnb 放行李' },
        { time: '下午', text: '熟悉住宿周邊 L1 輕軌站，採買 12/31 跨年物資（水、零食、野餐墊）' },
        { time: '晚上', text: 'Marrickville 越式美食街吃 Pho PHD 或 Hello Auntie 暖胃' }
      ],
      recs: [
        { id: 'syd-di-phophd', note: '剛下飛機想喝熱湯？去 Marrickville 吃一碗道地 Pho PHD 生牛肉河粉' },
        { id: 'syd-di-helloauntie', note: '想吃精緻一點可選 Hello Auntie 摩登越式餐酒館' },
        { id: 'syd-di-general', note: '下午在住宿步行圈 The General 喝杯雪梨第一杯咖啡' }
      ]
    },
    {
      date: '12/31', weekday: '週四', title: '🎆 雪梨跨年主戰日：L1 輕軌西側免爆肝卡位！',
      stay: 'Dulwich Hill Airbnb（深夜 01:00 後搭 L1 直達回家）',
      alert: '🚨 上午千萬別進 Circular Quay / 歌劇院（安檢人龍爆滿）！搭 L1 直達 Pyrmont，Pirrama 若滿步行 2 分鐘轉 Giba Park',
      alertColor: '#B84A58',
      docPlans: [
        { time: '上午', text: '（彈性）George St / Hyde Park 晃晃感受跨年氛圍，或睡飽在 Dulwich Hill 吃早午餐' },
        { time: '中午', text: '搭 L1 輕軌探路 Pirrama Park 草地佔用率，順路在 Coles Pyrmont 買午餐、冰飲與零食' },
        { time: '16:00–17:00', text: '進場 Pirrama Park（若已滿立刻步行 2 分鐘轉往 16:00 才開門的 Giba Park 懸崖高地）' },
        { time: '17:00–21:00', text: '港邊野餐、微醺（BYO 鋁罐禁玻璃瓶）、看夕陽與 21:00 家庭煙火秀' },
        { time: '00:00–00:15', text: '🎆 倒數觀賞 2027 雪梨港午夜跨年主煙火！' },
        { time: '01:00 後', text: '原地吃宵夜避開首波人潮，散步搭 L1 輕軌直達回 Dulwich Hill' }
      ],
      recs: [
        { id: 'syd-ev-pirrama', note: '主戰場：空間大、有餐車與 DJ、允許 BYO，約 16:30 滿員' },
        { id: 'syd-ev-giba', note: '神祕備案：16:00 才開門、21:00–23:40 才滿，距 Pirrama 僅 2 分鐘' },
        { id: 'syd-di-coles-pyrmont', note: '進場前最後補給站：買足 1.5–2L 飲水、烤雞、沙拉與鋁罐飲料' },
        { id: 'syd-di-porkroll', note: '出門前順路外帶 Marrickville Pork Roll 越式麵包去野餐超讚！' }
      ]
    },
    {
      date: '01/01', weekday: '週五', title: '🌅 2027 元旦睡飽飽 × 補拍歌劇院 × 唐人街／Newtown 吃好料',
      stay: 'Dulwich Hill Airbnb',
      alert: '元旦為國定假日（Public Holiday），部分小店公休或加收 15% 附加費；唐人街 Haymarket 營業率最高！',
      alertColor: '#C4842D',
      docPlans: [
        { time: '上午', text: '跨完年睡到自然醒，在 Dulwich Hill 附近喝咖啡吃早午餐' },
        { time: '下午', text: '補拍昨晚沒看到的經典視角：雪梨歌劇院 & Circular Quay 港灣散步' },
        { time: '晚上', text: 'Haymarket 唐人街（Gumshara / Market City）或 Newtown 吃 Thai Pothong + Mapo 冰淇淋' }
      ],
      recs: [
        { id: 'syd-si-operahouse', note: '元旦下午再來拍雪梨歌劇院與港灣大橋，避開跨年萬人封路' },
        { id: 'syd-di-gumshara', note: 'L1 直達唐人街吃傳奇濃厚豚骨拉麵，元旦不怕沒開' },
        { id: 'syd-di-thaipothong', note: '晚上逛 Newtown King St 吃 Thai Pothong + Mapo 手工冰淇淋' }
      ]
    },
    {
      date: '01/02', weekday: '週六', title: '✈️ 換宿機場飯店 × 雪梨魚市場海鮮＆最後採買',
      stay: '退房 Dulwich Hill ➔ 入住 Mantra on Sydney Airport（Mascot）',
      alert: '明天 1/3 13:25 搭 Scoot 飛新加坡（T1 國際航廈），今晚住機場旁最輕鬆！',
      alertColor: '#3E7B6E',
      docPlans: [
        { time: '上午', text: '退房 Dulwich Hill，可先搭 L1 去雪梨魚市場大吃生蠔海鮮，或把行李寄放機場飯店' },
        { time: '下午', text: '入住 Mantra on Sydney Airport（3 Ross Smith Ave, Mascot）' },
        { time: '晚上', text: 'Mascot Central 商圈吃晚餐 & Woolworths 補齊澳洲伴手禮，整理行李' }
      ],
      recs: [
        { id: 'syd-si-fishmarket', note: '退房前搭 L1 直達雪梨魚市場吃生蠔、甜蝦與生魚片！' },
        { id: 'syd-di-mascotcentral', note: '距機場飯店 5 分鐘車程，晚餐＋Woolworths 最後採買一次搞定' },
        { id: 'syd-di-hongha', note: '順路買 Mascot 傳奇老字號 Hong Ha 越式法國麵包超划算' }
      ]
    }
  ],
  DEFAULT_CHECKLIST: [
    { id: 'syd-chk-mat', text: '口袋野餐墊（12/31 跨年長時間草地坐臥必備，Doc 紀錄預算 $109）', urgent: true },
    { id: 'syd-chk-sun', text: '高係數防曬乳、遮陽帽、太陽眼鏡、遮陽傘（雪梨 12 月底正午陽光極毒辣！）', urgent: true },
    { id: 'syd-chk-water', text: '足量飲用水與運動飲料（1.5–2L 以上＋空水壺，現場補水排隊極久）', urgent: true },
    { id: 'syd-chk-food', text: '全天乾糧與易攜帶食物（越式麵包、三明治、堅果、零食；BYO 僅限鋁罐、嚴禁玻璃瓶）', urgent: true },
    { id: 'syd-chk-power', text: '行動電源（20,000mAh ≈ 74Wh，低於 100Wh 可上飛機）＋ 充電線', urgent: true },
    { id: 'syd-chk-jacket', text: '保暖薄外套／風衣（雪梨港邊深夜海風大、溫差大）', urgent: false },
    { id: 'syd-chk-hygiene', text: '濕紙巾、乾洗手、衛生紙（臨時廁所常缺紙）＋ 垃圾袋（離場清理或墊濕草地）', urgent: false },
    { id: 'syd-chk-misc', text: '常備藥（止痛/腸胃/OK繃）、少量現金、信用卡（感應搭 L1 輕軌）與預先下載離線影音', urgent: false },
    { id: 'syd-chk-flight', text: '1/2 晚上確認 1/3 13:25 Scoot（SYD ➔ SIN）T1 國際航廈接駁與報到時間', urgent: false }
  ]
};
