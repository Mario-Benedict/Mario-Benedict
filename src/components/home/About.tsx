'use client';

import useWindowEvent from '@/hooks/useWindowEvent';
import BaseProps from '@/types/BaseProps';
import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';
import PageSection from '@/components/shared/PageSection';

export type AboutProps = BaseProps;

const About = ({ id, className }: AboutProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [translateX, setTranslateX] = useState<number>(0);

  const handleScroll = () => {
    if (ref.current == null) return;

    const offsetTop = ref.current.getBoundingClientRect().top;
    const max = window.innerHeight + ref.current.scrollHeight;

    setTranslateX((Math.min(Math.max(offsetTop, 0), max) / max) * 100);
  };

  useEffect(handleScroll, []);
  useWindowEvent('scroll', handleScroll);

  return (
    <section id={id} ref={ref} className={clsx('relative overflow-hidden py-16 bg-gray-50', className)}>
      <h2
        className="absolute left-[-20%] top-1/2 uppercase text-[48px] sm:text-[64px] md:text-[128px] font-extrabold text-gray-200/80 select-none transition-transform duration-700 ease-out"
        style={{ transform: `translate(${translateX}%, -50%)` }}
      >
        About Me
      </h2>

      <PageSection className="relative text-lg sm:text-xl md:text-2xl z-10 space-y-6">
          <p className="text-gray-800 leading-relaxed">
            I&apos;m a software engineer based in Jakarta. My main focus is the backend: APIs, services,
            the infrastructure that keeps things running. I work across the stack when needed, but the
            server side is where most of my time goes.
          </p>
          <p className="text-gray-800 leading-relaxed">
            Lately I&apos;ve been paying attention to how systems hold together at scale. Splitting services,
            choosing the right storage, cloud deployments. Security fits into that thinking too.
            I try to build it in from the start.
          </p>
      </PageSection>
    </section>
  );
};

export default About;
