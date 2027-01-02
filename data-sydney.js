// Shared data for Sydney NYE 12/30–1/2 Travel Dashboard & Full-Screen OpenStreetMap
window.SYDNEY_DATA = {
  CBD_CENTER: [-33.8688, 151.2093], // Sydney CBD / Wynyard–Circular Quay
  GMAP_QUERIES: {
    // NYE Events & Sights
    'syd-ev-tarpeian': 'Tarpeian Lawn, Royal Botanic Gardens, Mrs Macquaries Rd, Sydney NSW 2000',
    'syd-ev-pirrama': 'Pirrama Park, Pirrama Rd, Pyrmont NSW 2009',
    'syd-ev-giba': 'Giba Park, Point St, Pyrmont NSW 2009',
    'syd-si-hydepark': 'Hyde Park, Elizabeth St, Sydney NSW 2000',
    'syd-si-qvb': 'Queen Victoria Building, 455 George St, Sydney NSW 2000',
    'syd-si-stmarys': "St Mary's Cathedral, St Mary's Rd, Sydney NSW 2000",
    'syd-si-operahouse': 'Sydney Opera House, Bennelong Point, Sydney NSW 2000',
    'syd-si-harbourbridge': 'Sydney Harbour Bridge, Sydney Hbr Brg, Sydney NSW',
    'syd-si-pyrmontbridge': 'Pyrmont Bridge, Sydney NSW 2000',
    'syd-si-fishmarket': 'Sydney Fish Market, Corner Pyrmont Bridge Rd & Bank St, Pyrmont NSW 2009',
    'syd-si-shepsmound': "Shep's Mound, Ross Smith Ave, Mascot NSW 2020",
    // Dulwich Hill
    'syd-di-calibre': 'Cafe Calibre, 66 Constitution Rd, Dulwich Hill NSW 2203',
    'syd-di-general': 'The General Eatery and Supplies, 514 Marrickville Rd, Dulwich Hill NSW 2203',
    'syd-di-sideways': 'Sideways Deli Cafe, 37 Constitution Rd, Dulwich Hill NSW 2203',
    'syd-di-goldies': "Goldie's Dulwich Hill, 492 Marrickville Rd, Dulwich Hill NSW 2203",
    // Pyrmont
    'syd-di-coles-pyrmont': 'Coles Pyrmont, Union St & Edward St, Pyrmont NSW 2009',
    'syd-di-quickbrownfox': 'Quick Brown Fox Eatery, 22 Union St, Pyrmont NSW 2009',
    'syd-di-pioik': 'Pioik Bakery, 176-178 Harris St, Pyrmont NSW 2009',
    'syd-di-hotstar-star': 'Hot-Star Large Fried Chicken, 80 Pyrmont St, Pyrmont NSW 2009',
    // CBD & Haymarket / Darling Harbour (L1 Light Rail)
    'syd-di-mcd-darlingqtr': "McDonald's Darling Quarter, 1 Harbour St, Haymarket NSW 2000",
    'syd-di-mcd-darlingsq': "McDonald's Darling Square, NE11/9 Little Pier St, Haymarket NSW 2000",
    'syd-di-coles-worldsq': 'Coles World Square, 650 George St, Sydney NSW 2000',
    'syd-di-gumshara': 'Gumshara Ramen, 25-29 Dixon St, Haymarket NSW 2000',
    'syd-di-marketcity': 'Market City, 9-13 Hay St, Haymarket NSW 2000',
    'syd-di-porkfat': 'Porkfat, 33 Ultimo Rd, Haymarket NSW 2000',
    'syd-di-emperors': "Emperor's Garden Cakes & Bakery, 96-100 Hay St, Haymarket NSW 2000",
    // Mascot (Airport Hotel)
    'syd-di-woolworths-mascot': 'Woolworths Mascot, 55 Church Ave, Mascot NSW 2020',
    'syd-di-kingship': 'Kingship Coffee Shop, 1/244 Coward St, Mascot NSW 2020'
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
  TRANSIT_STOPS: [],
  PLACES: [
    // --- NYE EVENTS ---
    {
      id: 'syd-ev-tarpeian', cat: 'event', name: 'Tarpeian Lawn（🎆 我的 2027 跨年煙火主場地！）',
      zone: 'CBD & Haymarket', distCBD: 1.2, distStay: 8.9, lat: -33.8591, lng: 151.2147,
      dates: '12/31 跨年煙火觀賞場地（皇家植物園內，建議提早入場）', price: '免費入場（依官網安檢管制規定）',
      transport: 'Tarpeian Lawn, Royal Botanic Gardens, Mrs Macquaries Rd, Sydney NSW 2000（Circular Quay 站步行約 8 分鐘）',
      desc: '今年跨年實際去的超神視野場地！位於皇家植物園高地草坪，正面同時將雪梨歌劇院與雪梨港灣大橋跨年煙火一網打盡！',
      tags: ['我的跨年場地', '歌劇院+大橋同框', '皇家植物園'],
      suggestedDay: '12/31'
    },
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
      zone: 'Pyrmont 跨年區', distCBD: 1.6, distStay: 7.0, lat: -33.8641232, lng: 151.192628,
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
      id: 'syd-si-qvb', cat: 'sight', name: 'Queen Victoria Building 維多利亞女王大廈（QVB）',
      zone: 'CBD & Haymarket', distCBD: 0.4, distStay: 7.4, lat: -33.871835, lng: 151.206679,
      dates: '週一～六 09:00–18:00（週四至 21:00）｜週日 11:00–17:00', price: '免費逛逛',
      transport: '455 George St, Sydney NSW 2000（Town Hall 站連通／輕軌 QVB 站即達）',
      desc: '被譽為全世界最美的百年羅馬式商場！建於 1898 年，彩色玻璃圓頂、復古吊鐘（Royal Clock）與典雅拱廊超好拍，室內有冷氣逛起來非常舒服。',
      tags: ['百年建築', '室內避暑', 'CBD核心'],
      suggestedDay: '01/01'
    },
    {
      id: 'syd-si-stmarys', cat: 'sight', name: "聖母主教座堂（St Mary's Cathedral）",
      zone: 'CBD & Haymarket', distCBD: 0.5, distStay: 8.0, lat: -33.871167, lng: 151.213419,
      dates: '每日約 06:30–18:30（彌撒時段請保持安靜）', price: '免費參觀',
      transport: "St Mary's Rd, Sydney NSW 2000（Hyde Park 東側對面，St James 站步行 3 分鐘）",
      desc: '澳洲最大的哥德復興式天主教座堂！氣勢宏偉的雙塔砂岩建築與絢麗彩繪玫瑰花窗，就在 Hyde Park 正對面，和 QVB、海德公園排成步行圈最順路。',
      tags: ['哥德教堂', '免費參觀', 'Hyde Park旁'],
      suggestedDay: '01/01'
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
      id: 'syd-si-harbourbridge', cat: 'sight', name: '悉尼港灣大橋（Sydney Harbour Bridge）',
      zone: 'CBD & Haymarket', distCBD: 1.8, distStay: 9.1, lat: -33.8523, lng: 151.2108,
      dates: '全天候開放步行（建議 12/30 傍晚或 01/01 元旦前往，12/31 避開管制）', price: '免費步行（東南橋塔觀景台／攀橋另計）',
      transport: 'Sydney Hbr Brg, Sydney NSW（Circular Quay 站步行經 The Rocks 上橋步道，或搭火車至 Milsons Point）',
      desc: '雪梨最具代表性的鋼拱地標！東側人行步道可免費漫步橫跨雪梨港，從高處零死角俯瞰雪梨歌劇院與整片港灣全景，與歌劇院及 Circular Quay 排在同一天最順路。',
      tags: ['經典地標', '免費步道', '港灣全景'],
      suggestedDay: '01/01'
    },
    {
      id: 'syd-si-pyrmontbridge', cat: 'sight', name: 'Pyrmont Bridge 皮爾蒙特橋（Darling Harbour 百年步行橋）',
      zone: 'Pyrmont 跨年區', distCBD: 0.9, distStay: 7.0, lat: -33.8703366, lng: 151.1991966,
      dates: '全天候開放步行（1902 年建成的世界最古老電動旋轉橋之一）', price: '免費步行',
      transport: 'Pyrmont Bridge, Sydney NSW 2000（L1 輕軌 Pyrmont Bay 站步行 3 分鐘，連接 Pyrmont 與 Darling Harbour / CBD）',
      desc: '橫跨達令港（Darling Harbour）的百年歷史木結構步行橋！走路連接 Pyrmont 與市區超方便，橋上視野開闊，傍晚與夜景倒映水岸非常漂亮。',
      tags: ['歷史名橋', '達令港', 'L1直達'],
      suggestedDay: '12/31'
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
    {
      id: 'syd-si-shepsmound', cat: 'sight', name: "Shep's Mound（雪梨機場觀機台／看飛機起降）",
      zone: 'Mascot 機場飯店圈', distCBD: 8.9, distStay: 1.5, lat: -33.9450173, lng: 151.180268,
      dates: '全天候 24 小時開放', price: '免費',
      transport: 'Ross Smith Ave, Mascot NSW 2020（距 Mantra 機場飯店約 1.5 km，沿 Ross Smith Ave 步行約 18–20 分鐘）',
      desc: '雪梨機場官方打造的航空迷聖地！設有雙層架高觀景平台與遮陽棚，可近距離看 A380 等大型客機在主跑道起降，01/02 入住機場飯店後順路散步看飛機超讚。',
      tags: ['看飛機起降', '機場飯店旁', '免費觀景'],
      suggestedDay: '01/02'
    },

    // --- DINING: DULWICH HILL ---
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

    // --- DINING & SUPERMARKETS: PYRMONT (NYE SUPPLY & CAFE) ---
    {
      id: 'syd-di-coles-pyrmont', cat: 'dining', name: 'Coles Pyrmont 超級市場（12/31 跨年現場旁補給站）',
      zone: 'Pyrmont 跨年區', distCBD: 1.2, distStay: 6.8, lat: -33.869488, lng: 151.1963751,
      dates: '每日 06:00–22:00（12/31 跨年營業，1/1 縮短時段）', price: 'A$10–30（超省錢補給）',
      transport: 'Union St & Edward St, Pyrmont NSW 2009（L1 輕軌 Pyrmont Bay / The Star 站步行 3 分鐘，距 Pirrama Park 步行約 8 分鐘）',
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
    {
      id: 'syd-di-hotstar-star', cat: 'dining', name: 'Hot-Star 豪大大雞排 & The Star 美食街（L1 輕軌站正上方）',
      zone: 'Pyrmont 跨年區', distCBD: 1.3, distStay: 6.8, lat: -33.868695, lng: 151.195597,
      dates: '每日營業（美食街晚間多營業至 22:00–深夜）', price: 'A$12–22',
      transport: '80 Pyrmont St（L1 輕軌 The Star 站下車即達，距 Pirrama Park 步行約 7 分鐘）',
      desc: 'Pyrmont 半島上沒有麥當勞，這裡是離 Pirrama Park 步行最近、出餐最快的速食美食街！有台灣豪大大雞排、漢堡與亞洲快餐，跨年前後外帶最方便。',
      tags: ['速食快餐', 'L1直達', '離Pirrama最近'],
      budget: 'budget', nyOpen: true, suggestedDay: '12/31'
    },

    // --- DINING & SUPERMARKETS: CBD & HAYMARKET (CHINATOWN, L1 DIRECT) ---
    {
      id: 'syd-di-mcd-darlingqtr', cat: 'dining', name: "McDonald's Darling Quarter（離 Pirrama / L1 輕軌最近麥當勞）",
      zone: 'Pyrmont 跨年區', distCBD: 0.9, distStay: 6.9, lat: -33.874432, lng: 151.201796,
      dates: '週日～四 06:00–24:00｜週五六 24 小時營業', price: 'A$10–18',
      transport: '1 Harbour St, Haymarket（L1 輕軌 Exhibition Centre / Convention 站步行 3 分鐘；Pirrama 搭 L1 僅 3 站）',
      desc: '離 Pirrama Park 與 L1 輕軌沿線最近的麥當勞（Pyrmont 島上無門市）！營業到半夜甚至 24 小時，12/31 跨年前買漢堡帶去野餐或元旦快速解決一餐超穩。',
      tags: ['麥當勞', '速食', 'L1直達'],
      budget: 'budget', nyOpen: true, suggestedDay: '12/31'
    },
    {
      id: 'syd-di-mcd-darlingsq', cat: 'dining', name: "McDonald's Darling Square（L1 Paddy's Markets 站旁麥當勞）",
      zone: 'CBD & Haymarket', distCBD: 1.2, distStay: 6.8, lat: -33.877925, lng: 151.203015,
      dates: '每日 06:00–23:00', price: 'A$10–18',
      transport: "NE11, 9 Little Pier St, Haymarket（L1 輕軌 Paddy's Markets 站步行 2 分鐘）",
      desc: '就在 L1 輕軌 Paddy\'s Markets 站與唐人街旁，搭輕軌從 Dulwich Hill 往返 Pirrama Park 都會經過，順路外帶或宵夜很方便。',
      tags: ['麥當勞', '速食', 'L1直達'],
      budget: 'budget', nyOpen: true, suggestedDay: '12/31'
    },
    {
      id: 'syd-di-coles-worldsq', cat: 'dining', name: 'Coles World Square 超級市場（CBD George St 大門市）',
      zone: 'CBD & Haymarket', distCBD: 0.9, distStay: 7.2, lat: -33.8770719, lng: 151.2071568,
      dates: '每日 06:00–24:00（開到半夜最方便！）', price: 'A$10–30（跨年採買首選）',
      transport: 'George St 上，距 L1 Capitol Square 站步行 4 分鐘 / Hyde Park 步行 5 分鐘',
      desc: '雪梨 CBD 最順路的大型 Coles！12/31 上午在 George St / Hyde Park 晃晃時，直接在這裡把野餐食物、水果、飲水與零食一次買齊再搭 L1 去 Pyrmont。',
      tags: ['跨年補給', 'CBD核心', '超市'],
      budget: 'budget', nyOpen: true, suggestedDay: '12/31'
    },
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

    // --- DINING & SUPERMARKETS: MASCOT (AIRPORT HOTEL) ---
    {
      id: 'syd-di-woolworths-mascot', cat: 'dining', name: 'Woolworths Mascot 超級市場（機場飯店旁補給）',
      zone: 'Mascot 機場飯店圈', distCBD: 6.4, distStay: 1.1, lat: -33.9229274, lng: 151.1858394,
      dates: '每日 07:00–22:00', price: '超市採買',
      transport: '55 Church Ave, Mascot NSW 2020（Mascot Station 旁，距 Mantra 機場飯店步行約 13 分鐘）',
      desc: '01/02 入住 Mantra on Sydney Airport 後最方便的大型 Woolworths！退房飛新加坡前買最後一波澳洲伴手禮、Tim Tam、零食或隔天早餐超順路。',
      tags: ['超市', '機場飯店旁', '伴手禮採買'],
      budget: 'budget', nyOpen: true, suggestedDay: '01/02'
    },
    {
      id: 'syd-di-kingship', cat: 'dining', name: 'Kingship Coffee Shop（Mascot 機場飯店旁咖啡）',
      zone: 'Mascot 機場飯店圈', distCBD: 6.5, distStay: 0.9, lat: -33.9240101, lng: 151.1869513,
      dates: '週一～五 07:00–15:00｜週六日 07:00–12:00', price: 'A$5–18',
      transport: '1/244 Coward St, Mascot NSW 2020（距 Mantra 機場飯店步行約 11 分鐘，近 Mascot Station）',
      desc: '離 Mantra 機場飯店很近的在地精品咖啡小店！01/02 下午入住前後或 01/03 早上搭機前散步來喝杯澳洲最後一杯 Flat White 剛剛好。',
      tags: ['咖啡', '機場飯店旁', '早鳥營業'],
      budget: 'cafe', nyOpen: false, suggestedDay: '01/02'
    }
  ],
  DAYS: [
    {
      date: '12/30', weekday: '週三', title: '✈️ 飛抵雪梨 × 住宿周邊放鬆＆先去 Coles 採買跨年物資',
      stay: '入住 Dulwich Hill Airbnb（22 Ness Ave｜近 L1 輕軌）',
      alert: 'JetStar JQ520 墨爾本飛雪梨！抵達放行李後，建議先去 Coles 把明天跨年的飲水、乾糧與零食買好',
      alertColor: '#2B5B84',
      docPlans: [
        { time: '白天', text: '搭 JetStar JQ520 從墨爾本飛抵雪梨（SYD），前往 Dulwich Hill Airbnb 放行李' },
        { time: '下午', text: '熟悉住宿周邊 L1 輕軌站，搭 L1 到 CBD Coles World Square 採買 12/31 跨年物資' },
        { time: '晚上', text: '在 Dulwich Hill 住宿周邊或搭 L1 去 Haymarket 唐人街輕鬆吃晚餐' }
      ],
      recs: [
        { id: 'syd-di-coles-worldsq', note: 'CBD George St 大門市（開到半夜 12 點），先把 1.5–2L 飲水、零食與跨年乾糧買齊！' },
        { id: 'syd-di-general', note: '下午在住宿步行圈 The General 喝杯雪梨第一杯咖啡' },
        { id: 'syd-di-marketcity', note: '搭 L1 直達 Haymarket 唐人街吃晚餐，選擇多又不怕踩雷' }
      ]
    },
    {
      date: '12/31', weekday: '週四', title: '🎆 雪梨跨年主戰日：L1 輕軌西側免爆肝卡位！',
      stay: 'Dulwich Hill Airbnb（深夜 01:00 後搭 L1 直達回家）',
      alert: '🚨 上午千萬別進 Circular Quay / 歌劇院（安檢人龍爆滿）！逛 George St / Coles World Square 後搭 L1 去 Pyrmont，Pirrama 若滿步行 2 分鐘轉 Giba Park',
      alertColor: '#B84A58',
      docPlans: [
        { time: '上午', text: '（彈性）George St / Hyde Park 晃晃感受跨年氛圍，順路在 Coles World Square 補買野餐食物' },
        { time: '中午', text: '搭 L1 輕軌探路 Pirrama Park 草地佔用率，順路在 Coles Pyrmont 買冰飲與午餐' },
        { time: '16:00–17:00', text: '進場 Pirrama Park（若已滿立刻步行 2 分鐘轉往 16:00 才開門的 Giba Park 懸崖高地）' },
        { time: '17:00–21:00', text: '港邊野餐、微醺（BYO 鋁罐禁玻璃瓶）、看夕陽與 21:00 家庭煙火秀' },
        { time: '00:00–00:15', text: '🎆 倒數觀賞 2027 雪梨港午夜跨年主煙火！' },
        { time: '01:00 後', text: '原地吃宵夜避開首波人潮，散步搭 L1 輕軌直達回 Dulwich Hill' }
      ],
      recs: [
        { id: 'syd-ev-tarpeian', note: '🎆 我的跨年主場地！皇家植物園高地草坪，歌劇院＋港灣大橋跨年煙火同框超強視野' },
        { id: 'syd-ev-pirrama', note: 'Pyrmont 備案：空間大、有餐車與 DJ、允許 BYO，約 16:30 滿員' },
        { id: 'syd-ev-giba', note: '神祕備案：16:00 才開門、21:00–23:40 才滿，距 Pirrama 僅 2 分鐘' },
        { id: 'syd-di-coles-pyrmont', note: '公園旁最後補給站：買足飲水、烤雞、沙拉與鋁罐飲料' },
        { id: 'syd-di-coles-worldsq', note: '若上午在 George St / Hyde Park 散步，直接在這家大型 Coles 先買好更省排隊時間！' }
      ]
    },
    {
      date: '01/01', weekday: '週五', title: '🌅 2027 元旦睡飽飽 × 補拍歌劇院 × 唐人街吃好料',
      stay: 'Dulwich Hill Airbnb',
      alert: '元旦為國定假日（Public Holiday），部分小店公休或加收 15% 附加費；唐人街 Haymarket 營業率最高！',
      alertColor: '#C4842D',
      docPlans: [
        { time: '上午', text: '跨完年睡到自然醒，在 Dulwich Hill 住宿步行圈喝咖啡吃早午餐' },
        { time: '下午', text: '補拍昨晚沒看到的經典視角：雪梨歌劇院 & Circular Quay 港灣散步' },
        { time: '晚上', text: '搭 L1 去 Haymarket 唐人街（Gumshara 拉麵 / Market City 1909）吃晚餐' }
      ],
      recs: [
        { id: 'syd-si-operahouse', note: '元旦下午再來拍雪梨歌劇院與港灣大橋，避開跨年萬人封路' },
        { id: 'syd-si-harbourbridge', note: '從 Circular Quay / The Rocks 走上港灣大橋東側免費人行步道，俯瞰歌劇院全景' },
        { id: 'syd-di-gumshara', note: 'L1 直達唐人街吃傳奇濃厚豚骨拉麵，元旦不怕沒開' },
        { id: 'syd-di-marketcity', note: 'Market City 1909 美食區元旦照常營業率最高' }
      ]
    },
    {
      date: '01/02', weekday: '週六', title: '✈️ 換宿機場飯店 × 雪梨魚市場海鮮＆最後採買',
      stay: '退房 Dulwich Hill ➔ 入住 Mantra on Sydney Airport（Mascot）',
      alert: '明天 1/3 13:25 搭 Scoot 飛新加坡（T1 國際航廈），今晚住機場旁最輕鬆！',
      alertColor: '#3E7B6E',
      docPlans: [
        { time: '上午', text: '在 Dulwich Hill 吃早餐後退房，可搭 L1 去雪梨魚市場大吃生蠔海鮮' },
        { time: '下午', text: '前往入住 Mantra on Sydney Airport（3 Ross Smith Ave, Mascot）' },
        { time: '晚上', text: '整理行李、休息，準備明天 13:25 搭 Scoot 飛新加坡' }
      ],
      recs: [
        { id: 'syd-si-fishmarket', note: '退房前搭 L1 直達雪梨魚市場吃生蠔、甜蝦與生魚片！' },
        { id: 'syd-di-goldies', note: '退房前步行去吃 Goldie\'s 手打薯餅早餐漢堡超滿足' },
        { id: 'syd-di-coles-worldsq', note: '想買最後一波澳洲零食伴手禮，可順路在 Coles World Square 補齊' }
      ]
    }
  ],
  DEFAULT_CHECKLIST: [
    { id: 'syd-chk-mat', text: '口袋野餐墊（12/31 跨年長時間草地坐臥必備，Doc 紀錄預算 $109）', urgent: true },
    { id: 'syd-chk-sun', text: '高係數防曬乳、遮陽帽、太陽眼鏡、遮陽傘（雪梨 12 月底正午陽光極毒辣！）', urgent: true },
    { id: 'syd-chk-water', text: '足量飲用水與運動飲料（1.5–2L 以上＋空水壺，現場補水排隊極久）', urgent: true },
    { id: 'syd-chk-food', text: '全天乾糧與易攜帶食物（去 Coles 提前買好三明治、烤雞、零食；BYO 僅限鋁罐、嚴禁玻璃瓶）', urgent: true },
    { id: 'syd-chk-power', text: '行動電源（20,000mAh ≈ 74Wh，低於 100Wh 可上飛機）＋ 充電線', urgent: true },
    { id: 'syd-chk-jacket', text: '保暖薄外套／風衣（雪梨港邊深夜海風大、溫差大）', urgent: false },
    { id: 'syd-chk-hygiene', text: '濕紙巾、乾洗手、衛生紙（臨時廁所常缺紙）＋ 垃圾袋（離場清理或墊濕草地）', urgent: false },
    { id: 'syd-chk-misc', text: '常備藥（止痛/腸胃/OK繃）、少量現金、信用卡（感應搭 L1 輕軌）與預先下載離線影音', urgent: false },
    { id: 'syd-chk-flight', text: '1/2 晚上確認 1/3 13:25 Scoot（SYD ➔ SIN）T1 國際航廈接駁與報到時間', urgent: false }
  ],
  DEFAULT_PLAN_VERSION: '2027-01-02-v1',
  DEFAULT_PLAN: {
    '12/30': [
      { type: 'custom', time: '上午', text: '到墨爾本機場' },
      { type: 'custom', time: '下午', text: '坐國內航線飛機' },
      { type: 'custom', time: '下午', text: '到雪梨住宿點' },
      { type: 'place', id: 'syd-di-coles-pyrmont', time: '晚上' },
      { type: 'place', id: 'syd-si-pyrmontbridge', time: '晚上' }
    ],
    '12/31': [
      { type: 'place', id: 'syd-di-coles-worldsq', time: '中午' },
      { type: 'place', id: 'syd-ev-tarpeian', time: '下午' }
    ],
    '01/01': [
      { type: 'custom', time: '上午', text: '弄乾鞋子, 洗衣服' },
      { type: 'place', id: 'syd-si-qvb', time: '中午' },
      { type: 'place', id: 'syd-si-harbourbridge', time: '下午' },
      { type: 'place', id: 'syd-si-hydepark', time: '下午' },
      { type: 'place', id: 'syd-si-stmarys', time: '下午' }
    ],
    '01/02': [
      { type: 'custom', time: '上午', text: '收拾行李' },
      { type: 'place', id: 'syd-di-kingship', time: '中午' },
      { type: 'place', id: 'syd-di-woolworths-mascot', time: '中午' },
      { type: 'custom', time: '下午', text: '到 Mantra on Sydney Airport飯店' },
      { type: 'place', id: 'syd-si-shepsmound', time: '下午' }
    ]
  }
};
