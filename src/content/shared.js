// Language-independent facts. Source of truth: the mon-cv repository (main.tex, experiences/, projects/, skills/).
// Deliberately no phone number or personal email: the site is public.

export const PROFILE = {
  handle: 'mitchou10',
  siteUrl: 'https://mitchou10.github.io',
  links: [
    { id: 'github', label: 'GitHub', value: 'github.com/mitchou10', href: 'https://github.com/mitchou10' },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/michou-h-89823687',
      href: 'https://www.linkedin.com/in/michou-h-89823687/',
    },
  ],
};

export const EXPERIENCES = [
  {
    id: 'dtnum',
    company: "Ministère de l'Intérieur - DTNUM",
    role: 'Lead Data Scientist',
    start: '2024-12',
    end: null,
    location: 'Paris, France',
    tech: ['Python', 'PyTorch', 'vLLM', 'LiteLLM', 'Kafka', 'Triton Server', 'Docker', 'Kubernetes', 'FastAPI', 'Helm', 'ArgoCD', 'LangChain', 'LabelStudio', 'Redis'],
  },
  {
    id: 'fujitsu',
    company: 'Fujitsu - CoE',
    role: 'Lead Data Scientist',
    start: '2020-03',
    end: '2024-11',
    location: 'Paris, France',
    tech: ['Python', 'PyTorch', 'Kafka', 'OpenCV', 'Jetson', 'MongoDB', 'Minio', 'GitLab', 'MLflow', 'ClearML', 'Triton Server', 'Docker', 'Kubernetes', 'FastAPI', 'LLMs', 'LlamaIndex', 'LangChain', 'FAISS', 'C++', 'dbt'],
  },
  {
    id: 'mdm',
    company: 'Maisons du Monde - DataLab',
    role: 'Senior Data Scientist',
    start: '2019-05',
    end: '2020-03',
    location: 'Paris, France',
    tech: ['Python', 'PyTorch', 'MLflow', 'GCP', 'Docker', 'GitLab'],
  },
  {
    id: 'axa',
    company: 'AXA France',
    role: 'Data Scientist / Data Engineer',
    start: '2016-10',
    end: '2019-05',
    location: 'Paris, France',
    tech: ['Python', 'Scikit-learn', 'Kafka', 'MongoDB', 'MLflow', 'FastAPI', 'GitLab'],
  },
  {
    id: 'orange',
    company: 'Orange',
    role: 'Data Scientist / ML Engineer',
    start: '2015-10',
    end: '2016-10',
    location: 'Sophia Antipolis, France',
    tech: ['Python', 'Kafka', 'Flask', 'Docker', 'Elasticsearch', 'OpenCV', 'Caffe', 'GitLab'],
  },
  {
    id: 'sopra',
    company: 'Sopra Steria',
    role: 'Data Scientist',
    start: '2013-10',
    end: '2015-10',
    location: 'Toulouse, France',
    tech: ['Python', 'Elasticsearch', 'GitLab'],
  },
];

export const PROJECT_LINKS = {
  docferret: { label: 'docferret.com', href: 'https://docferret.com' },
  webbrain: { label: 'github.com/webbrain-one/webbrain', href: 'https://github.com/webbrain-one/webbrain' },
};

export const PROJECT_IDS = ['football', 'broadcast', 'rag-dataset', 'ocr-mcp', 'docferret', 'safety-guard', 'health', 'webbrain'];
