import { FiCode, FiExternalLink, FiImage } from 'react-icons/fi';
import { GitHub } from 'react-feather';
import Image, { StaticImageData } from 'next/image';

import BaseProps from '@/types/BaseProps';
import clsx from 'clsx';
import PageSection from '../shared/PageSection';
import PopupLink from '../shared/PopupLink';

import porto1 from '@/public/images/portfolio/porto1.png';
import porto2 from '@/public/images/portfolio/porto2.png';

export type PortfolioProps = BaseProps;

type Project = {
  title: string;
  description: string;
  tags: string[];
  image?: StaticImageData;
  placeholder?: 'image' | 'code';
  github?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    title: 'Palorant',
    description:
      'Rebuilt the Valorant landing page from scratch. Plain HTML, CSS, and JavaScript, no frameworks.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: porto1,
    github: 'https://github.com/Mario-Benedict/Palorant',
  },
  {
    title: 'Note API',
    description:
      'A note-taking API written in Go. Create, read, update, delete nothing beyond that. I built it to get a feel for Go\'s HTTP patterns.',
    tags: ['Go', 'REST API'],
    placeholder: 'code',
    github: 'https://github.com/Mario-Benedict/note-api',
  },
  {
    title: 'BBCA Stock Forecasting',
    description:
      'Uses historical BBCA price data to train a forecasting model, with a web dashboard to show the results. The model is wrong often enough to be educational.',
    tags: ['Python', 'Machine Learning', 'TensorFlow'],
    image: porto2,
    github: 'https://github.com/Mario-Benedict/bbca-stock-forecasting',
  },
  {
    title: 'Sentiment Analysis PLN Mobile',
    description:
      'Sentiment classifier for PLN Mobile\'s customer feedback. Tags reviews as positive or negative harder than it sounds when the input is informal Indonesian text.',
    tags: ['Python', 'NLP', 'Machine Learning'],
    placeholder: 'image',
    github: 'https://github.com/Mario-Benedict/sentiment-analysis',
  },
  {
    title: 'Lingulu',
    description:
      'A language learning platform across three repos: Spring Boot backend, React/TypeScript frontend, and a Python pronunciation scorer using Wav2Vec2. It runs on AWS with S3 for media, PostgreSQL, MongoDB, and Redis.',
    tags: ['Spring Boot', 'React', 'TypeScript', 'Python', 'PyTorch', 'AWS', 'PostgreSQL', 'MongoDB', 'Redis'],
    placeholder: 'image',
    github: 'https://github.com/Mario-Benedict/lingulu-backend-core',
  },
];

const Portfolio = ({ id, className }: PortfolioProps) => {
  return (
    <PageSection id={id} className={clsx('text-center', className)}>
      <h2 className="font-poppins text-3xl font-bold text-center mb-6">Portfolio</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-start">
        {projects.map((project, index) => (
          <div
            key={index}
            className="flex flex-col rounded-lg border border-gray-100 shadow-sm overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-md"
          >
            {project.image ? (
              <div className="relative aspect-video w-full bg-gray-900">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            ) : project.placeholder === 'code' ? (
              <div className="flex flex-col items-center justify-center aspect-video bg-gray-900 text-gray-500 gap-2">
                <FiCode size={40} />
                <span className="text-xs tracking-widest uppercase">API</span>
              </div>
            ) : (
              <div className="flex items-center justify-center aspect-video bg-gray-100 text-gray-300">
                <FiImage size={48} />
              </div>
            )}

            <div className="flex flex-col flex-1 p-6">
              <h3 className="font-poppins font-bold text-xl text-darkgrey">{project.title}</h3>

              <p className="mt-3 text-base text-lightgrey leading-relaxed flex-1">{project.description}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-darkgrey"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-6 select-none">
                {project.github && (
                  <PopupLink href={project.github} target='_blank' rel='noopener noreferrer' aria-label={`${project.title} source code`} className="flex items-center gap-2 text-sm font-semibold text-darkgrey">
                    <GitHub size={18} />
                    <span>Source</span>
                  </PopupLink>
                )}
                {project.demo && (
                  <PopupLink href={project.demo} target='_blank' rel='noopener noreferrer' aria-label={`${project.title} live demo`} className="flex items-center gap-2 text-sm font-semibold text-darkgrey">
                    <FiExternalLink size={18} />
                    <span>Live Demo</span>
                  </PopupLink>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageSection>
  );
};

export default Portfolio;
