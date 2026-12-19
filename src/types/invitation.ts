export type MediaAsset = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  credit?: string;
};

export type ExternalLink = {
  label: string;
  href: string;
};

export type Profile = {
  fullName: string;
  shortName?: string;
  role: "groom" | "bride";
  roleLabel: string;
  parentMessage?: string;
  parents?: string[];
  address?: string;
  socialLinks?: ExternalLink[];
  portrait?: MediaAsset;
};

export type PaymentMethod = {
  label: string;
  accountName: string;
  accountNumber: string;
};

export type Wish = {
  name: string;
  message: string;
  createdAt: string;
};

export type InvitationData = {
  slug: string;
  templateId: "balinese-classic";
  locale: "id-ID";
  status: "draft" | "published";
  cover: {
    eyebrow?: string;
    guestLabel?: string;
    guestName?: string;
    buttonLabel: string;
    introLabel?: string;
    background?: MediaAsset;
  };
  couple: {
    groom: Profile;
    bride: Profile;
  };
  event: {
    label: string;
    sectionLabel?: string;
    date: string;
    timezone: string;
    startTime: string;
    endTime?: string;
    venue: string;
    address: string;
    mapLabel?: string;
    endLabel?: string;
  };
  countdown: {
    enabled: boolean;
    target: string;
  };
  welcome: {
    blessing?: string;
    title?: string;
    message: string;
  };
  quote?: {
    text: string;
    attribution?: string;
  };
  gift?: {
    title?: string;
    eyebrow?: string;
    message: string;
    methods: PaymentMethod[];
  };
  gallery: {
    enabled: boolean;
    title: string;
    images: MediaAsset[];
  };
  wishes: {
    enabled: boolean;
    rsvpTitle?: string;
    rsvpEyebrow?: string;
    title: string;
    prompt: string;
    initialWishes?: Wish[];
  };
  closing: {
    message: string;
    blessing?: string;
  };
  footer?: {
    label?: string;
    links: ExternalLink[];
  };
  music?: {
    enabled: boolean;
    label?: string;
  };
};
