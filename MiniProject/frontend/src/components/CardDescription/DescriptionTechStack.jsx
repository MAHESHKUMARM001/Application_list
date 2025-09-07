import React from 'react'


const techIcons = {
  React: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  JavaScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  HTML: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  CSS: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  Python: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  Java: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  Express: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  MongoDB: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  JWT: 'https://upload.wikimedia.org/wikipedia/commons/8/84/JSON_Web_Token_logo.svg',
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg',
  'D3.js': 'https://upload.wikimedia.org/wikipedia/commons/4/4f/D3.js_logo.svg',
  Docker: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  'GitHub Actions': 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
  YAML: 'https://upload.wikimedia.org/wikipedia/commons/8/82/YAML_Logo.svg'
};


const DescriptionTechStack = ({techstack}) => {

    const techStack = techstack;

    if (!techStack || techStack.length === 0) return null;

    return (
        <div className='techstack'>
            <div className="techstack-container">
                <h1>Tech Stack</h1>
                <div className="tech-grid">
                    {techStack.map((tech, index) => (
                        <div className="tech-card" key={index}>
                            <img src={techIcons[tech] || techIcons['JavaScript']} alt={tech} />
                            <span>{tech}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default DescriptionTechStack


