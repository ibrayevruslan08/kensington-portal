"""Builds dashad/data.js for the Dashad Group agent portal.
Sources (developer's Google Drive): SELARON UPDATE 14.11.2026.pdf (price list),
RICHMOND PARK PRICE LIST13.08.26.xlsx, payment plan PDFs, brochures; Golden Life facts from dashad.co.
Usage: python3 build_data.py <selaron_update.pdf> <richmond_price.xlsx>"""
import json, re, subprocess, sys, openpyxl

G = lambda i: 'https://drive.google.com/file/d/' + i + '/view'
F = lambda i: 'https://drive.google.com/drive/folders/' + i

# Selaron types: (cat, name, int(covered), ext(open/balcony), roof, total, img, sheet)
SEL_T = {
 'STUDIO 0+1':      ('st', 'Студия с садом у бассейна',            36, 18, None, 57,  'sel-living', 'kp/sel-p36.jpg', 'Цоколь · сад'),
 '1+1 GROUND':      ('1',  'Квартира 1+1 с садом у бассейна',       58, 35, None, 99,  'sel-pool',   'kp/sel-p37.jpg', 'Цоколь · сад'),
 '2+1 GROUND':      ('2',  'Квартира 2+1 с садом у бассейна',       73, 25, None, 110, 'sel-pool2',  'kp/sel-p38.jpg', 'Цоколь · сад'),
 '1+1 LOFT':        ('1',  'Лофт-триплекс 1+1 с садом на крыше',    68, None, 30, 101, 'sel-loft',   'kp/sel-p39.jpg', '1 этаж + мезонин + крыша'),
 '2+1 LOFT':        ('2',  'Лофт-триплекс 2+1 с садом на крыше',    106, 8, 42, 163,  'sel-roof2',  'kp/sel-p40.jpg', '1 этаж + мезонин + крыша'),
 '2+1 LOFT PREMIUM':('2',  'Лофт Premium 2+1 с большой крышей',     132, None, 65, 197,'sel-roof',   'kp/sel-p41.jpg', '1 этаж + мезонин + крыша'),
 '3+1 LOFT':        ('3',  'Лофт-триплекс 3+1 с садом на крыше',    125, 20, 66, 225, 'sel-hero',   'kp/sel-p42.jpg', '1 этаж + мезонин + крыша'),
}

def selaron(pdf):
    txt = subprocess.run(['pdftotext', '-layout', pdf, '-'], capture_output=True, text=True).stdout
    out, stat = [], {'a': 0, 'r': 0, 's': 0}
    for l in txt.splitlines():
        m = re.match(r'\s*(.+?)\s{2,}(\d+)\s+(\d+) M2\s+£ ([\d.]+)\s+([AB])\s+(\S+)', l)
        if not m: continue
        t, n, a, p, b, s = m.groups(); t = t.strip(); s = {'-': 'a', 'RES': 'r', 'SOLD': 's'}[s]
        stat[s] += 1
        if s != 'a': continue
        c, name, i, e, r, tot, im, sh, fl = SEL_T[t]
        assert tot == int(a), (t, a)
        u = {'no': b + '-' + n.zfill(2), 'name': name, 'cat': c, 'block': b, 'floor': fl, 'int': i, 'total': tot,
             'price': int(p.replace('.', '')), 'img': im, 'sheet': sh}
        if e: u['ext'] = e
        if r: u['roof'] = r
        out.append(u)
    return out, stat

RP_T = {'3+1 Fully Detached Duplex': ('Вилла 3+1 Type C, дуплекс с бассейном', 'rp-villa', 'kp/rp-p56.jpg'),
        '4+1 Fully Detached Duplex': ('Вилла 4+1 Type A, дуплекс с бассейном', 'rp-pool', 'kp/rp-p31.jpg'),
        '3+1 Fully Detached BUNGALOW': ('Бунгало 3+1 Type B с высокими потолками', 'rp-bung', 'kp/rp-p42.jpg')}

def richmond(xlsx):
    ws = openpyxl.load_workbook(xlsx, data_only=True).active
    out, stat, villas = [], {'a': 0, 'r': 0, 's': 0}, True
    for r in ws.iter_rows(values_only=True):
        if r[0] == 'Apt No': villas = False; continue
        st = next((str(x).strip().upper() for x in r if isinstance(x, str) and x.strip().upper() in ('SOLD', 'AVAILABLE', 'RESERVED')), None)
        if not st: continue
        stat[st[0].lower() if st != 'AVAILABLE' else 'a'] += 1
        if st != 'AVAILABLE': continue
        if not villas: raise SystemExit('available apartment: extend builder')
        no, typ, area, cov_t, terr, park, plot, price = r[:8]
        name, im, sh = RP_T[typ]
        ext = round(sum(float(x) for x in (cov_t, terr) if x not in (None, '-')), 2)
        out.append({'no': 'V' + str(no), 'name': name, 'cat': 'villa', 'block': '', 'floor': '',
                    'total': area, 'ext': ext, 'plot': plot, 'price': int(price), 'img': im, 'sheet': sh})
    return out, stat

sel, sst = selaron(sys.argv[1])
rp, rst = richmond(sys.argv[2])

D = {
 'api': '',
 'company': {'name': 'Dashad Group', 'site': 'https://dashad.co', 'phone': '+90 533 828 8028', 'phone2': '+90 533 828 1728',
             'email': 'info@dashadgroup.com', 'address': 'Gazimağusa–Karpaz Anayolu, Yeniboğaziçi, Северный Кипр',
             'sales': [['Burcu Ölmez', 'Senior Sales Director', '+905338283828'], ['Amir Beheshti', 'International Department', '+905338284728'], ['Payam Hamidi', 'Farsi Department', '+905338281728']]},
 'projects': [
  {'id': 'selaron', 'name': 'Selaron Residence', 'short': 'Selaron', 'place': 'Long Beach, Искеле', 'tag': 'Квартиры и лофты-триплексы с садами на крыше в 500 м от пляжа',
   'hero': 'sel-hero', 'thumb': 'sel-pool', 'logo': 'selaron', 'status': 'Строится · ключи в декабре 2027',
   'about': 'Selaron Residence стоит в районе Long Beach, в 500 м от песчаного пляжа и в 50 м от леса Long Beach. 48 квартир в двух блоках: студии и квартиры 1+1 и 2+1 с садом у бассейна, а также лофты-триплексы с лестницей на собственную крышу-террасу с видом на море. Внутри комплекса крытый и открытый бассейны, SPA, фитнес, кафе и детский клуб.',
   'facts': [[str(sst['a']) + ' из 48', 'квартир свободно · ' + str(sst['r']) + ' в резерве'], ['500 м', 'до песчаного пляжа'], ['Декабрь 2027', 'сдача ключей'], ['До 12,5%', 'скидка при 100% оплате']],
   'keys': '2027-12', 'vat': 5,
   'plans': [
     {'n': 'План 1', 't': 'Базовый: 35% до ключей, 30% после', 'disc': 0, 'rent': None,
      'st': [['Депозит', 5, 'now'], ['Первый взнос', 30, 'm', 1], ['Взносы до ключей', 35, 'until'], ['Взносы после ключей', 30, 'after', 20]]},
     {'n': 'План 2', 't': '65% до ключей · скидка 5%', 'disc': 5, 'rent': None,
      'st': [['Депозит', 5, 'now'], ['Первый взнос', 30, 'm', 1], ['Взносы до ключей', 65, 'until']]},
     {'n': 'План 3', 't': '20% до ключей, 30% после · скидка 5%', 'disc': 5, 'rent': None,
      'st': [['Депозит', 5, 'now'], ['Первый взнос', 45, 'm', 1], ['Взносы до ключей', 20, 'until'], ['Взносы после ключей', 30, 'after', 12]]},
     {'n': 'План 4', 't': '60% до ключей · гарантия аренды 7% на 3 года', 'disc': 0, 'rent': [7, 3],
      'st': [['Депозит', 5, 'now'], ['Первый взнос', 35, 'm', 1], ['Взносы до ключей', 60, 'until']]},
     {'n': 'План 5', 't': '100% оплата · скидка 12,5% и аренда 7% на 4 года', 'disc': 12.5, 'rent': [7, 4],
      'st': [['Полная оплата', 100, 'now']]}],
   'plan': {'dep': 35, 'months': 32, 'fee': 0, 'text': 'План 1: 5% депозит и 30% в течение месяца · 35% до сдачи ключей (декабрь 2027) · 30% в течение 20 месяцев после сдачи · НДС 5% отдельно. Другие планы: 5% скидки при 65% до сдачи, 12,5% скидки и 4 года гарантии аренды 7% при 100% оплате.'},
   'amenities': [
     {'g': 'Бассейны и SPA', 'img': 'sel-indoor', 'l': ['Крытый и открытый бассейны', 'Детские бассейны', 'SPA-центр', 'Джакузи на крышах лофтов']},
     {'g': 'Спорт и отдых', 'img': 'sel-gym', 'l': ['Фитнес-зал', 'Прогулочные дорожки', 'Шаттл до пляжа']},
     {'g': 'Кафе и сообщество', 'img': 'sel-cafe', 'l': ['Кафе и рестораны на территории', 'Лаунж-зоны в саду', 'Обслуживание на месте']},
     {'g': 'Семья и безопасность', 'img': 'sel-play', 'l': ['Детский клуб и площадка', 'Ограждение и охрана 24/7', 'Парковка']}],
   'location': [['Пляж Long Beach', 2], ['Банк и банкоматы', 2], ['АЗС и супермаркеты', 3], ['Античный город Саламис', 5], ['Колледж и школы', 5], ['Центр Фамагусты', 7], ['Аэропорт Эрджан', 40]],
   'locpic': 'sel-loc',
   'costs': [['НДС при покупке', '5%'], ['Гарантия аренды при 100% оплате', '7% в год на 4 года'], ['Гарантия аренды по плану 4', '7% в год на 3 года']],
   'gallery': ['sel-hero', 'sel-pool', 'sel-gate', 'sel-roof', 'sel-loft', 'sel-living', 'sel-kitchen', 'sel-bed', 'sel-indoor', 'sel-spa', 'sel-cafe', 'sel-aerial', 'sel-top', 'sel-street'],
   'docs': [['Брошюра (RU)', G('1MIQFRyYu3cAYA_F-I8nzMWnKKrz-8Q5m')], ['Брошюра (EN)', G('1dbfUS6O0mp5BX4k1zD6tdBKqrMHc5RcH')], ['Прайс-лист 14.11.2026', G('1K1iXDf7aI_Dvr4bVLuk3nefyjq-j0NTV')],
            ['Планы оплаты', G('1pUuIQoqk3QIr4AokmyFDaLQWzIxwkUw9')], ['Планировки (PDF)', G('16oMZZ2ldVUO_EQEGk0EyYA8v8k2qt7kn')], ['Планировки 2D и 3D', F('11r-YwTD2DhZHhGGHF6ZHkryKHWd2u2PJ')],
            ['Рендеры фасадов', F('1iN7W5sc0jJt2rJ-lcWmHYXtji2VqWg--')], ['Рендеры инфраструктуры', F('13Pn-FsdJGQZGOD1OheJ_qj8QmqEKS28U')], ['Интерьеры лофтов', F('1vWvEPpxldXiAnduPwX3fDQgHBaP2MBXE')],
            ['Интерьеры квартир', F('1H23dcT8SSHf4BnctZiUidOr2xcVyxQjh')], ['Видео проекта', F('1-1LtXUR638RxfHMcLznerlkh2Am5s7m8')], ['Видео локации', G('1niHrgEIMahV7RDcU574sFYXhzXdHuo05')],
            ['Ход строительства', F('16ipFPGITtcNWTSKOVoATvEEBk3VDxls0')]],
   'priceDate': '2026-11-14', 'units': sel},
  {'id': 'richmond', 'name': 'Richmond Park', 'short': 'Richmond Park', 'place': 'Йени Богазичи, Фамагуста', 'tag': 'Бутик-коллекция вилл с бассейнами, готовых к заселению',
   'hero': 'rp-pool', 'thumb': 'rp-hero', 'status': 'Готово к заселению',
   'about': 'Richmond Park — бутик-коллекция из 10 отдельно стоящих вилл в средиземноморском стиле и одного блока из 6 квартир в Йени Богазичи. Виллы спланированы так, что ни одна не смотрит на соседа. До песчаных пляжей Йени Богазичи около километра, до древнего Саламиса 3 минуты, до Фамагусты 5 минут. Каждая вилла с собственным бассейном, садом и летней кухней.',
   'facts': [[str(rst['a']) + ' виллы', 'свободно сейчас · ' + str(rst['r']) + ' в резерве'], ['Ключи сразу', 'проект построен'], ['10%', 'скидка по плану 1'], ['2 года', 'гарантия аренды 6% при 100% оплате']],
   'keys': '', 'vat': 5,
   'plans': [
     {'n': 'План 1', 't': '70% сразу, 30% за 12 месяцев · скидка 10%', 'disc': 10, 'rent': None,
      'st': [['Депозит', 5, 'now'], ['Первый взнос', 65, 'm', 1], ['Ежемесячные взносы', 30, 'monthly', 12]]},
     {'n': 'План 2', 't': '100% оплата · гарантия аренды 6% на 2 года', 'disc': 0, 'rent': [6, 2],
      'st': [['Полная оплата', 100, 'now']]}],
   'plan': {'dep': 70, 'months': 12, 'fee': 0, 'text': 'План 1: 5% депозит и 65% первый взнос · 30% в течение 12 месяцев · НДС 5% · скидка 10%. План 2: 100% оплата сразу, НДС 5%, гарантия аренды 6% в год на 2 года.'},
   'amenities': [
     {'g': 'Своя территория', 'img': 'rp-pool', 'l': ['Собственный бассейн 7×3 или 8×4 м', 'Сад и ландшафтный дизайн', 'Парковка под перголой']},
     {'g': 'Летняя жизнь', 'img': 'rp-dining', 'l': ['Летняя кухня и барбекю', 'Камин в саду', 'Террасы на двух этажах']},
     {'g': 'Отделка', 'img': 'rp-living', 'l': ['Кухня с островом', 'Гардеробная и мастер-спальня с ванной', 'VRF-кондиционирование', 'Двойные энергосберегающие окна']},
     {'g': 'Природа и тишина', 'img': 'rp-aerial2', 'l': ['Район в духе Cittaslow', 'Песчаные пляжи Йени Богазичи', 'Гарантия 5 лет']}],
   'location': [['АЗС, магазины, рестораны', 2], ['Пляжи Йени Богазичи', 2], ['Колледж и школы', 3], ['Античный город Саламис', 3], ['Центр Фамагусты', 5], ['Аэропорт Эрджан', 40]],
   'locpic': 'rp-site',
   'costs': [['НДС при покупке', '5%'], ['Гарантия от застройщика', '5 лет']],
   'gallery': ['rp-pool', 'rp-hero', 'rp-reflect', 'rp-sunset', 'rp-aerial', 'rp-aerial2', 'rp-dining', 'rp-living', 'rp-bed', 'rp-bung', 'rp-path', 'rp-night', 'rp-site'],
   'docs': [['Брошюра (RU)', G('1cGp88Tx-wVJydoZ2CnjwkR-GTVV5BPpH')], ['Брошюра (EN)', G('1MFRdgIQ89RIkF86vh3m5ckwlqteGSwto')], ['Прайс-лист 13.08.2026', G('1SQ0mzh3NcDGtBLMG4EbVvWJ9dH-Ogb5m')],
            ['Планы оплаты', G('1cAgKTCD2k_RERj2ATDXrWwV4JjmNtL61')], ['Генплан', G('118Pa3ICP9c4reeKyYE3PZOFAxoWmvfdO')], ['Планировки 2D и 3D', F('1i5QWPUGats-Z-DmUiuYd4Nc7DwZuwyWo')],
            ['Реальные фото', F('1E5qM5w6_LdycVyHRUYenqMWOkkH4Qpfk')], ['Видео', F('1ziETa_DMaUCx4gP_AaAgqanVSi8k6rP1')], ['Видео локации', G('14FiUraAvO1zhFev9cyHOCpi1E0RqXJyK')]],
   'priceDate': '2026-08-13', 'units': rp},
  {'id': 'golden', 'name': 'Golden Life Residence', 'short': 'Golden Life', 'place': 'Центр Фамагусты', 'tag': 'Бутик-дом с мраморной отделкой в центре города',
   'hero': 'gl-ext', 'thumb': 'gl-street', 'status': 'Сдан в декабре 2020',
   'about': 'Golden Life Residence — бутик-дом Dashad Group в центре Фамагусты, сданный в конце 2020 года. 12 квартир 2+1 около 95 м² и 2 пентхауса, всего по три квартиры на этаже. Натуральный мрамор в квартирах и лобби, панорамные окна, композитный фасад, лифт KONE, своё парковочное место у каждой квартиры. Высокий спрос на аренду благодаря университетам рядом.',
   'facts': [['14 квартир', '12 × 2+1 и 2 пентхауса'], ['95 м²', 'площадь квартир 2+1'], ['3 на этаже', 'тишина и приватность'], ['5 минут', 'пешком до университетов']],
   'keys': '', 'vat': 0,
   'plans': [
     {'n': 'Условия', 't': 'Цена и график по запросу в отделе продаж', 'disc': 0, 'rent': None,
      'st': [['Оплата по договорённости', 100, 'now']]}],
   'plan': {'dep': 100, 'months': 0, 'fee': 0, 'text': 'Проект сдан. Наличие квартир и цену уточняйте в отделе продаж Dashad Group и впишите в КП вручную.'},
   'amenities': [
     {'g': 'Дом', 'img': 'gl-lobby', 'l': ['Лобби из мрамора book-match', 'Лифт KONE на 8 человек', 'Резервный генератор']},
     {'g': 'Квартиры', 'img': 'gl-marble', 'l': ['Натуральный мрамор', 'Окна в пол с двойным стеклом', 'Немецкая кухня MDF', 'Сантехника E.C.A и Bocchi']},
     {'g': 'Безопасность', 'img': 'gl-entry', 'l': ['Автоматические ворота', 'Своё парковочное место', 'Видеонаблюдение', 'Стальные входные двери']}],
   'location': [['Супермаркеты и магазины', 2], ['Больница, школа, детсад', 3], ['Кафе и рестораны', 4], ['Университеты', 5], ['Аэропорт Эрджан', 45]],
   'locpic': 'gl-aerial',
   'costs': [],
   'gallery': ['gl-ext', 'gl-aerial', 'gl-street', 'gl-entry', 'gl-lobby', 'gl-marble', 'gl-living', 'gl-living2', 'gl-terrace', 'gl-lift'],
   'docs': [['Реальные фото', F('1-8Bdknv8jqeSCSN9E-hmHliRlZZqc1OC')], ['Шоу-квартира', F('1-G-oeQLqaJUtQMHLRcHB3qxQTKVYN8_4')], ['Видео фасада', G('1iCSfkxdEyjm6Q51udI7TCV4DUXPyybXB')],
            ['Видео квартиры 2+1', G('1uK_b9YXHQgytbgQHnGbrw-SX-tHw2pCp')], ['Видео пентхауса', G('1IlxZCQYc8fNniRBPIhU9sGrMGkV3eWMX')], ['Страница проекта на dashad.co', 'https://dashad.co/ru/golden-life-severnyi-kipr/']],
   'priceDate': '', 'units': [
     {'no': '2+1', 'name': 'Квартира 2+1 с мраморной отделкой', 'cat': '2', 'block': '', 'floor': 'Наличие у отдела продаж', 'total': 95, 'price': None, 'img': 'gl-living', 'req': True},
     {'no': 'PH', 'name': 'Пентхаус с террасой', 'cat': 'ph', 'block': '', 'floor': 'Последний этаж', 'price': None, 'img': 'gl-terrace', 'req': True}]}]}

open(sys.argv[3] if len(sys.argv) > 3 else 'data.js', 'w').write('/* Dashad Group agent portal data, built by build/build_data.py */\nwindow.KI = ' + json.dumps(D, ensure_ascii=False, indent=1) + ';\n')
print('selaron', sst, len(sel), 'richmond', rst, len(rp))
