import { Project } from '@/types/projects';

export const projectCategories = ['all', 'hardscaping', 'lighting', 'lawn-care', 'drainage'];

export const projects: Project[] = [
  {
    id: 'custom-paver-patio',
    title: 'Hardscape & Outdoor Living Concept',
    category: 'hardscaping',
    location: 'Sample Concept — Raleigh, NC',
    scope: '350 sq ft paver patio, stone fire pit, and seating wall installation concept.',
    description: 'Sample pavers patio design concept with integrated seating wall and fire pit.',
    images: [
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
  {
    id: 'architectural-lighting',
    title: 'Architectural Landscape Lighting Concept',
    category: 'lighting',
    location: 'Sample Concept — Cary, NC',
    scope: '12-fixture low-voltage LED pathway and accent lighting system concept.',
    description: 'Low-voltage LED lighting arrangement highlighting stone pathways and mature trees.',
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
  {
    id: 'turf-renovation',
    title: 'Bermuda Turf Renovation Concept',
    category: 'lawn-care',
    location: 'Sample Concept — Wake Forest, NC',
    scope: 'Core aeration, compost top-dressing, and overseeding concept across 10,000 sq ft.',
    description: 'Aeration, overseeding, and soil conditioning transformation concept.',
    images: [
      'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
  {
    id: 'french-drain-system',
    title: 'Yard Drainage Solution Concept',
    category: 'drainage',
    location: 'Sample Concept — Durham, NC',
    scope: '120 ft French drain with catch basin and downspout discharge concept.',
    description: 'Underground French drain and catch basin installation concept to mitigate water pooling.',
    images: [
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: false,
  },
];