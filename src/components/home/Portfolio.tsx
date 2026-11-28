'use client';

import { useState } from 'react';
import { FiExternalLink } from 'react-icons/fi';
import { GitHub } from 'react-feather';
import Image, { StaticImageData } from 'next/image';
import clsx from 'clsx';

import BaseProps from '@/types/BaseProps';
import PageSection from '@/components/shared/PageSection';
import PopupLink from '@/components/shared/PopupLink';

import porto1 from '@/public/images/portfolio/porto1.png';
import porto2 from '@/public/images/portfolio/porto2.png';
import porto3 from '@/public/images/portfolio/porto3.png';
import porto4 from '@/public/images/portfolio/porto4.png';
import porto5 from '@/public/images/portfolio/porto5.png';
import porto6 from '@/public/images/portfolio/porto6.png';
import porto7 from '@/public/images/portfolio/porto7.jpg';

export type PortfolioProps = BaseProps;

type GithubRepo = {
  label?: string;
  url: string;
};

type ProjectCategory = 'Web' | 'Mobile' | 'Backend & Systems' | 'AI & ML';

type CodeLine = {
  prefix?: string;
  text: string;
};

type Project = {
  title: string;
  categories: ProjectCategory[];
  description: string;
  tags: string[];
  image?: StaticImageData;
  /** True for vertical/portrait mobile screenshots */
  portraitImage?: boolean;
  /** Monochrome code/endpoint preview for projects without a UI */
  codePreview?: {
    label?: string;
    lines: CodeLine[];
  };
  github?: string | GithubRepo[];
  demo?: string;
};

const FILTER_TABS: ('All' | ProjectCategory)[] = [
  'All',
  'Web',
  'Mobile',
  'Backend & Systems',
  'AI & ML',
];

const projects: Project[] = [
  {
    title: 'Zeno',
    categories: ['Web', 'Backend & Systems', 'AI & ML'],
    description:
      'A project workspace app that puts kanban boards, team chat, collaborative notes, calendar conflict checks, and a Gemini assistant in one place. Built with Laravel, Inertia, and React, backed by MySQL, MongoDB for AI chat history, and Laravel Reverb for real-time updates.',
    tags: [
      'Laravel',
      'Inertia.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'MySQL',
      'MongoDB',
      'Laravel Reverb',
      'Gemini',
    ],
    image: porto5,
    github: 'https://github.com/Mario-Benedict/zeno',
  },
  {
    title: 'Lingulu',
    categories: ['Web', 'Backend & Systems', 'AI & ML'],
    description:
      'An English language learning platform across three repos: Spring Boot backend, React/TypeScript frontend, and a Python pronunciation scorer using Wav2Vec2. It runs on AWS with S3 for media, PostgreSQL, MongoDB, and Redis.',
    tags: [
      'Spring Boot',
      'React',
      'TypeScript',
      'Python',
      'PyTorch',
      'AWS',
      'PostgreSQL',
      'MongoDB',
      'Redis',
    ],
    image: porto4,
    github: [
      {
        label: 'Backend',
        url: 'https://github.com/Mario-Benedict/lingulu-backend-core',
      },
      {
        label: 'Frontend',
        url: 'https://github.com/Mario-Benedict/lingulu-frontend',
      },
      {
        label: 'Machine Learning',
        url: 'https://github.com/Mario-Benedict/lingulu-machine-learning',
      },
    ],
  },
  {
    title: 'Home Credit Portfolio Discovery',
    categories: ['AI & ML', 'Web'],
    description:
      'A KDD data mining study across 356,255 Home Credit loan applications, covering preprocessing, clustering, association rule mining, and anomaly detection, paired with an interactive Plotly Dash dashboard to inspect the findings.',
    tags: ['Python', 'Data Mining', 'Scikit-learn', 'Pandas', 'Plotly Dash', 'mlxtend', 'UMAP'],
    image: porto6,
    github: 'https://github.com/Mario-Benedict/data-mining-home-credit-default-risk',
  },
  {
    title: 'CFS Time-Sharing Kernel',
    categories: ['Backend & Systems'],
    description:
      'A CFS-inspired virtual runtime time-sharing scheduler built as a custom Linux 7.0 x86_64 system call (#500), paired with a C11 user-space simulator and a live terminal dashboard. Uses kernel timers and priority weights so high-priority workers get more CPU time without starving lower-priority ones.',
    tags: ['C', 'Linux Kernel', 'x86_64', 'Syscalls', 'Shell', 'Makefile'],
    codePreview: {
      label: 'linux 7.0 / syscall #500',
      lines: [
        { prefix: 'SYSCALL', text: 'sys_cfs_timeshare(procs, n, quantum)' },
        { prefix: 'HIGH', text: 'nice -5   weight 3121' },
        { prefix: 'NORMAL', text: 'nice  0   weight 1024' },
        { prefix: 'LOW', text: 'nice +5   weight  335' },
      ],
    },
    github: 'https://github.com/Mario-Benedict/os-timesharing-kernel',
  },
  {
    title: 'DClassics',
    categories: ['Mobile'],
    description:
      'An Android bookstore app for classic literature built in Java with XML layouts and Material components. Includes login validation, featured books, a store carousel, fiction and non-fiction tabs with swipe navigation, and a book order screen.',
    tags: ['Java', 'Android', 'XML', 'Material Design', 'Figma'],
    image: porto7,
    portraitImage: true,
    github: 'https://github.com/Mario-Benedict/DClassics',
  },
  {
    title: 'BBCA Stock Forecasting',
    categories: ['AI & ML', 'Web'],
    description:
      'Uses historical BBCA price data to train a forecasting model, with a web dashboard to show the results. The model is wrong often enough to be educational.',
    tags: ['Python', 'Machine Learning', 'TensorFlow'],
    image: porto2,
    github: 'https://github.com/Mario-Benedict/bbca-stock-forecasting',
  },
  {
    title: 'Sentiment Analysis PLN Mobile',
    categories: ['AI & ML'],
    description:
      "Sentiment classifier for PLN Mobile's customer feedback. Tags reviews as positive or negative harder than it sounds when the input is informal Indonesian text.",
    tags: ['Python', 'NLP', 'Machine Learning'],
    image: porto3,
    github: 'https://github.com/Mario-Benedict/sentiment-analysis',
  },
  {
    title: 'Palorant',
    categories: ['Web'],
    description:
      'Rebuilt the Valorant landing page from scratch. Plain HTML, CSS, and JavaScript, no frameworks.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: porto1,
    github: 'https://github.com/Mario-Benedict/Palorant',
  },
  {
    title: 'Note API',
    categories: ['Backend & Systems'],
    description:
      "A note-taking API written in Go. Create, read, update, delete nothing beyond that. I built it to get a feel for Go's HTTP patterns.",
    tags: ['Go', 'REST API'],
    codePreview: {
      label: 'note-api',
      lines: [
        { prefix: 'GET', text: '/notes' },
        { prefix: 'POST', text: '/notes' },
        { prefix: 'PUT', text: '/notes/:id' },
        { prefix: 'DELETE', text: '/notes/:id' },
      ],
    },
    github: 'https://github.com/Mario-Benedict/note-api',
  },
];

const getGithubRepos = (github?: Project['github']): GithubRepo[] => {
  if (!github) return [];
  if (typeof github === 'string') return [{ url: github }];
  return github;
};

const ProjectLinks = ({ project }: { project: Project }) => {
  const repos = getGithubRepos(project.github);
  if (repos.length === 0 && !project.demo) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5 pt-4 border-t border-gray-100 select-none">
      {repos.map((repo, repoIndex) => {
        const label = repo.label ?? (repos.length > 1 ? `Source ${repoIndex + 1}` : 'Source');

        return (
          <PopupLink
            key={repo.url}
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} ${label} source code`}
            className="flex items-center gap-1.5 text-sm font-semibold text-darkgrey hover:text-black"
          >
            <GitHub size={16} />
            <span>{label}</span>
          </PopupLink>
        );
      })}

      {project.demo && (
        <PopupLink
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live demo`}
          className="flex items-center gap-1.5 text-sm font-semibold text-darkgrey hover:text-black"
        >
          <FiExternalLink size={16} />
          <span>Live Demo</span>
        </PopupLink>
      )}
    </div>
  );
};

const Portfolio = ({ id, className }: PortfolioProps) => {
  const [activeTab, setActiveTab] = useState<'All' | ProjectCategory>('All');

  const filteredProjects =
    activeTab === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(activeTab));

  const leadWide =
    filteredProjects.length > 1 &&
    filteredProjects.length % 2 === 1 &&
    Boolean(filteredProjects[0]?.image);

  const getTabCount = (tab: 'All' | ProjectCategory) =>
    tab === 'All'
      ? projects.length
      : projects.filter((project) => project.categories.includes(tab)).length;

  return (
    <PageSection id={id} className={clsx('text-center', className)}>
      <h2 className="font-poppins text-3xl font-bold text-center mb-6">Portfolio</h2>

      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap justify-center gap-2 mb-10 select-none"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab;

          return (
            <button
              key={tab}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab)}
              className={clsx(
                'inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200',
                isActive
                  ? 'bg-darkgrey text-white shadow-sm'
                  : 'bg-gray-100 text-darkgrey hover:bg-gray-200',
              )}
            >
              <span>{tab}</span>
              <span
                className={clsx(
                  'text-xs px-1.5 py-0.5 rounded-full',
                  isActive ? 'bg-white/20 text-white' : 'bg-white text-lightgrey',
                )}
              >
                {getTabCount(tab)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-start">
        {filteredProjects.map((project, index) => {
          const isWideCard = leadWide && index === 0;

          return (
            <article
              key={project.title}
              className={clsx(
                'group flex flex-col rounded-lg border border-gray-200/80 bg-white shadow-sm overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-md',
                isWideCard && 'md:col-span-2 md:grid md:grid-cols-12',
              )}
            >
              {project.image ? (
                <div
                  className={clsx(
                    'relative w-full bg-neutral-900 overflow-hidden',
                    isWideCard
                      ? 'aspect-video md:aspect-auto md:col-span-7 md:min-h-[300px]'
                      : 'aspect-video',
                  )}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className={clsx(
                      'object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]',
                      project.portraitImage && 'py-2',
                    )}
                    sizes={
                      isWideCard
                        ? '(max-width: 768px) 100vw, 58vw'
                        : '(max-width: 768px) 100vw, 50vw'
                    }
                  />
                </div>
              ) : (
                <div
                  className={clsx(
                    'w-full bg-neutral-900 p-6 flex flex-col justify-between font-mono text-neutral-300',
                    isWideCard
                      ? 'aspect-video md:aspect-auto md:col-span-7 md:min-h-[300px]'
                      : 'aspect-video',
                  )}
                >
                  <span className="text-xs text-neutral-500">
                    {project.codePreview?.label ?? project.title.toLowerCase()}
                  </span>

                  {project.codePreview ? (
                    <div className="divide-y divide-neutral-800 border-y border-neutral-800 text-xs sm:text-sm">
                      {project.codePreview.lines.map((line, lineIndex) => (
                        <div key={lineIndex} className="flex items-center gap-4 py-2">
                          {line.prefix && (
                            <span className="w-16 shrink-0 text-neutral-400 font-semibold">
                              {line.prefix}
                            </span>
                          )}
                          <span className="text-neutral-100 truncate">{line.text}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-neutral-400">{project.tags.join(' / ')}</p>
                  )}

                  <span className="text-[11px] text-neutral-600">{project.tags.join(' · ')}</span>
                </div>
              )}

              <div
                className={clsx(
                  'flex flex-col flex-1 p-6',
                  isWideCard && 'md:col-span-5 md:p-7',
                )}
              >
                <h3 className="font-poppins font-bold text-xl text-darkgrey">{project.title}</h3>

                <p className="mt-2.5 text-base text-lightgrey leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-darkgrey"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ProjectLinks project={project} />
              </div>
            </article>
          );
        })}
      </div>
    </PageSection>
  );
};

export default Portfolio;
