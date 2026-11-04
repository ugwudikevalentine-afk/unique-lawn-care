import { Project, ProjectCategory } from '@/types/projects';

export const projectCategories: ProjectCategory[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'hardscaping', label: 'Hardscaping & Patios' },
  { id: 'lighting', label: 'Landscape Lighting' },
  { id: 'lawn-care', label: 'Turf Management' },
  { id: 'drainage', label: 'Drainage Systems' },
];

export const projects: Project[] = [
  {
    id: 'custom-paver-patio',
    title: 'Hardscape & Outdoor Living Concept',
    category: 'hardscaping',
    location: 'Sample Concept — Raleigh, NC',
    description: 'Sample pavers patio design concept with integrated seating wall and fire pit.',
    images: [
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80',
    ],
    features: ['Custom Pavers', 'Built-in Fire Pit', 'Seating Walls'],
    year: '2024',
  },
  {
    id: 'architectural-lighting',
    title: 'Architectural Landscape Lighting Concept',
    category: 'lighting',
    location: 'Sample Concept — Cary, NC',
    description: 'Low-voltage LED lighting arrangement highlighting stone pathways and mature trees.',
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    ],
    features: ['Low-Voltage LED', 'Pathway Lighting', 'Automated Controls'],
    year: '2024',
  },
  {
    id: 'turf-renovation',
    title: 'Bermuda Turf Renovation Concept',
    category: 'lawn-care',
    location: 'Sample Concept — Wake Forest, NC',
    description: 'Aeration, overseeding, and soil conditioning transformation concept.',
    images: [
      'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=1200&q=80',
    ],
    features: ['Aeration & Overseeding', 'Clay Soil Amendment', 'Organic Fertilization'],
    year: '2024',
  },
  {
    id: 'french-drain-system',
    title: 'Yard Drainage Solution Concept',
    category: 'drainage',
    location: 'Sample Concept — Durham, NC',
    description: 'Underground French drain and catch basin installation concept to mitigate water pooling.',
    images: [
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80',
    ],
    features: ['French Drain', 'Catch Basins', 'Downspout Piped Diversion'],
    year: '2024',
  },
];