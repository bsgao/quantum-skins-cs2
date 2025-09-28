import { Brain, Eye, Target, Volume2, Dna, Users } from 'lucide-react';

export const uniqueFeatures = [
  {
    id: 'skin-personality',
    title: 'Skin Personality AI',
    description: 'Each skin has a unique personality profile that affects your gameplay style and matches you with compatible teammates.',
    icon: Brain,
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'holographic-preview',
    title: '4D Holographic Display',
    description: 'View skins in augmented reality with particle effects, animations, and environmental interactions.',
    icon: Eye,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'performance-boost',
    title: 'Performance Psychology',
    description: 'Scientifically proven skin combinations that boost confidence, accuracy, and clutch performance.',
    icon: Target,
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'sound-reactive',
    title: 'Audio-Reactive Skins',
    description: 'Skins that change appearance based on in-game audio, teammate communications, and music.',
    icon: Volume2,
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 'blockchain-provenance',
    title: 'Quantum Blockchain Provenance',
    description: 'Complete history of every skin including previous owners, tournament usage, and legendary moments.',
    icon: Dna,
    color: 'from-indigo-500 to-purple-500'
  },
  {
    id: 'mbti-matching',
    title: 'MBTI Personality Matching',
    description: 'Discover your CS2 personality type and find skins that match your playstyle and gaming preferences.',
    icon: Users,
    color: 'from-pink-500 to-rose-500'
  }
];
