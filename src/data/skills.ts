import { ExplorationTopic, SkillCategory } from '../types/portfolio';

export const technicalInterestsList: string[] = [
  'Artificial Intelligence & Machine Learning',
  'LLM Inference',
  'CUDA & GPU Computing',
  'Model Quantization',
  'Transformer Architecture',
  'AI Agent Systems',
  'Backend Engineering',
  'Full-Stack Development',
  'Python & C++',
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'core',
    title: 'Core Technical Skills',
    subtitle: 'Confirmed skills verified from current resume and implemented projects',
    groups: [
      {
        label: 'Programming',
        items: ['Python', 'C++', 'C', 'CUDA', 'JavaScript'],
      },
      {
        label: 'Frameworks',
        items: ['PyTorch', 'Hugging Face Transformers'],
      },
      {
        label: 'LLM Systems',
        items: [
          'CUDA Kernels',
          'cuBLAS',
          'KV Cache',
          'Inference Optimization',
          'GGUF / GPTQ / AWQ Quantization',
        ],
      },
      {
        label: 'ML & Architecture Concepts',
        items: [
          'Mixture-of-Experts',
          'RAG (Corrective, Self-RAG, GraphRAG)',
          'DPO / PPO / GRPO',
          'Transformer Architecture',
          'AI Agent Systems',
        ],
      },
    ],
  },
  {
    id: 'exploring',
    title: 'Currently Exploring',
    subtitle: 'Active study and hands-on experimentation (in progress, not claimed mastery)',
    isExploration: true,
    groups: [
      {
        label: 'Active Priorities',
        items: [
          'LLM Inference & Inference Optimization',
          'Building INFERNT (C++/CUDA Inference Engine)',
          'Mechanistic Interpretability',
        ],
      },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools & Technologies',
    subtitle: 'Runtime, build, container, and backend tooling used across projects',
    groups: [
      {
        label: 'Infrastructure & Tooling',
        items: ['Linux', 'Git', 'Docker', 'CMake', 'FastAPI'],
      },
    ],
  },
];

export const currentlyExploringTopics: ExplorationTopic[] = [
  {
    id: 'llm-inference',
    title: 'LLM Inference & Optimization',
    context: 'Compute vs. memory-bandwidth bottlenecks',
    note: 'Studying KV cache memory layouts, custom CUDA reduction kernels, and low-bit quantization to squeeze more throughput from constrained GPUs.',
  },
  {
    id: 'infernt-dev',
    title: 'INFERNT Development',
    context: 'Active C++ / CUDA project',
    note: 'Iterating on a standalone Llama-style inference runtime with preallocated GPU memory, cuBLAS GEMMs, and native C++ tokenization.',
  },
  {
    id: 'mech-interp',
    title: 'Mechanistic Interpretability',
    context: 'Causal circuit analysis',
    note: 'Exploring how specific attention heads and circuits inside pretrained transformers implement algorithmic behaviors like in-context copying.',
  },
];
