import { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'infernt',
    bayCode: 'BAY 01 · NVMe',
    name: 'INFERNT',
    category: 'Systems & CUDA',
    featured: true,
    shortDescription:
      'Standalone C++ and CUDA inference runtime for Llama-style models with a custom tokenizer and direct Hugging Face checkpoint loading—no PyTorch, ONNX Runtime, or TensorRT.',
    problemSolved:
      'Eliminates heavyweight framework overhead during inference while mapping Transformer math directly to NVIDIA GPU compute and memory hierarchies.',
    stack: ['C++', 'CUDA', 'cuBLAS', 'CMake', 'SentencePiece BPE (C++)'],
    architectureSummary:
      'Decoupled four-layer pipeline: Model assets (JSON config, binary weights, tokenizer) -> LlamaArchitecture abstraction -> InferenceEngine runtime (KV cache & static buffers) -> cuBLAS GEMM + custom CUDA kernels.',
    architectureDiagram: [
      'MODEL (JSON Config + Weights BIN + C++ BPE Tokenizer)',
      '  └─▶ ARCHITECTURE (LlamaArchitecture / GQA Topology)',
      '        └─▶ RUNTIME (InferenceEngine: Preallocated Buffers & KV Cache)',
      '              ├─▶ cuBLAS FP32 GEMM (Q, K, V, O, Gate, Up, Down, LM Head)',
      '              └─▶ Custom CUDA Kernels (RMSNorm, RoPE, Softmax, SwiGLU, Argmax)',
    ],
    engineeringDecisions: [
      'Preallocates all activation buffers and KV caches upfront so autoregressive decoding runs with zero runtime cudaMalloc calls.',
      'Splits compute-bound projections onto cuBLAS (cublasSgemm) and memory-bandwidth-bound reductions onto custom CUDA kernels.',
      'Uses contiguous [N_kv, max_seq_len, head_dim] KV cache layout with split-half RoPE and power-of-2 shared-memory parallel softmax.',
      'Validated GPU layer outputs directly against CPU reference implementations.',
    ],
    verifiedBenchmarks: [
      '~53 tokens/sec decoding TinyLlama-1.1B on NVIDIA T4',
      'Zero dynamic allocations in decode loop',
      'Verified against CPU reference',
    ],
    status: 'Active Development',
    githubUrl: 'https://github.com/Mahendra1706/INFERNT',
  },
  {
    id: 'memtrace',
    bayCode: 'BAY 02 · NVMe',
    name: 'MemTrace',
    category: 'Open Source & Tools',
    featured: true,
    shortDescription:
      'Open-source Python diagnostic library that tracks LLM agent memory operations to pinpoint retrieval misses, overwrites, and evictions.',
    problemSolved:
      'Makes silent AI agent memory failures observable by logging every WRITE, READ, UPDATE, and EVICT event and diagnosing which step caused hallucination or forgetting.',
    stack: ['Python 3.8+', 'Groq API', 'STM / LTM Event Log', 'Semantic Diagnosis'],
    architectureSummary:
      'Modular Python package separating core memory layers (STM FIFO capacity-limited, LTM unlimited, notebook formatter) from the agent runner and post-hoc root-cause analyzer.',
    architectureDiagram: [
      'memtrace.py (CLI + Library Entry Point)',
      '  ├─▶ core/ (MemoryEvent, FIFO STM, Unlimited LTM, Memory Notebook)',
      '  ├─▶ agent/ (LLMAgent reading structured memory notebook)',
      '  └─▶ analysis/ (diagnose.py root-cause analyzer + semantic check)',
    ],
    engineeringDecisions: [
      'Injects the entire structured memory notebook into the prompt instead of opaque key-guess retrieval so the LLM sees existing keys.',
      'Restricts semantic similarity checks strictly to post-hoc diagnosis rather than retrieval, keeping genuine agent lookup failures visible.',
      'Evaluates every READ against its original WRITE via recall tasks to surface exact broken turns.',
    ],
    verifiedBenchmarks: [
      'Open-source MIT Python library',
      'Traces WRITE / READ / UPDATE / EVICT lifecycle',
    ],
    status: 'Released / Active',
    githubUrl: 'https://github.com/Mahendra1706/MemTrace',
  },
  {
    id: 'ggml-quantization',
    bayCode: 'BAY 03 · NVMe',
    name: 'GGML Quantization',
    category: 'Systems & CUDA',
    featured: true,
    shortDescription:
      'From-scratch C reimplementation of llama.cpp 4-bit block quantization formats (Q4_0, Q4_1, Q4_K) and storage efficiency study (~4.5 bits/weight).',
    problemSolved:
      'Demystifies how low-bit block quantization minimizes round-off error across skewed weight distributions without blowing up memory.',
    stack: ['C', 'GGML Block Formats', 'GGUF', 'AWQ', 'Hugging Face'],
    architectureSummary:
      'Progressive C implementations (Q40.c, Q41.c, Q4K.c) progressing from single-scale symmetric blocks to 256-value hierarchical superblocks with quantized scales and mins.',
    architectureDiagram: [
      'Q40.c: 32 weights -> 1 FP16 scale (centered -8..+7)',
      'Q41.c: 32 weights -> 1 FP16 scale + 1 FP16 min (skew-safe)',
      'Q4K.c: 256-weight superblock -> 8 sub-blocks + make_qkx2_quants WLS fit',
      '  └─▶ TinyLlama-1.1B-Chat GGUF & AWQ exports -> Hugging Face',
    ],
    engineeringDecisions: [
      'Implemented weighted least-squares line fitting (make_qkx2_quants) for Q4_K sub-blocks to minimize reconstruction error.',
      'Analyzed actual metadata overhead yielding ~4.5 effective bits per weight.',
      'Produced and published quantized TinyLlama-1.1B-Chat GGUF and AWQ variants on Hugging Face.',
    ],
    verifiedBenchmarks: [
      '~4.5 bits/weight storage efficiency',
      'Reimplemented Q4_0 & Q4_K in C',
      'Published GGUF & AWQ models on Hugging Face',
    ],
    status: 'Complete',
    githubUrl: 'https://github.com/Mahendra1706/ggml-quantization',
    huggingfaceUrl: 'https://huggingface.co/mahendra4',
  },
  {
    id: 'moe',
    bayCode: 'BAY 04 · SSD',
    name: 'Mixture-of-Experts from Scratch',
    category: 'ML & Research',
    featured: false,
    shortDescription:
      'From-scratch PyTorch Mixture-of-Experts model with hand-derived top-2 token-choice routing and load-balancing loss across 8 experts.',
    problemSolved:
      'Expands model capacity without proportional compute per token while preventing router collapse where a few experts starve the rest.',
    stack: ['Python', 'PyTorch', 'Token-Choice Routing', 'Transformer FFN'],
    architectureSummary:
      'Custom MoE layer using only nn.Linear for projections; implements hand-written router scoring, top-2 token dispatch, auxiliary load-balancing penalty, and utilization tracking.',
    architectureDiagram: [
      'Input Tokens -> Router Linear -> Softmax (Token, Expert) Scores',
      '  └─▶ Top-2 Token-Choice Dispatch -> 8 Parallel Expert FFNs',
      '        └─▶ Weighted Combine + Auxiliary Load-Balancing Loss',
    ],
    engineeringDecisions: [
      'Evaluated token-choice vs. expert-choice routing trade-offs from Shazeer et al. before implementing token-choice with aux load balancing.',
      'Monitored per-expert token routing utilization throughout training to verify zero inactive/dead experts.',
    ],
    verifiedBenchmarks: [
      '2.50 validation loss (vs. 4.17 random-guess baseline)',
      '8 experts with top-2 routing',
      'Zero inactive experts observed',
    ],
    status: 'Complete',
    githubUrl: 'https://github.com/Mahendra1706/MoE',
  },
  {
    id: 'mech-interp',
    bayCode: 'BAY 05 · SSD',
    name: 'Mechanistic Interpretability — GPT-2 Induction Heads',
    category: 'ML & Research',
    featured: false,
    shortDescription:
      'Causal circuit study identifying and ablating in-context pattern-copying induction heads across all 144 attention heads in GPT-2 small.',
    problemSolved:
      'Proves with behavioral, structural, and causal ablation evidence which specific attention heads perform live in-context sequence copying.',
    stack: ['Python', 'PyTorch', 'TransformerLens', 'GPT-2 Small'],
    architectureSummary:
      'Three-step falsifiable experiment: random repeated token sequence loss test, all-head prefix-matching attention scoring, and targeted head ablation.',
    architectureDiagram: [
      'Random Repeat Sequence [A B C ...] [A B C ...]',
      '  ├─▶ Behavioral: loss drops 11.4166 -> 0.9206 on repeat half',
      '  ├─▶ Structural: 144-head scan isolates L5H5 (0.9528) & L6H9 (0.9204)',
      '  └─▶ Causal: head ablation degrades copying performance by ~45%',
    ],
    engineeringDecisions: [
      'Tested on random non-memorizable token sequences so improvements could only come from live in-context copying.',
      'Combined structural attention scoring with causal zero-ablation instead of stopping at attention heatmaps.',
    ],
    verifiedBenchmarks: [
      '~45% task performance drop on key head ablation',
      'L5H5 (0.9528) & L6H9 (0.9204) induction scores',
    ],
    status: 'Complete',
    githubUrl: 'https://github.com/Mahendra1706/MechIinterpretability',
  },
  {
    id: 'rag-alignment',
    bayCode: 'BAY 06 · SSD',
    name: 'RAG Architectures & Alignment Notebooks',
    category: 'ML & Research',
    featured: false,
    shortDescription:
      'Applied retrieval pipelines (Corrective RAG, Self-RAG, Neo4j GraphRAG) and post-training preference alignment notebooks (DPO, PPO, GRPO).',
    problemSolved:
      'Addresses brittle single-shot vector retrieval with corrective/graph-backed loops and explores reinforcement/preference alignment workflows.',
    stack: ['Python', 'LangChain', 'LangGraph', 'Neo4j', 'Chroma', 'FAISS'],
    architectureSummary:
      'Modular Jupyter notebooks covering Corrective RAG web fallback, Self-RAG critique loops, Neo4j GraphRAG retrieval, cross-encoder reranking, and DPO/PPO/GRPO runs.',
    architectureDiagram: [
      'Query -> Retrieval (Vector / Cross-Encoder / Neo4j GraphRAG)',
      '  └─▶ Critique / Grading (Self-RAG & Corrective RAG fallback)',
      'Post-Training Notebooks: DPO · PPO · GRPO experiments',
    ],
    engineeringDecisions: [
      'Separated retrieval enhancements (cross-encoder reranking, self-query metadata filtering) into standalone reproducible notebooks.',
      'Integrated Neo4j graph retrieval for multi-hop entity relationships alongside standard vector stores.',
    ],
    verifiedBenchmarks: [
      'Corrective RAG, Self-RAG & Neo4j GraphRAG',
      'DPO, PPO & GRPO alignment notebooks',
    ],
    status: 'Reference Collection',
    githubUrl: 'https://github.com/Mahendra1706/RAG-s',
  },
];
