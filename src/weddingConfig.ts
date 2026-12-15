/** Single source of truth for this couple's details. Change them here only. */
export const wedding = {
  brideName: 'Nadeesha',
  groomName: 'Shaminga',
  brideParents: ['Mr. Ajith Jayasinghe', 'Mrs. Nirosha Dissanayake'],
  groomParents: ['Mr. Nihal Pathirana', 'Mrs. Seetha Nandani Karunathilaka'],

  /** Ceremony start, Sri Lanka time. */
  startsAt: '2027-01-28T10:30:00+05:30',
  weekday: 'Thursday',
  day: '28',
  dayOrdinal: '28th',
  month: 'January',
  year: '2027',
  shortDate: '28 · 01 · 2027',
  time: '10:30 AM',
  /** UTC start/end for the "Add to Google Calendar" button (10:30 AM – 3:30 PM). */
  calendarDates: '20270128T050000Z/20270128T100000Z',

  timeline: [
    { time: '10:30 AM', label: 'Guest Arrivals' },
    { time: '11:10 AM', label: 'Poruwa Ceremony' },
  ],

  venueName: 'Manora Heritage Hotel',
  venueCity: 'Dambadeniya',

  photos: {
    bride: '/a/bride-portrait.jpg',
    groom: '/a/groom-portrait.jpg',
    couple: '/a/c.jpeg',
  },

  /**
   * Apps Script web app URL (ends with /exec) that saves RSVPs and wishes.
   * If google-apps-script/code.gs is redeployed under a new URL, update it here.
   */
  googleScriptUrl: 'https://script.google.com/macros/s/AKfycbyM2ejAWloTxt7cB4YSpD_L02GALVYPi9UitEVX1m9CTtxC6268hcqqVqDFqpI72hrm/exec',
};

export const coupleNames = `${wedding.brideName} & ${wedding.groomName}`;
export const venueFull = `${wedding.venueName}, ${wedding.venueCity}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueFull)}`;
export const calendarUrl = `https://www.google.com/calendar/render?${new URLSearchParams({
  action: 'TEMPLATE',
  text: `${coupleNames} Wedding`,
  dates: wedding.calendarDates,
  details: 'We are excited to celebrate with you!',
  location: venueFull,
})}`;
