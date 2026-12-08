import { useState } from 'react';
import { supabase } from './supabaseClient';
import './App.css';
import IdeaSubmission from './IdeaSubmission';

const innovationAreas = [
  {
    title: 'Solar Energy',
    tag: 'CLEAN ENERGY',
    number: '01',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900',
    description: 'Discover innovative solar energy ideas and connect with people who can help bring them to life.',
    icon: '☀️',
  },
  {
    title: 'Wind Energy',
    tag: 'RENEWABLE POWER',
    number: '02',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900',
    description: 'Explore wind energy innovations and build collaborations for a more sustainable future.',
    icon: '🌬️',
  },
  {
    title: 'Green Innovation',
    tag: 'SUSTAINABILITY',
    number: '03',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=900',
    description: 'Turn creative environmental solutions into meaningful real-world opportunities.',
    icon: '🌱',
  },
];

const opportunities = [
  {
    icon: '✧',
    title: 'Investment',
    description: 'Connect promising ideas with investors interested in renewable energy.',
  },
  {
    icon: '◎',
    title: 'Organizational Support',
    description: 'Discover incubation programs, training, grants, and institutional support.',
  },
  {
    icon: '↗',
    title: 'Collaboration',
    description: 'Build partnerships between innovators, investors, and organizations.',
  },
  {
    icon: '◇',
    title: 'Development',
    description: 'Find resources and opportunities to move renewable energy ideas forward.',
  },
];

const steps = [
  {
    number: '01',
    title: 'Share Your Idea',
    description: 'Submit your renewable energy innovation to the platform.',
  },
  {
    number: '02',
    title: 'Evaluate & Develop',
    description: 'Receive preliminary AI-assisted evaluation and guidance.',
  },
  {
    number: '03',
    title: 'Connect',
    description: 'Discover investors and organizations that match your innovation.',
  },
  {
    number: '04',
    title: 'Make an Impact',
    description: 'Move your idea toward real-world implementation.',
  },
];

const accountRoles = {
  Innovator: {
    title: 'For women with renewable energy ideas',
    description:
      'Submit and manage your ideas, receive preliminary AI-assisted evaluation, track their progress, and decide when to share confidential details or discuss collaboration and licensing.',
  },
  Investor: {
    title: 'For individuals or entities interested in investing',
    description:
      'Explore public idea summaries, discover innovations by field and development stage, and send collaboration or investment requests. Confidential details require the innovator’s permission.',
  },
  Organization: {
    title: 'For companies, universities, and support institutions',
    description:
      'Publish incubation programs, training, grants, competitions, and other opportunities. Discover relevant public ideas and request collaboration with their innovators.',
  },
};
export default App;