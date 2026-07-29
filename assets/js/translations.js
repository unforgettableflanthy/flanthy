// All page translations. Default language: EN.
const translations = {
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.portfolio': 'Portfolio',
    'nav.about': 'About',
    'nav.process': 'Process',
    'nav.contact': 'Contact',

    // Hero
    'hero.eyebrow': '// full-stack developer',
    'hero.title1': 'Building',
    'hero.title2': 'digital things',
    'hero.title3': 'that just work.',
    'hero.sub': 'Websites, mobile apps, and custom software — designed with care, built to last.',
    'hero.cta1': 'Start a project',
    'hero.cta2': 'See services',

    // Stats
    'stats.years': 'Years coding',
    'stats.tech': 'Technologies',
    'stats.focus': 'Focus on quality',
    'stats.based': 'Based in',
    'stats.based.val': 'Moscow',

    // Services on home
    'services.eyebrow': '// what i do',
    'services.title': 'A small studio of one.',
    'services.sub': 'Pick a service, or combine a few — I handle the whole stack.',

    'svc.web.title': 'Web development',
    'svc.web.desc': 'Landing pages, dashboards, e-commerce. Modern stack, clean code, fast load times.',
    'svc.app.title': 'Mobile apps',
    'svc.app.desc': 'iOS and cross-platform apps. Native feel, thoughtful UX, App Store ready.',
    'svc.other.title': 'Custom software',
    'svc.other.desc': 'Bots, automation, APIs, integrations — whatever the problem calls for.',

    // Services page
    'sp.eyebrow': '// services',
    'sp.title': 'What I can build for you.',
    'sp.sub': 'Each project starts with a conversation. Tell me what you need — I\'ll figure out how.',

    'sp.web.title': 'Websites',
    'sp.web.items': 'Landing pages · Corporate sites · E-commerce · Personal portfolios · Web apps',
    'sp.mob.title': 'Mobile apps',
    'sp.mob.items': 'iOS (Swift / SwiftUI) · Cross-platform (React Native, Flutter) · App Store publishing',
    'sp.bot.title': 'Bots & automation',
    'sp.bot.items': 'Telegram bots · Discord bots · Scrapers · Scheduled jobs · Integrations',
    'sp.api.title': 'Backend & APIs',
    'sp.api.items': 'REST APIs · Databases · Auth systems · Cloud deployment',
    'sp.design.title': 'UI & prototypes',
    'sp.design.items': 'Interface mockups · Interactive prototypes · Design tokens · Style guides',
    'sp.consult.title': 'Consulting',
    'sp.consult.items': 'Code review · Architecture help · Learning support · Debugging sessions',

    // Portfolio
    'pf.eyebrow': '// selected work',
    'pf.title': 'Portfolio.',
    'pf.sub': 'This section is being prepared. In the meantime, check out my GitHub.',
    'pf.badge': 'coming soon',
    'pf.empty.title': 'Work in progress',
    'pf.empty.desc': 'Selected projects will appear here soon. For now, my open-source work lives on GitHub.',
    'pf.empty.cta': 'View GitHub',

    // About
    'ab.eyebrow': '// about',
    'ab.title': 'Hey, I\'m Flanty.',
    'ab.p1': 'I\'m 18, based in Moscow, and I build things on the internet — websites, apps, and everything in between.',
    'ab.p2': 'Right now I\'m studying computer science with a focus on databases, programming, math, and philosophy. On the side, I take on client projects to sharpen the craft.',
    'ab.p3': 'I care about clean code, thoughtful design, and shipping things that actually work. If that sounds like your kind of collaborator — say hi.',

    'ab.fact1.k': 'AGE',
    'ab.fact1.v': '18 years old',
    'ab.fact2.k': 'LOCATION',
    'ab.fact2.v': 'Moscow, Russia',
    'ab.fact3.k': 'FOCUS',
    'ab.fact3.v': 'Full-stack dev',

    'ab.stack.title': 'Tools of the trade.',
    'ab.stack.sub': 'I pick tools based on the project, not the hype. Here\'s what I reach for most:',

    // Process
    'pr.eyebrow': '// process',
    'pr.title': 'How I work.',
    'pr.sub': 'Simple, transparent, no surprises. Here\'s what happens after you reach out.',

    'pr.s1.n': '01',
    'pr.s1.t': 'Discovery',
    'pr.s1.d': 'We talk about the problem you\'re solving, who it\'s for, and what success looks like.',
    'pr.s2.n': '02',
    'pr.s2.t': 'Proposal',
    'pr.s2.d': 'I send back a scope, timeline, and estimate. No fluff, no upsells.',
    'pr.s3.n': '03',
    'pr.s3.t': 'Design',
    'pr.s3.d': 'Wireframes, mockups, and prototypes — you see the thing before it\'s built.',
    'pr.s4.n': '04',
    'pr.s4.t': 'Build',
    'pr.s4.d': 'Weekly demos, clean commits, and a staging site you can poke at anytime.',
    'pr.s5.n': '05',
    'pr.s5.t': 'Launch',
    'pr.s5.d': 'Ship it. Deploy, monitor, handoff — plus a warranty period for bugs.',
    'pr.s6.n': '06',
    'pr.s6.t': 'Support',
    'pr.s6.d': 'Optional ongoing maintenance if you need someone in your corner.',

    // Contact
    'ct.eyebrow': '// let\'s talk',
    'ct.title': 'Got a project in mind?',
    'ct.sub': 'Drop me a line below, or reach out on any channel. I usually reply within a day.',

    'ct.form.name': 'Your name',
    'ct.form.email': 'Email',
    'ct.form.type': 'Project type',
    'ct.form.type.web': 'Website',
    'ct.form.type.app': 'Mobile app',
    'ct.form.type.bot': 'Bot / automation',
    'ct.form.type.other': 'Something else',
    'ct.form.msg': 'Tell me about your project',
    'ct.form.submit': 'Send message',
    'ct.form.success': 'Message ready to send! Your email client should open. If not, write to flanthybio@gmail.com directly.',

    'ct.tg': 'Message on Telegram',
    'ct.gh': 'Check GitHub',

    'ct.info.tg.l': 'Telegram',
    'ct.info.email.l': 'Email',
    'ct.info.gh.l': 'GitHub',

    // Footer
    'footer.made': 'Made with care in Moscow.',
    'footer.rights': '© 2026 Flanty. All rights reserved.',
  },

  ru: {
    'nav.home': 'Главная',
    'nav.services': 'Услуги',
    'nav.portfolio': 'Работы',
    'nav.about': 'Обо мне',
    'nav.process': 'Процесс',
    'nav.contact': 'Контакты',

    'hero.eyebrow': '// фулстек-разработчик',
    'hero.title1': 'Делаю',
    'hero.title2': 'цифровые продукты,',
    'hero.title3': 'которые работают.',
    'hero.sub': 'Сайты, мобильные приложения и софт под задачу — с вниманием к деталям и без костылей.',
    'hero.cta1': 'Начать проект',
    'hero.cta2': 'Смотреть услуги',

    'stats.years': 'Лет в коде',
    'stats.tech': 'Технологий',
    'stats.focus': 'Фокус на качестве',
    'stats.based': 'Из',
    'stats.based.val': 'Москвы',

    'services.eyebrow': '// чем занимаюсь',
    'services.title': 'Мини-студия из одного человека.',
    'services.sub': 'Выбирай услугу или комбинируй несколько — я закрываю весь стек сам.',

    'svc.web.title': 'Веб-разработка',
    'svc.web.desc': 'Лендинги, дашборды, интернет-магазины. Современный стек, чистый код, быстрая загрузка.',
    'svc.app.title': 'Моб. приложения',
    'svc.app.desc': 'iOS и кроссплатформа. Нативные ощущения, продуманный UX, готово к App Store.',
    'svc.other.title': 'Софт под задачу',
    'svc.other.desc': 'Боты, автоматизация, API, интеграции — что бы ни требовалось.',

    'sp.eyebrow': '// услуги',
    'sp.title': 'Что могу собрать под тебя.',
    'sp.sub': 'Каждый проект начинается с разговора. Расскажи что нужно — придумаю как.',

    'sp.web.title': 'Сайты',
    'sp.web.items': 'Лендинги · Корпоративные сайты · Магазины · Портфолио · Веб-приложения',
    'sp.mob.title': 'Моб. приложения',
    'sp.mob.items': 'iOS (Swift / SwiftUI) · Кроссплатформа (React Native, Flutter) · Публикация в сторе',
    'sp.bot.title': 'Боты и автоматизация',
    'sp.bot.items': 'Telegram-боты · Discord-боты · Парсеры · Задачи по расписанию · Интеграции',
    'sp.api.title': 'Бэкенд и API',
    'sp.api.items': 'REST API · Базы данных · Авторизация · Деплой в облако',
    'sp.design.title': 'UI и прототипы',
    'sp.design.items': 'Макеты интерфейсов · Интерактивные прототипы · Дизайн-токены · Гайдлайны',
    'sp.consult.title': 'Консультации',
    'sp.consult.items': 'Ревью кода · Помощь с архитектурой · Обучение · Разбор багов',

    'pf.eyebrow': '// избранные работы',
    'pf.title': 'Портфолио.',
    'pf.sub': 'Раздел готовится. А пока — загляни ко мне на GitHub.',
    'pf.badge': 'скоро',
    'pf.empty.title': 'В процессе',
    'pf.empty.desc': 'Избранные проекты появятся здесь скоро. Пока — весь мой опенсорс лежит на GitHub.',
    'pf.empty.cta': 'Открыть GitHub',

    'ab.eyebrow': '// обо мне',
    'ab.title': 'Привет, я Flanty.',
    'ab.p1': 'Мне 18, живу в Москве и делаю штуки в интернете — сайты, приложения и всё что между.',
    'ab.p2': 'Сейчас учусь на программиста: базы данных, программирование, математика, философия. Параллельно беру клиентские проекты чтобы прокачивать скилл на боевых задачах.',
    'ab.p3': 'Мне важен чистый код, продуманный дизайн и результат который реально работает. Если это твой подход — напиши.',

    'ab.fact1.k': 'ВОЗРАСТ',
    'ab.fact1.v': '18 лет',
    'ab.fact2.k': 'ЛОКАЦИЯ',
    'ab.fact2.v': 'Москва, Россия',
    'ab.fact3.k': 'ФОКУС',
    'ab.fact3.v': 'Фулстек-разработка',

    'ab.stack.title': 'Инструменты в ходу.',
    'ab.stack.sub': 'Выбираю инструменты под задачу, а не под хайп. Вот что использую чаще всего:',

    'pr.eyebrow': '// процесс',
    'pr.title': 'Как работаю.',
    'pr.sub': 'Просто, прозрачно, без сюрпризов. Вот что происходит после того как ты напишешь.',

    'pr.s1.n': '01',
    'pr.s1.t': 'Знакомство',
    'pr.s1.d': 'Обсуждаем задачу, аудиторию и как понять что всё получилось.',
    'pr.s2.n': '02',
    'pr.s2.t': 'Предложение',
    'pr.s2.d': 'Присылаю объём работ, сроки и стоимость. Без воды и допродаж.',
    'pr.s3.n': '03',
    'pr.s3.t': 'Дизайн',
    'pr.s3.d': 'Вайрфреймы, макеты, прототипы — увидишь всё до того как код написан.',
    'pr.s4.n': '04',
    'pr.s4.t': 'Разработка',
    'pr.s4.d': 'Еженедельные демо, чистые коммиты и staging-сайт куда можно заходить в любое время.',
    'pr.s5.n': '05',
    'pr.s5.t': 'Запуск',
    'pr.s5.d': 'Деплой, мониторинг, передача — плюс гарантийный период на баги.',
    'pr.s6.n': '06',
    'pr.s6.t': 'Поддержка',
    'pr.s6.d': 'По желанию — постоянное сопровождение, если нужен человек рядом.',

    'ct.eyebrow': '// давай пообщаемся',
    'ct.title': 'Есть проект на уме?',
    'ct.sub': 'Напиши через форму или в любой канал ниже. Отвечаю обычно в течение суток.',

    'ct.form.name': 'Как тебя зовут',
    'ct.form.email': 'Email',
    'ct.form.type': 'Тип проекта',
    'ct.form.type.web': 'Сайт',
    'ct.form.type.app': 'Мобильное приложение',
    'ct.form.type.bot': 'Бот / автоматизация',
    'ct.form.type.other': 'Что-то другое',
    'ct.form.msg': 'Расскажи о проекте',
    'ct.form.submit': 'Отправить',
    'ct.form.success': 'Готово к отправке! Должен открыться почтовый клиент. Если нет — напиши напрямую на flanthybio@gmail.com',

    'ct.tg': 'Написать в Telegram',
    'ct.gh': 'Открыть GitHub',

    'ct.info.tg.l': 'Telegram',
    'ct.info.email.l': 'Email',
    'ct.info.gh.l': 'GitHub',

    'footer.made': 'Сделано с любовью в Москве.',
    'footer.rights': '© 2026 Flanty. Все права защищены.',
  }
};
