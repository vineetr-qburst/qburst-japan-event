export interface Speaker {
  id: string;
  name: string;
  title: string;
  photoUrl: string;
}

export interface AgendaItem {
  id: string;
  time: string;
  title: string;
  speakerId?: string;
}

export interface EventData {
  id: string;
  title: string;
  description: string;
  date: string;
  venue: string;
  bannerUrl: string;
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
