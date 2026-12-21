export const contacts = {
  github: "https://github.com/krunpy0",
  telegram: "https://t.me/krunpy",
  email: "maksimglinin17984@gmail.com",
};

export type Slide = {
  src: string;
  alt: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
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
      slug: "scaninn",
      name: "ScanINN",
      tagline: english ? "Look up Russian companies and sole proprietors." : "Поиск и анализ российских компаний и ИП.",
      description:
        english ? "Search by tax ID or company name. ScanINN shows registration details, revenue and taxes paid using data from the Russian Federal Tax Service and DaData. Each profile lists sources and update dates. Ask the AI assistant about a company and save its answers." : "Введите ИНН или название компании. ScanINN покажет реквизиты, доходы и сумму налогов по данным ФНС и DaData. В карточке указаны источники и даты обновления. В чате можно задать ИИ вопрос о компании и сохранить ответ.",
      role: english ? "Creator and developer" : "Автор и разработчик",
      stack: ["Go", "Next.js", "TypeScript", "PostgreSQL"],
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
        english ? "The bot sends you the Grand Prix schedule. Choose which practice sessions, qualifiers and races to follow and how early to get a reminder. I added cards with track maps and session results, and set up caching for completed races." : "Бот присылает расписание Гран-при. Вы выбираете, о каких тренировках, квалификациях и гонках напомнить и за сколько времени до старта. Я добавил карточки со схемами трасс и результатами заездов. Ещё я настроил кеширование результатов завершённых гонок.",
      role: english ? "Contributor" : "Контрибьютор",
      stack: ["Python", "aiogram", "Pillow", "PostgreSQL"],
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
