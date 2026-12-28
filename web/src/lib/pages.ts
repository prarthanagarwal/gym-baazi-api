type Info = { title: string; description: string };

export const home: Info = {
  title: 'GymBaazi: your no fuss gym buddy',
  description: 'Plan your training, log every set and see your progress. An iPhone workout tracker with 703 exercises in 3D, a rest timer and no account.',
};

export const pages: Record<string, Info> = {
  '/': home,
  '/help': {
    title: 'Help Center | GymBaazi',
    description: 'Get help with GymBaazi, the iPhone workout tracker. Your question goes straight to the developer.',
  },
  '/contact': {
    title: 'Contact | GymBaazi',
    description: 'Write to the developer of GymBaazi with a question, a bug or an idea.',
  },
  '/privacy': {
    title: 'Privacy Policy | GymBaazi',
    description: 'Your workouts stay on your iPhone. See what GymBaazi stores, what can leave your phone, and when.',
  },
  '/terms': {
    title: 'Terms of Service | GymBaazi',
    description: 'The terms for using the GymBaazi iPhone app and gymbaazi.app.',
  },
};

export const notFound: Info = {
  title: 'Page not found | GymBaazi',
  description: 'This page doesn’t exist. The link may be old or mistyped.',
};
