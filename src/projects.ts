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

export const projects: Project[] = [
  {
    slug: "moodila",
    name: "Moodila",
    tagline: "Дневник настроения для себя и близких.",
    description:
      "Отметьте настроение одним касанием и выберите, кто из друзей увидит запись. Если хочется рассказать о дне подробнее, добавьте текст, фото или голосовую заметку. Друзья могут оставить реакцию или комментарий. Календарь показывает, как менялось настроение за месяц.",
    role: "Автор и разработчик",
    stack: ["Go", "React", "Vite", "PostgreSQL"],
    repo: "https://github.com/krunpy0/moodila",
    product: { url: "https://moodila.krunpy.ru", label: "Открыть сайт" },
    slides: [
      { src: "/images/moodila/home-journal.webp", alt: "Дневник с быстрой отметкой настроения и записями за неделю" },
      { src: "/images/moodila/calendar-sakura-light.webp", alt: "Календарь настроения в светлой теме «Сакура»" },
      { src: "/images/moodila/entry-editor.webp", alt: "Редактор записи с выбором настроения и тегов" },
      { src: "/images/moodila/analytics-insights.webp", alt: "График настроения и статистика за месяц" },
      { src: "/images/moodila/friends-feed.webp", alt: "Лента записей друзей с реакциями и комментариями" },
      { src: "/images/moodila/desktop-home.webp", alt: "Дневник Moodila на компьютере" },
    ],
  },
  {
    slug: "scaninn",
    name: "ScanINN",
    tagline: "Поиск и анализ российских компаний и ИП.",
    description:
      "Введите ИНН или название компании. ScanINN покажет в одной карточке реквизиты, доходы и налоги по данным ФНС и DaData. Рядом с данными указаны источники и даты обновления. В чате можно задать ИИ вопрос о компании и сохранить ответ.",
    role: "Автор и разработчик",
    stack: ["Go", "Next.js", "TypeScript", "PostgreSQL"],
    repo: "https://github.com/krunpy0/company-search",
    slides: [
      { src: "/images/scaninn/landing.webp", alt: "Стартовая страница ScanINN с полем для запроса" },
      { src: "/images/scaninn/companies-search.webp", alt: "Результаты поиска компаний по названию" },
      { src: "/images/scaninn/company-card.webp", alt: "Карточка компании с регистрационными данными" },
      { src: "/images/scaninn/chat-empty.webp", alt: "ИИ-чат с примерами запросов для анализа компании" },
    ],
  },
  {
    slug: "f1-notify-bot",
    name: "F1 Notify Bot",
    tagline: "Telegram-бот с напоминаниями о заездах Формулы-1.",
    description:
      "Я добавил в бот карточки со схемами трасс и результатами заездов. Ещё я настроил кеширование результатов завершённых гонок. Бот присылает расписание Гран-при. Вы выбираете, о каких тренировках, квалификациях и гонках напомнить и когда прислать уведомление. Можно выбрать сессии и настроить время уведомлений. Я добавил карточки со схемами трасс и результатами заездов, а также кеширование результатов завершённых гонок.",
    role: "Контрибьютор",
    stack: ["Python", "aiogram", "Pillow", "PostgreSQL"],
    repo: "https://github.com/il1mated/f1-notify-bot",
    product: { url: "https://t.me/notifyf1_bot", label: "Открыть бота" },
    slides: [
      { src: "/images/f1/telegram.png", alt: "Сообщение бота в Telegram перед Гран-при Абу-Даби" },
      { src: "/images/f1/yas-marina.png", alt: "Карточка Гран-при Абу-Даби со схемой трассы Яс-Марина" },
      { src: "/images/f1/reminders.png", alt: "Карточка подтверждения подписки на напоминания" },
      { src: "/images/f1/help.png", alt: "Карточка бота с профилями обоих разработчиков" },
    ],
  },
];
