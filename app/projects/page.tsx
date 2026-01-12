import ProjectCard from '../components/ProjectCard';

const projects = [
    {
        title: "EcoTracker",
        description: "A mobile app that helps users track their carbon footprint and suggests eco-friendly habits.",
        tags: ["React Native", "Firebase", "Node.js"],
        link: "https://github.com/example/ecotracker"
    },
    {
        title: "StudyBuddy",
        description: "An AI-powered study assistant that generates flashcards from notes.",
        tags: ["Next.js", "OpenAI API", "Tailwind"],
        link: "https://github.com/example/studybuddy"
    },
    {
        title: "Personal Website",
        description: "This portfolio website, built with Next.js and Vanilla CSS to showcase my work.",
        tags: ["Next.js", "CSS Modules", "Responsive Design"],
        link: "https://github.com/example/portfolio"
    }
];

export default function Projects() {
    return (
        <div className="container section">
            <h1 style={{ marginBottom: '2rem' }}>My Projects</h1>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                {projects.map((project, index) => (
                    <ProjectCard key={index} {...project} />
                ))}
            </div>
        </div>
    );
}
