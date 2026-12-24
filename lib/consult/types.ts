export type ConsultAnswers = {
  stage: string;
  need: string;
  outcome: string;
  investment: string;
  timeline: string;
};

export type ConsultLead = ConsultAnswers & {
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  notes: string;
};

export type ConsultSlot = {
  start: string;
  end: string;
  label: string;
  dayLabel: string;
};

export type ConsultBookingResult = {
  ok: true;
  meetLink: string;
  start: string;
  end: string;
  timezone: string;
  eventId?: string;
};
