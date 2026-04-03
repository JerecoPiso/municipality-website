// Municipality Services Data
export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: 1,
    title: 'Permits & Licenses',
    description: 'Apply for business permits, building permits, and professional licenses online.',
    icon: '📋',
    features: [
      'Online application process',
      'Fast approval turnaround',
      ' 24/7 application access',
      'Document upload support'
    ]
  },
  {
    id: 2,
    title: 'Public Safety',
    description: 'Emergency services, fire department, and community safety programs.',
    icon: '🚨',
    features: [
      'Emergency response 24/7',
      'Community watch programs',
      'Safety training courses',
      'Incident reporting'
    ]
  },
  {
    id: 3,
    title: 'Recreation & Parks',
    description: 'Parks, sports facilities, and community recreational programs for all ages.',
    icon: '🏞️',
    features: [
      'Multiple sports facilities',
      'Community events calendar',
      'Facility reservations',
      'Youth programs'
    ]
  },
  {
    id: 4,
    title: 'Health & Wellness',
    description: 'Healthcare services, wellness programs, and immunization clinics.',
    icon: '⚕️',
    features: [
      'Medical clinics',
      'Vaccination services',
      'Health education programs',
      'Telehealth appointments'
    ]
  },
  {
    id: 5,
    title: 'Utilities & Billing',
    description: 'Water, electricity, and waste management services with online billing.',
    icon: '💧',
    features: [
      'Online bill payment',
      'Usage tracking',
      'Service interruption reports',
      'Payment plans available'
    ]
  },
  {
    id: 6,
    title: 'Library Services',
    description: 'Books, digital resources, and community programs at the public library.',
    icon: '📚',
    features: [
      'Large book collection',
      'Digital library access',
      'Educational programs',
      'Meeting room rentals'
    ]
  }
];
