export const projects = [
  {
    id: 'the-screening-room',
    title: 'The Screening Room',
    category: 'Full Stack',
    description:
      'Find a film that fits your mood, favorite genres, streaming subscriptions, and time available. Save picks to a watchlist and discuss films with other viewers.',
    tags: ['React', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'TMDB API'],
    liveUrl: 'https://the-screening-room-nu.vercel.app/',
    repoUrl: 'https://github.com/yashuzuwakia/the-screening-room',
    featured: true,
    caseStudy:
      'A long list of films still leaves the viewer with a decision. I built a four-question flow that takes mood, genre, streaming services and available time into account. It filters out unsuitable options, scores the rest and presents a shortlist. A local catalog keeps the flow usable when the movie API is unavailable.',
  },
  {
    id: 'voicenote-studio',
    title: 'VoiceNote Studio',
    category: 'Video Editor',
    description:
      'Share a song without appearing on camera, or tell a story through a text conversation. Turn voice recordings and chat messages into a vertical video.',
    tags: ['React', 'TypeScript', 'Web Audio API', 'Canvas API'],
    liveUrl: 'https://yashuzuwakia.github.io/VoiceNote-Studio/',
    repoUrl: 'https://github.com/yashuzuwakia/VoiceNote-Studio',
    featured: true,
    caseStudy:
      'I built VoiceNote Studio for singers who want to share their voice but feel shy about posting a performance. A cover can start with a friend asking, “Can I hear what you’ve been working on?” The singer replies with a voice note, and that exchange becomes the video. Creators can also script their own conversations. I built a shared timeline so they can trim the audio, adjust when each message appears and preview the result before exporting.',
  },
  {
    id: 'nyra',
    title: 'Nyra Namkeen',
    category: 'Business Website',
    description:
      'A product catalog for an Indian snack brand. Shoppers can explore the range, compare packs and contact the business.',
    tags: ['Product catalog', 'Responsive design', 'Vercel'],
    liveUrl: 'https://www.nyranamkeen.com/',
    repoUrl: 'https://github.com/yashuzuwakia/nyra-namkeen',
    featured: true,
    caseStudy:
      'Customers need to recognize the pack they see in a shop. I put packaging photos alongside the product names and descriptions, highlighted individual snacks on the homepage and gave visitors a direct route to the full range and contact details.',
  },
  {
    id: 'video-search',
    title: 'Video Search',
    category: 'API App',
    description:
      'Search YouTube videos and watch them in an embedded player, powered by the YouTube Data API v3.',
    tags: ['React', 'YouTube Data API'],
    liveUrl: 'https://yashuzuwakia.github.io/VideoSearch/',
    repoUrl: 'https://github.com/yashuzuwakia/VideoSearch',
    featured: false,
  },
  {
    id: 'image-search',
    title: 'Image Search',
    category: 'API App',
    description:
      'Find high-quality photos instantly with a responsive image grid backed by the Unsplash API.',
    tags: ['React', 'Unsplash API'],
    liveUrl: 'https://yashuzuwakia.github.io/image/',
    repoUrl: 'https://github.com/yashuzuwakia/image',
    featured: false,
  },
  {
    id: 'movie-search',
    title: 'Movie & TV Search',
    category: 'API App',
    description:
      'Real-time movie and series search powered by The Movie Database API, with type filtering, poster cards, and a glassmorphism UI.',
    tags: ['React', 'Axios', 'TMDB API'],
    liveUrl: 'https://yashuzuwakia.github.io/Movie-Search/',
    repoUrl: 'https://github.com/yashuzuwakia/Movie-Search',
    featured: false,
  },
];
