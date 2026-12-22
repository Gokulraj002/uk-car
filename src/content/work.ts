/**
 * Real customer work and reviews. Both sections stay off the page while these
 * lists are empty. Only add genuine jobs and genuine, permitted reviews.
 */
export type BeforeAfter = { title: string; before: string; after: string; alt: string };
export type Review = { name: string; vehicle?: string; text: string; source?: string };

// { title: "BMW M3, paint enhancement", before: "/images/work/m3-before.webp", after: "/images/work/m3-after.webp", alt: "BMW M3 bonnet" }
export const gallery: BeforeAfter[] = [];

export const reviews: Review[] = [];
