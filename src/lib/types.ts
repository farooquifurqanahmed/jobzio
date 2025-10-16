export type Job = {
  id: string;
  title: string;
  companyName: string;
  companyLogoId: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  description: string;
  requirements: string[];
};

export type Freelancer = {
  id: string;
  name: string;
  avatarId: string;
  tagline: string;
  skills: string[];
  rate: string;
  rating: number;
  reviews: number;
  location: string;
  profileSummary: string;
  experience: { title: string; company: string; duration: string }[];
  portfolio: { id: string, title: string; description: string; imageId: string; }[];
};

export type Message = {
  id: string;
  sender: 'me' | 'other';
  text: string;
  timestamp: string;
  avatarId: string;
};

export type Conversation = {
  id: string;
  participant: {
    name: string;
    avatarId: string;
  };
  lastMessage: string;
  timestamp: string;
  unread: boolean;
};
