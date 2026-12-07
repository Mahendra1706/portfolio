import { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Mahendra Gurjar',
  heroTitle: 'MAHENDRA GURJAR',
  heroSubtitle: 'AI/ML ENGINEER & DEVELOPER',
  heroQuote: 'Exploring the systems behind intelligent machines.',
  heroInstruction: 'Explore the rack. Every component tells a different story.',
  positioning: 'AI/ML Engineer | Full-Stack Developer',
  resumeSubtitle:
    'Final-Year AI & ML Student | LLM Inference · CUDA · Model Optimization',
  location: 'Ahmedabad, Gujarat, India',
  status: 'Actively seeking internship opportunities.',
  statusShort: 'Open to internship opportunities.',
  email: 'mahendra.gurjar4@outlook.com',
  // Replace public/resume.pdf anytime without changing application logic.
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  resumeFilename: 'Mahendra_Gurjar_Resume.pdf',
  aboutIntro: [
    "I'm Mahendra Gurjar, an AI/ML engineering student and developer fascinated by what happens beneath the surface of modern technology.",
    'I enjoy building software, understanding complex systems from the ground up, and exploring the engineering behind intelligent machines. My current interests revolve around LLM inference, GPU computing, and making AI systems more efficient.',
    "Outside the terminal, you'll probably find me playing volleyball, exploring mobile games, or going for a walk.",
  ],
  professionalObjective: [
    'AI/ML Engineering',
    'LLM Inference and Infrastructure',
    'Generative AI',
    'AI Agent Systems',
    'Backend and Full-Stack Engineering',
  ],
  engineeringPhilosophy: [
    {
      title: 'Understanding Systems',
      description:
        'I prefer peeling back frameworks to see how memory layouts, tensor shapes, and execution paths actually work on hardware.',
    },
    {
      title: 'Debugging & Verification',
      description:
        'Measure and verify rather than assume—checking GPU kernels against CPU references and tracing agent memory events to isolate root causes.',
    },
    {
      title: 'Learning Fundamentals',
      description:
        'Reading primary papers and source implementations (like GGML block formats or Shazeer MoE routing) before rebuilding smaller working versions from scratch.',
    },
    {
      title: 'Building Software',
      description:
        'Writing clean, decoupled interfaces with predictable state—whether in C++/CUDA runtimes, Python diagnostic libraries, or TypeScript web applications.',
    },
    {
      title: 'Low-Level Engineering',
      description:
        'Exploring how preallocated buffers, custom CUDA reductions, and 4-bit weight packing translate mathematical models into real hardware throughput.',
    },
  ],
  contactPrompt:
    "Have an interesting engineering problem or an opportunity to discuss? Let's connect.",
  footerTagline: 'MAHENDRA.OS — Engineered from the ground up.',
};
