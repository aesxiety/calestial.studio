import type { InvitationData } from "@/types/invitation";

export const wiraRakaInvitation: InvitationData = {
  slug: "wira-raka",
  templateId: "balinese-classic",
  locale: "id-ID",
  status: "published",
  cover: {
    eyebrow: "Pawiwahan",
    guestLabel: "Kepada Bapak/Ibu/Saudara/i",
    guestName: "Tamu Kehormatan",
    buttonLabel: "Buka Undangan",
    introLabel: "The Wedding Celebration",
  },
  couple: {
    groom: {
      role: "groom",
      roleLabel: "Mempelai Pria",
      fullName: "I Wayan Wira Santosa",
      shortName: "Wira",
      parentMessage: "Putra kedua dari",
      parents: ["Bapak I Made Artha", "Ibu Ketut Sari"],
      address: "Sanur, Bali",
      portrait: { src: "/images/profile-arya.svg", alt: "Ilustrasi profil Wira" },
    },
    bride: {
      role: "bride",
      roleLabel: "Mempelai Wanita",
      fullName: "Ni Luh Putu Raka Dewi",
      shortName: "Raka",
      parentMessage: "Putri tunggal dari",
      parents: ["Bapak I Nyoman Candra", "Ibu Ni Made Ayu"],
      address: "Denpasar, Bali",
      portrait: { src: "/images/profile-saras.svg", alt: "Ilustrasi profil Raka" },
    },
  },
  event: {
    label: "UPACARA PERNIKAHAN",
    sectionLabel: "Waktu & Tempat",
    date: "2027-12-12",
    timezone: "Asia/Makassar",
    startTime: "2027-12-12T11:00:00+08:00",
    endTime: "2027-12-12T16:00:00+08:00",
    venue: "Taman Kupu Kuning",
    address: "Jl. Raya Canggu, Badung, Bali",
    mapLabel: "Lihat Lokasi",
    endLabel: "Sampai selesai",
  },
  countdown: {
    enabled: true,
    target: "2027-12-12T11:00:00+08:00",
  },
  welcome: {
    blessing: "Om Swastyastu",
    title: "Momen Sakral Kami",
    message:
      "Dengan penuh sukacita, kami mengundang keluarga dan sahabat untuk merayakan awal perjalanan hidup bersama.",
  },
  quote: {
    text:
      "Semoga cinta menjadi terang dalam setiap langkah dan kasih tumbuh dalam setiap musim hidup.",
    attribution: "Doa restu keluarga",
  },
  gift: {
    eyebrow: "Tanda Kasih",
    title: "Wedding Gift",
    message:
      "Doa restu adalah hadiah utama. Apabila berkenan, tanda kasih dapat disampaikan melalui rekening berikut.",
    methods: [
      {
        label: "Bank Nusantara",
        accountName: "Wira Santosa",
        accountNumber: "9876543210",
      },
    ],
  },
  gallery: {
    enabled: true,
    title: "Cerita Bahagia",
    images: [
      { src: "/images/gallery-aryasara-04.svg", alt: "Ilustrasi perayaan pertama" },
      { src: "/images/gallery-aryasara-03.svg", alt: "Ilustrasi perayaan kedua" },
      { src: "/images/gallery-aryasara-02.svg", alt: "Ilustrasi perayaan ketiga" },
      { src: "/images/gallery-aryasara-01.svg", alt: "Ilustrasi perayaan keempat" },
    ],
  },
  wishes: {
    enabled: true,
    rsvpTitle: "Konfirmasi",
    rsvpEyebrow: "Kehadiran",
    title: "Ucapan & Doa",
    prompt: "Bagikan doa dan harapan terbaik untuk Wira dan Raka.",
    initialWishes: [
      {
        name: "Sahabat Dekat",
        message: "Selamat menempuh hidup baru. Semoga selalu dilimpahi kebahagiaan.",
        createdAt: "Baru saja",
      },
    ],
  },
  closing: {
    message:
      "Atas kehadiran dan doa restu Anda, kami ucapkan terima kasih yang tulus.",
    blessing: "Om Santih Santih Santih Om",
  },
  footer: {
    label: "Undangan Digital",
    links: [
      { label: "Instagram", href: "#" },
      { label: "WhatsApp", href: "#" },
    ],
  },
  music: {
    enabled: true,
  },
};
