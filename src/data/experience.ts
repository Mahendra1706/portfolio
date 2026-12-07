import { ExperienceData } from '../types/portfolio';

export const experienceData: ExperienceData = {
  currentStatus: 'Open to internship opportunities.',
  education: {
    degree: 'B.E. in Artificial Intelligence & Machine Learning',
    institution: 'L.D. College of Engineering',
    location: 'Ahmedabad, Gujarat, India',
    graduationYear: 'Expected 2027',
    notes: 'Final-year undergraduate focused on LLM inference systems, GPU computing, and applied AI research.',
  },
  // Populate these arrays as internships, roles, certifications, or awards are added.
  internships: [],
  workExperience: [],
  certifications: [],
  achievements: [],
  timeline: [
    {
      id: 'status-now',
      period: 'Present',
      title: 'Seeking Engineering Internships',
      organization: 'AI/ML · LLM Inference · AI Agents · Full-Stack',
      type: 'status',
      description:
        'Open to internship opportunities where I can contribute to LLM inference, ML systems, CUDA optimization, applied AI, or backend/full-stack engineering.',
    },
    {
      id: 'open-source-systems',
      period: '2025 — Present',
      title: 'Systems & Open-Source Projects',
      organization: 'INFERNT · MemTrace · GGML Quantization',
      type: 'milestone',
      description:
        'Built a standalone C++/CUDA LLM inference runtime (~53 tok/s on NVIDIA T4 for TinyLlama-1.1B), reimplemented GGML Q4_0/Q4_K quantization in C, published quantized models on Hugging Face, and released MemTrace for AI agent memory diagnostics.',
    },
    {
      id: 'ldce-be',
      period: '2023 — Expected 2027',
      title: 'B.E. in Artificial Intelligence & Machine Learning',
      organization: 'L.D. College of Engineering, Ahmedabad',
      type: 'education',
      description:
        'Undergraduate engineering degree covering machine learning, neural architectures, algorithms, and systems engineering.',
    },
  ],
};
