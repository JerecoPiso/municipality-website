// Municipality Projects Data
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  status: 'planning' | 'in-progress' | 'completed';
  progress: number;
  category: string;
  budget: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Smart City Infrastructure',
    description: 'Implementation of IoT sensors and smart traffic management systems throughout the municipality.',
    image: 'https://images.unsplash.com/photo-1555949519-2f4a77b25d8f?w=600&h=400&fit=crop',
    status: 'in-progress',
    progress: 65,
    category: 'Technology',
    budget: '$2.5M'
  },
  {
    id: 2,
    title: 'Green Energy Initiative',
    description: 'Installation of solar panels and wind turbines across municipal buildings to reduce carbon footprint.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e938m0900d6?w=600&h=400&fit=crop',
    status: 'in-progress',
    progress: 45,
    category: 'Sustainability',
    budget: '$3.8M'
  },
  {
    id: 3,
    title: 'Community Health Center',
    description: 'New state-of-the-art medical facility providing comprehensive healthcare services to residents.',
    image: 'https://images.unsplash.com/photo-1631217314831-c6227db76b6e?w=600&h=400&fit=crop',
    status: 'planning',
    progress: 25,
    category: 'Health',
    budget: '$5.2M'
  },
  {
    id: 4,
    title: 'Public Transportation Upgrade',
    description: 'Expansion of bus network and introduction of electric vehicles for cleaner urban mobility.',
    image: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=600&h=400&fit=crop',
    status: 'completed',
    progress: 100,
    category: 'Transportation',
    budget: '$4.1M'
  },
  {
    id: 5,
    title: 'Educational Excellence Program',
    description: 'Modernization of school facilities and introduction of advanced learning technologies.',
    image: 'https://images.unsplash.com/photo-1427504494785-cdba58dadff2?w=600&h=400&fit=crop',
    status: 'in-progress',
    progress: 55,
    category: 'Education',
    budget: '$2.9M'
  },
  {
    id: 6,
    title: 'Waterfront Revitalization',
    description: 'Development of recreational spaces and cultural venues along the waterfront area.',
    image: 'https://images.unsplash.com/photo-1552838830-c0400bda4d60?w=600&h=400&fit=crop',
    status: 'planning',
    progress: 10,
    category: 'Development',
    budget: '$6.5M'
  }
];
