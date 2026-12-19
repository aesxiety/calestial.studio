import type { InvitationData } from "@/types/invitation";

export const exampleInvitation: InvitationData = {
  slug: "ari-saras",
  templateId: "balinese-classic",
  locale: "id-ID",
  status: "draft",
  cover: {
    eyebrow: "Pawiwahan",
    guestLabel: "Kepada Bapak/Ibu/Saudara/i",
    guestName: "Tamu Undangan",
    buttonLabel: "Buka Undangan",
    introLabel: "The Wedding of",
  },
  couple: {
    groom: {
      role: "groom",
      roleLabel: "Mempelai Pria",
      fullName: "I Gusti Agung Arya Mahendra",
      shortName: "Arya",
      parentMessage: "Putra pertama dari pasangan",
      parents: ["Bapak Ida Bagus Surya", "Ibu Gusti Ayu Laksmi"],
      address: "Denpasar, Bali",
      portrait: { src: "/images/mempelai_pria.jpeg", alt: "Foto mempelai pria" },
    },
    bride: {
      role: "bride",
      roleLabel: "Mempelai Wanita",
      fullName: "Ni Putu Saraswati Dewi",
      shortName: "Saras",
      parentMessage: "Putri pertama dari pasangan",
      parents: ["Bapak I Ketut Dharma", "Ibu Putu Ratih"],
      address: "Ubud, Bali",
      portrait: { src: "/images/mempelai_wanita.jpeg", alt: "Foto mempelai wanita" },
    },
  },
  event: {
    label: "PAWIWAHAN",
    sectionLabel: "Waktu & Tempat",
    date: "2027-10-17",
    timezone: "Asia/Makassar",
    startTime: "2027-10-17T13:00:00+08:00",
    endTime: "2027-10-17T17:00:00+08:00",
    venue: "Pura Tirta Raharja",
    address: "Jl. Raya Ubud, Gianyar, Bali",
    mapLabel: "Buka Peta",
    endLabel: "Sampai selesai",
  },
  countdown: {
    enabled: true,
    target: "2027-10-17T13:00:00+08:00",
  },
  welcome: {
    blessing: "Om Swastyastu",
    title: "Undangan Pawiwahan",
    message:
      "Atas Asung Kertha Wara Nugraha Tuhan Yang Maha Esa, kami bermaksud mengundang keluarga dan sahabat untuk hadir dalam momen sakral kami.",
  },
  quote: {
    text:
      "Dalam kebersamaan, semoga cinta tumbuh sebagai rumah yang hangat dan menghadirkan keteduhan bagi banyak hati.",
    attribution: "Doa untuk pasangan",
  },
  gift: {
    eyebrow: "Kehadiran Tanda Kasih",
    title: "Wedding Gift",
    message:
      "Tanpa mengurangi rasa hormat, tanda kasih dapat disampaikan melalui rekening berikut.",
    methods: [
      {
        label: "Bank Rakyat",
        accountName: "Arya Mahendra",
        accountNumber: "1234567890",
      },
    ],
  },
  gallery: {
    enabled: true,
    title: "Momen Bahagia",
    images: [
      { src: "/images/Gemini_Generated_Image_1.jpeg", alt: "Foto mempelai duduk bersama di taman bunga" },
      { src: "/images/Gemini_Generated_Image_2.jpeg", alt: "Foto mempelai berdiri bersama di gerbang bunga" },
      { src: "/images/Gemini_Generated_Image_3.jpeg", alt: "Foto pasangan mempelai dalam suasana romantis" },
      { src: "/images/Gemini_Generated_Image_4.jpeg", alt: "Foto mempelai berjalan bersama di taman" },
    ],
  },
  wishes: {
    enabled: true,
    rsvpTitle: "RSVP",
    rsvpEyebrow: "Konfirmasi Kehadiran",
    title: "Ucapan & Doa",
    prompt: "Tinggalkan ucapan dan doa terbaik Anda untuk mempelai.",
    initialWishes: [
      {
        name: "Keluarga Mahendra",
        message: "Semoga menjadi keluarga yang sakinah dan bahagia.",
        createdAt: "Baru saja",
      },
    ],
  },
  closing: {
    message:
      "Merupakan kehormatan dan kebahagiaan bagi kami apabila keluarga dan sahabat berkenan hadir serta memberikan doa restu.",
    blessing: "Om Santih Santih Santih Om",
  },
  footer: {
    label: "Digital Invitation",
    links: [
      { label: "Instagram", href: "#" },
      { label: "WhatsApp", href: "#" },
    ],
  },
  music: {
    enabled: true,
  },
};
