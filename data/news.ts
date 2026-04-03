// Municipality News Data
export interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
  readTime: number;
}

export const newsArticles: NewsArticle[] = [
  {
    id: 1,
    title: 'Mayor Announces New Economic Development Initiative',
    excerpt: 'Local government launches comprehensive plan to attract new businesses and create job opportunities.',
    content: 'The municipality has unveiled an ambitious economic development initiative aimed at attracting new businesses and creating thousands of jobs over the next five years. The program includes tax incentives, infrastructure improvements, and workforce development programs.',
    date: '2024-04-18',
    author: 'John Smith',
    category: 'Economy',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    readTime: 5
  },
  {
    id: 2,
    title: 'Climate Action Plan: Towards Net Zero Emissions',
    excerpt: 'Municipality commits to achieving net-zero emissions by 2050 with comprehensive climate action strategy.',
    content: 'The local government has released an ambitious climate action plan that outlines measures to reduce greenhouse gas emissions and transition to renewable energy sources. The plan includes investments in public transportation, building efficiency, and urban green spaces.',
    date: '2024-04-16',
    author: 'Jane Doe',
    category: 'Environment',
    image: 'https://images.unsplash.com/photo-1518104817369-c06ae9c0b9d2?w=600&h=400&fit=crop',
    readTime: 4
  },
  {
    id: 3,
    title: 'Educational Funding Increases for Schools',
    excerpt: 'Government increases education budget by 15% to improve school infrastructure and teacher salaries.',
    content: 'In a move to strengthen the education system, the municipality has approved a 15% increase in education funding. The additional resources will be allocated to school infrastructure improvements, teacher salary increases, and technology upgrades.',
    date: '2024-04-14',
    author: 'Michael Johnson',
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1427504494785-cdba58dadff2?w=600&h=400&fit=crop',
    readTime: 3
  },
  {
    id: 4,
    title: 'Community Feedback Session on Future Development Plans',
    excerpt: 'Citizens invited to share opinions on upcoming municipal development projects and initiatives.',
    content: 'The municipality is hosting a series of community feedback sessions to gather resident input on future development plans. These sessions will focus on urban planning, infrastructure, and quality of life improvements.',
    date: '2024-04-12',
    author: 'Sarah Williams',
    category: 'Community',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    readTime: 4
  }
];
