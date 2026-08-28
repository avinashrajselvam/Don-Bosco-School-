import schoolBuilding from '../assets/images/school-building.jpg';

// Gallery categories
export const galleryCategories = [
  { id: 'all', label: 'All' },
  { id: 'campus', label: 'Campus' },
  { id: 'classrooms', label: 'Classrooms' },
  { id: 'events', label: 'Events' },
  { id: 'activities', label: 'Activities' },
  { id: 'sports', label: 'Sports' },
  { id: 'cultural', label: 'Cultural' },
];

// Gallery items — replace src with actual image imports when available
export const galleryItems = [
  {
    id: 1,
    src: schoolBuilding,
    alt: "Don Bosco School Building, Itchiputhur",
    title: "School Building",
    category: 'campus',
    isReal: true,
  },
  {
    id: 2,
    src: null, // [PLACEHOLDER] — replace with import of campus.jpg
    alt: "School Campus",
    title: "School Campus",
    category: 'campus',
    isReal: false,
  },
  {
    id: 3,
    src: null, // [PLACEHOLDER]
    alt: "Classroom",
    title: "Classroom",
    category: 'classrooms',
    isReal: false,
  },
  {
    id: 4,
    src: null, // [PLACEHOLDER]
    alt: "School Activities",
    title: "School Activities",
    category: 'activities',
    isReal: false,
  },
  {
    id: 5,
    src: null, // [PLACEHOLDER]
    alt: "Sports Activities",
    title: "Sports",
    category: 'sports',
    isReal: false,
  },
  {
    id: 6,
    src: null, // [PLACEHOLDER]
    alt: "Cultural Programs",
    title: "Cultural Programs",
    category: 'cultural',
    isReal: false,
  },
  {
    id: 7,
    src: null, // [PLACEHOLDER]
    alt: "School Events",
    title: "School Events",
    category: 'events',
    isReal: false,
  },
  {
    id: 8,
    src: null, // [PLACEHOLDER]
    alt: "Student Activities",
    title: "Student Activities",
    category: 'activities',
    isReal: false,
  },
];
