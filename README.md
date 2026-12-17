# Kensington Cyprus · портал агента

Статический сайт для агентов застройщика Kensington Cyprus: 4 проекта (K-Islands, Thalassa Beach Resort & Spa, Karpasia Elit, K Villas), юниты и цены из прайс-листов, регистрация агента, конструктор КП с PDF и отправкой в WhatsApp, личный кабинет.

- `index.html`, `style.css`, `app.js`: сайт и кабинет агента
- `pdf.js`: сборка PDF коммерческого предложения в браузере
- `data.js`: проекты, юниты и цены (генерируется `build/build_data.py`)
- `backend/`: Google Apps Script для хранения регистраций и КП в Google Таблице, инструкция в `backend/SETUP.md`

Сайт публикуется через GitHub Pages из ветки `main`.
