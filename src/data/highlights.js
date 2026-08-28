import {
  GraduationCap, Users, Star, Shield,
  BookOpen, Beaker, Monitor, Droplets,
  Bus, TreePine, Trophy, Music,
} from 'lucide-react';

export const highlights = [
  {
    id: 1,
    icon: GraduationCap,
    title: "Quality Education",
    description: "Providing students with a strong foundation for academic growth and lifelong learning through the Tamil Nadu State Board curriculum.",
    color: "navy",
  },
  {
    id: 2,
    icon: Users,
    title: "Experienced Faculty",
    description: "A dedicated team of teachers committed to creating a supportive learning environment focused on every student's development.",
    color: "gold",
  },
  {
    id: 3,
    icon: Star,
    title: "Student Development",
    description: "Encouraging holistic growth — academic, cultural, physical and personal — so every student reaches their full potential.",
    color: "navy",
  },
  {
    id: 4,
    icon: Shield,
    title: "Safe Learning Environment",
    description: "A positive, disciplined and caring environment where students feel secure, respected and motivated to learn.",
    color: "gold",
  },
];

export const whyChooseUs = [
  "Quality learning with a strong academic foundation",
  "Discipline, values and character building",
  "Co-curricular activities for holistic development",
  "Student-focused and supportive environment",
  "Encouragement of personal and academic growth",
  "Nurturing the potential of every student",
];

// Facilities — mark confirmed: false for placeholders
export const facilities = [
  {
    id: 1,
    title: "Classrooms",
    description: "Well-maintained, ventilated classrooms designed to support focused learning.",
    icon: BookOpen,
    confirmed: true,
    imagePlaceholder: "Classrooms",
  },
  {
    id: 2,
    title: "Library",
    description: "A collection of books and learning resources to support student reading and research.",
    icon: BookOpen,
    confirmed: false, // [PLACEHOLDER] — confirm availability
    imagePlaceholder: "Library",
  },
  {
    id: 3,
    title: "Science Laboratory",
    description: "Practical science learning facilities to support the curriculum.",
    icon: Beaker,
    confirmed: false, // [PLACEHOLDER]
    imagePlaceholder: "Science Lab",
  },
  {
    id: 4,
    title: "Computer Facilities",
    description: "Computer access to support digital learning and technology education.",
    icon: Monitor,
    confirmed: false, // [PLACEHOLDER]
    imagePlaceholder: "Computer Lab",
  },
  {
    id: 5,
    title: "Playground",
    description: "Open outdoor space for physical activity, sports and recreation.",
    icon: TreePine,
    confirmed: true,
    imagePlaceholder: "Playground",
  },
  {
    id: 6,
    title: "Sports",
    description: "Opportunities for students to participate in sports and physical activities.",
    icon: Trophy,
    confirmed: false, // [PLACEHOLDER]
    imagePlaceholder: "Sports",
  },
  {
    id: 7,
    title: "Drinking Water",
    description: "Clean drinking water facilities available for students and staff.",
    icon: Droplets,
    confirmed: true,
    imagePlaceholder: "Drinking Water",
  },
  {
    id: 8,
    title: "Transportation",
    description: "Transportation facilities for students from nearby areas.",
    icon: Bus,
    confirmed: false, // [PLACEHOLDER]
    imagePlaceholder: "Transportation",
  },
  {
    id: 9,
    title: "Cultural Activities",
    description: "Space and opportunities for cultural programs and extracurricular activities.",
    icon: Music,
    confirmed: false, // [PLACEHOLDER]
    imagePlaceholder: "Cultural Activities",
  },
];

export const latestUpdates = [
  {
    id: 1,
    category: "Admissions",
    title: "Admissions Open — Academic Year 2026–2027",
    excerpt: "Admissions are now open for the academic year 2026–2027. Contact the school office for enquiries and details on the admission process.",
    date: "2026", // [PLACEHOLDER] — Replace with actual date
    link: "/admissions",
  },
  {
    id: 2,
    category: "Announcement",
    title: "Welcome to Don Bosco School",
    excerpt: "Don Bosco School, Itchiputhur warmly welcomes parents, students and families to explore our school and its offerings for the upcoming academic year.",
    date: "2026",
    link: "/about",
  },
  {
    id: 3,
    category: "Academic Year",
    title: "Academic Year 2026–2027 Preparation Underway",
    excerpt: "Preparations for the academic year 2026–2027 are in progress. The school is ready to welcome students for a productive and fulfilling academic year.",
    date: "2026",
    link: "/academics",
  },
  {
    id: 4,
    category: "Events",
    title: "School Events — Coming Soon",
    excerpt: "Information about upcoming school events, cultural programs and activities for the academic year 2026–2027 will be shared here.",
    date: "2026",
    link: "/contact",
  },
];
