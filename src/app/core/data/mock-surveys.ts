import { Survey, SurveyQuestion } from '../models/survey.model';

function daysFromNow(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

/** Baut Optionen A, B, C ... aus einer Textliste. */
function question(id: string, text: string, multiple: boolean, options: string[]): SurveyQuestion {
  return {
    id,
    text,
    multiple,
    options: options.map((o, i) => ({ id: `${id}-${i}`, text: o })),
  };
}

const TEAM_EVENT_QUESTIONS: SurveyQuestion[] = [
  question('q1', 'Which date would work best for you?', true, [
    '19.09.2025, Friday',
    '10.10.2025, Friday',
    '11.10.2025, Saturday',
    '31.10.2025, Friday',
  ]),
  question('q2', 'Choose the activities you prefer', true, [
    'Outdoor adventure like kayaking',
    'Office Costume Party',
    'Bowling, mini-golf, volleyball',
    'Beach party, Music & cocktails',
    'Escape room',
  ]),
  question("q3", "What's most important to you in a team event?", false, [
    'Team bonding',
    'Food and drinks',
    'Trying something new',
    'Keeping it low-key and stress-free',
  ]),
  question('q4', 'How long would you prefer the event to last?', false, [
    'Half a day',
    'Full day',
    'Evening only',
  ]),
];

export const MOCK_SURVEYS: Survey[] = [
  {
    id: '1',
    title: "Let's Plan the Next Team Event Together",
    category: 'Team activities',
    endsAt: daysFromNow(1),
    description:
      'We want to create team activities that everyone will enjoy – share your preferences and ideas in our survey to help us plan better experiences together.',
    questions: TEAM_EVENT_QUESTIONS,
  },
  { id: '2', title: 'Fit & wellness survey!', category: 'Health & Wellness', endsAt: daysFromNow(2), description: '', questions: [] },
  { id: '3', title: 'Gaming habits and favorite games!', category: 'Gaming & Entertainment', endsAt: daysFromNow(3), description: '', questions: [] },
  { id: '4', title: 'Healthier future: Fit & wellness survey!', category: 'Healthy Lifestyle', endsAt: daysFromNow(5), description: '', questions: [] },
  { id: '5', title: 'Office snacks: what should we order?', category: 'Team activities', endsAt: daysFromNow(7), description: '', questions: [] },
  { id: '6', title: 'Board game night ideas', category: 'Gaming & Entertainment', endsAt: daysFromNow(10), description: '', questions: [] },
  { id: '7', title: 'Summer party feedback', category: 'Team activities', endsAt: daysFromNow(-4), description: '', questions: [] },
  { id: '8', title: 'Morning yoga sessions', category: 'Health & Wellness', endsAt: daysFromNow(-12), description: '', questions: [] },
];