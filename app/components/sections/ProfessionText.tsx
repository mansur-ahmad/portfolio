'use client';

import { useEffect, useState } from 'react';

const professions = [
  'Frontend Developer',
  'React Developer',
  'Next.js Developer',
  'WordPress Developer',
  'UI/UX Designer',
  'Web Developer',
];

export default function ProfessionText() {
  const [text, setText] = useState('');
  const [professionIndex, setProfessionIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentProfession = professions[professionIndex];

    let delay = isDeleting ? 50 : 100;

    if (!isDeleting && text === currentProfession) {
      delay = 1500;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (text === currentProfession) {
          setIsDeleting(true);
        } else {
          setText(currentProfession.slice(0, text.length + 1));
        }
      } else {
        if (text === '') {
          setIsDeleting(false);
          setProfessionIndex(prev => (prev + 1) % professions.length);
        } else {
          setText(currentProfession.slice(0, text.length - 1));
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, professionIndex]);

  return (
    <span className="profession-text">
      {text}
      <span className="typing-cursor">|</span>
    </span>
  );
}
