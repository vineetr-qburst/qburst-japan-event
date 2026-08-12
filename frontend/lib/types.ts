export type SpeakerAvatar =
  | { kind: "image"; src: string }
  | { kind: "initials"; text: string };

export interface Speaker {
  id: string;
  name: string;
  /** Subtitle, e.g. "LY Corporation • session lead" */
  title: string;
  avatar: SpeakerAvatar;
}

export interface AgendaItem {
  id: string;
  time: string;
  title: string;
  duration?: string;
  tag?: string;
  description?: string;
  speakerId?: string;
}

export interface EventInfoCard {
  label: string;
  primary: string;
  secondary: string;
  href?: string;
}

export interface EventData {
  id: string;
  title: string;
  description: string;
  date: string;
  endTime?: string;
  venue: string;
  bannerUrl: string;
  infoCards: EventInfoCard[];
  agenda: AgendaItem[];
  speakers: Speaker[];
}

export interface Booking {
  lineUserId: string;
  eventId: string;
  name: string;
  email: string;
  phone: string;
  seat: string;
  createdAt: string;
}

export interface LiffProfile {
  userId: string;
  displayName: string;
  pictureUrl?: string;
}
