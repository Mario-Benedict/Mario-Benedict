'use client';

import { useEffect, useState } from 'react';
import {
  FiArrowUpRight,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
  FiExternalLink,
  FiX,
} from 'react-icons/fi';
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

const INITIAL_VISIBLE_COUNT = 5;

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

/**
 * Splits N projects into a balanced 2-up / 3-up editorial rhythm on a 6-column grid
 * so rows stay dynamic without leaving orphan cards.
 */
const getCardColumnSpans = (count: number): (6 | 3 | 2)[] => {
  if (count <= 0) return [];
  if (count === 1) return [6];

  const rowSizes: (2 | 3)[] = [];
  let remaining = count;
  let preferTwo = true;

  while (remaining > 0) {
    if (remaining === 2 || remaining === 4) {
      rowSizes.push(2);
      remaining -= 2;
    } else if (remaining === 3 || remaining === 6) {
      rowSizes.push(3);
      remaining -= 3;
    } else {
      const nextSize: 2 | 3 = preferTwo ? 2 : 3;
      rowSizes.push(nextSize);
      remaining -= nextSize;
      preferTwo = !preferTwo;
    }
  }

  return rowSizes.flatMap((size) => Array(size).fill(size === 2 ? 3 : 2) as (3 | 2)[]);
};

const ProjectVisual = ({
  project,
  compact,
  modal,
}: {
  project: Project;
  compact?: boolean;
  modal?: boolean;
}) => {
  if (project.image) {
    return (
      <div
        className={clsx(
          'relative w-full bg-neutral-900 overflow-hidden',
          modal
            ? 'aspect-[16/10] md:aspect-auto md:h-full md:min-h-[380px]'
            : compact
              ? 'aspect-[16/10]'
              : 'aspect-video',
        )}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className={clsx(
            'object-contain transition-transform duration-300 ease-out',
            !modal && 'group-hover:scale-[1.02]',
            project.portraitImage && (modal ? 'py-4' : 'py-2'),
            modal && !project.portraitImage && 'p-3',
          )}
          sizes={
            modal
              ? '(max-width: 768px) 95vw, 560px'
              : compact
                ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                : '(max-width: 640px) 100vw, 50vw'
          }
        />
      </div>
    );
  }

  return (
    <div
      className={clsx(
        'w-full bg-neutral-900 flex flex-col justify-between font-mono text-neutral-300',
        modal
          ? 'aspect-[16/10] md:aspect-auto md:h-full md:min-h-[380px] p-6 sm:p-8'
          : compact
            ? 'aspect-[16/10] p-4'
            : 'aspect-video p-5',
      )}
    >
      <span className="text-[11px] text-neutral-500 truncate">
        {project.codePreview?.label ?? project.title.toLowerCase()}
      </span>

      {project.codePreview ? (
        <div
          className={clsx(
            'divide-y divide-neutral-800 border-y border-neutral-800',
            modal ? 'text-xs sm:text-sm' : compact ? 'text-[11px]' : 'text-xs',
          )}
        >
          {project.codePreview.lines.map((line, lineIndex) => (
            <div
              key={lineIndex}
              className={clsx(
                'flex items-center gap-3',
                modal ? 'py-2.5' : compact ? 'py-1.5' : 'py-2',
              )}
            >
              {line.prefix && (
                <span
                  className={clsx(
                    'shrink-0 text-neutral-400 font-semibold',
                    compact ? 'w-14' : 'w-16',
                  )}
                >
                  {line.prefix}
                </span>
              )}
              <span className="text-neutral-100 truncate">{line.text}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-neutral-400">{project.tags.join(' / ')}</p>
      )}

      <span className="text-[10px] text-neutral-600 truncate">{project.tags.join(' · ')}</span>
    </div>
  );
};

const ProjectLinks = ({
  project,
  compact,
}: {
  project: Project;
  compact?: boolean;
}) => {
  const repos = getGithubRepos(project.github);
  if (repos.length === 0 && !project.demo) return null;

  return (
    <div
      className={clsx(
        'flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-gray-100 select-none',
        compact ? 'mt-4 pt-3' : 'mt-5 pt-4',
      )}
    >
      {repos.map((repo, repoIndex) => {
        const label = repo.label ?? (repos.length > 1 ? `Source ${repoIndex + 1}` : 'Source');

        return (
          <PopupLink
            key={repo.url}
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`${project.title} ${label} source code`}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-darkgrey hover:text-black"
          >
            <GitHub size={15} />
            <span>{label}</span>
          </PopupLink>
        );
      })}

      {project.demo && (
        <PopupLink
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label={`${project.title} live demo`}
          className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-darkgrey hover:text-black"
        >
          <FiExternalLink size={15} />
          <span>Live Demo</span>
        </PopupLink>
      )}
    </div>
  );
};

const Portfolio = ({ id, className }: PortfolioProps) => {
  const [activeTab, setActiveTab] = useState<'All' | ProjectCategory>('All');
  const [showAll, setShowAll] = useState<boolean>(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredProjects =
    activeTab === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(activeTab));

  const visibleProjects =
    showAll || filteredProjects.length <= INITIAL_VISIBLE_COUNT
      ? filteredProjects
      : filteredProjects.slice(0, INITIAL_VISIBLE_COUNT);

  const hiddenCount = filteredProjects.length - visibleProjects.length;
  const colSpans = getCardColumnSpans(visibleProjects.length);
  const selectedProject =
    selectedIndex !== null ? (filteredProjects[selectedIndex] ?? null) : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredProjects.length) % filteredProjects.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, filteredProjects.length]);

  const handleTabChange = (tab: 'All' | ProjectCategory) => {
    setActiveTab(tab);
    setShowAll(false);
    setSelectedIndex(null);
  };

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
        className="flex flex-wrap justify-center gap-2 mb-8 select-none"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab;

          return (
            <button
              key={tab}
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab)}
              className={clsx(
                'inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200',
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 text-start">
        {visibleProjects.map((project, index) => {
          const span = colSpans[index] ?? 3;
          const isSingleFeatured = span === 6;
          const isCompact = span === 2;
          const maxTags = isSingleFeatured ? project.tags.length : isCompact ? 3 : 5;
          const visibleTags = project.tags.slice(0, maxTags);
          const extraTagCount = project.tags.length - visibleTags.length;

          return (
            <article
              key={project.title}
              onClick={() => setSelectedIndex(index)}
              className={clsx(
                'group cursor-pointer flex flex-col rounded-lg border border-gray-200/80 bg-white shadow-sm overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-gray-300 hover:shadow-md',
                span === 6 && 'sm:col-span-2 lg:col-span-6 lg:grid lg:grid-cols-12',
                span === 3 && 'lg:col-span-3',
                span === 2 && 'lg:col-span-2',
              )}
            >
              <div className={clsx(isSingleFeatured && 'lg:col-span-6')}>
                <ProjectVisual project={project} compact={isCompact} />
              </div>

              <div
                className={clsx(
                  'flex flex-col flex-1',
                  isSingleFeatured ? 'p-6 lg:col-span-6 lg:p-7' : isCompact ? 'p-4' : 'p-5',
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3
                    className={clsx(
                      'font-poppins font-bold text-darkgrey leading-snug',
                      isCompact ? 'text-base' : 'text-lg',
                    )}
                  >
                    {project.title}
                  </h3>
                  <FiArrowUpRight
                    size={16}
                    className="text-lightgrey shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-darkgrey"
                    aria-hidden="true"
                  />
                </div>

                <p
                  className={clsx(
                    'mt-2 text-lightgrey leading-relaxed flex-1',
                    isSingleFeatured
                      ? 'text-base'
                      : isCompact
                        ? 'text-sm line-clamp-3'
                        : 'text-sm line-clamp-3',
                  )}
                >
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {visibleTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-gray-100 text-darkgrey"
                    >
                      {tag}
                    </span>
                  ))}
                  {extraTagCount > 0 && (
                    <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-gray-50 text-lightgrey border border-gray-200/80">
                      +{extraTagCount}
                    </span>
                  )}
                </div>

                <ProjectLinks project={project} compact={isCompact} />
              </div>
            </article>
          );
        })}
      </div>

      {filteredProjects.length > INITIAL_VISIBLE_COUNT && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-300 bg-white text-sm font-semibold text-darkgrey hover:border-darkgrey hover:bg-gray-50 transition-colors duration-200 select-none"
          >
            {showAll ? (
              <>
                <span>Show fewer projects</span>
                <FiChevronUp size={16} />
              </>
            ) : (
              <>
                <span>Show all projects ({hiddenCount} more)</span>
                <FiChevronDown size={16} />
              </>
            )}
          </button>
        </div>
      )}

      {selectedProject && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88vh] flex flex-col md:grid md:grid-cols-12 rounded-xl border border-gray-200/90 bg-white shadow-2xl overflow-hidden text-start"
          >
            <div className="shrink-0 md:col-span-7 bg-neutral-900">
              <ProjectVisual project={selectedProject} modal />
            </div>

            <div className="flex flex-col md:col-span-5 min-h-0 max-h-[50vh] md:max-h-[88vh] overflow-y-auto scrollbar-none p-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-gray-100 select-none">
                {filteredProjects.length > 1 ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + filteredProjects.length) %
                            filteredProjects.length,
                        )
                      }
                      aria-label="Previous project"
                      className="p-1.5 rounded-full border border-gray-200 text-darkgrey hover:border-darkgrey transition-colors"
                    >
                      <FiChevronLeft size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % filteredProjects.length)
                      }
                      aria-label="Next project"
                      className="p-1.5 rounded-full border border-gray-200 text-darkgrey hover:border-darkgrey transition-colors"
                    >
                      <FiChevronRight size={15} />
                    </button>
                    <span className="text-xs font-medium text-lightgrey ml-1.5">
                      {selectedIndex + 1} / {filteredProjects.length}
                    </span>
                  </div>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close project details"
                  className="p-1.5 rounded-full border border-gray-200 text-darkgrey hover:border-darkgrey hover:bg-gray-50 transition-colors"
                >
                  <FiX size={16} />
                </button>
              </div>

              <div className="flex flex-col flex-1 pt-5">
                <h3
                  id="project-modal-title"
                  className="font-poppins font-bold text-xl text-darkgrey leading-snug"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-lightgrey leading-relaxed flex-1">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-semibold rounded-full bg-gray-100 text-darkgrey"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ProjectLinks project={selectedProject} />
              </div>
            </div>
          </div>
        </div>
      )}
    </PageSection>
  );
};

export default Portfolio;
