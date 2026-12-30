import { useEffect, useState } from 'react';

export default function useScrollSpy(ids) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      const update = () => {
        const current = ids.filter((id) => {
          const section = document.getElementById(id);
          return section && section.getBoundingClientRect().top <= window.innerHeight / 2;
        });
        setActiveId(current[current.length - 1] || ids[0]);
      };
      update();
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      return () => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => setActiveId(entry.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
