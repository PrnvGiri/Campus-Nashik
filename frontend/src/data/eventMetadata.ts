import type { DemoUser } from '../types/api';

export type EventCategory = 'All' | 'AI' | 'Robotics' | 'Open Source';

export interface EventVisualMetadata {
  category: Exclude<EventCategory, 'All'>;
  date: string;
  shortDate: string;
  time: string;
  location: string;
  shortLocation: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export const DEMO_USERS: DemoUser[] = [
  {
    id: '22222222-2222-2222-2222-222222222222',
    email: 'student1@campus.edu',
    role: 'student',
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    email: 'student2@campus.edu',
    role: 'student',
  },
  {
    id: '11111111-1111-1111-1111-111111111111',
    email: 'organizer@campus.edu',
    role: 'organizer',
  },
];

const METADATA_BY_ID: Record<string, EventVisualMetadata> = {
  '550e8400-e29b-41d4-a716-446655440000': {
    category: 'AI',
    date: 'Apr 12, 2025',
    shortDate: '12 Nov',
    time: '5:00 PM',
    location: 'Main Seminar Hall',
    shortLocation: 'Main Campus',
    description:
      'Join fellow builders, researchers, and designers for an evening of rapid prototyping with open-weight models and campus datasets. Form a small team or bring a solo idea—mentors from the Computer Science Society will be on hand to help you ship a working demo by 8:30 PM. Pizza and cold brew provided.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD3exG4TSsnvvYjSsDI0HGyynErDsaeNaeRlR1tqcDkM_pzltWIxyovGMfHbwAWlP7pU3itzih7AQrUvJWhbupweA-uPbYO11-9x7oWGgTJ4Mg1-lTcC232sy6JzVJd4OoQyMie31wgcg4dEPODWVxANh1v74a80NiZOulXbwuiPWvv9cZoTk4UwMHhkeWcixLfHCQ8fNEn1SNnqJqKtxkl4ZleCjCbCmnwAjDPcF6snDuxU8UTgeshXqKB0T6z',
    imageAlt: 'Students collaborating at AI Build Night',
  },
  '550e8400-e29b-41d4-a716-446655440001': {
    category: 'Robotics',
    date: 'Apr 16, 2025',
    shortDate: '16 Apr',
    time: '3:00 PM',
    location: 'Engineering Atrium',
    shortLocation: 'Engineering Atrium',
    description:
      'Hands-on autonomous rover sprint and live hardware demo in the Engineering Atrium. Test sensor fusion pipelines, tune PID controllers on the track, and collaborate with the Robotics Club.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBTlYr_WcCQEa_IJw-cz1k_HHRWvjYxkQ4x4PfmbV5TPbNHcAjz7FwcNLCVzOhLNGP2LHaD0GXkYlQ6jvL_tcQXvHQOE5pyXNc7ENH5rhUBhq_GhWaVf2bDgi12SyejXdabl7K1nl_dXXuGShVhSRnyPY7FgbcVfnfkY_HuSCVeWYR37cjRY17wV-j4umI0cLUux2QH-o9uMmDaFPQvA4Hy8JQMHoWCfQpAd2ROi9bnynUh1oJJtvnG6w6BDqM',
    imageAlt: 'Autonomous campus rover on engineering workbench',
  },
  '550e8400-e29b-41d4-a716-446655440002': {
    category: 'Open Source',
    date: 'Apr 22, 2025',
    shortDate: '22 Apr',
    time: '6:00 PM',
    location: 'Innovation Lab 204',
    shortLocation: 'Innovation Lab 204',
    description:
      'Ship your first pull request or maintain campus open-source tools together. Maintainers will walk through issue triage, git workflows, and automated testing in a welcoming build session.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCqzMsIRYLj_xsph2zVNR2U24WNNavo8x6pSDhSOZUSXT8tlhQuUbIml3LEjwAgTobYCqjjrkO_mjur4rR83__-j56ES-N7zXs1oRmb-3cycLpDiqr4LXzEG6mh3WiNjj_22LSHZzZ_cUZvRm8xp1O1BhEHfkLRfAN1fHYwZj7NAUghplo1ff3u66HLfBZucKcwa22ZEBDlM2DAfmUGtr318mA9-UD_51zIhIouH-l1riYEN16T_F8Sk_uE',
    imageAlt: 'Modular code blocks and git branch illustration',
  },
};

const DEFAULT_METADATA: EventVisualMetadata = {
  category: 'AI',
  date: 'Upcoming',
  shortDate: 'TBA',
  time: '5:00 PM',
  location: 'Main Campus',
  shortLocation: 'Main Campus',
  description:
    'Join fellow students for an interactive campus workshop and build session.',
  imageUrl: METADATA_BY_ID['550e8400-e29b-41d4-a716-446655440000'].imageUrl,
  imageAlt: 'CampusConnect event banner',
};

export function getEventMetadata(eventId: string, title?: string): EventVisualMetadata {
  if (METADATA_BY_ID[eventId]) {
    return METADATA_BY_ID[eventId];
  }
  const normalized = (title || '').toLowerCase();
  if (normalized.includes('robot')) {
    return METADATA_BY_ID['550e8400-e29b-41d4-a716-446655440001'];
  }
  if (normalized.includes('open source') || normalized.includes('jam')) {
    return METADATA_BY_ID['550e8400-e29b-41d4-a716-446655440002'];
  }
  return DEFAULT_METADATA;
}
