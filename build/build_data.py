"""Builds data.js for the Kensington Cyprus agent portal from the price lists on the agents Drive (typed in from the PDFs of Dec 2026)."""
import json
UP = {"A08": "1WDiLTAloBx6cVYBEw_XiypSTS7ScPsp8", "A12": "1JEss6ZL8E_pYMbIbDj4nOMnlDkUq6Dit", "B01": "1N7eTaO40NjvJqBZLYZ-sSI1qqXj4e_BU", "B15": "1mEKVdzHqf_4u9Q1Llw8DSJVUT1LVSpqg", "C12": "1bJEihhpcuuII3wgQ9mAOkWXgAjWC0cwX", "C14": "1gzQ6gJjyA2TW3zwen_mHM9AO3PmFp5Pj", "F07": "1PWxUccMGv4_M09Z5_tjEmnFQHc9iWfal", "G02": "1vnpdDChG2czK9jwLlEvSjLR1ywfYbNOt", "G10": "1B9h-Lf1_ggsdK_88h1zr8bR_k1UKxw-R", "G11": "1UwZ4g7QQ46xPFkTdDZb3FAuSGj-b5YxU", "G15": "1IbBjAB35itokESS0qX1Gp868Oh0_HzKE", "H07": "1NHFFB0HueU0K6gXlYXjITKx50hOxLf8K", "I02": "1yGfBGRc22ss3-tgJoeoa1KoFmhP9vK1E", "J15": "19-isEN9_4a0QQjsp0imrgZJgLsU1fQQh", "J20": "119djuWGC78QeQJiOURz5wZ2YU7XB4F81", "J24": "1upKO2mpu8oZtqf-B5Q4L04bHm50DCK_4", "J25": "181GguZb0cupwuBrPH-CNGBNKbUhFLUhl", "K14": "1t541kgsAKcaNZtBlWHQne1kn7F8QZTXD", "K15": "1JwWgOQp4sPdnsQiJ4x6Qw47Xax99l_Iw", "K17": "1du4VWGpCQiZudaSb2ndeWY4ifIiTiJL4", "L05": "1Hj6gBIqY6eKHd_YC0amfosRy91q54xS5", "L14": "1KjU0icKovFsLG1xvDKb02qqGJpQObl-s", "L15": "1enFQypkiSx4WHeVsf--ZKctyafYW_XER", "M01": "1x672i4l-E0upgu_xCe7ibvaNB8jenRn-", "M03": "146AlvgIDrh6BvMYDV_8ZwarP0lA4maWj", "M04": "1LCP0kam7lNRd4ADXmDcHfVSrogc_geHc"}
TH = {"6-307b": "1M-NAlnBSbWmi-EVGqSez7p7tqfxWYScH", "14-204b": "1hayV-8WB4_pJhFgPgOk-2JKU-nj4NnPT", "2-g08a": "1brueSsBA9cffuzqnwnTjmlcQyQAFi3gn", "2-103b": "16DrvEH28KfeaxBtX6up055VTuG0IE8aF", "2-107a": "1DnSW9RgwjtBvT7iLpf0_P7CO4QLdzANF", "10-105a": "17vtkfXb1N_PhPaqLlBOjdIwaeFSdf-Z4", "10-106b": "1uqvzzJTCKBJ7WdhARvtDHuFfAuyCwUpM", "2-203": "1oYyGJ0C_8PChuGtBgFQG89HlDusQFI0C", "2-301": "1aghKePymWhMSoHfMc_ell3AEYSh8hnI8", "4-303": "1S0TX6StPSPBn5Mrl-wij-9A9JvSRIn_Y", "10-304": "1PnxQGnRRd6IMnKS5FixzGWDHileKveLk", "1-g02": "19Uj9wQgr_AUjbrYHXNsLY4o_uyIYyuBn", "1-303": "16ZVSwG1LbhbQUlVrxLbAd3KV2ryjkD36", "3-301": "1f7uk7WCsBiX-GZcclaNCb_wus-GfJ-Gq", "4-102": "1ZcQgwq2SzBZXkFmRYxLOHBb32nNqHzyw", "5-103": "1KdLAKilBteJU-3dyYcMJ-h6J8prPQM2H", "11-303": "1YXTu4NoZ_FBOsZ0Vy8ZfzbLpzA9S_vCJ", "19-303": "1qvR_yypAHCEPZ0VhTO2oJZSGEBEMbohp"}
THIMG = {"1-303", "10-105a", "10-304", "11-303", "14-204b", "19-303", "2-103b", "2-107a", "2-203", "2-301", "2-g08a", "3-301", "4-102", "6-307b"}
F = lambda i: 'https://drive.google.com/file/d/' + i + '/view'
D = lambda i: 'https://drive.google.com/drive/folders/' + i

# K-Islands: no, name, cat, island, block, floor, internal, terrace, roof, pool, total, price, img
KI = [
 ('A08', 'Студия Type B · Garden Residence (шоу-хаус с мебелью)', 'st', 'Остров 1', 'A', 'Цоколь', 41, 16, 0, 0, 57, 176000, 'studio'),
 ('A12', 'Студия-пентхаус Type B · общий бассейн', 'st', 'Остров 1', 'A', '1', 41, 8, 45, 24, 96, 223000, 'terrace'),
 ('B01', 'Угловая студия Type A', 'st', 'Остров 1', 'B', 'Цоколь', 41, 16, 0, 0, 57, 176000, 'studio2'),
 ('B15', 'Студия-пентхаус Type C с бассейном', 'st', 'Остров 1', 'B', '1', 43, 6, 49, 18, 116, 223000, 'terrace'),
 ('C12', 'Таунхаус с бассейном', '1', 'Остров 1', 'C', '1', 66, 8, 39, 11, 124, 290000, 'th-int'),
 ('C14', 'Пентхаус 1+1 с бассейном', '1', 'Остров 1', 'C', '1', 57, 8, 55, 9, 129, 290000, 'penthouse'),
 ('F07', 'Студия Type A · Garden Residence', 'st', 'Остров 2', 'F', 'Цоколь', 37, 8, 0, 0, 45, 155000, 'studio'),
 ('G02', 'Апартаменты 1+1 · Garden Residence', '1', 'Остров 2', 'G', 'Цоколь', 56.5, 16, 0, 0, 72.5, 205000, 'apt'),
 ('G10', 'Пентхаус 1+1 с бассейном', '1', 'Остров 2', 'G', '1', 57, 8, 55, 9, 129, 329000, 'penthouse'),
 ('G11', 'Пентхаус 1+1 с бассейном', '1', 'Остров 2', 'G', '1', 57, 8, 55, 9, 129, 265000, 'penthouse'),
 ('G15', 'Пентхаус 1+1 с бассейном', '1', 'Остров 2', 'G', '1', 57, 8, 55, 9, 129, 329000, 'penthouse'),
 ('H07', 'Студия Type C · Garden Residence', 'st', 'Остров 2', 'H', 'Цоколь', 37, 6, 0, 0, 43, 155000, 'studio2'),
 ('I02', 'Островная вилла 1+1 с бассейном', 'villa', 'Остров 2', 'Виллы I', 'Цоколь', 73, 12, 0, 25, 85, 320000, 'villa'),
 ('J15', 'Угловой таунхаус 1+1 с джакузи', '1', 'Остров 3', 'J', '1', 62, 8, 47, 0, 117, 265000, 'corner-th'),
 ('J20', 'Таунхаус 1+1 с джакузи', '1', 'Остров 3', 'J', '1', 62, 8, 47, 0, 117, 255000, 'th-int'),
 ('J24', 'Таунхаус 1+1 с джакузи', '1', 'Остров 3', 'J', '1', 62, 8, 47, 0, 117, 319000, 'th-int'),
 ('J25', 'Таунхаус 1+1 с джакузи', '1', 'Остров 3', 'J', '1', 62, 8, 47, 0, 117, 255000, 'th-int'),
 ('K14', 'Таунхаус 1+1 с джакузи', '1', 'Остров 3', 'K', '1', 62, 8, 47, 0, 117, 240000, 'th-int'),
 ('K15', 'Таунхаус 1+1 с джакузи', '1', 'Остров 3', 'K', '1', 62, 8, 47, 0, 117, 240000, 'th-int'),
 ('K17', 'Студия-пентхаус Type C', 'st', 'Остров 3', 'K', '1', 37, 6, 37, 0, 80, 210000, 'terrace'),
 ('L05', 'Апартаменты 2+1 · Garden Residence', '2', 'Остров 3', 'L', 'Цоколь', 71, 16, 0, 0, 87, 389000, 'apt'),
 ('L14', 'Таунхаус 1+1 с джакузи', '1', 'Остров 3', 'L', '1', 62, 8, 47, 0, 117, 240000, 'th-int'),
 ('L15', 'Таунхаус 1+1 с джакузи', '1', 'Остров 3', 'L', '1', 62, 8, 47, 0, 117, 305000, 'th-int'),
 ('M01', 'Островная вилла 1+1 с бассейном', 'villa', 'Остров 3', 'Виллы M', 'Цоколь', 71, 16, 0, 25, 87, 375000, 'villa'),
 ('M03', 'Островная вилла 1+1 с бассейном', 'villa', 'Остров 3', 'Виллы M', 'Цоколь', 71, 16, 0, 25, 87, 439000, 'villa'),
 ('M04', 'Островная вилла 1+1 с бассейном', 'villa', 'Остров 3', 'Виллы M', 'Цоколь', 71, 16, 0, 25, 87, 375000, 'villa'),
]
# Thalassa: no, name, cat, floor, gross, internal, patio, roof, price
THU = [
 ('6-307b', 'Студия', 'st', '2', 38.5, 32.3, 6.2, 0, 89000), ('14-204b', 'Студия', 'st', '2', 39.1, 32, 7.1, 0, 62000),
 ('2-g08a', 'Апартаменты 1+1 Smart', '1', 'Цоколь', 82, 63, 19, 0, 104000), ('2-103b', 'Апартаменты 1+1 Smart', '1', '1', 43.6, 40, 3.6, 0, 94000),
 ('2-107a', 'Апартаменты 1+1 Smart', '1', '1', 54.7, 48, 6.7, 0, 115000), ('10-105a', 'Апартаменты 1+1', '1', '1', 53.7, 47, 6.7, 0, 115000),
 ('10-106b', 'Апартаменты 1+1 Smart', '1', '1', 43.6, 40, 3.6, 0, 104000), ('2-203', 'Апартаменты 2+1', '2', '2', 81, 69, 12, 0, 146000),
 ('2-301', 'Пентхаус 2+1', '2', '3', 171.1, 70, 14.6, 86.5, 199000), ('4-303', 'Пентхаус 2+1', '2', '3', 171.1, 70, 14.6, 86.5, 199000),
 ('10-304', 'Пентхаус 2+1 с джакузи', '2', '3', 139, 67, 12, 60, 199000), ('1-g02', 'Апартаменты 3+1 с бассейном', '3', 'Цоколь', 198, 98, 100, 0, 262000),
 ('1-303', 'Пентхаус 3+1', '3', '3', 195.2, 86, 13.7, 95.5, 231000), ('3-301', 'Апартаменты 3+1 с террасой на крыше', '3', '3', 195.2, 86, 13.7, 95.5, 231000),
 ('4-102', 'Апартаменты 3+1', '3', '1', 98.3, 85, 13, 0, 157000), ('5-103', 'Апартаменты с бассейном (2+1 или 3+1)', '3', 'Цоколь', 198, 98, 100, 0, 262000),
 ('11-303', 'Пентхаус 3+1', '3', '3', 217, 102, 15, 100, 231000), ('19-303', 'Пентхаус 3+1', '3', '3', 215, 104, 17, 94, 209000),
]

def u(**k): return {x: y for x, y in k.items() if y not in (None, '', 0) or x in ('price',)}
projects = []
projects.append(dict(
  id='kislands', name='K-Islands Luxury Resort', short='K-Islands', place='Татлысу, Северный Кипр', tag='Тропический курорт на первой линии моря',
  logo='logo', hero='villa', thumb='beach', status='Строится · обновления стройки декабрь 2026',
  about='Концепция K-Islands вдохновлена жизнью на тропическом острове. Курортный посёлок на главной дороге Татлысу с панорамными видами на горы и море: студии, апартаменты, пентхаусы, таунхаусы и островные виллы с частными бассейнами у лагун. Три «острова», каждый со своими блоками.',
  facts=[['Первая линия', 'песчаная бухта и пляж'], ['3 острова', 'студии, таунхаусы и виллы'], ['50 / 50', '50% остатка на 24 мес. без %'], ['45 минут', 'до аэропорта Эрджан']],
  plan=dict(dep=50, months=24, fee=5000, text='£5 000 бронь (1 месяц) · 50% за вычетом брони при подписании договора · 50% беспроцентно на 24 месяца · при сдаче 5% НДС, подключения и обслуживание'),
  amenities=[
    dict(g='Вода и пляж', img='beach', l=['Бассейны-лагуны и зоны релаксации', 'Крытый подогреваемый бассейн с солёной водой', 'Водные виды спорта', 'Бистро и бар у бассейна']),
    dict(g='SPA и здоровье', img='spa', l=['SPA и велнес-центр', 'Сауна и паровая комната', 'Фитнес-центр', 'Платформа для йоги и медитации', 'Массажные комнаты', 'Витамин-бар']),
    dict(g='Клуб и бизнес', img='beachclub', l=['K-ISLANDS клуб с лаунж-зонами', 'Конференц-зал', 'Бизнес-центр', 'Бильярд', 'Настольный теннис']),
    dict(g='Семья и природа', img='aerial', l=['Детский клуб и площадки', 'Тропический ландшафтный дизайн', 'Сады трав и специй', 'Прогулочные зоны', 'Велосипедные дорожки'])],
  location=[['Гольф-клуб Korineum, Эсентепе', 15], ['Кирения', 40], ['Фамагуста', 40], ['Никосия', 45], ['Аэропорт Эрджан', 45], ['Аэропорт Ларнака', 75]],
  costs=[['Обслуживание студии / 1+1 без бассейна, цоколь', '£90 в месяц'], ['С бассейном или выходом к лагуне, 1 этаж', '£180 в месяц'], ['Пентхаус без бассейна', '£130 в месяц'], ['Островная вилла с бассейном', '£200 в месяц'], ['Депозит на обслуживание при сдаче', '£1 000'], ['Подключение электричества, воды и связи', '£3 900'], ['Гербовый сбор', '0,5% от цены'], ['НДС при сдаче', '5%'], ['Налог на переоформление', '6% при регистрации, 3% при передаче тапу']],
  gallery=['villa', 'beach', 'pool', 'topdown', 'beachfront', 'terrace', 'spa', 'corner-th', 'villa-int', 'aerial'],
  docs=[['Каталог (RU)', F('1bM4Au3Y55VdhCJc3kJjxnu7ZaybgSXsB')], ['Каталог (EN)', F('1DjAYW6bvSNlmE3HW26zQb5y667Jxmio9')], ['Прайс-лист', F('1M14AiS59R2XhfIAFl5TO3akcaxQljiYO')], ['Расходы владельца', F('1lmB-hwPODOKD0r-10NbxJgYioBG9CuSc')], ['Стандарты строительства', F('12FzmnwMmwg36XNuda2M5Bq0eaR4gppsN')], ['Второе гражданство', F('1t0tPiT4Y7WCfLPVQ1hMRXfo55IjhpwSx')], ['Планы блоков и этажей', D('1iXFsNluv88cMx8pM3V1u3fGgNqzn336D')], ['Рендеры', D('1UQCpaSZ2HFP-WS1QranTsxDExbsz8NZG')], ['Видео', D('15fqcwRUdO30AstnYwFalAKWcd_C9LaGg')], ['Ход строительства', D('1C-JdnVJqNnmDqWKbcS168YtIEhEEgaNK')], ['Шоурумы и 3D-туры', D('17Dna6ZIey2IVVmbM5FcFHfblgcunwSeJ')]],
  priceDate='2026-10-15', units=[u(no=n, name=nm, cat=c, area=isl, block=b, floor=fl, int=i, ext=t + r, roof=r, pool=p, total=tot, price=pr, img=im, sheet='kp/' + n + '.jpg', link=F(UP[n])) for n, nm, c, isl, b, fl, i, t, r, p, tot, pr, im in KI]))
projects.append(dict(
  id='thalassa', name='Thalassa Beach Resort & Spa', short='Thalassa', place='Бафра, Северный Кипр', tag='Готовые апартаменты на собственном песчаном пляже',
  hero='th-hero', thumb='th-beach', status='Готово к заселению',
  about='Резидентский курортный комплекс на средиземноморском побережье в регионе VIP-туризма Бафра. Комплекс стоит прямо на частном песчаном пляже, а не в сотнях метров от моря. Архитектура Гюрола Барончелли даёт вид на море из всех апартаментов. Аренду и обслуживание ведёт Tavor Management.',
  facts=[['Первая линия', 'частный песчаный пляж'], ['Готово', 'можно заселяться'], ['60 / 40', '40% остатка на 12 мес.'], ['Вид на море', 'из всех апартаментов']],
  plan=dict(dep=60, months=12, fee=0, text='60% первый взнос · 40% в рассрочку на 12 месяцев'),
  amenities=[
    dict(g='Пляж и бассейны', img='th-beach', l=['Собственный песчаный пляж и пирс', 'Центр водных видов спорта', 'Большой бассейн-инфинити', 'Крытый бассейн с подогревом', 'Аквапарк и детский бассейн']),
    dict(g='SPA и спорт', img='th-spa', l=['SPA-комплекс с турецким хамамом', 'Фитнес-центр', 'Теннисный корт', 'Мини-гольф']),
    dict(g='Сервис', img='th-pool', l=['Охраняемый въезд, охрана 24/7', 'Консьерж-сервис 24/7', 'Ресторан, кафе у бассейна, бар на пирсе', 'Минимаркет', 'Отдел аренды Tavor Management']),
    dict(g='Семья и природа', img='th-garden', l=['Детская площадка', 'Органический сад и цитрусовая роща', 'Виды на море и горы'])],
  location=[], near=['Регион VIP-туризма Бафра', 'Рядом пятизвёздочные отели Kaya Artemis, Noah’s Ark, Limak Cyprus Deluxe, Concorde', 'По соседству строится гольф-клуб и пристань для яхт', 'Единственный резидентский комплекс на побережье Бафры'],
  costs=[['Обслуживание: студия', '£135 в месяц'], ['1 спальня', '£160 в месяц'], ['2 спальни', '£175 в месяц'], ['3 спальни', '£190 в месяц'], ['Пентхаус 2 спальни', '£210 в месяц'], ['Пентхаус 3 спальни', '£235 в месяц'], ['3 спальни с бассейном', '£290–330 в месяц']],
  gallery=['th-hero', 'th-beach', 'th-bay', 'th-pool', 'th-aqua', 'th-spa', 'th-pool2', 'th-tennis', 'th-garden', 'th-block'],
  docs=[['Каталог (RU)', F('1IlYkuu6TYnh2rfj8JiYzSWl2LNCRZaFD')], ['Каталог (EN)', F('1Ebnvm-SUIfqaql5loFw-YBbNhRYCK4Ia')], ['Прайс-лист, декабрь 2026', F('1LCF3HpXL-VT8iuFh_z35BoJLKXdwYJaC')], ['Обслуживание', F('1_g1YLj9djUbAK6rteNdReGc70diLggfz')], ['Фото и дрон', D('1y19e485Kcz1Nn-kw_pB5icomHuf8eio4')], ['Фото юнитов', D('1TfDU2sgb3dduMZRewFtC3L1mh6ufgJh8')]],
  priceDate='2026-12-01', units=[u(no=n.upper(), name=nm, cat=c, block='Блок ' + n.split('-')[0], floor=fl, int=i, ext=round(pa + r, 1), roof=r, total=g, price=pr, img=('tu/' + n) if n in THIMG else 'th-block', link=D(TH[n])) for n, nm, c, fl, g, i, pa, r, pr in THU]))
projects.append(dict(
  id='karpasia', name='Karpasia Elit', short='Karpasia Elit', place='Эсентепе, Северный Кипр', tag='Бутик-резиденция: 24 апартамента 2+1 у моря',
  hero='ka-hero', thumb='ka-pool', status='Готово к заселению',
  about='Бутик-комплекс из 6 блоков и 24 апартаментов с двумя спальнями на побережье Эсентепе, напротив гольф-клуба Korineum. Апартаменты сданы с отделкой, встроенной кухней и шкафами; по желанию дизайн-пакет вплоть до текстиля. У комплекса бассейн и сады, рядом пляж, SPA, кафе и магазины. Есть управляющая компания с отделом аренды.',
  facts=[['24 апартамента', '6 блоков, все 2+1'], ['Готово', 'с отделкой, можно заселяться'], ['5 минут', 'до гольфа Korineum'], ['£5 000', 'депозит, 40% на 18 мес.']],
  plan=dict(dep=60, months=18, fee=5000, text='£5 000 депозит · 60% первый взнос · 40% беспроцентно на 18 месяцев'),
  amenities=[
    dict(g='В комплексе', img='ka-pool', l=['Бассейн', 'Частный сад у апартаментов', 'Управляющая компания с отделом аренды']),
    dict(g='Отделка', img='ka-living', l=['Открытая гостиная с кухней', 'Окна в пол с двойным остеклением', 'Встроенная кухня и шкафы', 'Дизайн-пакет по желанию']),
    dict(g='Рядом', img='ka-garden', l=['Супермаркет', 'SPA и фитнес в 5 минутах пешком', 'Кафе, бистро и рестораны', 'Пляж-лагуна в 5 минутах пешком'])],
  location=[['Гольф-клуб Korineum', 5], ['Черепаший пляж Алагади', 10], ['Кирения', 25], ['Аэропорт Эрджан', 45], ['Фамагуста', 50], ['Аэропорт Ларнака', 75]],
  costs=[], gallery=['ka-hero', 'ka-pool', 'ka-garden', 'ka-aerial', 'ka-living', 'ka-lounge', 'ka-plan'],
  docs=[['Презентация (EN)', F('1y0tUfSA8eZoQQb-ArnVDjv6uMb5sxilN')], ['Планировки', D('1dwaEdCuFGxJfOHotxaLxh2NqBMMKro4_')], ['Фото комплекса', D('1mfxIrZMH7oqgZK0hf1j_dq44NvrhGmQW')]],
  priceDate='', units=[
    u(no='A2-01', name='Апартаменты 2+1', cat='2', block='Блок A', int=63.4, price=None, img='ka-living', link=D('1p8mHHFaQmpWQmeXwMAjxoNZNeiQwKQAt')),
    u(no='A3-03', name='Апартаменты 2+1', cat='2', block='Блок A', int=63.4, price=None, img='ka-lounge', link=D('1Yyk-FFQWQzKHMIg2Cf-py2-dj0Kzd8u_'))]))
projects.append(dict(
  id='villas', name='K Villas · Эсентепе', short='K Villas', place='Эсентепе, побережье', tag='Частные виллы с бассейном в трёх минутах от пляжа',
  hero='vk-pool', thumb='v4-pool', status='Готовы к заселению',
  about='Частные виллы на побережье Эсентепе с собственным бассейном, садом и панорамными видами на море и горы. Villa K на 5 спален стоит на участке 950 м² и сдаётся полностью готовой, с дизайн-пакетом. Виллы 4C и 4D на 2 спальни с тремя ванными подойдут для жизни, отдыха или сдачи в аренду.',
  facts=[['3 минуты', 'пешком до пляжа'], ['5 минут', 'до гольфа Korineum'], ['Свой бассейн', 'и сад у каждой виллы'], ['2 и 5 спален', 'Villa 4C/4D и Villa K']],
  plan=dict(dep=50, months=0, fee=0, text='Условия оплаты уточняйте у отдела продаж Kensington'),
  amenities=[
    dict(g='Вилла', img='vk-terrace', l=['Частный бассейн', 'Ландшафтный сад', 'Терраса для отдыха', 'Панорамные виды на море и горы']),
    dict(g='Интерьер', img='vk-living', l=['Открытая гостиная-столовая', 'Окна в пол', 'Встроенная кухня, техника Bosch (Villa K)', 'Встроенные шкафы, дизайн-пакет']),
    dict(g='Рядом', img='v4-beach', l=['SPA и фитнес-центр', 'Кафе, бистро, рестораны', 'Супермаркет', 'Пляж и гольф'])],
  location=[['Пляж, пешком', 3], ['Гольф-клуб Korineum', 5], ['Черепаший пляж', 10], ['Кирения', 25], ['Аэропорт Эрджан', 45], ['Фамагуста', 50], ['Аэропорт Ларнака', 75]],
  costs=[], gallery=['vk-pool', 'vk-terrace', 'vk-coast', 'vk-living', 'vk-dining', 'vk-bed', 'v4-pool', 'v4-drone', 'v4-living', 'v4-bed'],
  docs=[['Прайс-лист вилл', F('1wA5IdhNfuI-Nlnu0oVqnz8dTF2_D03mY')], ['Villa K · презентация', F('1YG3jSy0f9N3-RWvlQ-GwIXYObBU0NqmX')], ['Villa 4 · презентация', F('1CuZd64hUM75nO7Wj34x_Pn2P6vj1RsiN')], ['Villa 4D · тур 360°', 'https://app.cloudpano.com/tours/uK1DYu-12'], ['Villa K · фото и видео', D('17qjSR4_nUnNinZLpmNOypPSFjNR1niCV')], ['Villa 4 · фото и видео', D('1qH_oVkJpGmqUxGl1HxgQF1sxfIF3pVdh')]],
  priceDate='2026-10-14', units=[
    u(no='Villa K', name='Вилла 5+1, 5 ванных, бассейн 50 м²', cat='villa', block='Участок 950 м²', int=294, ext=158, total=452, pool=50, price=1100000, img='vk-pool', link=F('1YG3jSy0f9N3-RWvlQ-GwIXYObBU0NqmX')),
    u(no='Villa 4D', name='Вилла 2+1, 3 ванных, бассейн 30 м²', cat='villa', block='Участок 250 м²', int=108, ext=34, total=142, pool=30, price=375000, img='v4-pool', link=F('1CuZd64hUM75nO7Wj34x_Pn2P6vj1RsiN'), tour='https://app.cloudpano.com/tours/uK1DYu-12'),
    u(no='Villa 4C', name='Вилла 2+1, 3 ванных, бассейн 30 м²', cat='villa', block='Участок 250 м²', int=108, ext=25, total=142, pool=30, price=340000, img='v4-pool', link=F('1CuZd64hUM75nO7Wj34x_Pn2P6vj1RsiN'))]))

data = dict(api='', company=dict(name='Kensington Cyprus', site='https://www.kensingtoncyprus.com', drive=D('1i8Nk9hJa-LOT5Ljmv5CgI2DCmjGT_NrL')), projects=projects)
open('data.js', 'w').write('/* Kensington Cyprus agent portal data, built by build/build_data.py from the price lists and catalogs on the agents Drive (December 2026).\n   api: paste the Google Apps Script web-app URL (backend/SETUP.md); empty = data stays in the agent\'s browser. */\nwindow.KI = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')
print(sum(len(p['units']) for p in projects), 'units')
