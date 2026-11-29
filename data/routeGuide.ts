import { routes, type Route, type RouteFAQ } from '@/data/routes';
import { vehicles } from '@/data/fleet';

/** Vehicles offered on long-distance cross-border trips (excludes coaches and vehicles without photos). */
export const crossBorderVehicles = vehicles.filter(v => v.image && v.passengers <= 14);

export function reverseRoute(route: Route): Route | undefined {
  return route.reverseSlug ? routes.find(r => r.slug === route.reverseSlug) : undefined;
}

/**
 * Questions every cross-border traveller asks, worded for the specific route.
 * Combined with the route's own FAQs on the page and in FAQPage structured data.
 */
export function generalCrossBorderFaqs(route: Route): RouteFAQ[] {
  const yukon = vehicles.find(v => v.slug === 'gmc-yukon-xl');
  const sprinter = vehicles.find(v => v.slug === 'mercedes-sprinter');
  return [
    {
      question: `Will the same car and chauffeur take me all the way from ${route.from} to ${route.to}?`,
      answer: `Yes. This is a private, door-to-door transfer: your chauffeur collects you in ${route.from}, drives you through the ${route.border} border and drops you at your address in ${route.to}, without changing vehicles.`,
    },
    {
      question: `How much luggage can I bring?`,
      answer: `It depends on the vehicle. ${yukon ? `Our ${yukon.name} takes up to ${yukon.passengers} passengers and around ${yukon.luggage} large suitcases` : 'Our SUVs take a family and their suitcases'}${sprinter ? `, while the ${sprinter.name} carries up to ${sprinter.passengers} passengers and ${sprinter.luggage} cases` : ''}. Tell us your bag count when booking and we will match the vehicle to it. This is a passenger service, so we cannot carry furniture or household moves.`,
    },
    {
      question: `Can children travel on this route?`,
      answer: `Yes. Please share the number and ages of children when you book so we can plan suitable seating, ask about child seats, and schedule extra rest stops on the long drive. Every child also needs their own passport and entry documents.`,
    },
    {
      question: `Are rest and prayer stops included?`,
      answer: `Yes. Short stops for rest, prayer, fuel and meals are part of every long-distance trip. Let us know if you need more frequent breaks, for example when travelling with children or elderly passengers.`,
    },
    {
      question: `How is the fare for ${route.from} to ${route.to} calculated?`,
      answer: `Every trip is quoted individually. The fare depends on the vehicle, your exact pickup and drop-off addresses, the travel date, any extra stops or waiting time, and whether you book one-way or return. Send your details on WhatsApp and we will confirm your quote, including what is covered, before you book.`,
    },
    {
      question: `Can I book a return trip from ${route.to} to ${route.from}?`,
      answer: `Yes. You can book the return at the same time or later. For same-day returns or multi-day trips, share your full itinerary so we can plan the chauffeur's schedule.`,
    },
    {
      question: `Can you collect me from the airport?`,
      answer: `Yes. We can meet you at arrivals and drive you straight across the border. Share your flight number and we will track your arrival.`,
    },
    {
      question: `How far in advance should I book?`,
      answer: `As early as you can, ideally a few days ahead, and earlier still for weekends, Eid and other public holidays when border traffic is heavy. For last-minute trips, message us on WhatsApp to check availability.`,
    },
  ];
}

/** Route-specific FAQs first, then the general cross-border questions. */
export function allRouteFaqs(route: Route): RouteFAQ[] {
  return [...(route.faqs ?? []), ...(route.border ? generalCrossBorderFaqs(route) : [])];
}
