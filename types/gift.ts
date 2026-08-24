export interface MusicCue {
  time: number;
  text: string;
}

export type MediaItem = {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  alt?: string;
};

export interface GiftData {
  slug: string;
  recipientName: string;
  senderName: string;

  intro: {
    eyebrow: string;
    title: string;
    subtitle: string;
    buttonText: string;
  };

  mediaTitle: string;
  media: MediaItem[];

  wishes: string[];

  teaser: {
    eyebrow: string;
    title: string;
    buttonText: string;
  };

  music: {
    src: string;
    title: string;
    artist: string;
    musicCues?: MusicCue[];
  };

  gift: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openText: string;
    revealTitle: string;
    revealSubtitle: string;
    image: string;
  };

  secret: {
    eyebrow?: string;
    title: string;
    message: string;
  };

  ending: {
    eyebrow: string;
    title: string;
    subtitle: string;
    replay: string;
  };
}
