// Everything the site says about the business lives here, so wording changes stay in one file.
// TODO(Laura): check every text; this is a first draft.

export const business = {
  // Laura's rule: always write the name in full as "Human Tech Compass, by Laura Ochoa".
  // Never abbreviate it to the initials.
  name: 'Human Tech Compass',
  byline: 'by Laura Ochoa',
  fullName: 'Human Tech Compass, by Laura Ochoa',
  legalForm: 'Sole proprietorship (Einzelunternehmen)',
  owner: 'Laura Ochoa',
  address: 'Freilagerstrasse 99, 8047 Zürich, Switzerland',
  email: 'ochoa@humantechcompass.com',
  languages: 'English, German and Spanish',
  personalSite: 'https://lauraochoa.ch',
  linkedin: 'https://www.linkedin.com/in/laura-ochoa-6322809/',
};

// The three ways to work together. The letters are the compass points used on the page.
export const services = [
  {
    point: 'N',
    title: 'Consulting',
    who: 'For companies',
    summary:
      'Data teams, order management, finance and fraud. I help you see what your data is telling you, and set up the team and tools to act on it.',
    items: [
      'Analyses of a specific business question, start to finish',
      'Dashboards and reporting that people actually use',
      'Interim leadership, setup or reshaping of a data team',
      'Order management, finance and fraud data and models',
    ],
  },
  {
    point: 'E',
    title: 'Tech advice',
    who: 'For people and small businesses',
    summary:
      'Which tool, which app, build or buy? Honest, independent advice in plain language, so the choice fits your life and not the trend.',
    items: [
      'Choosing software and tools, and setting them up',
      'A website or small app for your business',
      'Using AI tools well, and safely',
    ],
  },
  {
    point: 'S',
    title: 'Coaching',
    who: 'For you',
    summary:
      'For people finding their way in tech: a new role, leading a team for the first time, or coming back after a break.',
    items: [
      'Career steps in data and tech',
      'First-time team leads',
      'Learning to work with AI without losing yourself',
    ],
  },
];

export const steps = [
  { title: 'Listen', text: 'We start with where you are and what worries you, not with tools. The first conversation is free.' },
  { title: 'Orient', text: 'I map the options and their trade-offs, and put scope, timeline and price in writing.' },
  { title: 'Walk together', text: 'I stay with you through the work, on-site in the Zurich area or remote, until you feel steady.' },
  { title: 'Let go', text: 'You leave knowing how to keep going without me.' },
];
