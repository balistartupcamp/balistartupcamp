import Event from '@/datas/event.json';

export const whatsappLink = (phone: string, message: string) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

// Until the registration form link is published, "Daftar" goes to the event coordinator (first admin) so the button is never dead.
export const registrationHref = Event.registrationUrl || whatsappLink(Event.admins[0].phone, Event.registrationMessage);

export const sponsorHref = whatsappLink(Event.admins[0].phone, Event.sponsorMessage);
