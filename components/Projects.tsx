import styles from './Projects.module.css';

type Project = {
    title: string;
    url?: string;
    codeURL?: string;
    description: string;
    tags: string[];
};

const PROJECTS: Project[] = [
    {
        title: 'Personal Website',
        url: 'https://n1ck.dev',
        codeURL: 'https://github.com/n1ckp/personal-website',
        description: 'This website!',
        tags: ['Next.js', 'React', 'Typescript', 'HTML', 'CSS'],
    },
    {
        title: 'Web Games - Sequence Copy',
        url: 'https://games.n1ck.dev/sequence-copy',
        description:
            'Simple web-based game where you must click squares in a grid in sequence.',
        tags: ['React', 'Typescript', 'HTML', 'CSS'],
    },
    {
        title: 'MyTFL',
        codeURL: 'https://github.com/n1ckp/MyTFL',
        description:
            'A simple React Native app, showing the status of London Tube lines.',
        tags: ['React Native', 'Javascript', 'Expo'],
    },
];

export default function Projects(): React.ReactElement {
    return (
        <>
            <h2>Side Projects</h2>
            <p>Stuff I work on in my limited spare time.</p>
            <ul className={styles.projects}>
                {PROJECTS.map(
                    (
                        { title, description, url, codeURL, tags }: Project,
                        i,
                    ) => (
                        <li key={i}>
                            <h3>{title}</h3>
                            <p>{description}</p>
                            <ul className={styles.tags}>
                                {tags.map((tag) => (
                                    <li key={tag}>{tag}</li>
                                ))}
                            </ul>
                            <div className={styles.links}>
                                {url && (
                                    <a
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit ${title}`}
                                    >
                                        Visit&nbsp;➚
                                    </a>
                                )}
                                {codeURL && (
                                    <a
                                        href={codeURL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Code for ${title}`}
                                    >
                                        Code&nbsp;➚
                                    </a>
                                )}
                            </div>
                        </li>
                    ),
                )}
            </ul>
        </>
    );
}
