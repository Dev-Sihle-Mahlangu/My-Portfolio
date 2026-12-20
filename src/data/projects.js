/**
 * PROJECT CONFIGURATION: the only file you edit to manage projects.
 * Add an object to the array and the site renders it. See README.md.
 *
 * category: 'Web Applications' | 'Desktop Applications' | 'Android Applications' | 'AI' | 'Other'
 * status:   'Planned' | 'In Progress' | 'Completed'
 * image:    file name placed in /public/projects (e.g. 'skyflow.webp'), or '' for the generated tile
 * github / demo: URL string, or '' to hide the button
 */
export const projects = [
  {
    id: 'saferoute-ai',
    title: 'SafeRoute AI',
    description: 'A collaborative route-risk assessment system that estimates road safety from road data, historical accidents and weather.',
    details: 'Combines road information, historical accident data and environmental conditions to estimate the risk of a route. The .NET application handles the data and API layer, and a Python service built on LightGBM produces the risk predictions.',
    category: 'AI',
    technologies: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server', 'Python', 'LightGBM'],
    image: '', github: '', demo: '',
    status: 'In Progress', featured: true,
    contribution: 'Database development and integration: relational entities, schema changes and Entity Framework Core migrations (including humidity data on weather observations), and connecting the data layer to the Python risk service.',
  },
  {
    id: 'skyflow',
    title: 'SkyFlow Airline Management System',
    description: 'A console-based application for managing airline operations, bookings and user roles.',
    details: 'Supports airline and booking workflows with role-based users, backed by a relational SQL Server database with structured tables and seed data.',
    category: 'Desktop Applications',
    technologies: ['C#', '.NET', 'SQL Server', 'Object-Oriented Programming'],
    image: '', github: '', demo: '',
    status: 'Completed', featured: true,
    contribution: 'Designed the database, built the application logic in C# and added validation that helps prevent duplicate bookings.',
  },
  {
    id: 'smartpantry',
    title: 'SmartPantry Manager',
    description: 'An Android app for managing pantry items and organising food inventory.',
    details: 'A native Android application with local data stored in SQLite, built in phases and tested against a documented manual test log.',
    category: 'Android Applications',
    technologies: ['Java', 'Android Studio', 'SQLite'],
    image: '', github: '', demo: '',
    status: 'Completed', featured: false,
    contribution: 'Designed and built the app, implemented SQLite persistence, tested it manually and delivered a technical report and demo video.',
  },
  {
    id: 'quiz-game',
    title: 'Quiz Game',
    description: 'An interactive, browser-based quiz application.',
    details: 'Manages questions, answer selection and quiz progression with validation of user input.',
    category: 'Web Applications',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    image: '', github: '', demo: '',
    status: 'Completed', featured: false,
    contribution: 'Built the full application: quiz logic, user-input handling and the interface.',
  },

  /* EXAMPLE: copy, uncomment and fill in to add a new project.
  {
    id: 'my-new-project',
    title: 'My New Project',
    description: 'One or two sentences shown in the list.',
    details: 'Longer explanation shown when the project is opened.',
    category: 'Web Applications',
    technologies: ['React', 'Node.js'],
    image: 'my-new-project.webp',
    github: 'https://github.com/Dev-Sihle-Mahlangu/my-new-project',
    demo: '',
    status: 'In Progress',
    featured: false,
    contribution: 'What you personally did.',
  },
  */
]
export const categoryOrder = ['Web Applications', 'Desktop Applications', 'Android Applications', 'AI', 'Other']
