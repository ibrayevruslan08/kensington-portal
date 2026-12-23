/* Kensington Cyprus · agent portal data. Units come from the developer's price lists (build/make_units.py → build_data.py); texts are edited here. */
window.CC = {
  updated: '__UPDATED__',
  /* Google Apps Script web-app URL (see backend/SETUP.md). */
  api: '',
  company: {
    name: 'Kensington Cyprus',
    tag: 'Застройщик Северного Кипра · K-Islands, Thalassa, Karpasia Elit, K Villas',
    phones: [],
    emails: [],
    address: 'Северный Кипр',
    site: 'https://www.kensingtoncyprus.com',
    drive: 'https://drive.google.com/drive/folders/1i8Nk9hJa-LOT5Ljmv5CgI2DCmjGT_NrL'
  },

  /* Payment presets. Sources: K-Islands unit sheets and price list (Oct 2026), Thalassa price list (Dec 2026), Karpasia Elit presentation.
     The K Villas price list shows no plan. */
  plans: [
    {id:'ki', n:'50% + 24 месяца', t:'Бронь £5 000 (на 1 месяц) · 50% за вычетом брони при подписании договора · 50% беспроцентно 24 месяца · при сдаче 5% НДС, подключения и обслуживание',
     p:{dep:5000, down:50, downN:1, downIn:1, n:24, every:1, keys:0, after:0}},
    {id:'th', n:'60% + 12 месяцев', t:'60% первый взнос · 40% равными платежами 12 месяцев',
     p:{dep:0, down:60, downN:1, downIn:0, n:12, every:1, keys:0, after:0}},
    {id:'ka', n:'60% + 18 месяцев', t:'Депозит £5 000 · 60% первый взнос · 40% беспроцентно 18 месяцев',
     p:{dep:5000, down:60, downN:1, downIn:1, n:18, every:1, keys:0, after:0}},
    {id:'cash', n:'100% оплата', t:'Депозит £5 000, остаток в течение 4 недель',
     p:{dep:5000, down:100, downIn:1, n:0, every:1, keys:0, after:0}},
    {id:'own', n:'Своя рассрочка', t:'Любой первый взнос, срок и периодичность — после согласования с застройщиком',
     p:{dep:5000, down:50, downIn:1, n:18, every:1, keys:0, after:0}}
  ],

  /* Costs on top of the price (Northern Cyprus purchase costs; K-Islands connection and maintenance deposit from its owner-costs sheet; the deposit is £2 000, corrected by the portal owner on 23.12.2026). */
  extras: [
    {id:'vat', n:'НДС (VAT)', pct:5, when:'до передачи ключей'},
    {id:'stamp', n:'Гербовый сбор (stamp duty)', pct:0.5, when:'в течение 21 дня после подписания договора'},
    {id:'title', n:'Переоформление титула (title deed)', pct:4, pct2:5.5, until:'05.01.2027', when:'при переоформлении титула, по ставке на эту дату'},
    {id:'conn', n:'Подключение электричества, воды и связи', gbp:3900, when:'при сдаче объекта', only:['ki']},
    {id:'mdep', n:'Депозит на обслуживание', gbp:2000, when:'при сдаче объекта', only:['ki']},
    {id:'lawyer', n:'Юрист', gbp:2000, when:'до подписания договора'}
  ],

  projects: [
  {
    id:'ki', name:'K-Islands Luxury Resort', sub:'Тропический курорт у моря', place:'Татлысу', short:'K-Islands',
    status:'Строится', keys:'', priceDate:'15.10.2026', plans:['ki', 'cash', 'own'],
    hero:'villa', logo:'kis',
    lead:'Курортный посёлок на первой линии в Татлысу: студии, апартаменты, пентхаусы и таунхаусы с бассейнами и джакузи, островные виллы у лагун.',
    about:[
      'Концепция K-Islands вдохновлена жизнью на тропическом острове. Курортный посёлок на главной дороге Татлысу с панорамными видами на горы и море.',
      'Три «острова», каждый со своими блоками: студии и апартаменты Garden Residence с садом, студии-пентхаусы и пентхаусы 1+1 со своим бассейном на крыше, таунхаусы 1+1 с джакузи и островные виллы с частными бассейнами у лагун.',
      'План оплаты: бронь £5 000, 50% при подписании договора, 50% беспроцентно 24 месяца. При сдаче: 5% НДС, подключения £3 900 и депозит на обслуживание £2 000.',
      'Обслуживание: студия или 1+1 на цокольном этаже £90 в месяц, юнит с бассейном или выходом к лагуне £180, пентхаус без бассейна £130, островная вилла £200 в месяц.'
    ],
    facts:[['Первая линия','песчаная бухта и пляж'],['3 острова','студии, таунхаусы и виллы'],['50% + 24 мес.','остаток без процентов'],['от £155 000','студия']],
    amen:['Бассейны-лагуны и зоны релаксации','Крытый подогреваемый бассейн с солёной водой','Водные виды спорта','Бистро и бар у бассейна','SPA и велнес-центр','Сауна и паровая комната','Фитнес-центр','Платформа для йоги и медитации','K-ISLANDS клуб с лаунж-зонами','Конференц-зал и бизнес-центр','Детский клуб и площадки','Тропический ландшафтный дизайн','Велосипедные дорожки'],
    inv:[['Курорт под аренду','лагуны, SPA и клуб — то, что ищут арендаторы'],['Свой бассейн','у пентхаусов, таунхаусов и вилл'],['Рассрочка 24 месяца','50% сейчас, 50% без процентов'],['Шоу-хаус','студия A08 с мебелью, можно показать клиенту']],
    dist:[['Гольф-клуб Korineum, Эсентепе','15 мин'],['Кирения','40 мин'],['Фамагуста','40 мин'],['Никосия','45 мин'],['Аэропорт Эрджан','45 мин'],['Аэропорт Ларнака','75 мин']],
    gallery:['villa','beach','pool','topdown','beachfront','terrace','spa','corner-th','villa-int','aerial','beachclub','palms'],
    masterplan:'topdown', masterplan2:'aerial', mapNote:'Вид сверху на курорт. Расположение каждого юнита — на его листе в разделе «Планировки».',
    folder:'https://drive.google.com/drive/folders/1nyyvchWtii4nngoZpO3dGhn1c0as9XJi',
    docs:[['Каталог (RU)','https://drive.google.com/file/d/1bM4Au3Y55VdhCJc3kJjxnu7ZaybgSXsB/view'],['Каталог (EN)','https://drive.google.com/file/d/1DjAYW6bvSNlmE3HW26zQb5y667Jxmio9/view'],['Прайс-лист','https://drive.google.com/file/d/1M14AiS59R2XhfIAFl5TO3akcaxQljiYO/view'],['Расходы владельца','https://drive.google.com/file/d/1lmB-hwPODOKD0r-10NbxJgYioBG9CuSc/view'],['Стандарты строительства','https://drive.google.com/file/d/12FzmnwMmwg36XNuda2M5Bq0eaR4gppsN/view'],['Планы блоков и этажей','https://drive.google.com/drive/folders/1iXFsNluv88cMx8pM3V1u3fGgNqzn336D'],['Рендеры','https://drive.google.com/drive/folders/1UQCpaSZ2HFP-WS1QranTsxDExbsz8NZG'],['Видео','https://drive.google.com/drive/folders/15fqcwRUdO30AstnYwFalAKWcd_C9LaGg'],['Ход строительства','https://drive.google.com/drive/folders/1C-JdnVJqNnmDqWKbcS168YtIEhEEgaNK'],['Шоурумы и 3D-туры','https://drive.google.com/drive/folders/17Dna6ZIey2IVVmbM5FcFHfblgcunwSeJ']],
    types:[
      {id:'st', name:'Студия', cat:'Студии Garden Residence и студии-пентхаусы', blocks:'Острова 1–3',
       desc:'Студии 37–43 м² внутри: на цокольном этаже с террасой и садом (Garden Residence) или на первом этаже с террасой на крыше и бассейном (студия-пентхаус).',
       feat:['37–43 м² внутри','Терраса 6–16 м²','Терраса на крыше до 49 м² у пентхаусов','Тёплый пол в ванной, умный замок, VRF-кондиционирование'],
       ext:['studio','studio2','terrace','beach'], int:['villa-int'], plans:[]},
      {id:'ap', name:'Апартаменты', cat:'Апартаменты Garden Residence с садом', blocks:'Блоки G и L',
       desc:'Апартаменты 1+1 (56,5 м²) и 2+1 (71 м²) на цокольном этаже с террасой 16 м² и выходом в сад.',
       feat:['56,5–71 м² внутри','Терраса 16 м²','Сад','Рядом лагуны и пляж'],
       ext:['apt','pool','palms'], int:['villa-int'], plans:[]},
      {id:'ph', name:'Пентхаус 1+1', cat:'Пентхаусы со своим бассейном на крыше', blocks:'Блоки C и G',
       desc:'Пентхаус 1+1 на первом этаже: 57 м² внутри, терраса 8 м², терраса на крыше 55 м² и свой бассейн 9 м². Всего 129 м².',
       feat:['129 м² общая','Терраса на крыше 55 м²','Свой бассейн','Вид на море'],
       ext:['penthouse','terrace','topdown'], int:['villa-int'], plans:[]},
      {id:'th', name:'Таунхаус 1+1', cat:'Таунхаусы с джакузи или бассейном на крыше', blocks:'Блоки C, J, K, L',
       desc:'Двухуровневый таунхаус 1+1: 62–66 м² внутри, терраса 8 м² и терраса на крыше 39–47 м² с джакузи или бассейном.',
       feat:['117–124 м² общая','Терраса на крыше до 47 м²','Джакузи или бассейн','Угловые варианты'],
       ext:['townhouse','corner-th','th-int'], int:['th-int'], plans:[]},
      {id:'vi', name:'Островная вилла 1+1', cat:'Виллы с частным бассейном у лагуны', blocks:'Виллы I и M',
       desc:'Одноэтажная вилла 1+1 у лагуны: 71–73 м² внутри, терраса 12–16 м² и частный бассейн 25 м².',
       feat:['85–87 м² общая','Частный бассейн 25 м²','Выход к лагуне','Тропический сад'],
       ext:['villa','beachfront','beach'], int:['villa-int'], plans:[]}
    ],
    units:__KI__
  },
  {
    id:'th', name:'Thalassa Beach Resort & Spa', sub:'Апартаменты на своём пляже', place:'Бафра', short:'Thalassa',
    status:'Готово к заселению', keys:'', priceDate:'01.12.2026', plans:['th', 'cash', 'own'], resale:true,
    hero:'th-hero', logo:'',
    lead:'Готовый курортный комплекс прямо на частном песчаном пляже Бафры: студии, апартаменты 1+1, 2+1 и 3+1, пентхаусы с террасами на крыше. Вид на море из всех апартаментов.',
    about:[
      'Резидентский курортный комплекс на средиземноморском побережье в регионе VIP-туризма Бафра. Комплекс стоит прямо на частном песчаном пляже, а не в сотнях метров от моря.',
      'Архитектура Гюрола Барончелли даёт вид на море из всех апартаментов. Аренду и обслуживание ведёт Tavor Management. Рядом пятизвёздочные отели Kaya Artemis, Noah’s Ark, Limak Cyprus Deluxe и Concorde, по соседству строятся гольф-клуб и пристань для яхт.',
      'Обслуживание: студия £135 в месяц, 1 спальня £160, 2 спальни £175, 3 спальни £190, пентхаус 2 спальни £210, пентхаус 3 спальни £235, 3 спальни с бассейном £290–330 в месяц.'
    ],
    facts:[['Первая линия','частный песчаный пляж'],['Готово','можно заселяться'],['60% + 12 мес.','план оплаты'],['от £62 000','студия']],
    amen:['Собственный песчаный пляж и пирс','Центр водных видов спорта','Большой бассейн-инфинити','Крытый бассейн с подогревом','Аквапарк и детский бассейн','SPA-комплекс с турецким хамамом','Фитнес-центр','Теннисный корт','Мини-гольф','Охраняемый въезд, охрана 24/7','Консьерж-сервис 24/7','Ресторан, кафе у бассейна, бар на пирсе','Минимаркет','Отдел аренды Tavor Management'],
    inv:[['На пляже','единственный резидентский комплекс на побережье Бафры'],['Готово','аренда с первого месяца'],['Вход от £62 000','студия с видом на море']],
    gallery:['th-hero','th-beach','th-bay','th-pool','th-aqua','th-spa','th-pool2','th-tennis','th-garden','th-block','th-aerial','th-balcony'],
    masterplan:'th-aerial', mapNote:'Комплекс на побережье Бафры.',
    folder:'https://drive.google.com/drive/folders/1y19e485Kcz1Nn-kw_pB5icomHuf8eio4',
    docs:[['Каталог (RU)','https://drive.google.com/file/d/1IlYkuu6TYnh2rfj8JiYzSWl2LNCRZaFD/view'],['Каталог (EN)','https://drive.google.com/file/d/1Ebnvm-SUIfqaql5loFw-YBbNhRYCK4Ia/view'],['Прайс-лист, декабрь 2026','https://drive.google.com/file/d/1LCF3HpXL-VT8iuFh_z35BoJLKXdwYJaC/view'],['Обслуживание','https://drive.google.com/file/d/1_g1YLj9djUbAK6rteNdReGc70diLggfz/view'],['Фото и дрон','https://drive.google.com/drive/folders/1y19e485Kcz1Nn-kw_pB5icomHuf8eio4'],['Фото юнитов','https://drive.google.com/drive/folders/1TfDU2sgb3dduMZRewFtC3L1mh6ufgJh8']],
    types:[
      {id:'st', name:'Студия', cat:'Студии с видом на море', blocks:'Блоки 6 и 14',
       desc:'Готовая студия 32 м² внутри с балконом 6–7 м² и видом на море.',
       feat:['38–39 м² общая','Балкон 6–7 м²','Вид на море','Готово к заселению'],
       ext:['th-block','th-balcony','th-beach'], int:['th-int'], plans:[]},
      {id:'a1', name:'Апартаменты 1+1', cat:'Апартаменты с одной спальней', blocks:'Блоки 2 и 10',
       desc:'Апартаменты 1+1 40–63 м² внутри с балконом или террасой. Варианты Smart с продуманной компактной планировкой.',
       feat:['44–82 м² общая','Балкон или терраса','Вид на море','Готово к заселению'],
       ext:['th-block','th-pool','th-bay'], int:['th-int'], plans:[]},
      {id:'a2', name:'Апартаменты 2+1', cat:'Апартаменты и пентхаусы с двумя спальнями', blocks:'Блоки 2, 4 и 10',
       desc:'Апартаменты 2+1 69 м² и пентхаусы 2+1 67–70 м² внутри с террасой на крыше 60–86 м², у пентхауса 10-304 — джакузи.',
       feat:['81–171 м² общая','Терраса на крыше до 86 м²','Вид на море'],
       ext:['th-pool2','th-block','th-aerial'], int:['th-int'], plans:[]},
      {id:'a3', name:'Апартаменты 3+1', cat:'Апартаменты и пентхаусы с тремя спальнями', blocks:'Блоки 1, 3, 4, 5, 11 и 19',
       desc:'Апартаменты 3+1 85–104 м² внутри: на первом этаже, на цокольном со своим бассейном и садом до 100 м² или пентхаусы с террасой на крыше до 100 м².',
       feat:['98–217 м² общая','Свой бассейн или терраса на крыше','Вид на море'],
       ext:['th-pool','th-garden','th-beach'], int:['th-int'], plans:[]}
    ],
    units:__TH__
  },
  {
    id:'ka', name:'Karpasia Elit', sub:'Бутик-резиденция у моря', place:'Эсентепе', short:'Karpasia Elit',
    status:'Готово к заселению', keys:'', priceDate:'по запросу', plans:['ka', 'cash', 'own'], resale:true,
    hero:'ka-hero', logo:'',
    lead:'Бутик-комплекс из 6 блоков и 24 апартаментов 2+1 на побережье Эсентепе, напротив гольф-клуба Korineum. Сдано с отделкой, встроенной кухней и шкафами.',
    about:[
      'Бутик-комплекс из 6 блоков и 24 апартаментов с двумя спальнями на побережье Эсентепе, напротив гольф-клуба Korineum.',
      'Апартаменты сданы с отделкой, встроенной кухней и шкафами; по желанию дизайн-пакет вплоть до текстиля. У комплекса бассейн и сады, рядом пляж, SPA, кафе и магазины. Есть управляющая компания с отделом аренды.',
      'В продаже два апартамента блока A. Цены в прайс-листе не указаны — уточняйте в отделе продаж.'
    ],
    facts:[['24 апартамента','6 блоков, все 2+1'],['Готово','с отделкой'],['5 минут','до гольфа Korineum'],['60% + 18 мес.','план оплаты']],
    amen:['Бассейн','Частный сад у апартаментов','Управляющая компания с отделом аренды','Открытая гостиная с кухней','Окна в пол с двойным остеклением','Встроенная кухня и шкафы','Дизайн-пакет по желанию','Супермаркет, SPA и фитнес рядом','Пляж-лагуна в 5 минутах пешком'],
    inv:[['Готово','можно заселяться и сдавать'],['Гольф рядом','Korineum в 5 минутах'],['Рассрочка 18 месяцев','40% без процентов']],
    dist:[['Гольф-клуб Korineum','5 мин'],['Черепаший пляж Алагади','10 мин'],['Кирения','25 мин'],['Аэропорт Эрджан','45 мин'],['Фамагуста','50 мин'],['Аэропорт Ларнака','75 мин']],
    gallery:['ka-hero','ka-pool','ka-garden','ka-aerial','ka-living','ka-lounge'],
    masterplan:'ka-aerial', mapNote:'Комплекс Karpasia Elit, Эсентепе.',
    folder:'https://drive.google.com/drive/folders/1V2r5ZZAB45OAecEoJQjmZc1MEZREQoHK',
    docs:[['Презентация (EN)','https://drive.google.com/file/d/1y0tUfSA8eZoQQb-ArnVDjv6uMb5sxilN/view'],['Планировки','https://drive.google.com/drive/folders/1dwaEdCuFGxJfOHotxaLxh2NqBMMKro4_'],['Фото комплекса','https://drive.google.com/drive/folders/1mfxIrZMH7oqgZK0hf1j_dq44NvrhGmQW']],
    types:[
      {id:'a2', name:'Апартаменты 2+1', cat:'Апартаменты с двумя спальнями', blocks:'Блок A',
       desc:'Апартаменты 2+1 63,4 м² внутри с отделкой, встроенной кухней и шкафами, у бассейна и садов комплекса.',
       feat:['63,4 м² внутри','Две спальни','С отделкой','Бассейн комплекса'],
       ext:['ka-hero','ka-pool','ka-garden'], int:['ka-living','ka-lounge'], real:['ka-pool','ka-garden','ka-living','ka-lounge'], realNote:'Готовый комплекс сегодня', plans:[['ka-plan','Планировка 2+1']]}
    ],
    units:__KA__
  },
  {
    id:'kv', name:'K Villas', sub:'Виллы с бассейном у пляжа', place:'Эсентепе', short:'K Villas',
    status:'Готовы к заселению', keys:'', priceDate:'14.10.2026', plans:['cash', 'own'], resale:true,
    hero:'vk-pool', logo:'', tour:'https://app.cloudpano.com/tours/uK1DYu-12',
    lead:'Частные виллы на побережье Эсентепе со своим бассейном, садом и видом на море и горы, в трёх минутах пешком от пляжа.',
    about:[
      'Частные виллы на побережье Эсентепе с собственным бассейном, садом и панорамными видами на море и горы.',
      'Villa K на 5 спален стоит на участке 950 м² и сдаётся полностью готовой, с дизайн-пакетом и техникой Bosch. Виллы 4C и 4D на 2 спальни с тремя ванными подойдут для жизни, отдыха или сдачи в аренду.',
      'В прайс-листе вилл план оплаты не указан — условия уточняйте в отделе продаж Kensington.'
    ],
    facts:[['3 минуты','пешком до пляжа'],['5 минут','до гольфа Korineum'],['Свой бассейн','и сад у каждой виллы'],['от £340 000','вилла 2+1']],
    amen:['Частный бассейн','Ландшафтный сад','Терраса для отдыха','Панорамные виды на море и горы','Открытая гостиная-столовая','Окна в пол','Встроенные шкафы, дизайн-пакет','SPA и фитнес-центр рядом','Кафе, рестораны и супермаркет','Пляж и гольф'],
    inv:[['Своя вилла у моря','3 минуты пешком до пляжа'],['Готово','можно заселяться и сдавать'],['3D-тур','Villa 4D можно показать онлайн']],
    dist:[['Пляж, пешком','3 мин'],['Гольф-клуб Korineum','5 мин'],['Черепаший пляж','10 мин'],['Кирения','25 мин'],['Аэропорт Эрджан','45 мин'],['Аэропорт Ларнака','75 мин']],
    gallery:['vk-pool','vk-terrace','vk-coast','vk-living','vk-dining','vk-bed','v4-pool','v4-drone','v4-living','v4-bed','v4-dining','v4-beach'],
    folder:'https://drive.google.com/drive/folders/15CXmF77l3g-D1GtyLG91jlIegP81QYJK',
    docs:[['Прайс-лист вилл','https://drive.google.com/file/d/1wA5IdhNfuI-Nlnu0oVqnz8dTF2_D03mY/view'],['Villa K · презентация','https://drive.google.com/file/d/1YG3jSy0f9N3-RWvlQ-GwIXYObBU0NqmX/view'],['Villa 4 · презентация','https://drive.google.com/file/d/1CuZd64hUM75nO7Wj34x_Pn2P6vj1RsiN/view'],['Villa 4D · тур 360°','https://app.cloudpano.com/tours/uK1DYu-12'],['Villa K · фото и видео','https://drive.google.com/drive/folders/17qjSR4_nUnNinZLpmNOypPSFjNR1niCV'],['Villa 4 · фото и видео','https://drive.google.com/drive/folders/1qH_oVkJpGmqUxGl1HxgQF1sxfIF3pVdh']],
    types:[
      {id:'vk', name:'Villa K', cat:'Вилла 5+1 на участке 950 м²', blocks:'Эсентепе',
       desc:'Вилла на 5 спален и 5 ванных: 294 м² внутри, террасы 158 м², бассейн 50 м², участок 950 м². Сдаётся полностью готовой, с дизайн-пакетом и техникой Bosch.',
       feat:['452 м² общая','5 спален, 5 ванных','Бассейн 50 м²','Участок 950 м²'],
       ext:['vk-pool','vk-terrace','vk-coast','vk-ext'], int:['vk-living','vk-dining','vk-bed'], real:['vk-pool','vk-terrace','vk-living','vk-dining','vk-bed'], realNote:'Готовая вилла сегодня', plans:[]},
      {id:'v4', name:'Вилла 2+1', cat:'Виллы 4C и 4D с бассейном', blocks:'Эсентепе',
       desc:'Вилла на 2 спальни и 3 ванные: 108 м² внутри, терраса 25–34 м², бассейн 30 м², участок 250 м².',
       feat:['142 м² общая','2 спальни, 3 ванные','Бассейн 30 м²','Участок 250 м²'],
       ext:['v4-pool','v4-drone','v4-beach'], int:['v4-living','v4-dining','v4-bed'], real:['v4-pool','v4-drone','v4-living','v4-bed'], realNote:'Готовая вилла сегодня', plans:[]}
    ],
    units:__KV__
  }
  ]
};
