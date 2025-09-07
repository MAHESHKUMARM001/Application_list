import image1 from '../assets/images/about/acon.jpg';
import image2 from '../assets/images/about/bankabout.jpeg';
import image3 from '../assets/images/about/ecom.jpeg';
import image4 from '../assets/images/about/adata.jpeg';
import image5 from '../assets/images/about/auserauth.jpeg';
import image6 from '../assets/images/about/adevops.jpeg';

const projectDetails = [
  {
    id: 1,
    fullDescription:
      "The Conference Management System is designed to streamline the planning and execution of conferences and seminars. It allows organizers to manage events, schedules, speakers, and attendee registrations efficiently. Users can easily register for sessions, view agendas, and receive notifications. The system also provides analytics on attendance and feedback to improve future conferences. Built with a robust tech stack, it ensures security and seamless user experience.",
    about: image1,
    TechStack: ["React", "Node.js", "MongoDB", "CSS"],
    TeamName: "Dev001",
    Developer: [1, 2, 3]
  },
  {
    id: 2,
    fullDescription:
      "The Online Banking System project provides a secure and reliable platform for managing bank accounts, transactions, and user profiles. It includes features like fund transfers, account balance tracking, transaction history, and notifications. Security measures such as multi-factor authentication, encryption, and fraud detection are implemented to protect users. The system ensures seamless integration with backend services and provides a responsive interface for desktop and mobile users, enhancing customer satisfaction.",
    about: image2,
    TechStack: ["Node.js", "Express", "MongoDB", "JWT"],
    TeamName: "BackendWizards",
    Developer: [4, 5, 6]
  },
  {
    id: 3,
    fullDescription:
      "The E-commerce Platform project is a comprehensive online shopping solution that allows users to browse products, add items to the cart, and complete secure purchases. It includes product management, inventory tracking, order processing, payment integration, and customer reviews. Admins can manage products, track orders, and generate sales reports. Built with the MERN stack, the platform offers high performance, scalability, and a responsive design for a seamless shopping experience across all devices.",
    about: image3,
    TechStack: ["MongoDB", "Express", "React", "Node.js"],
    TeamName: "MERNMasters",
    Developer: [6, 4, 3]
  },
  {
    id: 4,
    fullDescription:
      "The Data Analytics Dashboard project enables users to visualize complex data sets with interactive charts and graphs. Users can create bar charts, line graphs, pie charts, and real-time dashboards to analyze business performance and trends. It supports filtering, sorting, and dynamic updates for actionable insights. Built using D3.js and modern web technologies, this project enhances decision-making for data-driven organizations by providing clear, interactive, and visually appealing representations of data.",
    about: image4,
    TechStack: ["D3.js", "JavaScript", "HTML", "CSS"],
    TeamName: "DataVizPros",
    Developer: [2, 4, 1]
  },
  {
    id: 5,
    fullDescription:
      "The User Authentication System project focuses on implementing secure login and registration mechanisms for applications. It supports email/password login, OAuth with Google and other providers, role-based access control, and session management. Users can reset passwords, receive verification emails, and update their profiles securely. Built with Firebase Authentication and React, the system ensures robust security, smooth user experience, and easy integration with other app modules, making it ideal for modern web applications requiring authentication.",
    about: image5,
    TechStack: ["React", "Firebase Auth", "JavaScript", "Tailwind CSS"],
    TeamName: "AuthSquad",
    Developer: [1, 3, 5]
  },
  {
    id: 6,
    fullDescription:
      "The DevOps Automation Pipeline project guides the setup of a complete CI/CD workflow using GitHub Actions and Docker. It automates testing, building, and deployment processes for both frontend and backend applications. Developers can push code to repositories, trigger automated builds, run unit and integration tests, and deploy to production seamlessly. The project ensures faster development cycles, reduces manual errors, and improves collaboration among teams while maintaining high software quality standards.",
    about: image6,
    TechStack: ["GitHub Actions", "Docker", "YAML", "Node.js"],
    TeamName: "DevOpsNinjas",
    Developer: [3, 4, 5]
  }
];

export default projectDetails;
