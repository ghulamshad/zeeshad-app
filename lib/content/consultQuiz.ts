export const CONSULT_SHEET_ID = '1YNCHyIUmS7UFlqHGGQysoBIGar_MVb2DPH5r22SbcFU';

export const CONSULT_TIMEZONE = 'America/New_York';
export const CONSULT_DURATION_MINUTES = 30;

export const CONSULT_QUIZ = {
  eyebrow: 'Free consultation',
  title: 'Book a free call',
  subtitle: 'Answer a few short questions, then pick a time.',
  steps: [
    {
      id: 'stage',
      kicker: 'Your business',
      question: 'Where is your business now?',
      hint: 'Pick the one that fits best.',
      options: [
        {
          value: 'Just starting',
          title: 'Just starting',
          body: 'I am new and need help getting online.',
        },
        {
          value: 'Growing',
          title: 'Growing',
          body: 'Sales come in, but not in a steady way.',
        },
        {
          value: 'Ready to grow more',
          title: 'Ready to grow more',
          body: 'The business works. I want more customers.',
        },
        {
          value: 'Tried before',
          title: 'Tried before',
          body: 'Past help did not bring the results I wanted.',
        },
      ],
    },
    {
      id: 'need',
      kicker: 'What you need',
      question: 'What do you need help with?',
      hint: 'Choose one. You can tell us more on the call.',
      options: [
        {
          value: 'Digital marketing',
          title: 'Digital marketing',
          body: 'Ads, social media, SEO, and more customers.',
        },
        {
          value: 'Website or app',
          title: 'Website or app',
          body: 'A new site or app, or a better one.',
        },
        {
          value: 'Custom software',
          title: 'Custom software',
          body: 'Tools that save time and reduce manual work.',
        },
        {
          value: 'Business advice',
          title: 'Business advice',
          body: 'Help deciding what to do first.',
        },
        {
          value: 'More than one',
          title: 'More than one',
          body: 'I need help in more than one area.',
        },
      ],
    },
    {
      id: 'outcome',
      kicker: 'Your goal',
      question: 'What do you want most?',
      hint: 'This helps us prepare for the call.',
      options: [
        {
          value: 'More customers',
          title: 'More customers',
          body: 'I want more people to contact or buy from me.',
        },
        {
          value: 'A better website or app',
          title: 'A better website or app',
          body: 'I want people to trust us and take action.',
        },
        {
          value: 'Less manual work',
          title: 'Less manual work',
          body: 'I want the team to save time each week.',
        },
        {
          value: 'A clear plan',
          title: 'A clear plan',
          body: 'I want to know the next step before we start.',
        },
      ],
    },
    {
      id: 'investment',
      kicker: 'Budget',
      question: 'What monthly budget feels right?',
      hint: 'A range is enough. We can suggest a plan on the call.',
      options: [
        { value: 'Under $1,500', title: 'Under $1,500', body: 'A small start on one priority.' },
        { value: '$1,500 to $5,000', title: '$1,500 to $5,000', body: 'Steady work on the main goal.' },
        { value: '$5,000 to $15,000', title: '$5,000 to $15,000', body: 'A fuller plan with room to grow.' },
        { value: '$15,000+', title: '$15,000+', body: 'A dedicated team for bigger work.' },
        {
          value: 'Not sure yet',
          title: 'Not sure yet',
          body: 'Please recommend a range after we talk.',
        },
      ],
    },
    {
      id: 'timeline',
      kicker: 'Timing',
      question: 'When do you want to start?',
      hint: 'Pick the closest answer.',
      options: [
        { value: 'This month', title: 'This month', body: 'I want to start soon.' },
        { value: 'In the next 3 months', title: 'In the next 3 months', body: 'I am planning now.' },
        { value: 'Later this year', title: 'Later this year', body: 'The need is real, just not yet.' },
        { value: 'Just looking', title: 'Just looking', body: 'I want to compare options first.' },
      ],
    },
  ],
  detailsTitle: 'How can we reach you?',
  detailsHint: 'We will send the meeting invite to this email.',
  calendarTitle: 'Pick a time',
  calendarHint: 'The call is 30 minutes on Google Meet.',
  successTitle: 'You are booked',
  successBody: 'Check your email for the Google Meet link.',
  ctaBack: 'Back',
  ctaNext: 'Next',
  ctaDetails: 'See times',
  ctaBook: 'Book this time',
  trustLine: 'Free call · Google Meet',
} as const;

export type ConsultStepId = (typeof CONSULT_QUIZ.steps)[number]['id'];
