export const contacts = {
  github: "https://github.com/krunpy0",
  telegram: "https://t.me/krunpy",
  email: "maksimglinin17984@gmail.com",
};

export type Slide = {
  src: string;
  alt: string;
  video?: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  story: string;
  technical: string;
  role: string;
  stack: string[];
  repo: string;
  product?: { url: string; label: string };
  slides: Slide[];
};

export function getProjects(english = false): Project[] {
  return [
    {
      slug: "moodila",
      name: "Moodila",
      tagline: english ? "A mood journal to share with the people closest to you." : "Дневник настроения для себя и близких.",
      description:
        english ? "Log your mood with a tap. Add text, a photo or a voice note, then choose which friends can see your entry, react or comment. The calendar shows how your mood changed over the month." : "Отметьте настроение одним касанием. К записи можно добавить текст, фото или голосовую заметку. Вы сами выбираете, кто из друзей увидит запись и сможет оставить реакцию или комментарий. В календаре видно, как менялось настроение за месяц.",
      role: english ? "Creator and developer" : "Автор и разработчик",
      stack: ["Go", "React", "Vite", "PostgreSQL"],
      story: english
        ? "A friend pointed out that on a rough day, tapping an emotion can feel easier than writing a message. That’s where Moodila started."
        : "Однажды друг заметил, что в тяжёлый день проще нажать на эмоцию, чем написать кому-то сообщение. С этого и началась Moodila.",
      technical: english
        ? "The Go API checks in PostgreSQL whether the friendship is confirmed and whether the author shared the entry with the reader. It paginates the feed after applying both checks."
        : "Когда API на Go запрашивает ленту в PostgreSQL, он проверяет, подтверждена ли дружба и открыл ли автор запись этому человеку. Лента разбивается на страницы после этих проверок.",
      repo: "https://github.com/krunpy0/moodila",
      product: { url: "https://moodila.krunpy.ru", label: english ? "Visit website" : "Открыть сайт" },
      slides: [
        { src: "/images/moodila/home-journal.webp", alt: english ? "Journal with a quick mood check-in and entries from the past week" : "Дневник с быстрой отметкой настроения и записями за неделю" },
        { src: "/images/moodila/calendar-sakura-light.webp", alt: english ? "Mood calendar in the light Sakura theme" : "Календарь настроения в светлой теме «Сакура»" },
        { src: "/images/moodila/entry-editor.webp", alt: english ? "Entry editor with mood and tag options" : "Редактор записи с выбором настроения и тегов" },
        { src: "/images/moodila/analytics-insights.webp", alt: english ? "Monthly mood chart and statistics" : "График настроения и статистика за месяц" },
        { src: "/images/moodila/friends-feed.webp", alt: english ? "Friends’ posts with reactions and comments" : "Лента записей друзей с реакциями и комментариями" },
        { src: "/images/moodila/desktop-home.webp", alt: english ? "Moodila journal on desktop" : "Дневник Moodila на компьютере" },
      ],
    },
    {
      slug: "deti-apofeoza",
      name: english ? "Deti Apofeoza" : "Дети Апофеоза",
      tagline: english ? "Website for a pop-rock band from Miass." : "Сайт поп-рок-группы из Миасса.",
      description: english
        ? "The band’s website brings together upcoming shows, a concert archive, live videos, member portraits and booking contacts."
        : "На сайте группы собраны афиша, архив концертов, записи выступлений, портреты участников и контакты для организаторов.",
      role: english ? "Designer and developer" : "Дизайнер и разработчик",
      stack: ["Next.js", "React", "TypeScript"],
      story: english
        ? "I built the band’s website from start to launch, including design, development, content setup and publishing."
        : "Сделал сайт для группы под ключ: разработал дизайн, собрал сайт, настроил наполнение и публикацию.",
      technical: english
        ? "Next.js builds the static site. The band can edit concert listings, photos and text in a Git-based CMS, preview changes and publish them to the GitHub repository. The site runs on GitHub Pages, so the client has no hosting fees."
        : "Next.js собирает статический сайт. В админке на базе Git (Git-based CMS) группа может редактировать афишу, фотографии и тексты, смотреть изменения перед публикацией и сохранять их в репозиторий GitHub. Сайт размещён на GitHub Pages, поэтому заказчик не платит за хостинг.",
      repo: "https://github.com/krunpy0/deti-apofeoza",
      product: { url: "https://detiapofeoza.ru", label: english ? "Visit website" : "Открыть сайт" },
      slides: [
        { src: "/images/deti-apofeoza/home.webp", video: "/images/deti-apofeoza/site-demo.mp4", alt: english ? "Website walkthrough" : "Видеообзор сайта" },
        { src: "/images/deti-apofeoza/home.webp", alt: english ? "Band emblem on the homepage" : "Эмблема группы на главной странице" },
        { src: "/images/deti-apofeoza/hero-scroll.webp", alt: english ? "Homepage artwork during scrolling" : "Обложка главной страницы при прокрутке" },
        { src: "/images/deti-apofeoza/featured-video.webp", alt: english ? "Featured live performance on the homepage" : "Запись выступления на главной странице" },
        { src: "/images/deti-apofeoza/home-sections.webp", alt: english ? "Concerts and band information on the homepage" : "Концерты и информация о группе на главной странице" },
        { src: "/images/deti-apofeoza/concerts.webp", alt: english ? "Concert archive with posters" : "Архив концертов с афишами" },
        { src: "/images/deti-apofeoza/media.webp", alt: english ? "Live videos on the media page" : "Записи выступлений на странице медиа" },
        { src: "/images/deti-apofeoza/portraits.webp", alt: english ? "Band member portrait gallery" : "Галерея портретов участников" },
        { src: "/images/deti-apofeoza/portrait-viewer.webp", alt: english ? "Band member portrait in the full-screen viewer" : "Портрет участника в полноэкранном просмотре" },
        { src: "/images/deti-apofeoza/contacts.webp", alt: english ? "Booking contacts and band information" : "Контакты для организаторов и информация о группе" },
      ],
    },
    {
      slug: "scaninn",
      name: "ScanINN",
      tagline: english ? "Look up Russian companies and sole proprietors." : "Поиск и анализ российских компаний и ИП.",
      description:
        english ? "Search by tax ID or company name. ScanINN shows registration details, revenue and taxes paid using data from the Russian Federal Tax Service and DaData. Each profile lists sources and update dates. Ask the AI assistant about a company and save its answers." : "Введите ИНН или название компании. ScanINN покажет реквизиты, доходы и сумму налогов по данным ФНС и DaData. В карточке указаны источники и даты обновления. В чате можно задать ИИ вопрос о компании и сохранить ответ.",
      role: english ? "Creator and developer" : "Автор и разработчик",
      stack: ["Go", "Next.js", "TypeScript", "PostgreSQL"],
      story: english
        ? "I wanted to make it easier to tell companies with similar names apart and check where the numbers came from."
        : "Мне хотелось быстрее различать компании с похожими названиями и сразу видеть, откуда взялись цифры в карточке.",
      technical: english
        ? "The Go backend gathers data from DaData and public registries. The Next.js interface shows sources and update dates alongside the company details so you can check the records behind an answer."
        : "Бэкенд на Go собирает сведения из DaData и открытых реестров. В интерфейсе на Next.js рядом с данными компании видны источники и даты обновления, поэтому ответ ассистента можно сверить с исходными записями.",
      repo: "https://github.com/krunpy0/company-search",
      slides: [
        { src: "/images/scaninn/landing.webp", alt: english ? "ScanINN search page" : "Стартовая страница ScanINN с полем для запроса" },
        { src: "/images/scaninn/companies-search.webp", alt: english ? "Company search results by name" : "Результаты поиска компаний по названию" },
        { src: "/images/scaninn/company-card.webp", alt: english ? "Company profile with registration details" : "Карточка компании с регистрационными данными" },
        { src: "/images/scaninn/chat-empty.webp", alt: english ? "AI chat with sample questions about a company" : "ИИ-чат с примерами запросов для анализа компании" },
      ],
    },
    {
      slug: "f1-notify-bot",
      name: "F1 Notify Bot",
      tagline: english ? "Formula 1 session reminders on Telegram." : "Telegram-бот с напоминаниями о заездах Формулы-1.",
      description:
        english ? "The bot sends you the Grand Prix schedule. Choose which practice sessions, qualifying sessions and races to follow, and how early to get a reminder." : "Бот присылает расписание Гран-при. Ты выбираешь, о каких тренировках, квалификациях и гонках напомнить и за сколько времени до старта.",
      role: english ? "Contributor" : "Контрибьютор",
      stack: ["Python", "aiogram", "Pillow", "PostgreSQL"],
      story: english
        ? "I worked on the parts fans see in the chat, from circuit maps and race covers to result cards. I also worked on making reminders more reliable."
        : "Я делал то, что болельщики видят прямо в чате: схемы трасс, обложки гонок и карточки результатов. Ещё я занимался надёжностью напоминаний.",
      technical: english
        ? "I rendered race cards with Pillow and cached results from completed races. I also worked on the delivery queue and fixed duplicate reminders caused by workers running concurrently."
        : "Я генерировал карточки гонок через Pillow и добавил кэш результатов прошедших гонок. В очереди отправки исправил ошибку, из-за которой несколько воркеров могли отправить одно напоминание дважды.",
      repo: "https://github.com/il1mated/f1-notify-bot",
      product: { url: "https://t.me/notifyf1_bot", label: english ? "Open bot" : "Открыть бота" },
      slides: [
        { src: "/images/f1/telegram.png", alt: english ? "Telegram reminder for the Abu Dhabi Grand Prix" : "Сообщение бота в Telegram перед Гран-при Абу-Даби" },
        { src: "/images/f1/yas-marina.png", alt: english ? "Abu Dhabi Grand Prix card with a Yas Marina circuit map" : "Карточка Гран-при Абу-Даби со схемой трассы Яс-Марина" },
        { src: "/images/f1/reminders.png", alt: english ? "Reminder subscription confirmation" : "Карточка подтверждения подписки на напоминания" },
        { src: "/images/f1/help.png", alt: english ? "Bot information with both developers’ profiles" : "Карточка бота с профилями обоих разработчиков" },
      ],
    },
  ];
}

export const projects = getProjects();
