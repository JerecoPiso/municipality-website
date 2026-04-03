// Municipality Announcements Data
export interface Announcement {
  id: number;
  title: string;
  description: string;
  date: string;
  category: string;
  image: string;
  priority: 'high' | 'normal' | 'low';
}

export const announcements: Announcement[] = [
  {
    id: 1,
    title: 'Road Maintenance Project Begins',
    description: 'Major road maintenance project on Main Street will begin next Monday. Expected completion within 2 weeks.',
    date: '2024-04-15',
    category: 'Infrastructure',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop',
    priority: 'high'
  },
  {
    id: 2,
    title: 'Community Park Grand Opening',
    description: 'Join us for the grand opening of the newly renovated Central Park. Free activities and food for all families.',
    date: '2024-04-10',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=400&fit=crop',
    priority: 'normal'
  },
  {
    id: 3,
    title: 'New Public Library Hours',
    description: 'The public library now opens on Sundays. Visit us from 1 PM to 5 PM for a quiet reading experience.',
    date: '2024-04-08',
    category: 'Services',
    image: 'https://images.unsplash.com/photo-1507842159343-583f7270bfbb?w=600&h=400&fit=crop',
    priority: 'normal'
  },
  {
    id: 4,
    title: 'Water System Upgrade Complete',
    description: 'The municipal water system has been successfully upgraded with improved filtration systems.',
    date: '2024-04-05',
    category: 'Infrastructure',
    image: 'https://images.unsplash.com/photo-1574482620811-1aa16ffe3c82?w=600&h=400&fit=crop',
    priority: 'low'
  }
];
