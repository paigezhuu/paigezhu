import styles from './ProjectCard.module.css';

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    link?: string;
    image?: string;
}

const ProjectCard = ({ title, description, tags, link, image }: ProjectCardProps) => {
    return (
        <div className={styles.card}>
            {image && <img src={image} alt={title} className={styles.image} />}
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>
            <div className={styles.tags}>
                {tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>{tag}</span>
                ))}
            </div>
            {link && (
                <a href={link} target="_blank" rel="noopener noreferrer" className={styles.link}>
                    View Paper &rarr;
                </a>
            )}
        </div>
    );
};

export default ProjectCard;
