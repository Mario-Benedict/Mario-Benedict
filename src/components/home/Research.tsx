import { FiExternalLink, FiFileText } from 'react-icons/fi';
import { GitHub } from 'react-feather';
import clsx from 'clsx';

import BaseProps from '@/types/BaseProps';
import PageSection from '@/components/shared/PageSection';
import PopupLink from '@/components/shared/PopupLink';

export type ResearchProps = BaseProps;

type RepoLink = {
  label: string;
  url: string;
};

type PublicationMetric = {
  value: string;
  label: string;
};

type Publication = {
  title: string;
  venue: string;
  year: string;
  type: string;
  authors: { name: string; highlight?: boolean }[];
  summary: string;
  metrics?: PublicationMetric[];
  tags: string[];
  doi?: string;
  preview?: { label: string; url: string };
  repos?: RepoLink[];
};

const publications: Publication[] = [
  {
    title: 'SecBERT-Enhanced Multi-Label Vulnerability Detection for FHEVM Smart Contracts',
    venue: 'IEEE ICORIS',
    year: '2026',
    type: 'Conference Paper',
    authors: [
      { name: 'Mario Benedict', highlight: true },
      { name: 'Michael Kevin Pratama' },
      { name: 'Andry Chowanda' },
      { name: 'Franz Adeta Junior' },
    ],
    summary:
      'Studied multi-label vulnerability detection for confidential FHEVM smart contracts, focusing on three OWASP-grounded flaws: ACL misconfiguration, encrypted arithmetic overflow, and callback replay. Because no labeled dataset existed, we built an agentic pipeline to generate 1,022 compilable contracts across 15 categories, then trained recurrent classifiers over fused SecBERT, Word2Vec, and TF-IDF opcode features. The models reached 0.852 macro-F1 and caught callback replay and arithmetic bugs reliably, while showing that opcode-only features hit a ceiling on access-control flaws.',
    metrics: [
      { value: '1,022', label: 'Compilable contracts' },
      { value: '0.852', label: 'Best Macro-F1' },
      { value: '0.960', label: 'Micro AUC-ROC' },
      { value: '3', label: 'Vulnerability classes' },
    ],
    tags: [
      'Solidity',
      'FHEVM',
      'Python',
      'PyTorch',
      'SecBERT',
      'Word2Vec',
      'TF-IDF',
      'Smart Contract Security',
    ],
    doi: 'https://doi.org/10.1109/icoris71889.2026.11768669',
    preview: {
      label: 'ResearchGate',
      url: 'https://www.researchgate.net/publication/418022046_SecBERT-Enhanced_Multi-Label_Vulnerability_Detection_for_FHEVM_Smart_Contracts',
    },
    repos: [
      {
        label: 'Dataset & Generator',
        url: 'https://github.com/Mario-Benedict/fhevm-smart-contract-agent-generator',
      },
      {
        label: 'Experiments',
        url: 'https://github.com/Mario-Benedict/FHEVMSec',
      },
    ],
  },
];

const Research = ({ id, className }: ResearchProps) => {
  return (
    <PageSection id={id} className={clsx('text-center', className)}>
      <h2 className="font-poppins text-3xl font-bold text-center mb-10">Research</h2>

      <div className="space-y-8 text-start">
        {publications.map((pub) => (
          <article
            key={pub.title}
            className="rounded-lg border border-gray-200/80 border-l-4 border-l-darkgrey bg-white p-6 md:p-8 shadow-sm transition-shadow duration-300 hover:shadow-md"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-wider text-lightgrey">
              <span className="text-darkgrey">
                {pub.venue} {pub.year}
              </span>
              <span aria-hidden="true">/</span>
              <span>{pub.type}</span>
            </div>

            <h3 className="mt-2 font-poppins font-bold text-xl md:text-2xl text-darkgrey leading-snug">
              {pub.title}
            </h3>

            <p className="mt-2 text-sm text-lightgrey">
              {pub.authors.map((author, index) => (
                <span key={author.name}>
                  <span className={clsx(author.highlight && 'font-semibold text-darkgrey')}>
                    {author.name}
                  </span>
                  {index < pub.authors.length - 1 && ', '}
                </span>
              ))}
            </p>

            <p className="mt-4 text-base text-lightgrey leading-relaxed">{pub.summary}</p>

            {pub.metrics && pub.metrics.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 py-4 border-y border-gray-100">
                {pub.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-poppins font-bold text-lg text-darkgrey">
                      {metric.value}
                    </div>
                    <div className="text-xs text-lightgrey mt-0.5">{metric.label}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-2 mt-5">
              {pub.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-darkgrey"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 pt-4 border-t border-gray-100 select-none">
              {pub.doi && (
                <PopupLink
                  href={pub.doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${pub.title} IEEE DOI`}
                  className="flex items-center gap-1.5 text-sm font-semibold text-darkgrey hover:text-black"
                >
                  <FiExternalLink size={16} />
                  <span>DOI</span>
                </PopupLink>
              )}

              {pub.preview && (
                <PopupLink
                  href={pub.preview.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${pub.title} on ${pub.preview.label}`}
                  className="flex items-center gap-1.5 text-sm font-semibold text-darkgrey hover:text-black"
                >
                  <FiFileText size={16} />
                  <span>{pub.preview.label}</span>
                </PopupLink>
              )}

              {pub.repos?.map((repo) => (
                <PopupLink
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${pub.title} ${repo.label} repository`}
                  className="flex items-center gap-1.5 text-sm font-semibold text-darkgrey hover:text-black"
                >
                  <GitHub size={16} />
                  <span>{repo.label}</span>
                </PopupLink>
              ))}
            </div>
          </article>
        ))}
      </div>
    </PageSection>
  );
};

export default Research;
