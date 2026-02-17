export const languages = {
  en: 'English',
  'zh-hk': '繁體中文',
} as const;

export type Language = keyof typeof languages;

export const defaultLang: Language = 'en';

export const ui = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.events': 'Events',
    'nav.blog': 'Blog',
    'nav.resources': 'Resources',

    // Home page
    'home.hero.title': 'Hong Kong Python User Group',
    'home.hero.subtitle': 'A community for Python enthusiasts in Hong Kong',
    'home.hero.cta': 'Join Our Meetup',
    'home.events.title': 'Upcoming Events',
    'home.events.none': 'No upcoming events. Check back soon!',
    'home.events.viewall': 'View All Events',
    'home.social.title': 'Connect With Us',

    // About page
    'about.title': 'About Us',
    'about.history.title': 'Our Story',
    'about.history.content': 'Hong Kong Python User Group (HKPUG) was re-established in 2011 to serve as a local user group for the international Python community. We organize local Python events, workshops, and meetups regularly.',
    'about.mission.title': 'What We Do',
    'about.mission.content': 'We bring together Python enthusiasts in Hong Kong - developers, data scientists, students, and hobbyists. Our mission is to foster a warm, welcoming community where people can learn, share, and connect over their love of Python.',

    // Events page
    'events.title': 'Events',
    'events.menu.title': 'Python Estate Tea House',
    'events.menu.subtitle': '蟒蛇茶餐廳',
    'events.menu.setA': 'Set A',
    'events.menu.setB': 'Set B',
    'events.menu.freeDrink': 'Drinks Included',
    'events.menu.coldAir': '* Air Conditioned *',
    'events.menu.cashOnly': '* Cash Only *',
    'events.menu.takeout': '* Takeout Available *',
    'events.menu.soldOut': 'Sold Out',
    'events.menu.upcoming': 'Upcoming Events',
    'events.menu.past': 'Past Archive',
    'events.menu.none': 'No upcoming events scheduled.',
    'events.menu.meetup.link': 'View on Meetup.com',
    'events.menu.photoRef': 'Photo for reference only',

    // Blog page
    'blog.title': 'Blog & News',
    'blog.readmore': 'Read More',
    'blog.noposts': 'No posts yet.',

    // Resources page
    'resources.title': 'Resources',
    'resources.python.title': 'Python Documentation',
    'resources.learn.title': 'Learning Resources',
    'resources.pycons.title': 'PyCons in Asia',

    // Footer
    'footer.rights': 'Hong Kong Python User Group',
  },
  'zh-hk': {
    // Navigation
    'nav.home': '首頁',
    'nav.about': '關於我們',
    'nav.events': '活動',
    'nav.blog': '博客',
    'nav.resources': '資源',

    // Home page
    'home.hero.title': '香港 Python 用家群',
    'home.hero.subtitle': '香港 Python 愛好者的社群',
    'home.hero.cta': '加入我們的 Meetup',
    'home.events.title': '即將舉行的活動',
    'home.events.none': '暫無即將舉行的活動，請密切留意！',
    'home.events.viewall': '查看所有活動',
    'home.social.title': '聯繫我們',

    // About page
    'about.title': '關於我們',
    'about.history.title': '我們的故事',
    'about.history.content': '香港 Python 用家群（HKPUG）於 2011 年重新成立，作為國際 Python 社群的本地用家群。我們定期舉辦本地 Python 活動、工作坊和聚會。',
    'about.mission.title': '我們的使命',
    'about.mission.content': '我們凝聚了香港的 Python 愛好者 — 開發者、數據科學家、學生和業餘愛好者。我們的使命是培育一個溫暖、友善的社群，讓大家可以學習、分享，並因對 Python 的熱愛而連結。',

    // Events page
    'events.title': '活動',
    'events.menu.title': '蟒蛇茶餐廳',
    'events.menu.subtitle': 'Python Estate Tea House',
    'events.menu.setA': '常餐 A',
    'events.menu.setB': '特餐 B',
    'events.menu.freeDrink': '奉送飲品',
    'events.menu.coldAir': '* 冷氣開放 *',
    'events.menu.cashOnly': '* 只收現金 *',
    'events.menu.takeout': '* 歡迎外賣 *',
    'events.menu.soldOut': '暫停供應',
    'events.menu.upcoming': '即將舉行',
    'events.menu.past': '昔日回顧',
    'events.menu.none': '暫無即將舉行的活動。',
    'events.menu.meetup.link': '在 Meetup.com 上查看',
    'events.menu.photoRef': '圖片只供參考',

    // Blog page
    'blog.title': '博客與新聞',
    'blog.readmore': '閱讀更多',
    'blog.noposts': '暫無文章。',

    // Resources page
    'resources.title': '資源',
    'resources.python.title': 'Python 文檔',
    'resources.learn.title': '學習資源',
    'resources.pycons.title': '亞洲 PyCons',

    // Footer
    'footer.rights': '香港 Python 用家群',
  },
} as const;
