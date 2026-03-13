export const personalInfo = {
  name: "Danison Sunu",
  title: "AI Developer & Data Scientist",
  tagline: "Building Intelligent Systems with Data, Vision, and Code",
  email: "danisonsunu@email.com",
  github: "https://github.com/danisonsunu",
  linkedin: "https://linkedin.com/in/danisonsunu",
  githubUsername: "danisonsunu",
  bio: "I am a Computer Science student specializing in Data Science, driven by a passion for building intelligent systems that solve real-world problems. From neural networks to computer vision, I craft solutions that sit at the intersection of human needs and machine intelligence.",
  mission: "My mission is to harness the power of artificial intelligence and data science to build systems that uplift communities, improve lives, and push the boundaries of what's possible. I believe in innovation that serves humanity.",
};

export const skills = [
  { category: "AI & Machine Learning", icon: "🧠", items: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "YOLO", "Neural Networks", "Computer Vision", "NLP"] },
  { category: "Data Science", icon: "📊", items: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Tableau", "Power BI", "SQL"] },
  { category: "Web Development", icon: "💻", items: ["React", "Node.js", "FastAPI", "Django", "HTML/CSS", "JavaScript", "TailwindCSS"] },
  { category: "Tools & Platforms", icon: "⚡", items: ["Git", "Docker", "AWS", "Google Colab", "Jupyter", "Linux", "Firebase", "MongoDB"] },
];

export const projects = [
  {
    id: 1,
    title: "AI Trash Detection System",
    description: "Computer vision system using YOLO and deep learning to detect and classify waste in real-time, enabling smart waste management for cleaner cities.",
    tech: ["Python", "YOLO", "OpenCV", "TensorFlow", "React"],
    category: "Computer Vision",
    accent: "purple",
    icon: "🗑️",
    features: ["Real-time detection", "Multi-class classification", "95%+ accuracy", "Edge deployment ready"],
    github: "https://github.com/DanisonSunu",
  },
  {
    id: 2,
    title: "Digital Hospital Navigation System",
    description: "AI-powered indoor navigation platform for hospitals, reducing patient stress and improving hospital efficiency through intelligent pathfinding algorithms.",
    tech: ["Python", "React", "Node.js", "MongoDB", "ML"],
    category: "Healthcare AI",
    accent: "cyan",
    icon: "🏥",
    features: ["Indoor GPS", "Queue prediction", "Department finder", "Accessibility routes"],
    github: "https://github.com/DanisonSunu",
  },
  {
    id: 3,
    title: "Smart Crowd Prediction System",
    description: "Machine learning model that predicts crowd density and flow patterns in real-time, enabling proactive crowd management for events and public spaces.",
    tech: ["Python", "LSTM", "OpenCV", "FastAPI", "React"],
    category: "Predictive Analytics",
    accent: "purple",
    icon: "👥",
    features: ["Real-time monitoring", "Density heatmaps", "Alert system", "Historical analytics"],
    github: "https://github.com/DanisonSunu",
  },
  {
    id: 4,
    title: "Bank Management System",
    description: "Full-stack banking application with AI-powered fraud detection, automated loan scoring, and intelligent financial advisory features.",
    tech: ["Python", "Django", "React", "PostgreSQL", "Scikit-learn"],
    category: "FinTech",
    accent: "cyan",
    icon: "🏦",
    features: ["Fraud detection", "Loan scoring", "Transaction analytics", "Secure auth"],
    github: "https://github.com/DanisonSunu",
  },
  {
    id: 5,
    title: "Biometric Voting System",
    description: "Secure, tamper-proof digital voting platform using biometric authentication and blockchain-inspired verification to ensure election integrity.",
    tech: ["Python", "OpenCV", "React", "Node.js", "Firebase"],
    category: "Security & Civic Tech",
    accent: "purple",
    icon: "🗳️",
    features: ["Fingerprint auth", "Face recognition", "Audit trail", "Real-time results"],
    github: "https://github.com/DanisonSunu",
  },
];

export const experience = [
  {
    role: "Data Analyst Intern",
    company: "MaxEd",
    period: "2024",
    type: "internship",
    description: "Analyzed educational data to derive insights on student performance and learning patterns. Built dashboards and predictive models to improve educational outcomes.",
    highlights: ["Data pipeline automation", "Student performance analytics", "Dashboard development", "ML model deployment"],
    icon: "📈",
  },
];

export const leadership = [
  {
    role: "Venue Lead",
    organization: "Future Summit 2025",
    period: "2025",
    description: "Led venue operations and logistics for a major technology summit, coordinating hundreds of participants and ensuring seamless event execution.",
    icon: "🚀",
    type: "leadership",
  },
  {
    role: "Volunteer",
    organization: "Google Developer Group (GDG)",
    period: "2024–Present",
    description: "Active volunteer at GDG events, supporting workshops, tech talks, and developer community building initiatives.",
    icon: "🔷",
    type: "community",
  },
  {
    role: "Participant",
    organization: "C0C0N Cybersecurity Conference",
    period: "2024",
    description: "Participated in one of Asia's premier cybersecurity conferences, gaining insights into ethical hacking, data privacy, and emerging security threats.",
    icon: "🛡️",
    type: "conference",
  },
];
