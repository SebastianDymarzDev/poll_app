import { Survey } from '../models/survey.model';

function daysFromNow(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

export const MOCK_SURVEYS: Survey[] = [
  { id: '1', title: "Let's Plan the Next Team Event Together", category: 'Team activities', endsAt: daysFromNow(1) },
  { id: '2', title: 'Fit & wellness survey!', category: 'Health & Wellness', endsAt: daysFromNow(2) },
  { id: '3', title: 'Gaming habits and favorite games!', category: 'Gaming & Entertainment', endsAt: daysFromNow(3) },
  { id: '4', title: 'Healthier future: Fit & wellness survey!', category: 'Healthy Lifestyle', endsAt: daysFromNow(5) },
  { id: '5', title: 'Office snacks: what should we order?', category: 'Team activities', endsAt: daysFromNow(7) },
  { id: '6', title: 'Board game night ideas', category: 'Gaming & Entertainment', endsAt: daysFromNow(10) },
  { id: '7', title: 'Summer party feedback', category: 'Team activities', endsAt: daysFromNow(-4) },
  { id: '8', title: 'Morning yoga sessions', category: 'Health & Wellness', endsAt: daysFromNow(-12) },
];