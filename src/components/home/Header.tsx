'use client';

import BaseProps from '@/types/BaseProps';

import cslx from 'clsx';

import { BookOpen, Briefcase, Home, Mail, User } from 'react-feather';
import { useEffect, useState } from 'react';
import useWindowEvent from '@/hooks/useWindowEvent';

type HeaderProps = BaseProps;

const getShouldPopUp = () => {
  if (window == null) return false;

  const THRESHOLD = 50;
  return window.scrollY >= THRESHOLD;
};

const Header = ({ className, id }: HeaderProps) => {
  const [popUp, setPopUp] = useState<boolean>(false);

  const handleScroll = () => {
    setPopUp(getShouldPopUp());
  };

  useEffect(handleScroll, []);
  useWindowEvent('scroll', handleScroll);

  return (
    <header
      id={id}
      className={cslx(
        'flex justify-between items-center sticky top-0 inset-x-0 px-12 py-5 z-50 gap-6 bg-white',
        'transition-all duration-300 ease-in-out',
        popUp && 'shadow',
        className,
      )}
    >
      <a href="#" className='font-bold text-lg'>
        Mario Benedict
      </a>

      <nav className='hidden md:flex justify-end font-semibold text-base gap-8'>
        <a href='#home' className='flex items-center gap-1.5 text-darkgrey hover:text-black transition-colors duration-200'>
          <Home size={15} />
          <span>Home</span>
        </a>

        <a href='#about' className='flex items-center gap-1.5 text-darkgrey hover:text-black transition-colors duration-200'>
          <User size={15} />
          <span>About</span>
        </a>

        <a href='#portfolio' className='flex items-center gap-1.5 text-darkgrey hover:text-black transition-colors duration-200'>
          <Briefcase size={15} />
          <span>Portfolio</span>
        </a>

        <a href='#research' className='flex items-center gap-1.5 text-darkgrey hover:text-black transition-colors duration-200'>
          <BookOpen size={15} />
          <span>Research</span>
        </a>

        <a href='#contact' className='flex items-center gap-1.5 text-darkgrey hover:text-black transition-colors duration-200'>
          <Mail size={15} />
          <span>Contact</span>
        </a>
      </nav>
    </header>
  );
};

export default Header;
