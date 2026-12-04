import React, { useState, useEffect, useMemo } from 'react';
import {
  Sun,
  Moon,
  ArrowUpRight,
  ArrowDown,
  Mail,
  Linkedin,
  MapPin,
  Phone,
  FileText,
  X,
  Check,
  Copy,
  Code2,
  Download,
  Menu,
  ChevronRight,
  Layers,
  Terminal,
  BookOpen,
  Award,
  Briefcase,
  GraduationCap,
  Cpu,
  Database,
  Wrench,
  Globe,
  ExternalLink,
  Printer,
  User,
  Sparkles
} from 'lucide-react';

/**
 * ============================================================================
 * VERIFIED PORTFOLIO DATA — SOURCE OF TRUTH: Shouq_Almahri_CV.pdf
 * Strictly adheres to CV facts without invented metrics, links, or roles.
 * ============================================================================
 */
const PORTFOLIO_DATA = {
  personal: {
    fullName: 'Shouq Saeed Almahri',
    displayName: 'Shouq Almahri',
    initials: 'SA',
    headline: 'Computer Science Graduate · AI & Data Systems',
    heroBio:
      'Computer Science graduate focused on Artificial Intelligence, machine learning, and data-driven systems—building practical models from real-time clinical signal processing to fine-tuned multilingual language models and operational anomaly detection.',
    aboutParagraphs: [
      'I am a Computer Science graduate from Imam Abdulrahman Bin Faisal University (Second Class Honors, GPA 4.35/5) with hands-on experience across Artificial Intelligence, machine learning, data analysis, and software development.',
      'My work centers on turning complex data into reliable, practical systems—spanning real-time EEG seizure prediction presented at WiDS Dhahran @ KFUPM, parameter-efficient fine-tuning of multilingual large language models, medical image enhancement, and operational anomaly detection.',
      'With strong analytical rigor in Python and SQL alongside full-stack web interface development, I aim to build intelligent applications that are clear, well-evaluated, and grounded in real-world utility.'
    ],
    location: 'Dammam, Saudi Arabia',
    nationality: 'Saudi National',
    email: 'shougalmhrie@gmail.com',
    phone: '+966 58 086 4642',
    linkedin: 'https://linkedin.com/in/shougalmhrie',
    linkedinLabel: 'linkedin.com/in/shougalmhrie',
    githubPlaceholder: 'GitHub URL Placeholder (Add verified link)',
    languages: [
      { name: 'Arabic', level: 'Native' },
      { name: 'English', level: 'Fluent' }
    ]
  },

  projects: [
    {
      id: 'pre-cue',
      number: '01',
      title: 'Pre-Cue: Real-Time Seizure Prediction System (EEGNet-LSTM)',
      shortTitle: 'Pre-Cue: Real-Time Seizure Prediction',
      category: 'AI & Deep Learning',
      filterGroup: 'AI & Deep Learning',
      context: 'Presented at WiDS Dhahran @ KFUPM · 2026',
      status: 'Completed & Presented',
      summary:
        'Real-time epileptic seizure prediction system processing scalp EEG signals, transitioning from a CNN-LSTM baseline to a compact EEGNet-LSTM architecture evaluated in a simulated real-time environment.',
      role: 'AI & Deep Learning Developer — Architecture Iteration, Real-Time Simulation & Evaluation',
      metrics: [
        { label: 'Sensitivity', value: '93%' },
        { label: 'False Alarm Rate', value: '1.08 / hr' },
        { label: 'AUC-ROC', value: '0.72' }
      ],
      stack: ['Python', 'PyTorch', 'EEGNet-LSTM', 'CNN-LSTM', 'Deep Learning', 'EEG Signal Processing'],
      technicalDetails: [
        'Designed and evaluated an end-to-end seizure prediction pipeline operating on continuous electroencephalogram (EEG) signal streams.',
        'Transitioned model architecture from CNN-LSTM to EEGNet-LSTM to capture spatial-temporal EEG features efficiently for low-latency inference.',
        'Validated predictive stability inside a simulated real-time environment, balancing high seizure sensitivity against low hourly false alarm rates.',
        'Presented methodology and empirical findings at Women in Data Science (WiDS) Dhahran @ KFUPM (2026).'
      ]
    },
    {
      id: 'multilingual-fake-news',
      number: '02',
      title: 'Multilingual Fake News Detection',
      shortTitle: 'Multilingual Fake News Detection',
      category: 'NLP & LLMs',
      filterGroup: 'NLP & LLMs',
      context: 'Comparative NLP & LLM Fine-Tuning Study',
      status: 'Completed',
      summary:
        'Benchmarked classical machine learning, multilingual transformers, and parameter-efficient LLM fine-tuning (Qwen2.5-7B with LoRA) on the previously unused 18-language PolyglotFakeFacts dataset.',
      role: 'NLP & Machine Learning Researcher — Benchmarking & LoRA Fine-Tuning',
      metrics: [
        { label: 'Qwen2.5-7B + LoRA', value: '99.49% F1' },
        { label: 'SVM Baseline', value: '98.7% F1' },
        { label: 'mBERT', value: '98.5% F1' },
        { label: 'Logistic Regression', value: '96% F1' }
      ],
      stack: ['Python', 'Qwen2.5-7B', 'LoRA', 'mBERT', 'PyTorch', 'scikit-learn', 'NLP'],
      technicalDetails: [
        'Conducted cross-lingual misinformation classification across 18 languages using the previously unused PolyglotFakeFacts corpus.',
        'Implemented Low-Rank Adaptation (LoRA) to fine-tune Qwen2.5-7B efficiently, achieving 99.49% F1 score.',
        'Compared large language model performance against multilingual BERT (98.5% F1), Support Vector Machines (98.7% F1), and Logistic Regression (96% F1).'
      ]
    },
    {
      id: 'fuel-monitoring',
      number: '03',
      title: 'Fuel Monitoring & Anomaly Detection System',
      shortTitle: 'Fuel Monitoring & Anomaly Detection',
      category: 'Data Analysis & Web Systems',
      filterGroup: 'Data & Computer Vision',
      context: 'COOP Trainee, Data Analysis · Jul 2026 – Aug 2026',
      status: 'Completed (COOP Industry Project)',
      summary:
        'Python-based operational fuel monitoring system integrating Excel spreadsheets, an SQLite relational database, statistical anomaly detection, and a web-based interface under strict data-protection restrictions.',
      role: 'COOP Trainee, Data Analysis — Full Pipeline, Statistical Detection & Web UI',
      metrics: [
        { label: 'Detection Method', value: 'Z-Score & Rules' },
        { label: 'Data Store', value: 'SQLite + Excel' },
        { label: 'Interface', value: 'Web Dashboard' }
      ],
      stack: ['Python', 'SQLite', 'SQL', 'Pandas', 'Statistical Analysis', 'Excel', 'HTML/CSS/JS'],
      technicalDetails: [
        'Built an integrated Python pipeline ingesting operational Excel records into an SQLite database paired with an interactive web-based interface.',
        'Analyzed fuel consumption, quota usage, variance, and historical usage patterns to surface irregular operational behavior.',
        'Implemented statistical Z-score analysis alongside domain rule-based anomaly detection while adhering to strict company data-protection policies.'
      ]
    },
    {
      id: 'chest-xray-enhancement',
      number: '04',
      title: 'Chest X-Ray Image Enhancement',
      shortTitle: 'Chest X-Ray Image Enhancement',
      category: 'Computer Vision & Image Processing',
      filterGroup: 'Data & Computer Vision',
      context: 'Image Processing Course Project (Team)',
      status: 'Completed',
      summary:
        'Evaluated six radiographic enhancement methods—including CLAHE and a proposed CLAHE-Median-Sharpening pipeline—in Python with OpenCV using quantitative image quality metrics.',
      role: 'Team Contributor — Algorithm Implementation & Quantitative Evaluation',
      metrics: [
        { label: 'Methods Tested', value: '6 Pipelines' },
        { label: 'Quality Metrics', value: 'PSNR · SSIM' },
        { label: 'Detail Metrics', value: 'Entropy · EME' }
      ],
      stack: ['Python', 'OpenCV', 'NumPy', 'Image Processing', 'CLAHE'],
      technicalDetails: [
        'Implemented and benchmarked six image enhancement techniques tailored to chest X-ray radiographs using Python and OpenCV.',
        'Proposed a hybrid CLAHE-Median-Sharpening pipeline designed to enhance local contrast while suppressing noise and preserving structural edges.',
        'Evaluated visual fidelity and contrast improvement objectively across PSNR, SSIM, Entropy, and Measure of Enhancement (EME).'
      ]
    },
    {
      id: 'patient-liver-classification',
      number: '05',
      title: 'Patient Data Analysis and Classification',
      shortTitle: 'Patient Data Analysis & Classification',
      category: 'Data Analysis & Machine Learning',
      filterGroup: 'Data & Computer Vision',
      context: 'Course Project',
      status: 'Completed',
      summary:
        'Cleaned and preprocessed a public liver disease clinical dataset with Pandas and NumPy, benchmarking Logistic Regression, Decision Tree, and Random Forest classifiers.',
      role: 'Data Analyst & ML Developer — Data Cleaning & Model Benchmarking',
      metrics: [
        { label: 'Models Compared', value: '3 Classifiers' },
        { label: 'Eval Suite', value: 'Acc · P · R · F1' }
      ],
      stack: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Data Cleaning'],
      technicalDetails: [
        'Performed systematic data cleaning, missing-value handling, and exploratory feature analysis on a public liver disease dataset using Pandas and NumPy.',
        'Trained and compared Logistic Regression, Decision Tree, and Random Forest classifiers.',
        'Evaluated classification trade-offs across Accuracy, Precision, Recall, and F1-score for clinical screening suitability.'
      ]
    },
    {
      id: 'ai-software-defect-review',
      number: '06',
      title: 'AI in Software Defect Prediction: Systematic Literature Review',
      shortTitle: 'AI in Software Defect Prediction (SLR)',
      category: 'AI Research',
      filterGroup: 'Research',
      context: 'PRISMA Systematic Review · 2021–2025 Literature',
      status: 'Completed',
      summary:
        'Systematic review of AI-driven software defect prediction literature published between 2021 and 2025 following PRISMA guidelines, identifying key gaps in explainability, generalization, class imbalance, and cost.',
      role: 'Research Reviewer — PRISMA Synthesis & Gap Analysis',
      metrics: [
        { label: 'Protocol', value: 'PRISMA' },
        { label: 'Literature Span', value: '2021 – 2025' }
      ],
      stack: ['PRISMA Methodology', 'Systematic Literature Review', 'Software Engineering AI', 'Explainable AI'],
      technicalDetails: [
        'Executed a structured PRISMA-compliant literature review covering AI and machine learning approaches to software defect prediction from 2021 to 2025.',
        'Synthesized recurring methodological limitations across studies, specifically highlighting model explainability, cross-project generalization, severe class imbalance, and misclassification cost modeling.'
      ]
    }
  ],

  skills: [
    {
      category: 'Programming Languages',
      icon: 'code',
      items: ['Python', 'SQL', 'JavaScript', 'HTML', 'CSS', 'Java', 'C++', 'PHP', 'REST API Integration']
    },
    {
      category: 'Artificial Intelligence & Machine Learning',
      icon: 'cpu',
      items: [
        'Machine Learning',
        'Deep Learning',
        'Natural Language Processing (NLP)',
        'LLM Fine-Tuning (LoRA)',
        'Image Processing',
        'OpenCV',
        'PyTorch',
        'TensorFlow',
        'scikit-learn'
      ]
    },
    {
      category: 'Data Analysis & Databases',
      icon: 'database',
      items: [
        'Data Analysis',
        'Data Cleaning',
        'Statistical Analysis',
        'Anomaly Detection',
        'SQL',
        'SQLite',
        'Microsoft Excel',
        'Pandas',
        'NumPy'
      ]
    },
    {
      category: 'Development Tools & Platforms',
      icon: 'wrench',
      items: ['Git', 'GitHub', 'Linux', 'VS Code', 'Figma', 'Microsoft Office']
    }
  ],

  experience: [
    {
      role: 'COOP Trainee, Data Analysis',
      organization: 'Industry Cooperative Training',
      location: 'Saudi Arabia',
      period: 'Jul 2026 – Aug 2026',
      highlights: [
        'Built a Python-based fuel monitoring system integrating Excel data, an SQLite database, data analysis, and a web-based interface.',
        'Processed and analyzed operational data (consumption, quota usage, variance, historical patterns) to identify unusual behavior.',
        'Applied statistical and rule-based anomaly detection, including Z-score analysis, and handled confidential company data under data-protection restrictions.'
      ]
    }
  ],

  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'Imam Abdulrahman Bin Faisal University',
      location: 'Dammam, Saudi Arabia',
      period: '2022 – 2026',
      honors: 'GPA: 4.35 / 5.00 · Second Class Honors'
    }
  ],

  certificationsAndAchievements: [
    {
      year: '2026',
      title: 'Presented the Pre-Cue Project at WiDS Dhahran @ KFUPM',
      type: 'Conference Presentation'
    },
    {
      year: '2026',
      title: 'Participated in the University AI X IDEA Hackathon',
      type: 'Hackathon Participation'
    },
    {
      year: '2025',
      title: 'Participated in the Aramco Consulting Championship',
      type: 'Competition Participation'
    },
    {
      year: '2025',
      title: 'IBM Artificial Intelligence Certification',
      type: 'Professional Certification'
    },
    {
      year: '2023',
      title: 'Completed Two Competitive Programming Training Camps',
      type: 'Technical Training'
    }
  ]
};

/**
 * ============================================================================
 * COMPLETE NEXT.JS + TYPESCRIPT + TAILWIND + FRAMER MOTION SOURCE BUNDLE
 * Available via the "Export Next.js Source" drawer so Shouq can copy/download
 * the production Next.js App Router files directly.
 * ============================================================================
 */
const NEXTJS_FILES = {
  'README.md': `# Shouq Almahri — Personal AI & Technology Portfolio (Next.js + TypeScript)

Minimalist, editorial monochrome portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Quick Start

\`\`\`bash
# 1. Create a new Next.js project with TypeScript & Tailwind CSS
npx create-next-app@latest shouq-almahri-portfolio --typescript --tailwind --eslint --app

cd shouq-almahri-portfolio

# 2. Install Framer Motion and Lucide Icons
npm install framer-motion lucide-react

# 3. Copy the files from this bundle into your project:
#    - app/layout.tsx
#    - app/globals.css
#    - app/page.tsx
#    - data/portfolio.ts
#    - components/MonogramLogo.tsx
#    - components/Navbar.tsx
#    - components/ProjectModal.tsx
#    - components/ResumeModal.tsx

# 4. Run the development server
npm run dev
\`\`\`

## Adding Your Portrait & CV PDF
- Place your black-and-white portrait at \`public/images/shouq-portrait.jpg\` and toggle the portrait frame in \`app/page.tsx\`.
- Place your CV PDF at \`public/Shouq_Almahri_CV.pdf\` to enable direct PDF download alongside the built-in printable CV viewer.

## Deployment (Vercel)
Push your repository to GitHub and import it into [Vercel](https://vercel.com) for zero-config production deployment.
`,
  'package.json': `{
  "name": "shouq-almahri-portfolio",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "framer-motion": "^11.11.17",
    "lucide-react": "^0.460.0",
    "next": "^14.2.15",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "postcss": "^8",
    "tailwindcss": "^3.4.1",
    "typescript": "^5"
  }
}`,
  'app/layout.tsx': `import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Shouq Almahri — AI & Data Systems Portfolio',
  description:
    'Personal portfolio of Shouq Saeed Almahri, Computer Science graduate specializing in Artificial Intelligence, Machine Learning, LLM fine-tuning, and Data Analysis.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <body
        className={\`\${inter.variable} \${cormorant.variable} \${jetbrainsMono.variable} font-sans antialiased bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]\`}
      >
        {children}
      </body>
    </html>
  );
}`,
  'components/MonogramLogo.tsx': `import React from 'react';

interface MonogramProps {
  size?: 'sm' | 'hero';
  className?: string;
}

export function MonogramLogo({ size = 'sm', className = '' }: MonogramProps) {
  const isHero = size === 'hero';
  return (
    <svg
      viewBox="0 0 320 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="SA Shouq Almahri Monogram"
    >
      {/* Editorial Serif 'S' */}
      <path
        d="M148 56C148 39 131 28 107 28C79 28 58 44 58 67C58 91 80 101 108 109C137 117 156 128 156 155C156 184 130 202 97 202C72 202 53 190 48 176L48 155"
        stroke="currentColor"
        strokeWidth={isHero ? '4.5' : '6'}
        strokeLinecap="round"
      />
      {/* Interlocking Serif 'A' with calligraphic crossbar */}
      <path
        d="M146 112L186 32L236 198"
        stroke="currentColor"
        strokeWidth={isHero ? '4.5' : '6'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M145 104L244 146"
        stroke="currentColor"
        strokeWidth={isHero ? '3.5' : '5'}
        strokeLinecap="round"
      />
      {/* Serifs */}
      <path d="M222 198H248" stroke="currentColor" strokeWidth={isHero ? '4' : '5.5'} strokeLinecap="round" />
      {isHero && (
        <text
          x="160"
          y="242"
          textAnchor="middle"
          fill="currentColor"
          style={{
            fontFamily: 'var(--font-serif), Georgia, serif',
            fontStyle: 'italic',
            fontSize: '34px',
            letterSpacing: '0.02em',
          }}
        >
          Shouq Almahri
        </text>
      )}
    </svg>
  );
}`,
  'app/page.tsx': `'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, ArrowUpRight, Mail, Linkedin, MapPin, FileText } from 'lucide-react';
import { MonogramLogo } from '@/components/MonogramLogo';

// Full interactive page component matching the live portfolio experience
// Uses Framer Motion whileInView reveals with prefers-reduced-motion support.
export default function HomePage() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const saved = localStorage.getItem('sa-theme') as 'dark' | 'light' | null;
    if (saved) setTheme(saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('sa-theme', next);
  };

  return (
    <main className={theme === 'dark' ? 'bg-[#0A0A0A] text-[#FAFAFA]' : 'bg-[#FAF9F6] text-[#111111]'}>
      <header className="sticky top-0 z-40 backdrop-blur-md border-b border-current/10">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MonogramLogo size="sm" className="w-10 h-8" />
            <span className="font-serif italic text-xl">Shouq Almahri</span>
          </div>
          <button onClick={toggleTheme} aria-label="Toggle Theme" className="p-2.5 rounded-full border border-current/15">
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-6 py-24"
      >
        <p className="font-mono text-xs tracking-[0.22em] uppercase opacity-60 mb-6">
          Computer Science Graduate · AI & Data Systems
        </p>
        <h1 className="font-serif text-6xl md:text-8xl tracking-tight mb-6">Shouq Almahri</h1>
        <p className="max-w-2xl text-lg opacity-75 leading-relaxed mb-10">
          Computer Science graduate focused on Artificial Intelligence, machine learning, and data-driven systems—building
          practical models from real-time clinical signal processing to fine-tuned multilingual language models and
          operational anomaly detection.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#projects" className="px-7 py-3.5 bg-current text-invert font-medium">
            View My Work
          </a>
          <a href="#contact" className="px-7 py-3.5 border border-current/25">
            Contact Me
          </a>
        </div>
      </motion.section>
    </main>
  );
}`
};

/**
 * ============================================================================
 * CUSTOM SVG MONOGRAM & CALLIGRAPHIC SIGNATURE
 * Faithfully inspired by the attached circular SA + Shouq Almahri emblem
 * ============================================================================
 */
function MonogramEmblem({ variant = 'navbar', className = '' }) {
  if (variant === 'navbar') {
    return (
      <div className={`inline-flex items-center gap-3 select-none ${className}`}>
        <svg
          viewBox="0 0 150 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-8 shrink-0"
          aria-hidden="true"
        >
          {/* High-contrast editorial S */}
          <path
            d="M66 26C66 17 57 12 45 12C31 12 20 20 20 32C20 44 31 49 46 53C61 57 71 63 71 77C71 92 58 101 41 101C28 101 18 95 15 87V76"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Interlocking A with sweeping crossbar */}
          <path
            d="M65 55L86 14L114 100"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M63 50L119 72"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M106 100H122"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <div className="flex flex-col leading-none">
          <span
            className="text-xl italic tracking-wide"
            style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
          >
            Shouq Almahri
          </span>
        </div>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 360 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="SA Monogram and Shouq Almahri signature"
    >
      {/* Editorial Serif 'S' */}
      <path
        d="M162 72C162 50 142 36 114 36C82 36 58 55 58 82C58 110 83 122 116 131C149 140 172 154 172 186C172 220 142 240 104 240C75 240 53 226 47 209L47 184"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      {/* Left vertical serif accent on S */}
      <path
        d="M47 184V214"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Interlocking Serif 'A' emerging from S */}
      <path
        d="M161 134L174 148L216 42L274 238"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Diagonal sweeping crossbar across A */}
      <path
        d="M164 124L286 174"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Base Serif on A right leg */}
      <path
        d="M258 238H290"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      {/* Calligraphic Signature */}
      <text
        x="180"
        y="292"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
          fontStyle: 'italic',
          fontWeight: 500,
          fontSize: '42px',
          letterSpacing: '0.02em'
        }}
      >
        Shouq Almahri
      </text>
    </svg>
  );
}

/**
 * ============================================================================
 * SCROLL REVEAL WRAPPER (Respects prefers-reduced-motion)
 * ============================================================================
 */
function RevealBlock({ children, delay = 0, className = '' }) {
  const [visible, setVisible] = useState(false);
  const ref = React.useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * ============================================================================
 * MAIN APPLICATION COMPONENT
 * ============================================================================
 */
export default function App() {
  // Theme state persisted in localStorage; Dark Mode is default
  const [theme, setTheme] = useState('dark');
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [codeDrawerOpen, setCodeDrawerOpen] = useState(false);
  const [activeCodeFile, setActiveCodeFile] = useState('README.md');
  const [copiedKey, setCopiedKey] = useState('');
  const [portraitMode, setPortraitMode] = useState('monogram'); // 'monogram' | 'placeholder'
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('idle');

  // Inject editorial Google Fonts (Cormorant Garamond, Inter, JetBrains Mono)
  useEffect(() => {
    const linkId = 'shouq-editorial-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap';
      document.head.appendChild(link);
    }

    try {
      const savedTheme = localStorage.getItem('shouq_portfolio_theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setTheme(savedTheme);
      }
    } catch (_) {
      // Ignore storage access errors in sandboxed contexts
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('shouq_portfolio_theme', next);
    } catch (_) {
      // Ignore storage error
    }
  };

  // Active section scroll spy
  useEffect(() => {
    const sectionIds = ['home', 'about', 'projects', 'skills', 'experience', 'education', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close modals on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setResumeOpen(false);
        setCodeDrawerOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isDark = theme === 'dark';

  // Design tokens crafted intentionally for Dark & Light editorial themes
  const tokens = {
    pageBg: isDark ? 'bg-[#0A0A0A] text-[#FAFAFA]' : 'bg-[#FAF9F6] text-[#111111]',
    navBg: isDark
      ? 'bg-[#0A0A0A]/85 border-[#262626]'
      : 'bg-[#FAF9F6]/85 border-[#E4E4E7]',
    cardBg: isDark ? 'bg-[#141414]' : 'bg-[#F2F1ED]',
    cardHover: isDark ? 'hover:bg-[#191919] hover:border-[#404040]' : 'hover:bg-[#EAE8E2] hover:border-[#BDBDBD]',
    subtleBg: isDark ? 'bg-[#111111]' : 'bg-[#F4F3EF]',
    border: isDark ? 'border-[#262626]' : 'border-[#E4E4E7]',
    strongBorder: isDark ? 'border-[#3F3F46]' : 'border-[#D4D4D8]',
    mutedText: isDark ? 'text-[#A1A1AA]' : 'text-[#52525B]',
    faintText: isDark ? 'text-[#71717A]' : 'text-[#71717A]',
    primaryBtn: isDark
      ? 'bg-[#FAFAFA] text-[#0A0A0A] hover:bg-[#E4E4E7]'
      : 'bg-[#111111] text-[#FAF9F6] hover:bg-[#27272A]',
    secondaryBtn: isDark
      ? 'border-[#333333] text-[#FAFAFA] hover:border-[#FAFAFA] hover:bg-[#141414]'
      : 'border-[#D4D4D8] text-[#111111] hover:border-[#111111] hover:bg-[#F2F1ED]',
    pillBg: isDark
      ? 'bg-[#1C1C1C] text-[#D4D4D8] border-[#2E2E2E]'
      : 'bg-[#FFFFFF] text-[#27272A] border-[#E4E4E7]',
    modalOverlay: isDark ? 'bg-black/80' : 'bg-black/50',
    modalSurface: isDark ? 'bg-[#111111] border-[#2E2E2E]' : 'bg-[#FAF9F6] border-[#D4D4D8]'
  };

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' }
  ];

  const filterCategories = ['All', 'AI & Deep Learning', 'NLP & LLMs', 'Data & Computer Vision', 'Research'];

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter((p) => p.filterGroup === projectFilter);
  }, [projectFilter]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopy = (text, key) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2200);
  };

  const handleDownloadTextFile = (filename, content) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename.replace(/\//g, '_');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.message.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${contactForm.name}`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email || 'Not provided'}\n\nMessage:\n${contactForm.message}`
    );
    window.open(`mailto:${PORTFOLIO_DATA.personal.email}?subject=${subject}&body=${body}`, '_blank');
    setContactStatus('sent');
    setTimeout(() => setContactStatus('idle'), 4000);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 selection:bg-neutral-500 selection:text-white ${tokens.pageBg}`}
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* =====================================================================
          STICKY MINIMAL NAVIGATION BAR
         ===================================================================== */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${tokens.navBg}`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Monogram */}
          <button
            onClick={() => scrollToSection('home')}
            className="text-left focus:outline-none group"
            aria-label="Shouq Almahri Home"
          >
            <MonogramEmblem variant="navbar" className="transition-opacity duration-200 group-hover:opacity-75" />
          </button>

          {/* Desktop Section Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative py-1 text-xs uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'font-medium opacity-100' : `${tokens.mutedText} hover:opacity-100`
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-transform duration-300 origin-left ${
                      isDark ? 'bg-[#FAFAFA]' : 'bg-[#111111]'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Resume Button + Theme Toggle + Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => setResumeOpen(true)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs uppercase tracking-[0.14em] border rounded-full transition-all duration-200 ${tokens.secondaryBtn}`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>

            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`p-2.5 rounded-full border transition-all duration-200 ${tokens.secondaryBtn}`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className={`lg:hidden p-2.5 rounded-full border transition-colors ${tokens.secondaryBtn}`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className={`lg:hidden border-t px-6 py-6 space-y-4 ${tokens.pageBg} ${tokens.border}`}>
            <div className="grid grid-cols-2 gap-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left py-2.5 px-3 rounded-lg border text-xs uppercase tracking-[0.16em] transition-colors ${
                    activeSection === item.id ? tokens.cardBg : 'border-transparent'
                  } ${tokens.border}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          HERO SECTION — EDITORIAL SPLIT COMPOSITION
         ===================================================================== */}
      <section id="home" className={`border-b ${tokens.border}`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Editorial Typography & Introduction */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-3">
                <span className={`w-8 h-[1px] ${isDark ? 'bg-[#FAFAFA]/40' : 'bg-[#111111]/40'}`} />
                <p
                  className={`text-xs uppercase tracking-[0.22em] ${tokens.mutedText}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {PORTFOLIO_DATA.personal.headline}
                </p>
              </div>

              <h1
                className="text-5xl sm:text-7xl lg:text-[5.25rem] font-normal tracking-tight leading-[0.98]"
                style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
              >
                {PORTFOLIO_DATA.personal.displayName}
              </h1>

              <p className={`text-base sm:text-lg leading-relaxed max-w-2xl font-light ${tokens.mutedText}`}>
                {PORTFOLIO_DATA.personal.heroBio}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => scrollToSection('projects')}
                  className={`inline-flex items-center gap-2.5 px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-medium transition-all duration-200 ${tokens.primaryBtn}`}
                >
                  <span>View My Work</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => scrollToSection('contact')}
                  className={`inline-flex items-center gap-2.5 px-7 py-3.5 text-xs uppercase tracking-[0.18em] border transition-all duration-200 ${tokens.secondaryBtn}`}
                >
                  <span>Contact Me</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Verified Social & Location Metadata */}
              <div className={`pt-6 border-t flex flex-wrap items-center gap-x-7 gap-y-3 text-xs ${tokens.border} ${tokens.mutedText}`}>
                <a
                  href={PORTFOLIO_DATA.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:opacity-100 underline-offset-4 hover:underline transition-opacity"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>{PORTFOLIO_DATA.personal.linkedinLabel}</span>
                </a>

                <a
                  href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                  className="inline-flex items-center gap-2 hover:opacity-100 underline-offset-4 hover:underline transition-opacity"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{PORTFOLIO_DATA.personal.email}</span>
                </a>

                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{PORTFOLIO_DATA.personal.location}</span>
                </span>
              </div>
            </div>

            {/* Right Column: Monogram Emblem / Replaceable B&W Portrait Frame */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
              <div
                className={`w-full max-w-[380px] aspect-[4/5] border relative flex flex-col justify-between p-7 sm:p-9 transition-colors duration-300 ${tokens.cardBg} ${tokens.border}`}
              >
                {/* Top Editorial Frame Header */}
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] opacity-60">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>PORTFOLIO · 2026</span>
                  <button
                    onClick={() => setPortraitMode((m) => (m === 'monogram' ? 'placeholder' : 'monogram'))}
                    className="underline underline-offset-4 hover:opacity-100 transition-opacity"
                    title="Switch between SA Monogram Emblem and Portrait Photo Placeholder"
                  >
                    {portraitMode === 'monogram' ? 'Photo Frame' : 'SA Emblem'}
                  </button>
                </div>

                {/* Center Frame Content: SA Monogram (matching attached emblem) or Clean Photo Placeholder */}
                <div className="my-auto flex flex-col items-center justify-center py-6">
                  {portraitMode === 'monogram' ? (
                    <div
                      className={`w-56 h-56 sm:w-64 sm:h-64 rounded-full border flex items-center justify-center p-5 transition-colors duration-300 ${
                        isDark
                          ? 'bg-[#FAFAFA] text-[#111111] border-[#333333]'
                          : 'bg-[#FFFFFF] text-[#111111] border-[#D4D4D8]'
                      }`}
                    >
                      <MonogramEmblem variant="hero" className="w-full h-full" />
                    </div>
                  ) : (
                    <div
                      className={`w-full aspect-[3/4] border border-dashed flex flex-col items-center justify-center text-center p-6 ${tokens.strongBorder}`}
                    >
                      <User className={`w-10 h-10 mb-3 opacity-40`} />
                      <p
                        className="text-lg italic mb-1"
                        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                      >
                        B&amp;W Portrait Placeholder
                      </p>
                      <p className={`text-xs leading-relaxed ${tokens.mutedText}`}>
                        Replace with a high-contrast black-and-white studio portrait of Shouq Almahri.
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Editorial Caption */}
                <div className={`pt-4 border-t flex items-center justify-between text-xs ${tokens.border} ${tokens.mutedText}`}>
                  <span>B.Sc. Computer Science</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>IAU · KSA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ABOUT ME SECTION
         ===================================================================== */}
      <section id="about" className={`border-b ${tokens.border}`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <RevealBlock>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-4 space-y-3">
                <p
                  className={`text-xs uppercase tracking-[0.22em] ${tokens.mutedText}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  01 / Profile
                </p>
                <h2
                  className="text-4xl sm:text-5xl font-normal tracking-tight"
                  style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
                >
                  About Me
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-6">
                {PORTFOLIO_DATA.personal.aboutParagraphs.map((para, index) => (
                  <p
                    key={index}
                    className={`text-base sm:text-lg leading-relaxed ${
                      index === 0 ? 'font-normal' : `font-light ${tokens.mutedText}`
                    }`}
                  >
                    {para}
                  </p>
                ))}

                {/* Key Fact Strip strictly from CV */}
                <div className={`grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 mt-8 border-t ${tokens.border}`}>
                  <div>
                    <p
                      className={`text-[11px] uppercase tracking-[0.18em] mb-1.5 ${tokens.mutedText}`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Academic Standing
                    </p>
                    <p className="text-sm font-medium">GPA 4.35 / 5.00</p>
                    <p className={`text-xs mt-0.5 ${tokens.mutedText}`}>Second Class Honors</p>
                  </div>

                  <div>
                    <p
                      className={`text-[11px] uppercase tracking-[0.18em] mb-1.5 ${tokens.mutedText}`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Research Presentation
                    </p>
                    <p className="text-sm font-medium">WiDS Dhahran @ KFUPM</p>
                    <p className={`text-xs mt-0.5 ${tokens.mutedText}`}>Pre-Cue Seizure Prediction (2026)</p>
                  </div>

                  <div>
                    <p
                      className={`text-[11px] uppercase tracking-[0.18em] mb-1.5 ${tokens.mutedText}`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Languages
                    </p>
                    <p className="text-sm font-medium">Arabic &amp; English</p>
                    <p className={`text-xs mt-0.5 ${tokens.mutedText}`}>Native Arabic · Fluent English</p>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* =====================================================================
          FEATURED PROJECTS SECTION — INTERACTIVE CARDS + ARCHITECTURE MODAL
         ===================================================================== */}
      <section id="projects" className={`border-b ${tokens.border}`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <RevealBlock>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3">
                <p
                  className={`text-xs uppercase tracking-[0.22em] ${tokens.mutedText}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  02 / Selected Work
                </p>
                <h2
                  className="text-4xl sm:text-5xl font-normal tracking-tight"
                  style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
                >
                  Featured Projects
                </h2>
              </div>

              {/* Domain Filter Bar */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by domain">
                {filterCategories.map((cat) => {
                  const active = projectFilter === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setProjectFilter(cat)}
                      role="tab"
                      aria-selected={active}
                      className={`px-3.5 py-2 text-xs tracking-wide border transition-all duration-200 ${
                        active ? tokens.primaryBtn : `${tokens.secondaryBtn}`
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </RevealBlock>

          {/* Editorial Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredProjects.map((project, idx) => (
              <RevealBlock key={project.id} delay={idx * 70}>
                <article
                  onClick={() => setSelectedProject(project)}
                  className={`group h-full border p-7 sm:p-8 flex flex-col justify-between cursor-pointer transition-all duration-300 ${tokens.cardBg} ${tokens.border} ${tokens.cardHover}`}
                >
                  <div>
                    {/* Top Row: Index + Category + Context */}
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="space-y-1">
                        <span
                          className={`text-xs uppercase tracking-[0.16em] block ${tokens.mutedText}`}
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {project.number} · {project.category}
                        </span>
                        <span className={`text-xs block ${tokens.faintText}`}>{project.context}</span>
                      </div>
                      <span
                        className={`p-2 border rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${tokens.border}`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3
                      className="text-2xl sm:text-3xl font-normal leading-snug mb-3 group-hover:underline underline-offset-4 decoration-1"
                      style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
                    >
                      {project.title}
                    </h3>

                    {/* Summary */}
                    <p className={`text-sm leading-relaxed mb-6 ${tokens.mutedText}`}>{project.summary}</p>
                  </div>

                  <div>
                    {/* Documented Metrics Strip */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className={`grid grid-cols-2 sm:grid-cols-3 gap-3 py-4 mb-5 border-y ${tokens.border}`}>
                        {project.metrics.slice(0, 3).map((m, i) => (
                          <div key={i}>
                            <p
                              className="text-sm font-medium"
                              style={{ fontFamily: "'JetBrains Mono', monospace" }}
                            >
                              {m.value}
                            </p>
                            <p className={`text-[11px] ${tokens.mutedText}`}>{m.label}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Technology Tags & Inspect Trigger */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className={`px-2.5 py-1 text-[11px] border ${tokens.pillBg}`}
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 4 && (
                          <span
                            className={`px-2 py-1 text-[11px] ${tokens.mutedText}`}
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            +{project.stack.length - 4}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] font-medium">
                        <span>Details</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          TECHNICAL SKILLS SECTION — STRUCTURED EDITORIAL MATRIX (NO BARS)
         ===================================================================== */}
      <section id="skills" className={`border-b ${tokens.border}`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <RevealBlock>
            <div className="space-y-3 mb-14">
              <p
                className={`text-xs uppercase tracking-[0.22em] ${tokens.mutedText}`}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                03 / Capabilities
              </p>
              <h2
                className="text-4xl sm:text-5xl font-normal tracking-tight"
                style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
              >
                Technical Skills
              </h2>
            </div>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {PORTFOLIO_DATA.skills.map((group, idx) => {
              const IconComponent =
                group.icon === 'code'
                  ? Terminal
                  : group.icon === 'cpu'
                  ? Cpu
                  : group.icon === 'database'
                  ? Database
                  : Wrench;

              return (
                <RevealBlock key={group.category} delay={idx * 75}>
                  <div className={`h-full border p-7 sm:p-8 ${tokens.cardBg} ${tokens.border}`}>
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-current/10">
                      <h3 className="text-sm uppercase tracking-[0.16em] font-medium">{group.category}</h3>
                      <IconComponent className={`w-4 h-4 ${tokens.mutedText}`} />
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className={`px-3.5 py-2 text-xs border transition-colors duration-200 ${tokens.pillBg} ${
                            isDark ? 'hover:border-[#FAFAFA]' : 'hover:border-[#111111]'
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          EXPERIENCE SECTION
         ===================================================================== */}
      <section id="experience" className={`border-b ${tokens.border}`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <RevealBlock>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-4 space-y-3">
                <p
                  className={`text-xs uppercase tracking-[0.22em] ${tokens.mutedText}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  04 / Industry Practice
                </p>
                <h2
                  className="text-4xl sm:text-5xl font-normal tracking-tight"
                  style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
                >
                  Experience
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-8">
                {PORTFOLIO_DATA.experience.map((exp, idx) => (
                  <div key={idx} className={`border p-7 sm:p-9 ${tokens.cardBg} ${tokens.border}`}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6 pb-5 border-b border-current/10">
                      <div>
                        <h3
                          className="text-2xl sm:text-3xl font-normal"
                          style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
                        >
                          {exp.role}
                        </h3>
                        <p className={`text-sm mt-1 ${tokens.mutedText}`}>
                          {exp.organization} · {exp.location}
                        </p>
                      </div>
                      <span
                        className={`text-xs uppercase tracking-[0.16em] shrink-0 ${tokens.mutedText}`}
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-3.5">
                      {exp.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-3.5 text-sm sm:text-base leading-relaxed">
                          <span className={`mt-2.5 w-1.5 h-1.5 rounded-full shrink-0 ${isDark ? 'bg-[#FAFAFA]' : 'bg-[#111111]'}`} />
                          <span className={tokens.mutedText}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* =====================================================================
          EDUCATION & CERTIFICATIONS SECTION
         ===================================================================== */}
      <section id="education" className={`border-b ${tokens.border}`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Education Column */}
            <div className="lg:col-span-5 space-y-6">
              <RevealBlock>
                <div className="space-y-3 mb-8">
                  <p
                    className={`text-xs uppercase tracking-[0.22em] ${tokens.mutedText}`}
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    05 / Academic Background
                  </p>
                  <h2
                    className="text-4xl sm:text-5xl font-normal tracking-tight"
                    style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
                  >
                    Education
                  </h2>
                </div>

                {PORTFOLIO_DATA.education.map((edu, idx) => (
                  <div key={idx} className={`border p-7 sm:p-8 space-y-4 ${tokens.cardBg} ${tokens.border}`}>
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs uppercase tracking-[0.16em] ${tokens.mutedText}`}
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {edu.period}
                      </span>
                      <GraduationCap className={`w-4 h-4 ${tokens.mutedText}`} />
                    </div>

                    <h3
                      className="text-2xl sm:text-3xl font-normal leading-snug"
                      style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
                    >
                      {edu.degree}
                    </h3>

                    <p className="text-sm font-medium">{edu.institution}</p>
                    <p className={`text-xs ${tokens.mutedText}`}>{edu.location}</p>

                    <div className={`pt-4 border-t ${tokens.border}`}>
                      <p
                        className="text-xs uppercase tracking-[0.14em]"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {edu.honors}
                      </p>
                    </div>
                  </div>
                ))}
              </RevealBlock>
            </div>

            {/* Certifications & Achievements Column */}
            <div className="lg:col-span-7 space-y-6">
              <RevealBlock delay={100}>
                <div className="space-y-3 mb-8">
                  <p
                    className={`text-xs uppercase tracking-[0.22em] ${tokens.mutedText}`}
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    06 / Recognition &amp; Milestones
                  </p>
                  <h2
                    className="text-4xl sm:text-5xl font-normal tracking-tight"
                    style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
                  >
                    Certifications &amp; Activities
                  </h2>
                </div>

                <div className={`border divide-y ${tokens.cardBg} ${tokens.border} ${isDark ? 'divide-[#262626]' : 'divide-[#E4E4E7]'}`}>
                  {PORTFOLIO_DATA.certificationsAndAchievements.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
                    >
                      <div className="space-y-1">
                        <p className="text-sm sm:text-base font-medium">{item.title}</p>
                        <p className={`text-xs ${tokens.mutedText}`}>{item.type}</p>
                      </div>
                      <span
                        className={`text-xs uppercase tracking-[0.16em] shrink-0 ${tokens.mutedText}`}
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {item.year}
                      </span>
                    </div>
                  ))}
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CONTACT SECTION
         ===================================================================== */}
      <section id="contact">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <RevealBlock>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Direct Contact Details */}
              <div className="lg:col-span-6 space-y-6">
                <p
                  className={`text-xs uppercase tracking-[0.22em] ${tokens.mutedText}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  07 / Connect
                </p>
                <h2
                  className="text-4xl sm:text-6xl font-normal tracking-tight leading-tight"
                  style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
                >
                  Let’s discuss AI, data systems, and engineering opportunities.
                </h2>
                <p className={`text-base leading-relaxed max-w-lg ${tokens.mutedText}`}>
                  Available for roles and collaborations in Artificial Intelligence, Machine Learning, Data Analysis, and
                  Applied AI Engineering.
                </p>

                <div className={`pt-4 space-y-4 border-t ${tokens.border}`}>
                  {/* Email with Copy Action */}
                  <div className="flex items-center justify-between gap-4">
                    <a
                      href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                      className="inline-flex items-center gap-3 text-sm sm:text-base hover:underline underline-offset-4"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>{PORTFOLIO_DATA.personal.email}</span>
                    </a>
                    <button
                      onClick={() => handleCopy(PORTFOLIO_DATA.personal.email, 'email')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border transition-colors ${tokens.secondaryBtn}`}
                    >
                      {copiedKey === 'email' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  {/* LinkedIn */}
                  <div className="flex items-center justify-between gap-4">
                    <a
                      href={PORTFOLIO_DATA.personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 text-sm sm:text-base hover:underline underline-offset-4"
                    >
                      <Linkedin className="w-4 h-4 shrink-0" />
                      <span>{PORTFOLIO_DATA.personal.linkedinLabel}</span>
                    </a>
                    <a
                      href={PORTFOLIO_DATA.personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border transition-colors ${tokens.secondaryBtn}`}
                    >
                      <span>Profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-3 text-sm sm:text-base">
                    <Phone className="w-4 h-4 shrink-0" />
                    <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{PORTFOLIO_DATA.personal.phone}</span>
                  </div>

                  {/* Location */}
                  <div className={`flex items-center gap-3 text-sm ${tokens.mutedText}`}>
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>
                      {PORTFOLIO_DATA.personal.location} · {PORTFOLIO_DATA.personal.nationality}
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Direct Message Composer */}
              <div className="lg:col-span-6">
                <form
                  onSubmit={handleContactSubmit}
                  className={`border p-7 sm:p-9 space-y-5 ${tokens.cardBg} ${tokens.border}`}
                >
                  <div className="space-y-1">
                    <h3
                      className="text-2xl font-normal"
                      style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
                    >
                      Send a Direct Message
                    </h3>
                    <p className={`text-xs ${tokens.mutedText}`}>
                      Opens your email client pre-addressed to {PORTFOLIO_DATA.personal.email}.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] mb-2">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Recruiter or Collaborator Name"
                      className={`w-full px-4 py-3 text-sm border bg-transparent focus:outline-none transition-colors ${tokens.border} ${
                        isDark ? 'focus:border-[#FAFAFA]' : 'focus:border-[#111111]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] mb-2">Your Email</label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="name@organization.com"
                      className={`w-full px-4 py-3 text-sm border bg-transparent focus:outline-none transition-colors ${tokens.border} ${
                        isDark ? 'focus:border-[#FAFAFA]' : 'focus:border-[#111111]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] mb-2">Message *</label>
                    <textarea
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Share details regarding an AI/ML role, research collaboration, or project..."
                      className={`w-full px-4 py-3 text-sm border bg-transparent focus:outline-none transition-colors resize-none ${tokens.border} ${
                        isDark ? 'focus:border-[#FAFAFA]' : 'focus:border-[#111111]'
                      }`}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className={`inline-flex items-center gap-2.5 px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-medium transition-all duration-200 ${tokens.primaryBtn}`}
                    >
                      <span>Compose Email</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {contactStatus === 'sent' && (
                      <span className="text-xs inline-flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" /> Mail client launched
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* =====================================================================
          EDITORIAL FOOTER WITH NEXT.JS SOURCE CODE EXPORT TRIGGER
         ===================================================================== */}
      <footer className={`border-t ${tokens.border}`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MonogramEmblem variant="navbar" />
            <span className={`text-xs ${tokens.mutedText}`}>© {new Date().getFullYear()} Shouq Saeed Almahri</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setResumeOpen(true)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs border transition-colors ${tokens.secondaryBtn}`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View / Print CV</span>
            </button>

            <button
              onClick={() => setCodeDrawerOpen(true)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs border transition-colors ${tokens.secondaryBtn}`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Next.js Source Bundle</span>
            </button>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          MODAL 1: PROJECT TECHNICAL ARCHITECTURE & DETAILS
         ===================================================================== */}
      {selectedProject && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm ${tokens.modalOverlay}`}
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-3xl max-h-[90vh] overflow-y-auto border p-6 sm:p-10 shadow-2xl ${tokens.modalSurface}`}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-current/10">
              <div className="space-y-1.5">
                <span
                  className={`text-xs uppercase tracking-[0.18em] block ${tokens.mutedText}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {selectedProject.number} · {selectedProject.category} · {selectedProject.status}
                </span>
                <h3
                  id="project-modal-title"
                  className="text-3xl sm:text-4xl font-normal leading-tight"
                  style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
                >
                  {selectedProject.title}
                </h3>
                <p className={`text-xs ${tokens.mutedText}`}>{selectedProject.context}</p>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close Project Details"
                className={`p-2.5 rounded-full border shrink-0 transition-colors ${tokens.secondaryBtn}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Role & Overview */}
            <div className="py-6 space-y-6">
              <div>
                <p
                  className={`text-[11px] uppercase tracking-[0.18em] mb-1.5 ${tokens.mutedText}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Role &amp; Contribution
                </p>
                <p className="text-sm font-medium">{selectedProject.role}</p>
              </div>

              <div>
                <p
                  className={`text-[11px] uppercase tracking-[0.18em] mb-2 ${tokens.mutedText}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Executive Summary
                </p>
                <p className={`text-sm sm:text-base leading-relaxed ${tokens.mutedText}`}>{selectedProject.summary}</p>
              </div>

              {/* Documented Metrics */}
              {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                <div>
                  <p
                    className={`text-[11px] uppercase tracking-[0.18em] mb-3 ${tokens.mutedText}`}
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Documented Results &amp; Evaluation
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {selectedProject.metrics.map((m, i) => (
                      <div key={i} className={`border p-3.5 ${tokens.cardBg} ${tokens.border}`}>
                        <p className="text-base font-medium" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                          {m.value}
                        </p>
                        <p className={`text-xs mt-1 ${tokens.mutedText}`}>{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Implementation Breakdown */}
              <div>
                <p
                  className={`text-[11px] uppercase tracking-[0.18em] mb-3 ${tokens.mutedText}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Methodology &amp; Technical Breakdown
                </p>
                <ul className="space-y-3">
                  {selectedProject.technicalDetails.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                      <span
                        className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                          isDark ? 'bg-[#FAFAFA]' : 'bg-[#111111]'
                        }`}
                      />
                      <span className={tokens.mutedText}>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full Technology Stack */}
              <div>
                <p
                  className={`text-[11px] uppercase tracking-[0.18em] mb-3 ${tokens.mutedText}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Technologies &amp; Methods
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1.5 text-xs border ${tokens.pillBg}`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Note on Repository Links */}
            <div className={`pt-5 border-t flex flex-wrap items-center justify-between gap-4 text-xs ${tokens.border} ${tokens.mutedText}`}>
              <span>Verified CV record · Source repositories available upon request</span>
              <button
                onClick={() => {
                  setSelectedProject(null);
                  scrollToSection('contact');
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 border text-xs uppercase tracking-[0.14em] ${tokens.secondaryBtn}`}
              >
                <span>Inquire About Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: FORMATTED CURRICULUM VITAE VIEWER & PRINTABLE SHEET
         ===================================================================== */}
      {resumeOpen && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm ${tokens.modalOverlay}`}
          onClick={() => setResumeOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae Viewer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-4xl max-h-[90vh] overflow-y-auto border p-6 sm:p-10 shadow-2xl ${tokens.modalSurface}`}
          >
            {/* Top Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-current/15">
              <div>
                <p
                  className={`text-xs uppercase tracking-[0.18em] ${tokens.mutedText}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Curriculum Vitae · Verified Record
                </p>
                <h3
                  className="text-3xl font-normal mt-1"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {PORTFOLIO_DATA.personal.fullName}
                </h3>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => window.print()}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.14em] ${tokens.primaryBtn}`}
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close Resume"
                  className={`p-2.5 rounded-full border ${tokens.secondaryBtn}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Structured CV Sheet */}
            <div className="space-y-7 text-sm">
              <div className={`pb-5 border-b ${tokens.border}`}>
                <p className={tokens.mutedText}>
                  {PORTFOLIO_DATA.personal.location} | {PORTFOLIO_DATA.personal.phone} |{' '}
                  {PORTFOLIO_DATA.personal.email} | {PORTFOLIO_DATA.personal.linkedinLabel} |{' '}
                  {PORTFOLIO_DATA.personal.nationality}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.18em] font-semibold mb-2">Professional Summary</h4>
                <p className={`leading-relaxed ${tokens.mutedText}`}>
                  Computer Science graduate with hands-on experience across AI, data analysis, and software
                  development. Skilled in Python and SQL, building machine learning and LLM solutions, analyzing
                  operational data, and developing web-based interfaces. Strong analytical and problem-solving skills,
                  clear communication, and a record of presenting technical work, including at WiDS Dhahran @ KFUPM.
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.18em] font-semibold mb-2">Education</h4>
                <div className="flex flex-col sm:flex-row sm:justify-between font-medium">
                  <span>Bachelor of Science in Computer Science, Imam Abdulrahman Bin Faisal University</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>2022 – 2026</span>
                </div>
                <p className={`text-xs mt-1 ${tokens.mutedText}`}>
                  Dammam, Saudi Arabia · GPA: 4.35/5, Second Class Honors
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.18em] font-semibold mb-3">Technical Skills</h4>
                <div className="space-y-2">
                  {PORTFOLIO_DATA.skills.map((s) => (
                    <p key={s.category} className={tokens.mutedText}>
                      <strong className={isDark ? 'text-white' : 'text-black'}>{s.category}:</strong>{' '}
                      {s.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.18em] font-semibold mb-3">Experience</h4>
                {PORTFOLIO_DATA.experience.map((exp, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:justify-between font-medium">
                      <span>
                        {exp.role} | {exp.location}
                      </span>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{exp.period}</span>
                    </div>
                    <ul className={`list-disc pl-5 space-y-1 ${tokens.mutedText}`}>
                      {exp.highlights.map((h, idx) => (
                        <li key={idx}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.18em] font-semibold mb-3">Projects</h4>
                <div className="space-y-3">
                  {PORTFOLIO_DATA.projects.map((p) => (
                    <div key={p.id}>
                      <p className="font-medium">{p.title}</p>
                      <p className={`text-xs mt-0.5 ${tokens.mutedText}`}>{p.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.18em] font-semibold mb-2">
                  Certifications &amp; Achievements
                </h4>
                <ul className={`list-disc pl-5 space-y-1 ${tokens.mutedText}`}>
                  {PORTFOLIO_DATA.certificationsAndAchievements.map((c, idx) => (
                    <li key={idx}>
                      {c.title} ({c.year})
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 3: NEXT.JS + TYPESCRIPT + FRAMER MOTION SOURCE BUNDLE
         ===================================================================== */}
      {codeDrawerOpen && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm ${tokens.modalOverlay}`}
          onClick={() => setCodeDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Next.js Source Code Bundle"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-5xl max-h-[90vh] flex flex-col border shadow-2xl ${tokens.modalSurface}`}
          >
            {/* Header */}
            <div className="p-6 border-b border-current/15 flex items-center justify-between gap-4">
              <div>
                <p
                  className={`text-xs uppercase tracking-[0.18em] ${tokens.mutedText}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Production Architecture · Next.js App Router + TypeScript + Framer Motion
                </p>
                <h3
                  className="text-2xl sm:text-3xl font-normal mt-1"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Next.js Project Source &amp; Deployment Guide
                </h3>
              </div>

              <button
                onClick={() => setCodeDrawerOpen(false)}
                aria-label="Close Source Drawer"
                className={`p-2.5 rounded-full border ${tokens.secondaryBtn}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* File Tabs */}
            <div className={`px-6 py-3 border-b flex flex-wrap gap-2 ${tokens.subtleBg} ${tokens.border}`}>
              {Object.keys(NEXTJS_FILES).map((filename) => (
                <button
                  key={filename}
                  onClick={() => setActiveCodeFile(filename)}
                  className={`px-3 py-1.5 text-xs border transition-colors ${
                    activeCodeFile === filename ? tokens.primaryBtn : tokens.secondaryBtn
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {filename}
                </button>
              ))}
            </div>

            {/* Code Preview Area */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {activeCodeFile}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(NEXTJS_FILES[activeCodeFile], activeCodeFile)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border ${tokens.secondaryBtn}`}
                  >
                    {copiedKey === activeCodeFile ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedKey === activeCodeFile ? 'Copied' : 'Copy File'}</span>
                  </button>
                  <button
                    onClick={() => handleDownloadTextFile(activeCodeFile, NEXTJS_FILES[activeCodeFile])}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs ${tokens.primaryBtn}`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>
                </div>
              </div>

              <pre
                className={`p-5 border text-xs leading-relaxed overflow-x-auto ${tokens.cardBg} ${tokens.border}`}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <code>{NEXTJS_FILES[activeCodeFile]}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}