export const WEDDING = {
  // bride/groom: monogram initials; *Full: first names, in display order
  bride: 'J',
  brideFull: 'Jaraaf',
  groom: 'MB',
  groomFull: 'Baba',
  hashtag: '#JaraafEtBaba',
  // Saturday 9 janvier 2027 — 17h Sénégal (UTC)
  date: new Date('2027-01-09T17:00:00Z'),
  dateLabel: 'Samedi 9 Janvier 2027',
  dateRoman: '09 · I · MMXXVII',
  dateRow: { day: '09', month: 'JANVIER', year: '2027' },
  timeLabel: '17 h 00',
  receptionLabel: '19 h 00',
  venue: 'Mosquée de la Zac',
  venueAddressLines: [
    'Mosquée de la Zac',
    'Thiès',
    'Sénégal',
  ],
  venueCity: 'Thiès, Sénégal',
  rsvpDeadline: '1er mai 2026',
  contactPhone: '+221 78 477 89 36',
  venueCoords: { lat: 14.829501, lng: -16.922029 },
  mapsLink:
    'https://www.google.com/maps/dir/?api=1&destination=14.829501,-16.922029',
  mapsEmbed:
    'https://www.google.com/maps?q=14.829501,-16.922029&z=17&output=embed',
};

export const SCHEDULE = [
  {
    time: '16:00',
    title: 'Cérémonie',
    place: 'Mosquée de la Zac, Thiès',
    description: 'L’échange des vœux et la signature des registres.',
    icon: 'rings',
  },
  {
    time: '17:30',
    title: "Vin d'honneur",
    place: 'Jardins de la villa',
    description: 'Champagne, mignardises et félicitations sous les manguiers.',
    icon: 'glass',
  },
  {
    time: '18:30',
    title: 'Réception',
    place: 'Grande salle',
    description: 'Un dîner servi aux chandelles, entre rires et discours.',
    icon: 'cutlery',
  },
  {
    time: '22:00',
    title: 'Soirée dansante',
    place: 'Sur la piste',
    description: 'Ouverture du bal, musique et danse jusqu’au bout de la nuit.',
    icon: 'music',
  },
];

