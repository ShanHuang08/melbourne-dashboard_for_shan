// Shared data for Melbourne 12/21–12/29 Travel Dashboard & Full-Screen OpenStreetMap
window.MELBOURNE_DATA = {
  CBD_CENTER: [-37.8183, 144.9671], // Flinders St Station / Federation Square
  GMAP_QUERIES: {
    // Events
    'ev-fedsq': 'Federation Square, Swanston St & Flinders St, Melbourne VIC 3000',
    'ev-crownshow': 'Crown Melbourne, 8 Whiteman St, Southbank VIC 3006',
    'ev-carnival': 'Birrarung Marr, Batman Ave, Melbourne VIC 3000',
    'ev-barbie': 'Melbourne Museum, 11 Nicholson St, Carlton VIC 3053',
    'ev-moonlight': 'Moonlight Cinema Melbourne, Royal Botanic Gardens, South Yarra VIC 3141',
    'ev-arborist': 'Royal Botanic Gardens Victoria, Birdwood Ave, Melbourne VIC 3004',
    'ev-ripponlea': 'Rippon Lea Estate, 192 Hotham St, Elsternwick VIC 3185',
    'si-yarracruise': 'Melbourne River Cruises, Berth 2 Southbank Promenade, Southbank VIC 3006',
    // Sights
    'si-smm': 'South Melbourne Market, 322 Coventry St, South Melbourne VIC 3205',
    'si-dfo': 'DFO South Wharf, 20 Convention Centre Pl, South Wharf VIC 3006',
    'si-skydeck': 'Melbourne Skydeck, 7 Riverside Quay, Southbank VIC 3006',
    'si-shrine': 'Shrine of Remembrance, Birdwood Ave, Melbourne VIC 3001',
    'si-fitzroy': 'Brunswick Street, Fitzroy VIC 3065',
    'si-carlton': 'Lygon Street, Carlton VIC 3053',
    'si-zoo': 'Melbourne Zoo, Elliott Ave, Parkville VIC 3052',
    'si-stkilda': 'St Kilda Pier, Pier Rd, St Kilda VIC 3182',
    'si-abbotsford': 'Abbotsford Convent, 1 St Heliers St, Abbotsford VIC 3067',
    'si-albertpark': 'Albert Park Lake, Albert Park VIC 3206',
    'si-prahranmarket': 'Prahran Market, 163 Commercial Rd, South Yarra VIC 3141',
    'si-greville': 'Greville Street, Prahran VIC 3181',
    'si-comohouse': 'Como House and Garden, Williams Rd & Lechlade Ave, South Yarra VIC 3141',
    'si-studleypark': 'Studley Park Boathouse, 1 Boathouse Rd, Kew VIC 3101',
    'si-collingwoodfarm': "Collingwood Children's Farm, 18 St Heliers St, Abbotsford VIC 3067",
    'si-dightsfalls': 'Dights Falls, Abbotsford VIC 3067',
    'si-edinburgh': 'Edinburgh Gardens, Alfred Cres, Fitzroy North VIC 3068',
    'si-victoriast': 'Victoria Street, Richmond VIC 3121',
    'si-westgate': 'Westgate Park, 4 Wharf Rd, Port Melbourne VIC 3207',
    'si-williamstown': 'Gem Pier, 1 Syme St, Williamstown VIC 3016',
    'si-portmelb': 'Port Melbourne Beach, Port Melbourne VIC 3207',
    'si-sandridge': 'Sandridge Beach, Port Melbourne VIC 3207',
    'si-princespier': 'Princes Pier, Pier St, Port Melbourne VIC 3207',
    'si-southmelbbeach': 'South Melbourne Beach, Beaconsfield Parade, Albert Park VIC 3206',
    'si-kerferdpier': 'Kerferd Road Pier, Albert Park VIC 3206',
    'si-middlepark': 'Middle Park Beach, Beaconsfield Parade, Middle Park VIC 3206',
    'si-stkildabeach': 'St Kilda Beach, St Kilda VIC 3182',
    'si-lunapark': 'Luna Park Melbourne, 18 Lower Esplanade, St Kilda VIC 3182',
    'si-espmarket': 'St Kilda Esplanade Market, The Esplanade, St Kilda VIC 3182',
    'si-stkildagarden': 'St Kilda Botanical Gardens, 11 Blessington St, St Kilda VIC 3182',
    'si-pointormond': 'Point Ormond Lookout, Elwood VIC 3184',
    'si-elsternwickpark': 'Elsternwick Park Nature Reserve, 170 Glen Huntly Rd, Brighton VIC 3186',
    'si-brighton': 'Brighton Bathing Boxes, Esplanade, Brighton VIC 3186',
    'si-qvm': 'Queen Victoria Market, Queen St, Melbourne VIC 3000',
    'si-flinders': 'Flinders Street Railway Station, Flinders St, Melbourne VIC 3000',
    'si-stpauls': "St Paul's Cathedral, Flinders St, Melbourne VIC 3000",
    'si-statelib': 'State Library Victoria, 328 Swanston St, Melbourne VIC 3000',
    'si-royalarcade': 'Royal Arcade, 335 Bourke St, Melbourne VIC 3000',
    'si-blockarcade': 'The Block Arcade, 282 Collins St, Melbourne VIC 3000',
    'si-townhall': 'Melbourne Town Hall, 90-130 Swanston St, Melbourne VIC 3000',
    'si-manchester': 'Manchester Unity Building, 220 Collins St, Melbourne VIC 3000',
    'si-gaol': 'Old Melbourne Gaol, 377 Russell St, Melbourne VIC 3000',
    'si-parliament': 'Parliament House of Victoria, Spring St, East Melbourne VIC 3002',
    'si-stpatricks': "St Patrick's Cathedral, 1 Cathedral Pl, East Melbourne VIC 3002",
    'si-hosier': 'Hosier Lane, Melbourne VIC 3000',
    'si-degraves': 'Degraves Street, Melbourne VIC 3000',
    'si-acdc': 'AC/DC Lane, Melbourne VIC 3000',
    'si-princesbridge': 'Princes Bridge, Melbourne VIC 3000',
    'si-southbank': 'Southbank Promenade, Southbank VIC 3006',
    'si-crown': 'Crown Melbourne, 8 Whiteman St, Southbank VIC 3006',
    'si-botanic': 'Royal Botanic Gardens Victoria, Melbourne Gardens, VIC 3004',
    'si-exhibition': 'Royal Exhibition Building, 9 Nicholson St, Carlton VIC 3053',
    'si-fitzroygardens': 'Fitzroy Gardens, Wellington Parade, East Melbourne VIC 3002',
    'si-docklands-walk': 'NewQuay Promenade, Docklands VIC 3008',
    'si-docklands-lib': 'Library at The Dock, 107 Victoria Harbour Promenade, Docklands VIC 3008',
    'si-district-docklands': 'The District Docklands, 440 Docklands Dr, Docklands VIC 3008',
    'si-marvel': 'Marvel Stadium, 740 Bourke St, Docklands VIC 3008',
    // Dining, Coffee, Supermarkets & Fast Food
    'si-coles-normanby': 'Coles Local South Melbourne - Normanby Road, 253-273 Normanby Rd, South Melbourne VIC 3205',
    'si-coles-southerncross': 'Coles Spencer St, 201 Spencer St, Docklands VIC 3008',
    'si-coles-cbd': 'Coles Central Melbourne Central, 211 La Trobe St, Melbourne VIC 3000',
    'di-stali': 'ST. ALi Coffee Roasters, 12-18 Yarra Pl, South Melbourne VIC 3205',
    'di-padre': 'Padre Coffee South Melbourne Market, 322 Coventry St, South Melbourne VIC 3205',
    'di-patricia': 'Patricia Coffee Brewers, 493-495 Little Bourke St, Melbourne VIC 3000',
    'di-dukes': 'Dukes Coffee Roasters, 247 Flinders Ln, Melbourne VIC 3000',
    'di-bbb': 'Brother Baba Budan, 359 Little Bourke St, Melbourne VIC 3000',
    'di-proudmary': 'Proud Mary Coffee, 172 Oxford St, Collingwood VIC 3066',
    'di-industrybeans': 'Industry Beans Fitzroy, 70-76 Westgarth St, Fitzroy VIC 3065',
    'di-lune': 'Lune Croissanterie Fitzroy, 119 Rose St, Fitzroy VIC 3065',
    'di-borek': 'South Melbourne Market, 322 Coventry St, South Melbourne VIC 3205',
    'di-proper': 'Proper & Son, 322 Coventry St, South Melbourne VIC 3205',
    'di-shandong': 'ShanDong MaMa, 200 Bourke St, Melbourne VIC 3000',
    'di-taiwanvillage': 'Taiwan Village West Melbourne, 362 Spencer St, West Melbourne VIC 3003',
    'di-mamak': 'Mamak Melbourne, 366 Lonsdale St, Melbourne VIC 3000',
    'di-nicos': "Nico's Sandwich Deli, 168 Kerr St, Fitzroy VIC 3065",
    'di-alimentari': 'Alimentari, 251 Brunswick St, Fitzroy VIC 3065',
    'di-chirico': 'Baker D. Chirico, 178 Faraday St, Carlton VIC 3053',
    'di-heartcarlton': 'The Heart of Carlton, 189 Elgin St, Carlton VIC 3053',
    'di-derby': 'Derby Thai, 152 Fitzroy St, St Kilda VIC 3182',
    'di-yassas': 'Yassas Southbank, 3 Southgate Ave, Southbank VIC 3006',
    'di-ludlow': 'Ludlow Bar & Dining Room, 6 Riverside Quay, Southbank VIC 3006',
    'di-leftbank': 'Left Bank Melbourne, 1 Southbank Blvd, Southbank VIC 3006',
    'di-chinatown': 'Chinatown Melbourne, Little Bourke St, Melbourne VIC 3000',
    'di-tipo00': 'Tipo 00, 361 Little Bourke St, Melbourne VIC 3000',
    'di-chinchin': 'Chin Chin, 125 Flinders Ln, Melbourne VIC 3000',
    'di-supernormal': 'Supernormal, 180 Flinders Ln, Melbourne VIC 3000',
    'di-bowltiful': 'Bowltiful Lanzhou Beef Noodle, 382-384 Elizabeth St, Melbourne VIC 3000',
    'di-ciaocielo': 'Ciao Cielo, 115 Bay St, Port Melbourne VIC 3207',
    'di-exchange': 'The Exchange Hotel, 39 Bay St, Port Melbourne VIC 3207',
    'di-nakedforsatan': 'Naked for Satan, 285 Brunswick St, Fitzroy VIC 3065',
    'di-ladro': 'Ladro, 224 Gertrude St, Fitzroy VIC 3065',
    'di-doc': 'D.O.C Pizza & Mozzarella Bar, 295 Drummond St, Carlton VIC 3053',
    'di-mukka': 'Mukka, 151 Fitzroy St, St Kilda VIC 3182',
    'di-espy': 'Hotel Esplanade, 11 The Esplanade, St Kilda VIC 3182',
    'di-stokehouse-pasta': 'Stokehouse Pasta & Bar, 30 Jacka Blvd, St Kilda VIC 3182',
    'di-westbeach': 'West Beach Bathers Pavilion, 330A Beaconsfield Parade, St Kilda West VIC 3182',
    'di-saluministi': 'Saluministi Docklands, 892 Bourke St, Docklands VIC 3008',
    'di-codeblack-dock': 'Code Black Coffee, 630 Little Collins St, Melbourne VIC 3000',
    'di-berth': 'Berth, 45 NewQuay Promenade, Docklands VIC 3008',
    'di-cargo': 'Cargo Restaurant, 55A NewQuay Promenade, Docklands VIC 3008',
    'di-urbanalley': 'Urban Alley Brewery, 12 Star Cres, Docklands VIC 3008',
    'di-mcd-southmelb': "McDonald's South Melbourne, Cnr City Rd & Clarendon St, South Melbourne VIC 3205",
    'di-mcd-spencer': "McDonald's, 620 Collins St, Melbourne VIC 3000",
    'di-hj-cbd': "Hungry Jack's, 17-19 Elizabeth St, Melbourne VIC 3000",
    'di-gyg-cbd': 'Guzman y Gomez, 289 Swanston St, Melbourne VIC 3000',
    'di-grilld-sm': "Grill'd South Melbourne, 278 Clarendon St, South Melbourne VIC 3205",
    'di-bettys-cbd': "Betty's Burgers, 97 Elizabeth St, Melbourne VIC 3000",
    'di-spout': 'Spout Cafe, 48 Glen Eira Rd, Ripponlea VIC 3185',
    'di-pantry': 'Pantry, 1 Church St, Brighton VIC 3186',
    'di-glicks': "Glick's Cakes and Bagels, 330 Carlisle St, Balaclava VIC 3183",
    'di-sandbar': 'The Sandbar, 175B Beaconsfield Parade, Middle Park VIC 3206'
  },
  STAYS: [
    {
      id: 'stay-atlantis',
      name: 'Atlantis Hotel Melbourne（墨爾本亞特蘭蒂斯酒店）',
      dates: '12/21 – 12/22（1 晚）',
      lat: -37.8136041,
      lng: 144.9518625,
      desc: '300 Spencer St, Melbourne VIC 3000｜近 Southern Cross Station（SkyBus 終點站），第一晚抵達最省力。'
    },
    {
      id: 'stay-airbnb',
      name: 'Montague St Airbnb（Comfy Room with Husky love 🐶）',
      dates: '12/22 – 12/30（8 晚）',
      lat: -37.8293473,
      lng: 144.940811,
      desc: 'Port Melbourne（近 North Port / Montague St 輕軌 Tram 109），搭 Tram 109 直達 CBD 或 Port Melbourne 海灘，步行可至南墨爾本市場！'
    }
  ],
  TRANSIT_STOPS: [
    {
      id: 'ts-bus-235-cricket',
      route: '235',
      name: 'Port Melbourne Cricket Ground/Williamstown Rd',
      address: 'Cricket Club, 525 Williamstown Rd, Port Melbourne VIC 3207',
      gmapQuery: 'Port Melbourne Cricket Ground/Williamstown Rd, Port Melbourne VIC 3207',
      lat: -37.83166,
      lng: 144.94271,
      stopId: '21738',
      webUrl: 'https://transport.vic.gov.au/journey',
      liveStopUrl: 'https://transport.vic.gov.au/stop/21738/port-melbourne-cricket-groundwilliamstown-rd/2/bus',
      androidPackage: 'au.gov.vic.ptv',
      freq: '約每 8–10 分鐘一班（清晨～午夜）'
    }
  ],
  PLACES: [
    // --- EVENTS ---
    {
      id: 'ev-fedsq', cat: 'event', name: 'Federation Square 聖誕廣場 & 17.5m 巨型聖誕樹',
      zone: 'CBD', distCBD: 0.2, distStay: 2.8, lat: -37.8180, lng: 144.9691,
      dates: '11/27 – 12/25（12/25 後撤展！）', price: '免費',
      transport: 'Flinders St Station 對面 / Tram 109 轉步行',
      desc: '墨爾本聖誕節核心地標，夜晚有 17.5 公尺聲光編程聖誕樹與燈光秀。注意只展到 12/25，務必在 12/21–24 晚上來看點燈！',
      tags: ['12/25截止', '聖誕點燈', '免費'],
      suggestedDay: '12/21'
    },
    {
      id: 'ev-crownshow', cat: 'event', name: 'Crown 聖誕河上水秀（Christmas River Show）',
      zone: 'South Melbourne & Southbank', distCBD: 0.8, distStay: 1.8, lat: -37.8225, lng: 144.9592,
      dates: '12/04 – 12/25（每晚 21:00–23:00，免費！）', price: '免費',
      transport: 'Southbank Promenade（Crown 外側雅拉河畔，Queens Bridge 與 Kings Bridge 間）',
      desc: '入夜後雅拉河畔最熱鬧的免費視覺饗宴！結合噴泉水柱、雷射光影投射與經典聖誕音樂。因南半球夏天約 20:45 才天黑，21:00 來看剛剛好，且離你住宿超近！',
      tags: ['12/25截止', '免費水舞雷射', '離住宿超近'],
      suggestedDay: '12/23'
    },
    {
      id: 'ev-carnival', cat: 'event', name: 'Christmas Carnival 聖誕嘉年華（Birrarung Marr）',
      zone: 'CBD', distCBD: 0.5, distStay: 3.1, lat: -37.8184, lng: 144.9728,
      dates: '12/11 – 12/24（平安夜最後一天！）', price: '免費入場（遊樂設施另計）',
      transport: 'Fed Square 沿亞拉河步行 3 分鐘',
      desc: '亞拉河畔期間限定嘉年華，有高空旋轉設施 Sky Flyer、經典遊戲攤位與夏日河畔節慶氣氛，12/24 結束。',
      tags: ['12/24截止', '河畔夜景', '期間限定'],
      suggestedDay: '12/24'
    },
    {
      id: 'ev-barbie', cat: 'event', name: 'Melbourne Museum《Barbie: The Exhibition》',
      zone: 'Carlton', distCBD: 1.7, distStay: 4, lat: -37.8033, lng: 144.9717,
      dates: '12/21–29 期間展期中（12/25休）', price: '博物館＋特展套票',
      transport: 'Tram 86 / 96 至 Melbourne Museum',
      desc: '室內雨天與避暑首選！位在世界遺產皇家展覽館旁，可順逛 Carlton Gardens 與 Lygon St 小義大利。',
      tags: ['你的行程', '博物館', '室內'],
      suggestedDay: '12/22'
    },
    {
      id: 'ev-moonlight', cat: 'event', name: 'Moonlight Cinema 植物園星空電影院',
      zone: 'Botanic & Parkville', distCBD: 1.7, distStay: 3.4, lat: -37.8304, lng: 144.9796,
      dates: '12/02 – 04/11（12/21–23 放聖誕經典片！）', price: '約 A$25–40（可自帶野餐）',
      transport: 'Royal Botanic Gardens Central Lawn（Domain Rd 入口）',
      desc: '澳洲最受歡迎露天電影院！12/21–23 放映《愛是您愛是我》、《小鬼當家》、《戀愛沒有假期》等聖誕片，12/26 後播夏季強檔。可自備食物野餐。',
      tags: ['新增推薦', '露天野餐', '夏日體驗'],
      suggestedDay: '12/23'
    },
    {
      id: 'ev-arborist', cat: 'event', name: 'The Arborist Gin Pop-Up 植物園琴酒快閃吧',
      zone: 'Botanic & Parkville', distCBD: 1.8, distStay: 3.7, lat: -37.8295, lng: 144.9825,
      dates: '12/05 起整個 12 月夏日限定', price: '單點調酒／無酒精飲',
      transport: 'Royal Botanic Gardens Australian Drylands 區',
      desc: '與本地品牌 Brunswick Aces 合作的植物系快閃酒吧，提供澳洲原生植物琴酒與無酒精特調，下午散步微醺超愜意。',
      tags: ['新增推薦', '快閃酒吧', '無酒精選項'],
      suggestedDay: '12/24'
    },
    {
      id: 'ev-ripponlea', cat: 'event', name: 'Rippon Lea Estate 里彭利莊園 & 英式花園',
      zone: 'St Kilda & Albert Park', distCBD: 7.4, distStay: 7.6, lat: -37.8794, lng: 144.9994,
      dates: '12/24（四）10:00（Booking.com 花園門票）', price: '花園門票約 A$15（豪宅導覽另加約 A$10）',
      transport: 'CBD 搭 Sandringham 線火車至 Ripponlea 站步行 5–10 分鐘，或搭 Tram 67 至 Stop 42',
      desc: '19 世紀國家遺產維多利亞式豪宅與 14 英畝英式花園，有人工湖、巨型蕨類植物園與大片草坪，遊客少、氛圍悠閒。建議現場加購豪宅導覽（Mansion Tour），同條火車線也可順遊 Brighton Beach 彩虹小屋。',
      tags: ['12/24 10:00', '英式莊園花園', '可順遊彩虹小屋'],
      suggestedDay: '12/24'
    },

    // --- ATTRACTIONS ---
    {
      id: 'si-smm', cat: 'sight', name: 'South Melbourne Market 南墨爾本市場',
      zone: 'South Melbourne & Southbank', distCBD: 1.8, distStay: 1.4, lat: -37.8318, lng: 144.9565,
      dates: '週三/五/六/日 + 12/24 早上 6:00 加開（12/25休）', price: '免費入場',
      transport: '從 Montague St Airbnb 步行 8 分鐘！',
      desc: '離你住宿最近的百年寶藏市場！比女王市場更受在地人喜愛，必吃現烤 Borek、手工點心 Dim Sims、新鮮生蠔與買伴手禮。',
      tags: ['離住宿超近', '必逛市場', '12/24加開'],
      suggestedDay: '12/23'
    },
    {
      id: 'si-dfo', cat: 'sight', name: 'DFO South Wharf Outlet',
      zone: 'South Melbourne & Southbank', distCBD: 1.7, distStay: 1, lat: -37.8249, lng: 144.9502,
      dates: '12/26 Boxing Day 提早開門血拼！', price: '免費入場',
      transport: '從 Montague St Airbnb 步行 10 分鐘',
      desc: '緊鄰你住處的室內大型 Outlet！Boxing Day 當天不用千里迢迢擠 Chadstone，早起步行就能搶第一波折扣。',
      tags: ['你的行程', 'Boxing Day', '離住宿超近'],
      suggestedDay: '12/26'
    },
    {
      id: 'si-coles-normanby', cat: 'dining', name: 'Coles Local South Melbourne - Normanby Road',
      zone: 'South Melbourne & Southbank', distCBD: 2.4, distStay: 0.5, lat: -37.83032, lng: 144.94651,
      dates: '每日 07:00–22:00（12/25 聖誕節休）', price: '超市採買', budget: 'budget', xmasOpen: false,
      transport: '253-273 Normanby Rd, South Melbourne VIC 3205（Airbnb 步行約 6–7 分鐘）',
      desc: '離你 Montague St 住宿最近的 Coles Local 超市！買早餐牛奶、水果、礦泉水、Tim Tam 餅乾與澳洲伴手禮最方便。',
      tags: ['Coles超市', '離住宿超近', '伴手禮採買'],
      suggestedDay: '12/22'
    },
    {
      id: 'si-coles-southerncross', cat: 'dining', name: 'Coles Southern Cross（Atlantis 飯店旁超市）',
      zone: 'CBD', distCBD: 1.4, distStay: 1.9, lat: -37.81505, lng: 144.95201,
      dates: '每日 06:00–23:00（12/25 休）', price: '超市採買', budget: 'budget', xmasOpen: false,
      transport: '201 Spencer St（Spencer Outlet Centre 內，Atlantis 飯店步行 3 分鐘）',
      desc: '第一晚住 Atlantis Hotel 或搭 SkyBus 抵達時最順路的 Coles 超市，開到晚上 11 點，補水補零食超方便。',
      tags: ['Coles超市', '第一晚補給', '開到23:00'],
      suggestedDay: '12/21'
    },
    {
      id: 'si-coles-cbd', cat: 'dining', name: 'Coles Melbourne Central（CBD 核心門市）',
      zone: 'CBD', distCBD: 1.0, distStay: 2.9, lat: -37.80997, lng: 144.96340,
      dates: '每日 06:00–23:00（12/25 休）', price: '超市採買', budget: 'budget', xmasOpen: false,
      transport: '211 La Trobe St（Melbourne Central 地下樓，州立圖書館對面）',
      desc: '逛 CBD 州立圖書館或商場時順路採買零食飲料與澳洲伴手禮的市中心大型 Coles。',
      tags: ['Coles超市', 'CBD順路', '伴手禮採買'],
      suggestedDay: '12/21'
    },
    {
      id: 'si-skydeck', cat: 'sight', name: 'Melbourne Skydeck 尤里卡 88 樓觀景台',
      zone: 'South Melbourne & Southbank', distCBD: 0.4, distStay: 2.3, lat: -37.8213, lng: 144.9646,
      dates: '每日營業（含 12/25 聖誕節！）', price: '約 A$32 起',
      transport: 'Southbank 河岸，住宿步行 18 分鐘',
      desc: '南半球最高觀景台之一，可挑戰懸空玻璃屋 The Edge。12/25 聖誕節有開，適合排在聖誕日下午看夕陽。',
      tags: ['你的行程', '12/25有開', '夜景'],
      suggestedDay: '12/25'
    },
    {
      id: 'si-shrine', cat: 'sight', name: 'Shrine of Remembrance 戰爭紀念館 & 免費觀景台',
      zone: 'Botanic & Parkville', distCBD: 1.5, distStay: 2.9, lat: -37.8305, lng: 144.9734,
      dates: '每日 10:00–17:00（12/25休）', price: '免費',
      transport: 'St Kilda Rd 電車 / 與植物園連逛',
      desc: '莊嚴的新古典建築，頂樓陽台可免費眺望筆直的 Swanston St 與整片 CBD 天際線，是攝影師私房取景點。',
      tags: ['免費觀景', '建築攝影', '順遊植物園'],
      suggestedDay: '12/24'
    },
    {
      id: 'si-fitzroy', cat: 'sight', name: 'Fitzroy 文青塗鴉區（Brunswick St & Gertrude St）',
      zone: 'Fitzroy & Collingwood', distCBD: 2.2, distStay: 4.6, lat: -37.8005, lng: 144.9785,
      dates: '每日（週六日有 Rose St 藝術市集）', price: '免費散步',
      transport: 'Tram 11 或 Tram 86 直達（約 15 分鐘）',
      desc: '墨爾本最酷的獨立文化聚落！滿街大型壁畫、古著店、獨立書店、黑膠唱片行與精品咖啡，完全不同於 CBD 的鬆弛節奏。',
      tags: ['跳出CBD首選', '文青逛街', '塗鴉壁畫'],
      suggestedDay: '12/22'
    },
    {
      id: 'si-carlton', cat: 'sight', name: 'Carlton Gardens & Lygon St 小義大利',
      zone: 'Carlton', distCBD: 1.8, distStay: 3.8, lat: -37.8018, lng: 144.9672,
      dates: '每日開放', price: '免費',
      transport: 'Tram 1 / 6 / 86 / 96',
      desc: '世界文化遺產皇家展覽館、歐式噴泉花園，走兩步就是百年義大利街 Lygon St，喝義式濃縮配手工義式冰淇淋超享受。',
      tags: ['世界遺產', '小義大利', '順遊博物館'],
      suggestedDay: '12/22'
    },
    {
      id: 'si-zoo', cat: 'sight', name: 'Melbourne Zoo 墨爾本動物園',
      zone: 'Botanic & Parkville', distCBD: 4, distStay: 5.1, lat: -37.7841, lng: 144.9515,
      dates: '全年無休（12/25 聖誕節正常開放！）', price: '約 A$49',
      transport: 'Tram 58 或 Upfield 線火車至 Royal Park 站',
      desc: '距離 CBD 僅 4 公里的百年動物園，可近距離看無尾熊、袋鼠、鴨嘴獸與熱帶雨林區，是 12/25 限制營業日的最佳白天去處！',
      tags: ['你的行程', '12/25有開', '澳洲動物'],
      suggestedDay: '12/25'
    },
    {
      id: 'si-stkilda', cat: 'sight', name: 'St Kilda Pier 企鵝碼頭 & Point Ormond 夕陽',
      zone: 'St Kilda & Albert Park', distCBD: 5.2, distStay: 4.5, lat: -37.8648, lng: 144.9659,
      dates: '每日開放（日落後約 20:45 看小企鵝歸巢）', price: '免費（看企鵝禁閃光燈）',
      transport: '騎 Lime / Blue Tongue 單車約 25 分鐘，或 Tram 96',
      desc: '結合 Albert Park 湖、Luna Park 笑臉大門、Acland St 歐式蛋糕街與免費野生小藍企鵝，是墨爾本必排海岸線單車日！',
      tags: ['你的行程', '單車路線', '野生企鵝'],
      suggestedDay: '12/27'
    },
    {
      id: 'si-abbotsford', cat: 'sight', name: 'Abbotsford Convent 修道院文創聚落 & 亞拉河划船',
      zone: 'Fitzroy & Collingwood', distCBD: 3.7, distStay: 6.3, lat: -37.8024, lng: 145.0044,
      dates: '每日開放（12/25 部分店休）', price: '免費入場',
      transport: '沿 Main Yarra Trail 騎單車 25 分鐘，或火車至 Victoria Park',
      desc: '百年歷史修道院改建的藝文園區，有麵包坊、藝廊、市集與相鄰的 Collingwood 城市農場，往前騎 5 分鐘還能到 Studley Park 划木船！',
      tags: ['跳出CBD私房', '單車絕佳', '文青秘境'],
      suggestedDay: '12/29'
    },
    {
      id: 'si-albertpark', cat: 'sight', name: 'Albert Park Lake 亞伯特公園湖（F1 環湖步道＆黑天鵝）',
      zone: 'St Kilda & Albert Park', distCBD: 3.1, distStay: 3.2, lat: -37.8461, lng: 144.9704,
      dates: '24 小時開放', price: '免費',
      transport: 'Tram 96 / 12，或從 Port Melbourne 住宿騎單車 10 分鐘',
      desc: '墨爾本 F1 澳洲大獎賽舉辦地！5 公里平坦環湖步道非常適合晨跑、騎單車與看野生黑天鵝，從湖畔回望 CBD 天際線倒影超美。',
      tags: ['3-5km精選', '環湖單車', '天際線倒影'],
      suggestedDay: '12/27'
    },
    {
      id: 'si-prahranmarket', cat: 'sight', name: 'Prahran Market 普拉蘭百年美食市場',
      zone: 'Botanic & Parkville', distCBD: 3.8, distStay: 4.9, lat: -37.8460, lng: 144.9926,
      dates: '週二/四/五/六/日 07:00–17:00（12/25–26 休）', price: '免費入場',
      transport: '163 Commercial Rd, South Yarra（Tram 72 或火車至 Prahran 站）',
      desc: '澳洲最古老的生鮮美食市場之一（1864 年起）！主打高質感起司、手工烘焙、有機水果與必排隊的 Market Lane 咖啡，風格精緻好逛。',
      tags: ['3-5km精選', '百年市場', '美食採買'],
      suggestedDay: '12/28'
    },
    {
      id: 'si-greville', cat: 'sight', name: 'Greville St & Chapel St（Prahran 古著潮流街區）',
      zone: 'Botanic & Parkville', distCBD: 4.0, distStay: 5.0, lat: -37.8491, lng: 144.9916,
      dates: '每日白天至晚間', price: '免費散步',
      transport: 'Prahran Market 步行 3 分鐘，或 Tram 78 / Sandringham 線火車',
      desc: '南墨爾本最時髦的個性逛街聚落！Greville St 聚集獨立黑膠唱片行、古著選物店與街頭塗鴉，轉角接上 Chapel St 逛街吃早午餐超豐富。',
      tags: ['3-5km精選', '古著黑膠', '文青逛街'],
      suggestedDay: '12/28'
    },
    {
      id: 'si-comohouse', cat: 'sight', name: 'Como House & Garden 百年維多利亞莊園（South Yarra）',
      zone: 'Botanic & Parkville', distCBD: 3.9, distStay: 5.6, lat: -37.8379, lng: 145.0036,
      dates: '花園每日免費開放（室內導覽依週末場次）', price: '花園免費',
      transport: 'Cnr Williams Rd & Lechlade Ave, South Yarra（Tram 58）',
      desc: '建於 1847 年的優雅白色殖民時期莊園豪宅！佔地 5 英畝的歐式花園免費開放散步拍照，旁邊有質感咖啡廳 The Stables of Como。',
      tags: ['3-5km精選', '百年莊園', '免費花園'],
      suggestedDay: '12/28'
    },
    {
      id: 'si-studleypark', cat: 'sight', name: 'Studley Park Boathouse 百年亞拉河划船屋（Kew）',
      zone: 'Fitzroy & Collingwood', distCBD: 4.3, distStay: 6.9, lat: -37.8002, lng: 145.0100,
      dates: '每日開放（划船與河畔餐飲）', price: '入園免費（租手划木船約 A$35/小時起）',
      transport: '1 Boathouse Rd, Kew（從 Abbotsford 修道院沿河騎單車 5 分鐘）',
      desc: '1863 年創立的墨爾本最古老公共划船屋！藏身在翠綠森林與亞拉河彎道中，夏天租艘經典木船划水、在河畔喝咖啡超像度假秘境。',
      tags: ['3-5km精選', '森林划船', '單車秘境'],
      suggestedDay: '12/29'
    },
    {
      id: 'si-collingwoodfarm', cat: 'sight', name: "Collingwood Children's Farm 城市鄉村牧場",
      zone: 'Fitzroy & Collingwood', distCBD: 3.1, distStay: 5.7, lat: -37.8023, lng: 144.9961,
      dates: '每日 09:15–16:45（12/25 休）', price: '約 A$18',
      transport: '18 St Heliers St, Abbotsford（緊鄰 Abbotsford 修道院）',
      desc: '離市中心只要 3 公里的真實田園牧場！可以看到乳牛、綿羊、山羊、孔雀與有機菜園，沿著亞拉河騎單車順遊超療癒。',
      tags: ['3-5km精選', '城市農場', '單車順遊'],
      suggestedDay: '12/29'
    },
    {
      id: 'si-dightsfalls', cat: 'sight', name: 'Dights Falls 亞拉河瀑布＆百年磨坊遺址',
      zone: 'Fitzroy & Collingwood', distCBD: 3.8, distStay: 6.4, lat: -37.7970, lng: 145.0011,
      dates: '24 小時開放', price: '免費',
      transport: 'Main Yarra Trail 與 Merri Creek Trail 交會處（騎單車必經）',
      desc: '亞拉河與 Merri 溪交匯處的人工瀑布與 19 世紀麵粉廠遺跡！是墨爾本兩大單車步道交會點，水聲潺潺且充滿自然野趣。',
      tags: ['3-5km精選', '單車地標', '免費自然'],
      suggestedDay: '12/29'
    },
    {
      id: 'si-edinburgh', cat: 'sight', name: 'Edinburgh Gardens 愛丁堡花園（Fitzroy North）',
      zone: 'Fitzroy & Collingwood', distCBD: 3.5, distStay: 5.7, lat: -37.7890, lng: 144.9809,
      dates: '24 小時開放', price: '免費',
      transport: 'Alfred Cres, Fitzroy North（Tram 11 往北直達）',
      desc: '墨爾本文青最愛的夏日野餐草地！百年榆樹大道、復古露天音樂亭、滑板公園與超放鬆的當地人日常，黃昏帶點輕食來野餐超道地。',
      tags: ['3-5km精選', '在地野餐', '免費公園'],
      suggestedDay: '12/22'
    },
    {
      id: 'si-victoriast', cat: 'sight', name: 'Victoria Street 小西貢美食街（Richmond）',
      zone: 'Fitzroy & Collingwood', distCBD: 3.1, distStay: 5.7, lat: -37.8112, lng: 145.0015,
      dates: '每日白天至晚間', price: '免費散步（河粉約 A$16–20）',
      transport: 'Tram 109 往東直達！（不用換車直接從你家門口 Tram 109 坐過來）',
      desc: '墨爾本最道地的越南美食一條街！搭家門口的 Tram 109 一路往東就能直達，滿街超強越南牛肉河粉（Pho）、酥脆越式法國麵包與亞超。',
      tags: ['3-5km精選', 'Tram 109直達', '小西貢美食'],
      suggestedDay: '12/26'
    },
    {
      id: 'si-westgate', cat: 'sight', name: 'Westgate Park 粉紅湖＆西門大橋公園（Port Melbourne）',
      zone: 'Port & Williamstown', distCBD: 5.0, distStay: 2.6, lat: -37.8318, lng: 144.9111,
      dates: '24 小時開放（夏季高溫晴天有機會變粉紅湖！）', price: '免費',
      transport: '4 Wharf Rd, Port Melbourne（從你住宿騎單車約 10 分鐘！）',
      desc: '藏在西門大橋底下的超酷自然奇景！12 月澳洲盛夏高溫日照下，公園內的鹽水湖常因藻類反應變成夢幻粉紅色，而且離你住宿超近！',
      tags: ['3-5km精選', '夏季粉紅湖', '離住宿超近'],
      suggestedDay: '12/28'
    },
    {
      id: 'si-williamstown', cat: 'sight', name: 'Williamstown 歷史海港小鎮（搭亞拉河渡輪！）',
      zone: 'Port & Williamstown', distCBD: 7.5, distStay: 5, lat: -37.8620, lng: 144.9022,
      dates: '渡輪每日多班次（12/25休）', price: '渡輪來回約 A$35',
      transport: 'Southbank 碼頭搭 Melbourne River Cruises 渡輪約 50 分鐘',
      desc: '超推給 12/29！搭船順遊亞拉河與港口直達 19 世紀海港小鎮，逛古董小店、吃現炸 Fish & Chips，隔海遠眺墨爾本 CBD 天際線！',
      tags: ['跳出CBD首選', '搭船看天際線', '適合12/29'],
      suggestedDay: '12/29'
    },
    {
      id: 'si-portmelb', cat: 'sight', name: 'Port Melbourne 海灘 & Station Pier 夕陽',
      zone: 'Port & Williamstown', distCBD: 4, distStay: 1.6, lat: -37.8421, lng: 144.9325,
      dates: '每日開放', price: '免費',
      transport: '家門口 Tram 109 往西坐 6 站直達海邊！',
      desc: '住 Montague St 的隱藏福利！搭 Tram 109 只要 8 分鐘就到沙灘與郵輪碼頭，傍晚散步吹海風完全不用人擠人。',
      tags: ['Tram 109直達', '夕陽海灘', '離住宿超近'],
      suggestedDay: '12/28'
    },
    {
      id: 'si-sandridge', cat: 'sight', name: 'Sandridge Beach 沙脊海灘',
      zone: 'Port & Williamstown', distCBD: 5.0, distStay: 2.4, lat: -37.8407, lng: 144.9182,
      dates: '每日開放', price: '免費',
      transport: '沿 Bay Trail 自行車道往西北騎行，近 Port Melbourne',
      desc: '遊客相對稀少的寧靜海灣沙灘，可以欣賞港口船隻與遠方墨爾本城市天際線，適合悠閒散步與海景攝影。',
      tags: ['Bay Trail單車', '人少安靜', '海景攝影'],
      suggestedDay: '12/28'
    },
    {
      id: 'si-princespier', cat: 'sight', name: 'Princes Pier 王子碼頭（百年舊木樁夕陽）',
      zone: 'Port & Williamstown', distCBD: 4.6, distStay: 2.1, lat: -37.8434, lng: 144.9255,
      dates: '每日開放（夕陽與藍調長曝光最美）', price: '免費',
      transport: 'Port Melbourne 海岸（Station Pier 旁步行 5 分鐘）',
      desc: '百年歷史老碼頭，海面上保留了數百根延伸入海的舊木樁，極具藝術感！離你住宿只有 2.1 km，是夕陽與長曝光攝影的必拍聖地。',
      tags: ['夕陽長曝光', '百年木樁', '離住宿超近'],
      suggestedDay: '12/28'
    },
    {
      id: 'si-southmelbbeach', cat: 'sight', name: 'South Melbourne Beach 南墨爾本海灘',
      zone: 'South Melbourne & Southbank', distCBD: 3.6, distStay: 2.0, lat: -37.8468, lng: 144.9482,
      dates: '每日開放', price: '免費',
      transport: '沿 Beaconsfield Parade 海岸自行車道，離住宿僅 2 km',
      desc: '離你住宿超近的在地日常海灘！沿岸設有平坦連續的 Bay Trail 自行車道與人行步道，超適合當作早晨運動、騎車或傍晚散步看夕陽的起點。',
      tags: ['Bay Trail單車', '離住宿超近', '日常看夕陽'],
      suggestedDay: '12/27'
    },
    {
      id: 'si-kerferdpier', cat: 'sight', name: 'Kerferd Road Pier 科弗德路碼頭',
      zone: 'St Kilda & Albert Park', distCBD: 3.8, distStay: 2.5, lat: -37.8499, lng: 144.9522,
      dates: '每日開放（推薦日落時段）', price: '免費',
      transport: '位於南墨爾本海灘與 Middle Park 海灘之間（Bay Trail 沿線）',
      desc: '筆直延伸至 Port Phillip Bay 海上的漂亮木棧碼頭，視野開闊、人潮比 St Kilda 少，非常適合拍日落與碼頭對稱構圖。',
      tags: ['碼頭構圖', '日落必拍', 'Bay Trail單車'],
      suggestedDay: '12/27'
    },
    {
      id: 'si-middlepark', cat: 'sight', name: 'Middle Park Beach 中公園海灘',
      zone: 'St Kilda & Albert Park', distCBD: 4.1, distStay: 3.2, lat: -37.8548, lng: 144.9587,
      dates: '每日開放', price: '免費',
      transport: '沿 Bay Trail 海岸自行車道往南騎行（Tram 12/96 附近）',
      desc: '比 St Kilda 更有當地居民生活氣息的長條海灘，夏日經常能看到風箏衝浪、立槳與沙灘排球，很適合海岸騎車與人文街拍。',
      tags: ['海岸騎車', '人文攝影', '在地海灘'],
      suggestedDay: '12/27'
    },
    {
      id: 'si-stkildabeach', cat: 'sight', name: 'St Kilda Beach 聖基爾達海灘',
      zone: 'St Kilda & Albert Park', distCBD: 5.5, distStay: 5.2, lat: -37.8675, lng: 144.9742,
      dates: '每日開放（夏日週末最熱鬧）', price: '免費',
      transport: '沿 Bay Trail 海岸單車道直達，或 Tram 16 / 96',
      desc: '墨爾本最具代表性的明星海灘！有棕櫚樹海濱步道、特色咖啡廳、Luna Park 與熱鬧的夏日海灘生活，街頭攝影與看夕陽首選。',
      tags: ['明星海灘', '海灘生活', '夕陽必看'],
      suggestedDay: '12/27'
    },
    {
      id: 'si-lunapark', cat: 'sight', name: 'Luna Park Melbourne 百年笑臉復古遊樂園',
      zone: 'St Kilda & Albert Park', distCBD: 5.6, distStay: 5.4, lat: -37.8680, lng: 144.9764,
      dates: '週末與澳洲暑假每日開放（12/25 休）', price: '免費入園拍照（設施單次計費或暢玩票）',
      transport: '18 Lower Esplanade, St Kilda（海灘正對面，Tram 16 / 96）',
      desc: '1912 年開幕的百年經典地標！入口巨型笑臉「Mr. Moon」是 St Kilda 最具代表性的打卡點，免費走進園區拍百年木造雲霄飛車超有復古氛圍。',
      tags: ['St Kilda地標', '免費入園拍照', '百年遊樂園'],
      suggestedDay: '12/27'
    },
    {
      id: 'si-espmarket', cat: 'sight', name: 'St Kilda Esplanade Market 週日海濱手作藝術市集',
      zone: 'St Kilda & Albert Park', distCBD: 5.3, distStay: 5.0, lat: -37.8658, lng: 144.9739,
      dates: '每週日 10:00–17:00（12/27 剛好是週日！）', price: '免費逛逛',
      transport: 'The Upper Esplanade, St Kilda（面向 St Kilda 海灘）',
      desc: '1970 年起的經典海濱露天藝術市集！超過百攤澳洲本地藝術家手作飾品、插畫、攝影作品與特色小吃，邊吹海風邊逛超愜意。',
      tags: ['12/27週日限定', '手作市集', '海濱步道'],
      suggestedDay: '12/27'
    },
    {
      id: 'si-stkildagarden', cat: 'sight', name: 'St Kilda Botanical Gardens 聖基爾達植物園',
      zone: 'St Kilda & Albert Park', distCBD: 6.0, distStay: 6.0, lat: -37.8708, lng: 144.9840,
      dates: '每日開放至日落', price: '免費',
      transport: '11 Blessington St, St Kilda（Acland St 蛋糕街步行 3 分鐘）',
      desc: '藏在海邊社區裡的百年精巧植物園！有亞熱帶玻璃溫室、浪漫玫瑰花園與鴨子池塘，買完 Acland St 蛋糕拿進來野餐超放鬆。',
      tags: ['免費花園', '百年溫室', '野餐首選'],
      suggestedDay: '12/27'
    },
    {
      id: 'si-pointormond', cat: 'sight', name: 'Point Ormond Lookout 夕陽高地觀景台',
      zone: 'St Kilda & Albert Park', distCBD: 7.0, distStay: 6.6, lat: -37.8806, lng: 144.9794,
      dates: '每日開放（黃昏夕陽絕佳）', price: '免費',
      transport: '從 St Kilda Beach 沿 Bay Trail 繼續往南騎約 7 分鐘',
      desc: '海岸旁的小山丘草坪觀景台！居高臨下可同時把沙灘、海灣夕陽與遠方墨爾本 CBD 高樓天際線收進廣角鏡頭，攝影迷大推。',
      tags: ['廣角天際線', '私房夕陽', 'Bay Trail單車'],
      suggestedDay: '12/27'
    },
    {
      id: 'si-elsternwickpark', cat: 'sight', name: 'Elsternwick Park & Nature Reserve（濕地自然保護區）',
      zone: 'St Kilda & Albert Park', distCBD: 8.0, distStay: 7.9, lat: -37.8878, lng: 144.9927,
      dates: '每日開放（免費）', price: '免費',
      transport: 'Rippon Lea Estate 步行約 12 分鐘，或搭 Sandringham 線至 Elsternwick 站',
      desc: '緊鄰海邊方向的大型公園與濕地自然保護區，有湖泊步道、大片綠地與豐富水鳥生態，逛完里彭利莊園很適合順路散步放空。',
      tags: ['免費', '濕地保護區', '散步看水鳥'],
      suggestedDay: '12/24'
    },
    {
      id: 'si-brighton', cat: 'sight', name: 'Brighton Bathing Boxes 彩虹小屋海灘',
      zone: 'St Kilda & Albert Park', distCBD: 11.3, distStay: 10.7, lat: -37.9188, lng: 144.9866,
      dates: '每日開放（晴天上午至下午順光好拍）', price: '免費',
      transport: '沿 Bay Trail 一路往南騎單車，或搭 Sandringham 線火車至 Brighton Beach 站',
      desc: '墨爾本最經典的打卡地標！82 間色彩繽紛的維多利亞式木造沙灘小屋沿著 Dendy Street Beach 整齊排列，晴天拍起來超夢幻。',
      tags: ['經典打卡', '彩虹小屋', 'Bay Trail終點'],
      suggestedDay: '12/27'
    },
    {
      id: 'si-yarracruise', cat: 'event', name: '亞拉河遊船｜Southbank Promenade 2 號泊位售票亭',
      zone: 'South Melbourne & Southbank', distCBD: 0.3, distStay: 2.4, lat: -37.8200, lng: 144.9652,
      gmapQuery: 'Melbourne River Cruises Berth 2, Southbank Promenade, Southbank VIC 3006',
      dates: '12/23（三）10:00 確定出發（建議提前 15 分鐘報到）', price: '已安排／遊船票',
      transport: 'Southbank Promenade Berth 2（Southgate / Princes Bridge 旁）',
      desc: '從 Southbank Promenade 2 號泊位售票亭登船出發，沿亞拉河欣賞墨爾本市中心天際線、植物園與海港河岸風光。',
      tags: ['確定行程', '12/23 10:00', '2號泊位'],
      suggestedDay: '12/23'
    },
    {
      id: 'si-qvm', cat: 'sight', name: 'Queen Victoria Market 維多利亞女王市場（白天）',
      zone: 'CBD', distCBD: 1.5, distStay: 2.8, lat: -37.8076, lng: 144.9568,
      dates: '週二/四/五/六/日（12/23 週三聖誕週通常加開白天；12/25休）', price: '免費入場',
      transport: 'Free Tram Zone 內',
      desc: '南半球最大露天市場！注意 12/23 晚間沒有聖誕夜市（已於 12/16 結束），建議白天來吃美式熱狗甜甜圈與買袋鼠肉乾。',
      tags: ['你的行程', '白天市場', '伴手禮'],
      suggestedDay: '12/23'
    },
    {
      id: 'si-flinders', cat: 'sight', name: 'Flinders Street Station 弗林德斯街火車站（1910）',
      zone: 'CBD', distCBD: 0, distStay: 2.6, lat: -37.8183, lng: 144.9671,
      dates: '每日開放（外觀 24 小時好拍）', price: '免費',
      transport: 'CBD 步行核心（Fed Square 正對面）',
      desc: '墨爾本最具代表性的 1910 年愛德華巴洛克式金色圓頂地標！正門一排經典老時鐘是當地人最常約見面的「Under the Clocks」。',
      tags: ['CBD歷史建築', '免費步行', '必拍地標'],
      suggestedDay: '12/21'
    },
    {
      id: 'si-stpauls', cat: 'sight', name: "St Paul's Cathedral 聖保羅座堂（1891）",
      zone: 'CBD', distCBD: 0.2, distStay: 2.7, lat: -37.8169, lng: 144.9676,
      dates: '每日開放（免費入內參觀，請保持安靜）', price: '免費',
      transport: 'Flinders St 與 Swanston St 交叉口（火車站斜對面）',
      desc: '1891 年完工的哥德復興式砂岩大教堂，內部彩繪玻璃、花磚地板與巨型管風琴極為壯觀，從車站過馬路 1 分鐘就能走進去感受寧靜氛圍。',
      tags: ['CBD歷史建築', '免費入內', '哥德建築'],
      suggestedDay: '12/21'
    },
    {
      id: 'si-statelib', cat: 'sight', name: 'State Library Victoria 維多利亞州立圖書館（1856）',
      zone: 'CBD', distCBD: 1, distStay: 3.1, lat: -37.8098, lng: 144.9652,
      dates: '每日 10:00–18:00（12/25–26 休）', price: '免費',
      transport: '328 Swanston St, CBD（Melbourne Central 對面）',
      desc: '澳洲最古老的公共圖書館！必上 6 樓俯瞰 1913 年落成的「La Trobe 八角形圓頂閱覽室」，對稱放射狀書桌美到像電影場景。',
      tags: ['CBD歷史建築', '免費入內', '必拍圓頂'],
      suggestedDay: '12/21'
    },
    {
      id: 'si-royalarcade', cat: 'sight', name: 'Royal Arcade 皇家拱廊（1870）',
      zone: 'CBD', distCBD: 0.5, distStay: 2.6, lat: -37.8144, lng: 144.9642,
      dates: '每日白天開放步行穿越（12/25 休）', price: '免費',
      transport: 'Bourke St Mall 與 Little Collins St 之間',
      desc: '澳洲現存最古老的維多利亞式購物拱廊（1870 年）！黑白棋盤格地板、玻璃採光屋頂，南端還有每小時敲鐘的傳奇巨人雕像 Gog & Magog。',
      tags: ['CBD歷史建築', '免費步行', '百年拱廊'],
      suggestedDay: '12/24'
    },
    {
      id: 'si-blockarcade', cat: 'sight', name: 'Block Arcade 布洛克拱廊（1892）',
      zone: 'CBD', distCBD: 0.4, distStay: 2.6, lat: -37.8154, lng: 144.9646,
      dates: '每日白天開放步行穿越（12/25 休）', price: '免費',
      transport: '282 Collins St, CBD（皇家拱廊步行 1 分鐘）',
      desc: '仿米蘭艾曼紐二世迴廊打造的 19 世紀華麗拱廊，地面鋪滿義大利進口馬賽克瓷磚與挑高雕花穹頂，可與 Royal Arcade 串成散步路線。',
      tags: ['CBD歷史建築', '免費步行', '馬賽克地磚'],
      suggestedDay: '12/24'
    },
    {
      id: 'si-townhall', cat: 'sight', name: 'Melbourne Town Hall 墨爾本市政廳（1870）',
      zone: 'CBD', distCBD: 0.4, distStay: 2.8, lat: -37.8150, lng: 144.9665,
      dates: '外觀 24 小時（聖誕期間晚間有光雕投影！）', price: '免費',
      transport: '90–130 Swanston St, CBD（Collins St 轉角）',
      desc: '氣派的法式第二帝國風格歷史地標，披頭四 1964 年曾在此陽台向萬人揮手！聖誕期間夜晚外牆常有節慶燈光投影，非常值得順路駐足。',
      tags: ['CBD歷史建築', '免費步行', '聖誕光雕'],
      suggestedDay: '12/24'
    },
    {
      id: 'si-manchester', cat: 'sight', name: 'Manchester Unity Building 曼徹斯特聯合大樓（1932）',
      zone: 'CBD', distCBD: 0.3, distStay: 2.7, lat: -37.8153, lng: 144.9662,
      dates: '週一至週六白天可走進一樓拱廊大廳參觀', price: '免費（一樓大廳）',
      transport: '220 Collins St, CBD（市政廳正對面）',
      desc: '墨爾本最具代表性的 1932 年哥德式 Art Deco 摩天大樓！一定要走進一樓小拱廊欣賞挑高大理石、鍍金天花板與復古電梯指針大廳。',
      tags: ['CBD歷史建築', 'Art Deco', '私房建築'],
      suggestedDay: '12/24'
    },
    {
      id: 'si-gaol', cat: 'sight', name: 'Old Melbourne Gaol 舊墨爾本監獄（1842）',
      zone: 'CBD', distCBD: 1.2, distStay: 3.2, lat: -37.8078, lng: 144.9653,
      dates: '每日 10:00–17:00（12/25 休）', price: '約 A$35（外觀免費）',
      transport: '377 Russell St, CBD（州立圖書館步行 3 分鐘）',
      desc: '1842 年建成的玄武岩百年古監獄，澳洲傳奇大盜 Ned Kelly 曾關押於此。三層樓陰森牢房與歷史文物保存完整，走路即可從圖書館順遊。',
      tags: ['CBD歷史建築', '百年古蹟', '人文歷史'],
      suggestedDay: '12/21'
    },
    {
      id: 'si-parliament', cat: 'sight', name: 'Parliament House 維多利亞州議會大廈（1856）',
      zone: 'CBD', distCBD: 1, distStay: 3.5, lat: -37.8110, lng: 144.9738,
      dates: '外觀 24 小時（非開會日平日有免費導覽）', price: '免費',
      transport: 'Spring St, CBD（Bourke St 盡頭，Free Tram Zone）',
      desc: '坐落於 Bourke St 東端制高點的希臘古典復興列柱建築，階梯氣勢磅礴，是墨爾本婚紗與建築攝影聖地，非開會日可免費參加內部導覽。',
      tags: ['CBD歷史建築', '免費導覽', '古典列柱'],
      suggestedDay: '12/24'
    },
    {
      id: 'si-stpatricks', cat: 'sight', name: "St Patrick's Cathedral 聖派翠克主教座堂（1858）",
      zone: 'CBD', distCBD: 1.2, distStay: 3.8, lat: -37.8101, lng: 144.9765,
      dates: '每日開放（免費入內參觀）', price: '免費',
      transport: '1 Cathedral Pl, East Melbourne（議會大廈後方步行 3 分鐘）',
      desc: '全澳洲最高大的哥德復興式藍石天主教堂，三座高聳尖塔氣勢非凡！內部極為寧靜莊嚴，旁邊花園散步非常舒服，與議會大廈完美順遊。',
      tags: ['CBD歷史建築', '免費入內', '澳洲最大教堂'],
      suggestedDay: '12/24'
    },
    {
      id: 'si-hosier', cat: 'sight', name: 'Hosier Lane 塗鴉街（街頭藝術巷弄）',
      zone: 'CBD', distCBD: 0.2, distStay: 2.9, lat: -37.8166, lng: 144.9691,
      dates: '24 小時開放（建議白天光線好時拍攝）', price: '免費',
      transport: 'Fed Square 正對面過馬路即達',
      desc: '墨爾本最著名的街頭藝術塗鴉巷！整條石板巷弄從頭到尾佈滿不定期更換的大型塗鴉壁畫，超適合街頭攝影與人像拍照（建議停 30 分鐘）。',
      tags: ['街頭藝術', '免費攝影', 'CBD散步'],
      suggestedDay: '12/21'
    },
    {
      id: 'si-degraves', cat: 'sight', name: 'Degraves Street 歐風咖啡街',
      zone: 'CBD', distCBD: 0.2, distStay: 2.6, lat: -37.8172, lng: 144.9656,
      dates: '每日白天最熱鬧（07:00–16:00）', price: '免費散步（咖啡約 A$5）',
      transport: 'Flinders St Station 對面巷弄步行 1 分鐘',
      desc: '充滿歐洲露天咖啡座氛圍的經典步行小巷！兩旁排滿小巧咖啡館與烘焙店，非常適合坐下來喝杯 Flat White、看街頭人文（30–60 分鐘）。',
      tags: ['歐風巷弄', '咖啡文化', '街頭人文'],
      suggestedDay: '12/21'
    },
    {
      id: 'si-acdc', cat: 'sight', name: 'AC/DC Lane 搖滾塗鴉街',
      zone: 'CBD', distCBD: 0.4, distStay: 3.1, lat: -37.8155, lng: 144.9708,
      dates: '24 小時開放', price: '免費',
      transport: 'Flinders Ln 巷弄（Hosier Lane 步行 2 分鐘）',
      desc: '以澳洲傳奇搖滾樂團 AC/DC 命名的街頭藝術巷弄，牆面充滿搖滾與音樂主題壁畫與立體裝置，人潮比 Hosier Lane 少，可順路連拍（20–30 分鐘）。',
      tags: ['搖滾文化', '街頭攝影', 'CBD巷弄'],
      suggestedDay: '12/21'
    },
    {
      id: 'si-princesbridge', cat: 'sight', name: 'Princes Bridge 王子橋（免費天際線日落機位）',
      zone: 'South Melbourne & Southbank', distCBD: 0.1, distStay: 2.6, lat: -37.8191, lng: 144.9679,
      dates: '24 小時開放（黃昏日落與藍調夜景最美）', price: '免費',
      transport: 'Flinders St Station 旁橫跨亞拉河',
      desc: '墨爾本最推薦的免費城市天際線拍攝點之一！站在百年歷史拱橋上可一次把亞拉河、現代高樓與歷史車站同框拍進去（30 分鐘）。',
      tags: ['免費日落', '天際線攝影', '河岸風景'],
      suggestedDay: '12/21'
    },
    {
      id: 'si-southbank', cat: 'sight', name: 'Southbank Promenade 南岸河濱步道',
      zone: 'South Melbourne & Southbank', distCBD: 0.3, distStay: 2.3, lat: -37.8205, lng: 144.9648,
      dates: '24 小時開放（傍晚至夜晚最熱鬧）', price: '免費散步',
      transport: '沿亞拉河南岸從 Princes Bridge 一路散步至 Crown',
      desc: '墨爾本最迷人的河濱散步道！沿途集結河岸餐廳、街頭藝人、遊船碼頭與璀璨城市倒影夜景，夏日吹風散步超愜意（60–90 分鐘）。',
      tags: ['河岸散步', '夜景必拍', '街頭人文'],
      suggestedDay: '12/23'
    },
    {
      id: 'si-crown', cat: 'sight', name: 'Crown Melbourne（皇冠娛樂綜合體）',
      zone: 'South Melbourne & Southbank', distCBD: 1.0, distStay: 1.7, lat: -37.8235301, lng: 144.9580953,
      dates: '24 小時開放（商場與餐廳依各店營業時間）', price: '免費入場逛逛',
      transport: '8 Whiteman St, Southbank VIC 3006（Tram 109 / 96 / 12 直達，離南墨爾本住宿超近）',
      desc: '南半球規模最大的河畔娛樂綜合體！集結挑高大廳、精品購物街、各國餐廳美食街、電影院與亞拉河畔散步道，換宿日或傍晚看音樂劇前後順逛吹冷氣都很方便。',
      tags: ['Southbank地標', '室內吹冷氣', '離住宿超近'],
      suggestedDay: '12/22'
    },
    {
      id: 'si-botanic', cat: 'sight', name: 'Royal Botanic Gardens 墨爾本皇家植物園',
      zone: 'Botanic & Parkville', distCBD: 1.7, distStay: 3.4, lat: -37.8304, lng: 144.9796,
      dates: '每日 07:30 至日落', price: '免費入場',
      transport: 'St Kilda Rd 電車或沿亞拉河步行／騎單車',
      desc: '占地廣闊的城市綠洲，擁有大面積草地、天鵝湖泊、蕨類溪谷與熱帶溫室，非常適合夏天午後慢慢散步野餐，園外也是單車族最愛路線（90–150 分鐘）。',
      tags: ['湖泊綠地', '免費散步', '單車順遊'],
      suggestedDay: '12/24'
    },
    {
      id: 'si-exhibition', cat: 'sight', name: 'Royal Exhibition Building 皇家展覽館（世界文化遺產）',
      zone: 'Carlton', distCBD: 1.6, distStay: 3.9, lat: -37.8047, lng: 144.9717,
      dates: '外觀 24 小時開放（不定期開放圓頂觀景台導覽）', price: '外觀免費',
      transport: 'Carlton Gardens 內（Melbourne Museum 正對面）',
      desc: '1880 年為墨爾本國際博覽會建成的世界文化遺產！搭配前方歐式噴水池與林蔭大道構圖，拍起來完全像置身歐洲（30–60 分鐘）。',
      tags: ['世界遺產', '歐式建築', '必拍地標'],
      suggestedDay: '12/22'
    },
    {
      id: 'si-fitzroygardens', cat: 'sight', name: 'Fitzroy Gardens 費茲洛伊花園（溫室＆歷史小屋）',
      zone: 'CBD', distCBD: 1.3, distStay: 3.9, lat: -37.8129, lng: 144.9804,
      dates: '花園 24 小時開放（溫室約 09:00–17:00）', price: '花園與花卉溫室免費',
      transport: 'Wellington Parade（St Patrick’s Cathedral 步行 3 分鐘）',
      desc: '墨爾本最優雅的維多利亞式林蔭花園！必訪免費西班牙風格花卉溫室（Conservatory）、迷你都鐸村與庫克船長小屋，非常適合悠閒午後散步（60–90 分鐘）。',
      tags: ['免費溫室', '森林步道', '歷史小屋'],
      suggestedDay: '12/24'
    },

    // --- DINING ---
    {
      id: 'di-stali', cat: 'dining', name: 'ST. ALi Coffee Roasters（南墨爾本精品咖啡傳奇）',
      zone: 'South Melbourne & Southbank', distCBD: 1.9, distStay: 1.2, lat: -37.8318, lng: 144.9547,
      dates: '每日 07:00–16:00（12/25 休）', price: 'A$5.5–26', budget: 'cafe', xmasOpen: false,
      transport: '12–18 Yarra Pl, South Melbourne（Montague St 住宿步行 5 分鐘！）',
      desc: '墨爾本第三波精品咖啡發源地之一，就在你南墨爾本住宿旁邊！早上出門前散步 5 分鐘喝杯道地 Magic 或 Flat White 配早午餐超幸福。',
      tags: ['咖啡烘焙', '離住宿超近', '墨爾本必喝'],
      suggestedDay: '12/23'
    },
    {
      id: 'di-padre', cat: 'dining', name: 'Padre Coffee（南墨爾本市場自家烘豆）',
      zone: 'South Melbourne & Southbank', distCBD: 1.7, distStay: 1.4, lat: -37.8316, lng: 144.9565,
      dates: '市場營業日 07:00–15:00（12/25 休）', price: 'A$5–12', budget: 'cafe', xmasOpen: false,
      transport: 'South Melbourne Market 外側（住宿步行 8 分鐘）',
      desc: '墨爾本極受歡迎的精品烘豆品牌，招牌 Daddy’s Girl 配方拿鐵滑順香甜，買完市場 Borek 捲餅順手帶一杯剛剛好。',
      tags: ['咖啡烘焙', '≤A$20', '離住宿超近'],
      suggestedDay: '12/24'
    },
    {
      id: 'di-patricia', cat: 'dining', name: 'Patricia Coffee Brewers（CBD 站立式神級咖啡吧）',
      zone: 'CBD', distCBD: 0.8, distStay: 2.3, lat: -37.8147, lng: 144.9597,
      dates: '週一至週五 07:00–16:00（假日／聖誕週建議先查）', price: 'A$5–8', budget: 'cafe', xmasOpen: false,
      transport: '493–495 Little Bourke St, CBD（近 Atlantis 飯店）',
      desc: '沒有座位、只賣 Black / White / Filter 三種咖啡的傳奇小店！上班族每天排隊外帶，是體驗墨爾本最純粹早晨咖啡文化的必訪名店。',
      tags: ['咖啡烘焙', '≤A$20', 'CBD名店'],
      suggestedDay: '12/21'
    },
    {
      id: 'di-dukes', cat: 'dining', name: 'Dukes Coffee Roasters（Flinders Lane 質感烘豆）',
      zone: 'CBD', distCBD: 0.2, distStay: 2.6, lat: -37.8168, lng: 144.9660,
      dates: '週一至週六 07:00–16:00（12/25 休）', price: 'A$5–14', budget: 'cafe', xmasOpen: false,
      transport: '247 Flinders Ln, CBD（Flinders St 車站步行 2 分鐘）',
      desc: '位在最熱鬧的 Flinders Lane 巷弄轉角，木質復古裝潢超迷人，單品手沖與 Flat White 水準極穩定，去 Fed Square 或 NGV 前必買一杯。',
      tags: ['咖啡烘焙', '≤A$20', 'CBD必喝'],
      suggestedDay: '12/21'
    },
    {
      id: 'di-bbb', cat: 'dining', name: 'Brother Baba Budan（CBD 椅子天花板咖啡館）',
      zone: 'CBD', distCBD: 0.7, distStay: 2.6, lat: -37.8135, lng: 144.9621,
      dates: '每日 07:00–17:00（12/25 休）', price: 'A$5–12', budget: 'cafe', xmasOpen: false,
      transport: '359 Little Bourke St, CBD（Myer 聖誕櫥窗步行 3 分鐘）',
      desc: '知名烘豆品牌 Seven Seeds 旗下人氣店，天花板倒掛數十張復古木椅超好拍！推薦點墨爾本限定隱藏款「Magic」（雙份濃縮 Ristretto＋綿密奶泡）。',
      tags: ['咖啡烘焙', '≤A$20', '打卡名店'],
      suggestedDay: '12/26'
    },
    {
      id: 'di-proudmary', cat: 'dining', name: 'Proud Mary Coffee（Collingwood 朝聖級烘豆所）',
      zone: 'Fitzroy & Collingwood', distCBD: 2.5, distStay: 5, lat: -37.8012, lng: 144.9855,
      dates: '每日 07:00–16:00（12/25 休）', price: 'A$6–28', budget: 'cafe', xmasOpen: false,
      transport: '172 Oxford St, Collingwood（Tram 86）',
      desc: '墨爾本咖啡迷公認的殿堂級烘豆所，豆單豐富到像酒單（從平價單品到競標豆都有），餐點也極具水準，逛 Fitzroy/Collingwood 必排。',
      tags: ['咖啡烘焙', '咖啡朝聖', '早午餐'],
      suggestedDay: '12/29'
    },
    {
      id: 'di-industrybeans', cat: 'dining', name: 'Industry Beans（Fitzroy 玻璃屋精品咖啡）',
      zone: 'Fitzroy & Collingwood', distCBD: 2.8, distStay: 5.1, lat: -37.7952, lng: 144.9803,
      dates: '每日 07:30–16:00（12/25 休）', price: 'A$6–28', budget: 'cafe', xmasOpen: false,
      transport: '70–76 Westgarth St, Fitzroy（Lune 可頌步行 3 分鐘）',
      desc: '工業風透明玻璃屋結合烘豆工廠，離 Lune 可頌只要 3 分鐘！主打三杯組 Coffee Tasting Flight 與招牌咖啡珍珠冷萃（Bubble Cup）。',
      tags: ['咖啡烘焙', '設計感空間', 'Fitzroy'],
      suggestedDay: '12/22'
    },
    {
      id: 'di-lune', cat: 'dining', name: 'Lune Croissanterie 世界級可頌（Fitzroy 總店）',
      zone: 'Fitzroy & Collingwood', distCBD: 2.6, distStay: 4.9, lat: -37.7975, lng: 144.9799,
      dates: '每日營業（建議早點去免久候）', price: 'A$8–18', budget: 'cafe', xmasOpen: false,
      transport: 'Fitzroy Rose St 總店（CBD Russell St 亦有分店）',
      desc: '紐約時報盛讚「世界最好吃可頌」！Fitzroy 總店有太空艙風格烘焙實驗室，原味與杏仁可頌必點。',
      tags: ['你的行程', '世界名店', '早午餐'],
      suggestedDay: '12/22'
    },
    {
      id: 'di-borek', cat: 'dining', name: 'South Melbourne Market Borek Shop 土耳其捲餅',
      zone: 'South Melbourne & Southbank', distCBD: 1.8, distStay: 1.4, lat: -37.8315, lng: 144.9560,
      dates: '市場營業日（含 12/24 早晨）', price: 'A$6–8', budget: 'budget', xmasOpen: false,
      transport: 'South Melbourne Market 內（住宿步行 8 分鐘）',
      desc: '墨爾本在地人公認 CP 值之王！現烤辣羊肉或菠菜起司 Borek 燙手又酥脆，只要 A$6–7 就能吃超飽。',
      tags: ['≤A$20', '市場必吃', '離住宿超近'],
      suggestedDay: '12/23'
    },
    {
      id: 'di-proper', cat: 'dining', name: 'Proper & Son（南墨爾本市場質感早午餐）',
      zone: 'South Melbourne & Southbank', distCBD: 1.8, distStay: 1.5, lat: -37.8321, lng: 144.9570,
      dates: '市場營業日', price: 'A$16–28', budget: 'mid', xmasOpen: false,
      transport: 'South Melbourne Market Cecil St 側',
      desc: '使用當日市場新鮮食材製作的澳式派、溫沙拉與早午餐拼盤，搭配附近 Padre Coffee 堪稱完美早晨。',
      tags: ['A$20-50', '市場早午餐', '離住宿超近'],
      suggestedDay: '12/24'
    },
    {
      id: 'di-shandong', cat: 'dining', name: 'ShanDong MaMa 山東媽媽（CBD 巷弄水餃）',
      zone: 'CBD', distCBD: 0.6, distStay: 3, lat: -37.8126, lng: 144.9669,
      dates: '每日午餐／晚餐', price: 'A$15–22', budget: 'budget', xmasOpen: false,
      transport: 'Mid-City Arcade, Bourke St',
      desc: '墨爾本 CBD 超人氣手工水餃名店，招牌「鯖魚水餃」鮮嫩多汁，預算 A$20 內吃飽又滿足！',
      tags: ['≤A$20', 'CBD午餐', '高CP值'],
      suggestedDay: '12/21'
    },
    {
      id: 'di-taiwanvillage', cat: 'dining', name: 'Taiwan Village West Melbourne（老街台式料理／雞排飯）',
      zone: 'CBD', distCBD: 1.6, distStay: 2.1, lat: -37.8119094, lng: 144.9511214,
      dates: '每日 11:00–21:30', price: 'A$18–25', budget: 'budget', xmasOpen: false,
      transport: '362 Spencer St, West Melbourne VIC 3003（Atlantis 飯店往北步行 3 分鐘）',
      desc: '墨爾本超人氣台灣味餐廳「老街」！必點招牌刷醬雞排便當、古早味雞排、滷肉飯、鹽酥雞與大腸蚵仔麵線，內用還附古早味紅茶，就在 Atlantis 飯店同條街往北走約 200 公尺。',
      tags: ['≤A$20', '台灣料理', '近Atlantis'],
      suggestedDay: '12/21'
    },
    {
      id: 'di-mamak', cat: 'dining', name: 'Mamak（CBD 馬來西亞印度煎餅）',
      zone: 'CBD', distCBD: 0.8, distStay: 3, lat: -37.8108, lng: 144.9658,
      dates: '每日營業', price: 'A$15–25', budget: 'budget', xmasOpen: false,
      transport: 'Lonsdale St / Melbourne Central 旁',
      desc: '現甩酥脆 Roti Canai 配三種咖哩沾醬與椰漿飯 Nasi Lemak，深夜也營業，超適合看完表演或逛街後補充熱量。',
      tags: ['≤A$20', '宵夜友善', 'CBD人氣店'],
      suggestedDay: '12/26'
    },
    {
      id: 'di-nicos', cat: 'dining', name: "Nico's Sandwich Deli（Fitzroy 神級三明治）",
      zone: 'Fitzroy & Collingwood', distCBD: 2.3, distStay: 4.6, lat: -37.7988, lng: 144.9760,
      dates: '每日白天', price: 'A$16–20', budget: 'budget', xmasOpen: false,
      transport: 'Kerr St, Fitzroy',
      desc: '墨爾本最受追捧的厚切古巴三明治與義式帕尼尼，份量超大、麵包焦香，逛 Fitzroy 必拿一個在路邊吃！',
      tags: ['≤A$20', 'Fitzroy必吃', '外帶方便'],
      suggestedDay: '12/22'
    },
    {
      id: 'di-alimentari', cat: 'dining', name: 'Smith Street Alimentari（義式熟食咖啡館）',
      zone: 'Fitzroy & Collingwood', distCBD: 2.4, distStay: 4.9, lat: -37.8013, lng: 144.9838,
      dates: '每日白天', price: 'A$18–32', budget: 'mid', xmasOpen: false,
      transport: 'Smith St, Collingwood/Fitzroy',
      desc: '櫃檯擺滿繽紛義式烤蔬菜、燉飯球與手工帕尼尼，質感滿分且價格合理，非常道地的墨爾本早午餐氛圍。',
      tags: ['A$20-50', '咖啡烘焙', 'Fitzroy'],
      suggestedDay: '12/29'
    },
    {
      id: 'di-chirico', cat: 'dining', name: 'Baker D. Chirico + Market Lane Coffee（Carlton）',
      zone: 'Carlton', distCBD: 2.1, distStay: 4.1, lat: -37.7991, lng: 144.9675,
      dates: '每日早晨至下午', price: 'A$12–22', budget: 'cafe', xmasOpen: false,
      transport: 'Faraday St, Carlton',
      desc: '墨爾本頂尖歐式麵包名店（必買義式爆漿甜甜圈 Bomboloni），隔壁就是精品咖啡名店 Market Lane，一站解鎖兩大傳奇。',
      tags: ['咖啡烘焙', '≤A$20', 'Carlton必去'],
      suggestedDay: '12/22'
    },
    {
      id: 'di-heartcarlton', cat: 'dining', name: 'The Heart of Carlton（傳奇 A$5 溫馨義麵）',
      zone: 'Carlton', distCBD: 2.4, distStay: 4.4, lat: -37.7966, lng: 144.9688,
      dates: '平日／週末白天（建議先查營業日）', price: 'A$5–15', budget: 'budget', xmasOpen: false,
      transport: '189 Elgin St, Carlton',
      desc: '像復古博物館般的社區小店，一碗肉醬義大利麵或咖哩只要約 A$4–5，是在高物價墨爾本中超暖心的隱藏體驗。',
      tags: ['≤A$20', '超平價奇蹟', 'Carlton'],
      suggestedDay: '12/22'
    },
    {
      id: 'di-derby', cat: 'dining', name: 'Derby Thai & Acland St 蛋糕街（St Kilda）',
      zone: 'St Kilda & Albert Park', distCBD: 5.6, distStay: 5.5, lat: -37.8679, lng: 144.9793,
      dates: '每日營業', price: 'A$18–32', budget: 'mid', xmasOpen: false,
      transport: 'Fitzroy St / Acland St, St Kilda',
      desc: '騎 St Kilda 單車圈的中午補給首選！Derby Thai 泰式熱炒穩定美味，下午再到 Acland St 百年歐式餅店 Monarch Cakes 吃波蘭起司蛋糕。',
      tags: ['A$20-50', '單車午餐', 'St Kilda'],
      suggestedDay: '12/27'
    },
    {
      id: 'di-sandbar', cat: 'dining', name: 'The Sandbar（Middle Park 海景早午餐咖啡館）',
      zone: 'St Kilda & Albert Park', distCBD: 4.2, distStay: 2.7, lat: -37.8509552, lng: 144.9545834,
      dates: '每日 07:00–19:00（外帶咖啡 06:30 起）', price: 'A$18–30', budget: 'mid', xmasOpen: false,
      transport: '175B Beaconsfield Parade, Middle Park VIC 3206（Middle Park 海灘正前方，近 Kerferd Rd Pier）',
      desc: '坐落於 Middle Park 海灘正前方的海景餐廳咖啡館！大片木棧露天座位直面 Port Phillip Bay 海景與夕陽，招牌全日早午餐、炸花枝、鮮蝦塔可、魚薯條與冰咖啡都超受歡迎。',
      tags: ['海景第一排', '早午餐咖啡', 'Middle Park'],
      suggestedDay: '12/27'
    },
    {
      id: 'di-yassas', cat: 'dining', name: 'Yassas Southbank（🎄 12/25 河畔希臘聖誕餐）',
      zone: 'South Melbourne & Southbank', distCBD: 0.2, distStay: 2.5, lat: -37.8202, lng: 144.9665,
      dates: '12/25 12:00 起供應聖誕套餐（需預約）', price: '聖誕套餐（中價位）', budget: 'xmas', xmasOpen: true,
      transport: 'Southgate 河岸，住宿步行可達',
      desc: '12/25 聖誕節有營業！4 道式希臘分享餐（慢烤羊肩、炭烤 Meze），就在亞拉河畔且離你住宿很近，需提早官網訂位。',
      tags: ['12/25有開', '需先預約', '亞拉河景'],
      suggestedDay: '12/25'
    },
    {
      id: 'di-ludlow', cat: 'dining', name: 'Ludlow Bar / Hophaus（🎄 12/25 河畔聖誕午餐）',
      zone: 'South Melbourne & Southbank', distCBD: 0.4, distStay: 2.2, lat: -37.8205, lng: 144.9636,
      dates: '12/25 聖誕午餐（需預約）', price: '3 道式聖誕套餐', budget: 'xmas', xmasOpen: true,
      transport: 'Riverside Quay, Southbank',
      desc: '兩家都在 Southbank 河畔，提供 3 道式經典澳式聖誕分享午餐，氣氛比飯店 Buffet 更輕鬆自在，喝杯啤酒看河景很舒服。',
      tags: ['12/25有開', '需先預約', '輕鬆微醺'],
      suggestedDay: '12/25'
    },
    {
      id: 'di-leftbank', cat: 'dining', name: 'Left Bank Melbourne（🎄 12/25 聖誕晚餐＋無限生蠔）',
      zone: 'South Melbourne & Southbank', distCBD: 0.6, distStay: 2, lat: -37.8214, lng: 144.9616,
      dates: '12/25 17:00 起晚間場（需預約）', price: '聖誕晚宴套餐', budget: 'xmas', xmasOpen: true,
      transport: 'Southbank Promenade，住宿步行 15 分鐘',
      desc: '如果 12/25 白天去動物園，晚上回來剛好接 17:00 的 Left Bank 聖誕晚宴，主打分享餐＋無限生蠔與義式冰淇淋！',
      tags: ['12/25有開', '晚餐場次', '離住宿近'],
      suggestedDay: '12/25'
    },
    {
      id: 'di-chinatown', cat: 'dining', name: 'Melbourne Chinatown 唐人街（🎄 12/25 彈性備案）',
      zone: 'CBD', distCBD: 0.7, distStay: 3.1, lat: -37.8117, lng: 144.9685,
      dates: '12/25 多數中餐廳／飲茶照常營業（建議當天確認）', price: 'A$20–40', budget: 'mid', xmasOpen: true,
      transport: 'Little Bourke St, CBD',
      desc: '不想花大錢吃西式聖誕套餐？唐人街是墨爾本 12/25 最可靠的平價熱食救星，燒臘、港點、火鍋選擇多，但可能有 15% 國定假日附加費。',
      tags: ['12/25有開', 'A$20-50', '無需高價套餐'],
      suggestedDay: '12/25'
    },
    {
      id: 'di-tipo00', cat: 'dining', name: 'Tipo 00（CBD 傳奇手工義大利麵）',
      zone: 'CBD', distCBD: 0.7, distStay: 2.6, lat: -37.8135, lng: 144.9620,
      dates: '每日午餐／晚餐（建議提前訂位，現場也可排吧台）', price: 'A$30–48', budget: 'mid', xmasOpen: false,
      transport: '361 Little Bourke St, CBD',
      desc: '墨爾本義大利麵天花板！必點牛肝菌寬麵、墨魚麵與經典提拉米蘇，午餐比晚餐好排，非常適合犒賞自己一頓。',
      tags: ['A$20-50', '午晚餐必吃', '手工義麵'],
      suggestedDay: '12/21'
    },
    {
      id: 'di-chinchin', cat: 'dining', name: 'Chin Chin（Flinders Lane 現代東南亞名店）',
      zone: 'CBD', distCBD: 0.4, distStay: 3, lat: -37.8156, lng: 144.9704,
      dates: '每日 11:00–23:00（午餐免久候）', price: 'A$35–55', budget: 'mid', xmasOpen: false,
      transport: '125 Flinders Ln, CBD（Fed Square 步行 4 分鐘）',
      desc: '墨爾本最具代表性的高人氣現代泰式／東南亞餐酒館！必點焦糖燉豬肉、青木瓜沙拉與生魚片，霓虹氛圍超嗨。',
      tags: ['A$20-50', 'CBD名店', '午晚餐皆宜'],
      suggestedDay: '12/24'
    },
    {
      id: 'di-supernormal', cat: 'dining', name: 'Supernormal（CBD 招牌龍蝦堡餐酒館）',
      zone: 'CBD', distCBD: 0.3, distStay: 2.8, lat: -37.8159, lng: 144.9683,
      dates: '每日午餐／晚餐', price: 'A$35–55', budget: 'mid', xmasOpen: false,
      transport: '180 Flinders Ln, CBD（Flinders St 步行 3 分鐘）',
      desc: '名廚 Andrew McConnell 打造的現代日韓中融合餐廳，招牌新英格蘭龍蝦堡（Lobster Roll）、刈包與花生醬冰糕是墨爾本必吃清單常客。',
      tags: ['A$20-50', '招牌龍蝦堡', '質感晚餐'],
      suggestedDay: '12/26'
    },
    {
      id: 'di-bowltiful', cat: 'dining', name: 'Bowltiful 蘭州牛肉麵（CBD 現拉平價麵食）',
      zone: 'CBD', distCBD: 1.0, distStay: 2.9, lat: -37.8099, lng: 144.9617,
      gmapQuery: 'Bowltiful Lanzhou Beef Noodle, 382-384 Elizabeth St, Melbourne VIC 3000',
      dates: '每日午餐／晚餐', price: 'A$15–20', budget: 'budget', xmasOpen: false,
      transport: '382–384 Elizabeth St, CBD（近女王市場／Melbourne Central）',
      desc: '逛完維多利亞女王市場的平價熱湯首選！師傅現場手工拉麵、可自選麵條寬細，湯頭濃郁份量足，A$20 內吃超飽。',
      tags: ['≤A$20', '女王市場旁', '快速午餐'],
      suggestedDay: '12/23'
    },
    {
      id: 'di-ciaocielo', cat: 'dining', name: 'Ciao Cielo（Port Melbourne 百年藍石義式餐廳）',
      zone: 'Port & Williamstown', distCBD: 3.3, distStay: 1, lat: -37.8386, lng: 144.9403,
      dates: '週三至週日午餐／晚餐（建議訂位）', price: 'A$28–48', budget: 'mid', xmasOpen: false,
      transport: '115 Bay St, Port Melbourne（離你住宿超近！）',
      desc: '藏身百年藍石老宅與陽光中庭的在地人氣義式餐廳，就在你 Port Melbourne 住宿走路 12 分鐘內！窯烤披薩與手工義麵口碑極佳。',
      tags: ['A$20-50', '離住宿超近', '質感晚餐'],
      suggestedDay: '12/28'
    },
    {
      id: 'di-exchange', cat: 'dining', name: 'The Exchange Hotel（Port Melbourne 經典澳式酒吧餐）',
      zone: 'Port & Williamstown', distCBD: 3.5, distStay: 1.2, lat: -37.8399, lng: 144.9383,
      dates: '每日午餐／晚餐', price: 'A$24–40', budget: 'mid', xmasOpen: false,
      transport: '39 Bay St, Port Melbourne（近海灘與 Tram 109）',
      desc: '想體驗道地澳洲 Pub 文化（雞排 Parma、牛排配啤酒）不用跑遠！就在 Port Melbourne 海邊主街上，逛完海灘夕陽順路吃晚餐超舒服。',
      tags: ['A$20-50', '澳式Pub', '離住宿超近'],
      suggestedDay: '12/28'
    },
    {
      id: 'di-nakedforsatan', cat: 'dining', name: 'Naked for Satan（Fitzroy 頂樓夕陽＋平價小點）',
      zone: 'Fitzroy & Collingwood', distCBD: 2.4, distStay: 4.8, lat: -37.7985, lng: 144.9784,
      dates: '每日 12:00 至深夜', price: 'A$15–30', budget: 'budget', xmasOpen: false,
      transport: '285 Brunswick St, Fitzroy（Tram 11）',
      desc: 'Fitzroy 最經典地標酒吧餐廳！一樓供應銅板價巴斯克小點 Pintxos 與平價披薩，頂樓 Naked in the Sky 可遠眺墨爾本 CBD 天際線夕陽。',
      tags: ['≤A$20', '頂樓夜景', 'Fitzroy必去'],
      suggestedDay: '12/22'
    },
    {
      id: 'di-ladro', cat: 'dining', name: 'Ladro（Fitzroy Gertrude St 窯烤披薩名店）',
      zone: 'Fitzroy & Collingwood', distCBD: 1.8, distStay: 4.3, lat: -37.8064, lng: 144.9803,
      dates: '每日晚餐（週末供午餐）', price: 'A$24–38', budget: 'mid', xmasOpen: false,
      transport: '224 Gertrude St, Fitzroy（Tram 86）',
      desc: '墨爾本開山元老級手工窯烤披薩店，餅皮焦香有嚼勁，位在超好逛的 Gertrude St 文青街上，逛完選物店直接吃晚餐。',
      tags: ['A$20-50', '窯烤披薩', 'Fitzroy晚餐'],
      suggestedDay: '12/29'
    },
    {
      id: 'di-doc', cat: 'dining', name: 'D.O.C Pizza & Mozzarella Bar（Carlton 小義大利披薩）',
      zone: 'Carlton', distCBD: 2.1, distStay: 4.1, lat: -37.7995, lng: 144.9687,
      dates: '每日 12:00–22:00', price: 'A$25–40', budget: 'mid', xmasOpen: false,
      transport: '295 Drummond St, Carlton（近 Lygon St）',
      desc: 'Carlton 小義大利區最受本地人認可的正統拿坡里披薩與現切水牛起司吧，水準遠勝觀光客街上的普通餐廳，逛完博物館必吃！',
      tags: ['A$20-50', 'Carlton必吃', '正統義式'],
      suggestedDay: '12/22'
    },
    {
      id: 'di-mukka', cat: 'dining', name: 'Mukka（St Kilda 人氣現代印度料理）',
      zone: 'St Kilda & Albert Park', distCBD: 4.9, distStay: 4.8, lat: -37.8617, lng: 144.9776,
      dates: '每日午餐／晚餐', price: 'A$22–36', budget: 'mid', xmasOpen: false,
      transport: '151 Fitzroy St, St Kilda（近 St Kilda Pier）',
      desc: 'St Kilda 看完小企鵝後的晚餐好選擇！主打現代印度街頭小點、香氣濃郁的奶油雞咖哩與現烤蒜香 Naan，份量實在價格親切。',
      tags: ['A$20-50', 'St Kilda晚餐', '看完企鵝吃'],
      suggestedDay: '12/27'
    },
    {
      id: 'di-espy', cat: 'dining', name: 'Hotel Esplanade — The Espy（St Kilda 百年海景酒吧餐廳）',
      zone: 'St Kilda & Albert Park', distCBD: 5.1, distStay: 4.8, lat: -37.8642, lng: 144.9729,
      dates: '每日 12:00 至深夜', price: 'A$24–45', budget: 'mid', xmasOpen: false,
      transport: '11 The Esplanade, St Kilda（海灘正對面、企鵝碼頭旁）',
      desc: 'St Kilda 最傳奇的百年海景酒吧餐廳！多層樓面海露台可看海灣夕陽，裡面有義式窯烤披薩、經典澳式 Pub 餐點與粵菜小館 Mya Tiger，常有現場音樂。',
      tags: ['St Kilda海景', 'A$20-50', '百年名店'],
      suggestedDay: '12/27'
    },
    {
      id: 'di-stokehouse-pasta', cat: 'dining', name: 'Stokehouse Pasta & Bar（St Kilda 沙灘第一排夕陽餐酒館）',
      zone: 'St Kilda & Albert Park', distCBD: 5.5, distStay: 5.2, lat: -37.8677, lng: 144.9742,
      dates: '每日午餐／晚餐', price: 'A$26–48', budget: 'mid', xmasOpen: false,
      transport: '30 Jacka Blvd, St Kilda（直接蓋在沙灘旁！）',
      desc: 'St Kilda 頂級海景名店 Stokehouse 樓下的親民海灘姊妹店！走出沙灘就能直接坐著吃手工義大利麵、現炸魚薯條配冰涼調酒看夕陽。',
      tags: ['沙灘第一排', 'A$20-50', '夕陽晚餐'],
      suggestedDay: '12/27'
    },
    {
      id: 'di-westbeach', cat: 'dining', name: 'West Beach Bathers Pavilion（St Kilda 沙灘咖啡早午餐）',
      zone: 'St Kilda & Albert Park', distCBD: 4.4, distStay: 4.1, lat: -37.8582, lng: 144.9705,
      dates: '每日白天至夕陽時段', price: 'A$16–34', budget: 'cafe', xmasOpen: false,
      transport: '330A Beaconsfield Parade, St Kilda West（Bay Trail 單車道旁）',
      desc: '直接把桌椅擺在沙灘上的超 Chill 海濱咖啡館！騎單車經過 St Kilda West 時停下來喝杯咖啡、吃早午餐或傍晚小酌，腳踩白沙吹海風超度假。',
      tags: ['咖啡烘焙', '沙灘座位', '單車中途站'],
      suggestedDay: '12/27'
    },

    // --- DOCKLANDS (濱海港區：景點、餐廳、咖啡廳) ---
    {
      id: 'si-docklands-walk', cat: 'sight', name: 'NewQuay & Victoria Harbour 濱海港區步道（Docklands）',
      zone: 'Docklands', distCBD: 2.3, distStay: 1.6, lat: -37.8152, lng: 144.9410,
      dates: '24 小時開放（Free Tram Zone 免費電車直達）', price: '免費',
      transport: 'Tram 35 / 70 / 86 免費搭至 NewQuay 或 Harbour Esplanade',
      desc: '墨爾本最摩登的遊艇港灣散步道！沿著水岸欣賞現代建築、公共藝術雕塑與開闊海港夕陽，全程在免費電車區內，離你第一晚飯店與南墨爾本住宿都很近。',
      tags: ['Docklands', '免費海港散步', 'Free Tram'],
      suggestedDay: '12/21'
    },
    {
      id: 'si-docklands-lib', cat: 'sight', name: 'Library at The Dock（Docklands 海景木造圖書館）',
      zone: 'Docklands', distCBD: 2.1, distStay: 0.9, lat: -37.8214, lng: 144.9437,
      dates: '每日白天開放（免費入內，12/25–26 休）', price: '免費',
      transport: '107 Victoria Harbour Promenade（Tram 11 / 48 直達，離你住宿僅 0.9km！）',
      desc: '獲獎無數的三層樓再生木造海景圖書館！大片落地窗直面 Victoria Harbour 遊艇碼頭，走累了免費進來吹冷氣、看海景放空超享受。',
      tags: ['Docklands', '海景建築', '離住宿超近'],
      suggestedDay: '12/28'
    },
    {
      id: 'si-district-docklands', cat: 'sight', name: 'The District Docklands（ArtVo 3D 美術館＆露天商場）',
      zone: 'Docklands', distCBD: 2.6, distStay: 1.8, lat: -37.8135, lng: 144.9375,
      dates: '每日 10:00–18:00（部分餐飲開至晚間，12/25 休）', price: '商場免費（ArtVo 約 A$30）',
      transport: '440 Docklands Dr（Tram 35 / 70 / 86 免費直達終點站）',
      desc: 'Docklands 最大的露天休閒商場！裡面有超好拍的 ArtVo 3D 錯覺藝術館、復古遊樂場 Archie Brothers，旁邊還有室內滑冰場 O’Brien Icehouse。',
      tags: ['Docklands', '室內雨備', 'Free Tram'],
      suggestedDay: '12/26'
    },
    {
      id: 'si-marvel', cat: 'sight', name: 'Harbour Esplanade & Marvel Stadium（港灣藝術＆巨蛋）',
      zone: 'Docklands', distCBD: 1.7, distStay: 1.5, lat: -37.8165, lng: 144.9475,
      dates: '24 小時開放外觀與步道', price: '免費散步',
      transport: 'Southern Cross 車站天橋步行 3 分鐘（近 Atlantis 飯店）',
      desc: '緊鄰南十字星車站的濱海大道！除了壯觀的 Marvel Stadium 巨蛋外觀，步道上還有著名超現實雕塑「樹上的牛 Cow Up a Tree」與大片港灣視野。',
      tags: ['Docklands', '公共藝術', '近南十字星'],
      suggestedDay: '12/21'
    },
    {
      id: 'di-saluministi', cat: 'dining', name: 'Saluministi（Docklands 傳奇義式帕尼尼＆咖啡）',
      zone: 'Docklands', distCBD: 1.9, distStay: 1.3, lat: -37.8184, lng: 144.9455,
      dates: '週一至週五 07:00–15:00（建議先查聖誕週營業日）', price: 'A$12–20', budget: 'cafe', xmasOpen: false,
      transport: '892 Bourke St, Docklands（Tram 11 / 48）',
      desc: 'Docklands 口碑第一的義式街頭美食咖啡館！必點現切脆皮烤乳豬帕尼尼（Porchetta Panino）、義式爆漿甜甜圈配香濃義式濃縮。',
      tags: ['Docklands', '咖啡烘焙', '≤A$20'],
      suggestedDay: '12/22'
    },
    {
      id: 'di-codeblack-dock', cat: 'dining', name: 'Code Black Coffee（南十字星／Docklands 精品烘豆）',
      zone: 'Docklands', distCBD: 1.2, distStay: 1.7, lat: -37.8173, lng: 144.9537,
      dates: '每日早晨至下午（12/25 休）', price: 'A$5–18', budget: 'cafe', xmasOpen: false,
      transport: '630 Little Collins St（Southern Cross 車站對面、Atlantis 飯店旁）',
      desc: '墨爾本指標性精品烘豆品牌 Code Black 的南十字星分店！就在 Savoy Hotel 樓下、Atlantis 飯店步行 3 分鐘，單品手沖與 Flat White 水準極高。',
      tags: ['Docklands', '咖啡烘焙', '≤A$20'],
      suggestedDay: '12/22'
    },
    {
      id: 'di-berth', cat: 'dining', name: 'Berth（Docklands NewQuay 全景海港餐廳）',
      zone: 'Docklands', distCBD: 2.3, distStay: 1.6, lat: -37.8147, lng: 144.9414,
      dates: '每日午餐／晚餐（建議預約窗邊位）', price: 'A$28–50', budget: 'mid', xmasOpen: false,
      transport: '45 NewQuay Promenade, Docklands（Free Tram Zone）',
      desc: 'NewQuay 水岸人氣景觀餐廳！挑高落地窗直眺遊艇碼頭與 CBD 天際線，主打地中海與現代澳式料理，海鮮燉飯與牛排份量實在。',
      tags: ['Docklands', 'A$20-50', '海港景觀'],
      suggestedDay: '12/21'
    },
    {
      id: 'di-cargo', cat: 'dining', name: 'Cargo（NewQuay 港畔啤酒花園＆窯烤披薩）',
      zone: 'Docklands', distCBD: 2.4, distStay: 1.6, lat: -37.8146, lng: 144.9403,
      dates: '每日午餐／晚餐', price: 'A$22–40', budget: 'mid', xmasOpen: false,
      transport: '55A NewQuay Promenade, Docklands（Berth 隔壁）',
      desc: '輕鬆熱鬧的水岸露天餐酒館！坐在港邊木棧露台吃現烤薄皮披薩、漢堡、炸花枝配冰涼啤酒，夏日傍晚吹海風非常愜意。',
      tags: ['Docklands', 'A$20-50', '水岸露天'],
      suggestedDay: '12/21'
    },
    {
      id: 'di-urbanalley', cat: 'dining', name: 'Urban Alley Brewery（Docklands 精釀啤酒餐廳）',
      zone: 'Docklands', distCBD: 2.6, distStay: 1.8, lat: -37.8133, lng: 144.9380,
      dates: '每日 12:00 至晚間', price: 'A$24–42', budget: 'mid', xmasOpen: false,
      transport: 'The District Docklands 內（Star Crescent）',
      desc: '墨爾本在地精釀啤酒廠直營的大型工業風餐廳，現拉多款自家精釀啤酒（有試飲組 Tasting Paddle）配美式肋排、炸雞與漢堡超爽快！',
      tags: ['Docklands', 'A$20-50', '精釀啤酒'],
      suggestedDay: '12/26'
    },

    // --- FAST FOOD & QUICK BITES ---
    {
      id: 'di-mcd-southmelb', cat: 'dining', name: "McDonald's South Melbourne（南墨爾本麥當勞）",
      zone: 'South Melbourne & Southbank', distCBD: 1.4, distStay: 1.5, lat: -37.82803, lng: 144.95750,
      gmapQuery: "McDonald's South Melbourne, Cnr City Rd & Clarendon St, South Melbourne VIC 3205",
      dates: '每日營業（通常 24H，12/25 亦多照常營業）', price: 'A$10–18', budget: 'budget', xmasOpen: true,
      transport: 'Cnr City Rd & Clarendon St, South Melbourne（住宿步行／電車都近）',
      desc: '離你南墨爾本／Port Melbourne 住宿最近的麥當勞（澳洲人暱稱 Macca’s）！半夜宵夜、快速早餐或 12/25 備案都超方便，推薦試試澳洲限定款漢堡與 McCafé。',
      tags: ['速食', '≤A$20', '12/25有開'],
      suggestedDay: '12/25'
    },
    {
      id: 'di-mcd-spencer', cat: 'dining', name: "McDonald's Southern Cross（南十字星旁麥當勞）",
      zone: 'CBD', distCBD: 1.2, distStay: 1.7, lat: -37.81810, lng: 144.95320,
      gmapQuery: "McDonald's, 620 Collins St, Melbourne VIC 3000",
      dates: '每日營業（近南十字星車站，12/25 亦多有開）', price: 'A$10–18', budget: 'budget', xmasOpen: true,
      transport: 'Shop G2, 620 Collins St（Southern Cross Station 旁，Atlantis 飯店步行 4 分鐘）',
      desc: '第一晚住 Atlantis Hotel 或搭 SkyBus 上下車時最順路的麥當勞，趕行程快速解決一餐的好夥伴。',
      tags: ['速食', '≤A$20', '近南十字星'],
      suggestedDay: '12/21'
    },
    {
      id: 'di-hj-cbd', cat: 'dining', name: "Hungry Jack's Elizabeth St（CBD 澳洲版漢堡王）",
      zone: 'CBD', distCBD: 0.2, distStay: 2.5, lat: -37.81770, lng: 144.96444,
      gmapQuery: "Hungry Jack's, 17-19 Elizabeth St, Melbourne VIC 3000",
      dates: '每日營業（通常 24H，12/25 多照常營業）', price: 'A$10–18', budget: 'budget', xmasOpen: true,
      transport: '17–19 Elizabeth St, CBD（Flinders St 車站步行 2 分鐘）',
      desc: '澳洲版漢堡王！就在 Flinders St 車站斜對面，火烤華堡（Whopper）配厚切洋蔥圈超經典，下載 Hungry Jack’s App 常有超便宜優惠券。',
      tags: ['速食', '≤A$20', '12/25有開'],
      suggestedDay: '12/21'
    },
    {
      id: 'di-gyg-cbd', cat: 'dining', name: 'Guzman y Gomez（GYG 澳洲超人氣墨西哥速食）',
      zone: 'CBD', distCBD: 0.8, distStay: 2.9, lat: -37.81117, lng: 144.96425,
      dates: '每日營業至深夜（12/25 休）', price: 'A$14–20', budget: 'budget', xmasOpen: false,
      transport: '289–299 Swanston St, CBD（近州立圖書館／Melbourne Central）',
      desc: '澳洲國民級墨西哥速食連鎖！現做雞肉／牛肉捲餅（Burrito）、塔可與玉米片份量超大又開胃，比傳統速食更清爽有飽足感。',
      tags: ['速食', '≤A$20', '澳洲必吃'],
      suggestedDay: '12/21'
    },
    {
      id: 'di-grilld-sm', cat: 'dining', name: "Grill'd South Melbourne（澳洲健康系手工漢堡）",
      zone: 'South Melbourne & Southbank', distCBD: 1.7, distStay: 1.7, lat: -37.83284, lng: 144.96021,
      dates: '每日午餐／晚餐（12/25 休）', price: 'A$16–24', budget: 'budget', xmasOpen: false,
      transport: '278 Clarendon St, South Melbourne（南墨爾本市場旁）',
      desc: '發跡於墨爾本的澳洲連鎖健康漢堡品牌！主打 100% 澳洲草飼牛肉與酥脆「櫛瓜薯條（Zucchini Chips）」，就在南墨爾本市場旁邊超順路。',
      tags: ['速食', '≤A$20', '澳洲品牌'],
      suggestedDay: '12/23'
    },
    {
      id: 'di-bettys-cbd', cat: 'dining', name: "Betty's Burgers（CBD 澳洲招牌手打漢堡）",
      zone: 'CBD', distCBD: 0.5, distStay: 2.5, lat: -37.81530, lng: 144.96310,
      dates: '每日 11:00–21:30（12/25 休）', price: 'A$15–24', budget: 'budget', xmasOpen: false,
      transport: '97 Elizabeth St, CBD（近 Block Arcade）',
      desc: '來自澳洲陽光海岸的人氣美式復古漢堡店（澳洲版 Shake Shack）！招牌 Betty’s Classic 多汁手打牛漢堡配脆皮洋蔥圈與手工奶昔超邪惡。',
      tags: ['速食', '≤A$20', '手打漢堡'],
      suggestedDay: '12/24'
    },
    {
      id: 'di-spout', cat: 'dining', name: 'Spout Cafe（Ripponlea Village 在地好評咖啡）',
      zone: 'St Kilda & Albert Park', distCBD: 7.0, distStay: 7.2, lat: -37.8768, lng: 144.9963,
      dates: '每日早午餐（12/25 休）', price: 'A$15–28', budget: 'mid', xmasOpen: false,
      transport: '48 Glen Eira Rd, Ripponlea（Ripponlea 火車站旁，距里彭利莊園步行 5 分鐘）',
      desc: '位於 Ripponlea Village 主街的人氣在地咖啡館，以穩定好喝的精品咖啡、豐盛早午餐與溫馨社區氛圍聞名，逛里彭利莊園前後順路吃早餐或喝咖啡最剛好。',
      tags: ['咖啡早午餐', 'Ripponlea順路', '在地好評'],
      suggestedDay: '12/24'
    },
    {
      id: 'di-pantry', cat: 'dining', name: 'Pantry Brighton（Church St 質感早午餐咖啡）',
      zone: 'St Kilda & Albert Park', distCBD: 11.1, distStay: 10.6, lat: -37.9163, lng: 144.9912,
      dates: '每日營業（12/25 休）', price: 'A$20–35', budget: 'mid', xmasOpen: false,
      transport: '1 Church St, Brighton（Middle Brighton 車站旁，距彩虹小屋步行約 10 分鐘）',
      desc: 'Church Street 上最具代表性的質感咖啡早午餐名店，空間明亮舒適、咖啡與烘焙餐點品質都很高，拍完 Brighton 彩虹小屋來這裡歇腳吃午餐超愜意。',
      tags: ['質感早午餐', 'Church St', '彩虹小屋順路'],
      suggestedDay: '12/24'
    },
    {
      id: 'di-glicks', cat: 'dining', name: "Glick's Cakes & Bagels（Carlisle St 經典手工貝果）",
      zone: 'St Kilda & Albert Park', distCBD: 6.3, distStay: 6.6, lat: -37.8693, lng: 144.9970,
      dates: '週日至週五營業（週六安息日休，12/25 休）', price: 'A$8–18', budget: 'budget', xmasOpen: false,
      transport: '330 Carlisle St, Balaclava（Balaclava 火車站步行 5 分鐘，Ripponlea 往北 1 站）',
      desc: '墨爾本 Balaclava 區最具代表性的傳統猶太烘焙坊！現烤手工貝果外酥內 Q，搭配煙燻鮭魚與奶油乳酪超經典，也能外帶去莊園或公園野餐。',
      tags: ['手工貝果', '≤A$20', 'Carlisle St'],
      suggestedDay: '12/24'
    }
  ],
  DAYS: [
    {
      date: '12/21', weekday: '週一', title: '城市藝術開場 × 聖誕點燈初探',
      stay: '入住 Atlantis Hotel (Southern Cross)',
      alert: 'Fed Square 聖誕樹 12/25 結束，這幾天晚上優先逛燈飾！',
      alertColor: '#3E7B6E',
      docPlans: [
        { time: '上午', text: 'NGV Triennial 2026（免費當代藝術三年展，建議 2–4 小時）' },
        { time: '下午', text: 'ACMI《Lifelike: Puppets, Movies & Magic》特展（Fed Square）' },
        { time: '晚上', text: 'CBD 聖誕燈飾散步 & Federation Square 17.5m 聖誕樹' }
      ],
      recs: [
        { id: 'si-flinders', note: 'CBD 第一站地標，對面就是聖保羅座堂與聯邦廣場' },
        { id: 'si-degraves', note: '熟悉 CBD 巷弄文化，順走 Hosier Lane 塗鴉街與皇家／布洛克拱廊' },
        { id: 'ev-fedsq', note: '12/25 後撤展，第一晚就先打卡 17.5m 巨型聖誕樹夜間點燈' },
        { id: 'di-shandong', note: 'CBD 巷弄人氣水餃，第一晚輕鬆解決晚餐' },
        { id: 'si-coles-southerncross', note: 'Atlantis 飯店旁超市，入住先採買部分食材與飲水' }
      ]
    },
    {
      date: '12/22', weekday: '週二', title: '換宿南墨爾本 × Carlton 博物館 × Fitzroy 文青',
      stay: '退房 Atlantis ➔ 入住 Montague St Airbnb（哈士奇小屋 🐶）',
      alert: '今天換宿！可先寄放行李或搭 Tram 109 輕鬆移動',
      alertColor: '#3E7B6E',
      docPlans: [
        { time: '白天', text: 'Melbourne Museum《Barbie: The Exhibition》（室內避暑首選）' },
        { time: '19:00', text: '《My Fair Lady》經典音樂劇（Arts Centre Melbourne，約 3 小時）' }
      ],
      recs: [
        { id: 'si-crown', note: '8 Whiteman St, Southbank｜離新住宿與晚上 Arts Centre 音樂劇都很順路，換宿空檔或晚餐前後逛逛吹冷氣剛剛好' },
        { id: 'di-stali', note: '南墨爾本必朝聖的傳奇精品咖啡，先熟悉住家周邊' },
        { id: 'si-coles-normanby', note: '入住 Airbnb 先採買飲水、水果與早餐食材（步行約 6–7 分鐘）' },
        { id: 'si-southmelbbeach', note: '南墨爾本海灘騎腳踏車吹海風，熟悉海岸線生活圈' },
        { id: 'si-docklands-walk', note: '散步吹海風、避開 CBD 擠人潮' },
        { id: 'di-saluministi', note: 'Docklands 傳奇義式帕尼尼＆咖啡' }
      ]
    },
    {
      date: '12/23', weekday: '週三', title: '亞拉河遊船 × 女王市場彈性漫遊',
      stay: 'Montague St Airbnb',
      alert: '🚢 10:00 亞拉河遊船從 Southbank Promenade 2 號泊位售票亭出發（建議提前 15 分鐘抵達）；女王市場白天視狀況彈性逛即可',
      alertColor: '#3E7B6E',
      docPlans: [
        { time: '10:00', text: '亞拉河遊船（確定行程｜從 Southbank Promenade 2 號泊位售票亭出發）' },
        { time: '白天（彈性）', text: 'Queen Victoria Market 維多利亞女王市場（白天逛熟食與伴手禮，視狀況安排）' }
      ],
      recs: [
        { id: 'si-yarracruise', note: '直接標記集合點，方便查地圖導航' },
        { id: 'si-southbank', note: '下船順著河岸散步，串連王子橋拍照超順路' },
        { id: 'si-royalarcade', note: '逛 CBD 核心街區：皇家拱廊、布洛克拱廊、Bourke St 商場一路順逛' },
        { id: 'ev-crownshow', note: '21:00–23:00 免費噴泉雷射秀，離住宿超近' }
      ]
    },
    {
      date: '12/24', weekday: '週四', title: '🎄 Christmas Eve 平安夜氛圍最高峰',
      stay: 'Montague St Airbnb',
      alert: 'Birrarung Marr 聖誕嘉年華今天最後一天！南墨爾本市場 6:00 加開',
      alertColor: '#C4842D',
      docPlans: [
        { time: '上午', text: 'The Wind in the Willows 戶外劇（Royal Botanic Gardens）' },
        { time: '下午', text: 'CBD / Southbank / Federation Square 聖誕裝置散步' },
        { time: '晚上', text: 'Carols by Candlelight 平安夜正式演出（Sidney Myer Music Bowl）' }
      ],
      recs: [
        { id: 'si-botanic', note: '上午看戶外劇順逛湖畔與溫室' },
        { id: 'si-shrine', note: '從植物園步行即達，免費觀景台俯瞰 CBD 軸線' },
        { id: 'ev-carnival', note: '今天最後一天，下午逛完順接晚上燭光音樂會' },
        { id: 'si-statelib', note: '下午若太熱進 CBD 吹冷氣＋拍絕美八角穹頂' },
        { id: 'si-smm', note: '12/24 平安夜 6:00 加開！回南墨爾本吃 Dim Sim、Borek 捲餅與 Padre 咖啡，順便準備聖誕節要吃的食物' }
      ]
    },
    {
      date: '12/25', weekday: '週五', title: '🎅 Christmas Day 慢步調聖誕日（限制營業日）',
      stay: 'Montague St Airbnb',
      alert: '🚨 商店與多數餐廳公休！務必提前預訂聖誕餐，切勿安排購物',
      alertColor: '#B84A58',
      docPlans: [
        { time: '白天', text: 'Melbourne Zoo / SEA LIFE 水族館 / Melbourne Skydeck / 雅拉河畔散步' },
        { time: '餐飲', text: '事先預訂好的 Christmas Day 聖誕大餐' }
      ],
      recs: [
        { id: 'si-zoo', note: '聖誕節照常營業，白天最穩定的大型景點' },
        { id: 'si-skydeck', note: '離住宿近、室內吹冷氣看墨爾本全景' },
        { id: 'di-chinatown', note: '🎄 12/25 有開：免訂位的彈性熱食備案' }
      ]
    },
    {
      date: '12/26', weekday: '週六', title: '🏏 Boxing Day 瘋狂折扣血拼 × 板球國慶日',
      stay: 'Montague St Airbnb',
      alert: '💡 血拼指南：清晨 5–6 點出發、穿好套試衣物；DFO South Wharf 走路 10 分鐘就到！',
      alertColor: '#C4842D',
      docPlans: [
        { time: '清晨', text: 'DFO South Wharf Outlet / Chadstone / DFO Moorabbin 搶折扣' },
        { time: '10:30', text: 'MCG Boxing Day Test Day 1（Australia vs New Zealand）' }
      ],
      recs: [
        { id: 'si-dfo', note: '走路就到，清晨搶 Boxing Day 折扣最省力' },
        // TBD: 保留 Boxing Day 下午彈性空檔
        { id: 'di-mamak', note: '晚上進市區吃馬來西亞印度煎餅，順逛 CBD 商場折扣' }
      ]
    },
    {
      date: '12/27', weekday: '週日', title: '🚴 St Kilda 海岸單車企鵝日 × 舞台表演',
      stay: 'Montague St Airbnb',
      alert: '傍晚日落約 20:45 在 St Kilda Pier 可免費看野生小藍企鵝歸巢！',
      alertColor: '#3E7B6E',
      docPlans: [
        { time: '白天', text: 'MCG Test Day 2 或 執行你的 St Kilda 海岸線單車行程' },
        { time: '下午/晚', text: '《The Nutcracker 胡桃鉗》(Regent Theatre) 或《My Fair Lady》' }
      ],
      recs: [
        { id: 'si-espmarket', note: '週日限定海濱手作藝術市集，搭配 St Kilda 逛逛最對味' },
        { id: 'ev-ripponlea', note: 'St Kilda 鄰近的百年英式莊園與花園' },
        { id: 'si-stkilda', note: '黃昏免費看野生小企鵝歸巢＋Point Ormond 夕陽' },
        { id: 'di-espy', note: 'St Kilda 百年海景酒吧餐廳，看企鵝前吃晚餐超有氣氛' }
      ]
    },
    {
      date: '12/28', weekday: '週一', title: '🌳 國定假日（補假）× 海風放空慢遊',
      stay: 'Montague St Airbnb',
      alert: '今天是 Boxing Day 補假（Public Holiday），部分小店可能加收 15% 附加費',
      alertColor: '#C4842D',
      docPlans: [
        { time: '全日', text: '彈性慢遊：Port Melbourne 海灘／Princes Pier 夕陽／南區咖啡散步' }
      ],
      recs: [
        { id: 'si-portmelb', note: '離家最近的海灘，悠閒吹海風散步' },
        { id: 'si-princespier', note: '百年舊木樁夕陽，人少好拍的海岸秘境' },
        { id: 'si-brighton', note: '想走遠一點拍墨爾本最經典彩色小屋' },
        { id: 'di-ciaocielo', note: 'Port Melbourne 百年藍石義式餐廳，海邊散步完走回住處順吃' }
      ]
    },
    {
      date: '12/29', weekday: '週二', title: '⛵ 墨爾本壓軸日：海港渡輪 OR 亞拉河文創單車',
      stay: 'Montague St Airbnb（最後一晚，準備 12/30 飛雪梨！）',
      alert: '✨ 你的 Google Doc 原本未排這天！精選 2 條跳出 CBD 的 10km 壓軸玩法',
      alertColor: '#3E7B6E',
      docPlans: [
        { time: '全日', text: '（原文件尚未安排 — 建議從右側 2 條跳出 CBD 路線擇一，傍晚打包行李）' }
      ],
      recs: [
        { id: 'si-fitzroy', note: '把最後一天留給墨爾本最有特色的街區' },
        { id: 'di-lune', note: '墨爾本必吃世界級可頌，順喝周邊精品咖啡' },
        { id: 'si-comohouse', note: '喜歡歷史莊園與花園散步的優雅替代路線' },
        { id: 'si-williamstown', note: '想看海的話可搭亞拉河渡輪去小鎮半日遊，傍晚回住宿打包準備飛雪梨' },
        { id: 'si-carlton', note: '白天去 Melbourne Museum 看展順逛皇家展覽館與周邊' },
        { id: 'di-chirico', note: 'Carlton 必吃爆漿甜甜圈＋Market Lane 咖啡' }
      ]
    }
  ],
  DEFAULT_CHECKLIST: [
    { id: 'chk-esim', text: '預訂 Optus 14 天 eSIM（可通話約 $744 / 純網卡 $894，Doc 標註尚未預定！）', urgent: true },
    { id: 'chk-xmas', text: '立刻預約 12/25 聖誕節餐廳（Left Bank / Yassas / Ludlow，越晚越難訂）', urgent: true },
    { id: 'chk-tickets', text: '確認票券：Carols by Candlelight、My Fair Lady、Boxing Day Test、Moonlight Cinema', urgent: true },
    { id: 'chk-ptv', text: '下載 Public Transport Victoria (PTV) App，確認信用卡支援感應 Tap-and-Go', urgent: false },
    { id: 'chk-foodapp', text: '下載 EatClub & First Table App（墨爾本餐廳 20–50% 折扣神器）', urgent: false },
    { id: 'chk-bike', text: '註冊 Lime App（考慮 LimePrime $113）或預約 Blue Tongue Bikes 單車', urgent: false },
    { id: 'chk-boxing', text: '準備 Boxing Day 血拼穿搭（好套試衣物、大購物袋、水壺）', urgent: false },
    { id: 'chk-syd', text: '12/29 晚上確認 12/30 JetStar JQ520 飛雪梨托運與 SkyBus 回機場時間', urgent: false }
  ],
  DEFAULT_PLAN_VERSION: '2026-12-26-v2',
  DEFAULT_PLAN: {
    '12/21': [
      { type: 'place', id: 'si-parliament', time: '晚上' },
      { type: 'place', id: 'si-statelib', time: '下午' },
      { type: 'place', id: 'si-flinders', time: '上午' },
      { type: 'place', id: 'di-mcd-spencer', time: '中午晚上' },
      { type: 'place', id: 'si-coles-southerncross', time: '下午' }
    ],
    '12/22': [
      { type: 'place', id: 'ev-fedsq', time: '早上' },
      { type: 'place', id: 'si-flinders', time: '早上' },
      { type: 'place', id: 'si-coles-southerncross', time: '中午' },
      { type: 'place', id: 'di-dukes', time: '早上' },
      { type: 'place', id: 'si-crown', time: '下午' },
      { type: 'place', id: 'si-stpauls', time: '早上' },
      { type: 'place', id: 'si-manchester', time: '早上' },
      { type: 'place', id: 'si-townhall', time: '' }
    ],
    '12/23': [
      { type: 'place', id: 'si-yarracruise', time: '早上' },
      { type: 'place', id: 'si-southbank', time: '早上' },
      { type: 'place', id: 'si-princesbridge', time: '早上' },
      { type: 'place', id: 'di-dukes', time: '中午' },
      { type: 'place', id: 'si-smm', time: '下午' },
      { type: 'place', id: 'si-coles-normanby', time: '下午' },
      { type: 'place', id: 'ev-crownshow', time: '晚上' }
    ],
    '12/24': [
      { type: 'place', id: 'di-stali', time: '早上' },
      { type: 'place', id: 'si-botanic', time: '中午' },
      { type: 'place', id: 'si-shrine', time: '中午' },
      { type: 'place', id: 'si-coles-normanby', time: '下午' },
      { type: 'place', id: 'ev-fedsq', time: '晚上' },
      { type: 'place', id: 'ev-carnival', time: '晚上' },
      { type: 'place', id: 'si-townhall', time: '晚上' }
    ],
    '12/25': [
      { type: 'place', id: 'si-albertpark', time: '早上' },
      { type: 'place', id: 'si-brighton', time: '中午' },
      { type: 'place', id: 'si-docklands-walk', time: '下午' }
    ],
    '12/26': [
      { type: 'place', id: 'di-sandbar', time: '早上' },
      { type: 'place', id: 'si-abbotsford', time: '中午' },
      { type: 'place', id: 'si-yarracruise', time: '下午' },
      { type: 'place', id: 'si-skydeck', time: '下午' }
    ],
    '12/27': [
      { type: 'place', id: 'si-espmarket', time: '' },
      { type: 'place', id: 'di-westbeach', time: '' },
      { type: 'place', id: 'si-portmelb', time: '' },
      { type: 'place', id: 'si-comohouse', time: '' },
      { type: 'place', id: 'si-carlton', time: '' },
      { type: 'place', id: 'si-edinburgh', time: '' },
      { type: 'place', id: 'si-fitzroy', time: '' }
    ],
    '12/28': [
      { type: 'place', id: 'si-portmelb', time: '' },
      { type: 'place', id: 'si-southmelbbeach', time: '' },
      { type: 'place', id: 'si-middlepark', time: '' },
      { type: 'place', id: 'si-stkilda', time: '' }
    ]
  }
};
