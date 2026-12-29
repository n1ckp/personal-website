'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Specialities.module.css';

const SPECIALITIES: string[] = [
    'NodeJS',
    'TypeScript',
    'React',
    'Redux',
    'Jest',
    'WebdriverIO',
    'Express',
    'ES6',
    'Heroku',
    'SASS (SCSS)',
    'HTML5',
    'AWS',
    'UI/UX',
    'Server-Side Rendering',
    'Agile',
    'TDD',
    'SEO',
    'Claude',
    'Herdr',
];

const STAGGER_MS = 45;

const Specialities = (): React.ReactElement => {
    const listRef = useRef<HTMLUListElement>(null);
    const [visible, setVisible] = useState(false);

    // Fade the skills in once, the first time the list scrolls into view
    useEffect(() => {
        const list = listRef.current;
        if (!list) return undefined;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.25 },
        );
        observer.observe(list);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <h2>Skills</h2>
            <ul
                ref={listRef}
                className={`${styles.specialities} ${visible ? styles.visible : ''}`}
            >
                {SPECIALITIES.map((speciality, i) => (
                    <li
                        key={speciality}
                        style={{ animationDelay: `${i * STAGGER_MS}ms` }}
                    >
                        {speciality}
                    </li>
                ))}
            </ul>
        </>
    );
};

export default Specialities;
