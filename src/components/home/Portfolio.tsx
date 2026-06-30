import { FiExternalLink, FiImage } from 'react-icons/fi';
import { GitHub } from 'react-feather';

import BaseProps from '@/types/BaseProps';
import clsx from 'clsx';
import PageSection from '../shared/PageSection';
import PopupLink from '../shared/PopupLink';

export type PortfolioProps = BaseProps;

const projects = [
  {
    title: 'Project One',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin volutpat libero a diam tincidunt, eu fermentum lectus ultrices.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    title: 'Project Two',
    description:
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
    tags: ['Go', 'Docker', 'Redis'],
  },
  {
    title: 'Project Three',
    description:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint.',
    tags: ['Spring Boot', 'MySQL', 'Java'],
  },
];

const Portfolio = ({ id, className }: PortfolioProps) => {
  return (
    <PageSection id={id} className={clsx('text-center', className)}>
      <h2 className="font-poppins text-3xl font-bold text-center mb-6">Portfolio</h2>
      <p className="text-center text-lightgrey mb-12 text-lg md:text-xl">
        A selection of projects I&apos;ve worked on. More details coming soon.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-start">
        {projects.map((project, index) => (
          <div
            key={index}
            className="flex flex-col rounded-lg border border-gray-100 shadow-sm overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-center h-48 bg-gray-100 text-gray-300">
              <FiImage size={48} />
            </div>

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
                <PopupLink href="#" aria-label={`${project.title} source code`} className="flex items-center gap-2 text-sm font-semibold text-darkgrey">
                  <GitHub size={18} />
                  <span>Source</span>
                </PopupLink>

                <PopupLink href="#" aria-label={`${project.title} live demo`} className="flex items-center gap-2 text-sm font-semibold text-darkgrey">
                  <FiExternalLink size={18} />
                  <span>Live Demo</span>
                </PopupLink>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageSection>
  );
};

export default Portfolio;
