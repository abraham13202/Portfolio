// ============================================
// ABRAHAM KURIAKOSE - PORTFOLIO
// Consolidated & Optimized
// ============================================

const terminal = document.getElementById('terminal');
const commandInput = document.getElementById('commandInput');
const contentDisplay = document.getElementById('contentDisplay');
const folders = document.querySelectorAll('.folder');

let commandHistory = [];
let historyIndex = -1;
let currentFolder = null;
let sessionStartTime = Date.now();
let commandStats = {};
let visitorCount = parseInt(localStorage.getItem('portfolioVisitors') || '0') + 1;
localStorage.setItem('portfolioVisitors', visitorCount);

// Load command history from localStorage
if (localStorage.getItem('commandHistory')) {
    commandHistory = JSON.parse(localStorage.getItem('commandHistory'));
}

// Track command usage
function trackCommand(cmd) {
    commandStats[cmd] = (commandStats[cmd] || 0) + 1;
}

// Get uptime
function getUptime() {
    const seconds = Math.floor((Date.now() - sessionStartTime) / 1000);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins + 'm ' + secs + 's';
}

// Fortune quotes
const fortunes = [
    "Machine learning is like teenage sex: everyone talks about it, nobody really knows how to do it.",
    "In data science, 80% of time spent is preparing data, 20% is spent complaining about the need to prepare data.",
    "A SQL query walks into a bar, walks up to two tables and asks, 'Can I JOIN you?'",
    "There are only 10 types of people in the world: those who understand binary, and those who don't.",
    "Debugging: Being the detective in a crime movie where you are also the murderer.",
    "AI will not replace you. A person using AI will.",
    "The best thing about a boolean is even if you are wrong, you are only off by a bit.",
    "Data scientists: We torture data until it confesses."
];

// Skill levels for progress bars
const skillLevels = {
    'Python': 95,
    'Machine Learning': 90,
    'Deep Learning': 85,
    'NLP': 80,
    'Computer Vision': 85,
    'TensorFlow': 85,
    'PyTorch': 80,
    'SQL': 85,
    'AWS': 75,
    'Data Visualization': 80
};

// ============================================
// CONTENT SECTIONS
// ============================================

const content = {
    about: {
        title: "About Me",
        body: `
            <div style="display: flex; gap: 30px; align-items: flex-start; margin-bottom: 30px; flex-wrap: wrap;">
                <img src="./AB_Pic.jpeg" alt="Abraham Kuriakose - Data Scientist"
                     style="width: 200px; height: 200px; border-radius: 8px; object-fit: cover;
                            border: 2px solid var(--terminal-prompt); box-shadow: 0 4px 12px rgba(0, 212, 255, 0.3);">
                <div style="flex: 1; min-width: 280px;">
                    <h3 style="margin-top: 0;">Abraham Kuriakose</h3>
                    <p style="color: var(--terminal-prompt); font-size: 16px; margin-bottom: 15px;">Data Scientist | ML Engineer</p>
                    <p style="line-height: 1.8;">
                        Hi, I'm Abraham — a 23-year-old tech enthusiast who loves turning ideas into code and data into insight.
                        When I'm not building something new, you'll probably find me on the football field, playing guitar, or hunting down the best coffee in town.
                        I believe in learning fast, working smart, and having fun along the way.
                    </p>
                </div>
            </div>

            <h3>Current Status</h3>
            <p>Master's Student at University of Sydney (Feb 2025 - Present)</p>
            <p>Location: Ashfield, NSW, Australia</p>
            <p>Bachelor's in Computer Science - AI and Robotics from VIT (2020-2024)</p>

            <h3>What I Do</h3>
            <p>Strong analytical skills, problem-solving ability, and a collaborative mindset to drive innovation and deliver impactful solutions. Proficient in data visualization tools such as Tableau and Power BI, as well as cloud platforms like AWS.</p>

            <h3>Focus Areas</h3>
            <ul>
                <li>Machine Learning & Deep Learning</li>
                <li>Natural Language Processing (NLP)</li>
                <li>Computer Vision (YOLO, CNN, OCR)</li>
                <li>Data Engineering & MLOps</li>
                <li>Recruitment Process Automation with AI</li>
            </ul>
        `
    },
    skills: {
        title: "Technical Skills",
        body: `
            <div class="skill-category">
                <h3>Programming Languages</h3>
                <ul>
                    <li>Python - Expert level, NumPy, Pandas</li>
                    <li>Java - Software Development</li>
                    <li>C - System Programming</li>
                    <li>R - Statistical Computing</li>
                    <li>SQL - Database Management</li>
                </ul>
            </div>

            <div class="skill-category">
                <h3>Data Science & ML Tools</h3>
                <ul>
                    <li>Scikit-learn - Classical ML Algorithms</li>
                    <li>TensorFlow - Deep Learning Framework</li>
                    <li>PyTorch - Neural Networks</li>
                    <li>Keras - High-level Neural Networks API</li>
                    <li>XGBoost - Gradient Boosting</li>
                    <li>OpenCV - Computer Vision</li>
                </ul>
            </div>

            <div class="skill-category">
                <h3>Data Visualization</h3>
                <ul>
                    <li>Tableau - Business Intelligence</li>
                    <li>Power BI - Interactive Dashboards</li>
                    <li>Matplotlib - Python Visualization</li>
                    <li>Seaborn - Statistical Data Visualization</li>
                </ul>
            </div>

            <div class="skill-category">
                <h3>Databases & Cloud</h3>
                <ul>
                    <li>MySQL - Relational Database</li>
                    <li>PostgreSQL - Advanced SQL Database</li>
                    <li>AWS - Cloud Computing Platform (Certified)</li>
                </ul>
            </div>

            <div class="skill-category">
                <h3>Other Tools</h3>
                <ul>
                    <li>UiPath - Robotic Process Automation</li>
                    <li>Linux & Windows - Operating Systems</li>
                    <li>Git & GitHub - Version Control</li>
                </ul>
            </div>

            <div class="skill-category">
                <h3>Certifications</h3>
                <ul>
                    <li>Artificial Intelligence Analyst - IBMCE</li>
                    <li>AWS Certified Cloud Practitioner</li>
                    <li>Python for Machine Learning Bootcamp - IITM & Guvi</li>
                    <li>Data Analytics and Visualization - Forage (Accenture)</li>
                </ul>
            </div>
        `
    },
    journey: {
        title: "Professional Journey",
        body: `
            <div class="timeline-item">
                <div class="timeline-date">Feb 2025 - Present</div>
                <div class="timeline-title">Master's in Computer Science - Data Science</div>
                <p><strong>The University of Sydney</strong></p>
                <p>Advancing knowledge in advanced ML, deep learning, and data engineering techniques.</p>
            </div>

            <div class="timeline-item">
                <div class="timeline-date">June 2024 - January 2025</div>
                <div class="timeline-title">Data Scientist</div>
                <p><strong>Zenith Management Consultants, Pune, India</strong></p>
                <ul>
                    <li>Developed machine learning-based recruitment system to enhance candidate sourcing and screening</li>
                    <li>30% faster candidate sourcing using AI-optimized Boolean search on Naukri & LinkedIn</li>
                    <li>40% reduction in manual screening time with NLP-based resume parsing & ranking</li>
                    <li>Built ML models to predict candidate-job fit using TF-IDF, Word2Vec & logistic regression</li>
                    <li>Created dashboards (Power BI, Tableau) to analyze hiring trends & skill gaps for clients like Nomura, Amdocs, and Synechron</li>
                </ul>
            </div>

            <div class="timeline-item">
                <div class="timeline-date">June 2023 - June 2024</div>
                <div class="timeline-title">IT Recruiter</div>
                <p><strong>Zenith Management Consultants, Pune, India</strong></p>
                <ul>
                    <li>Managed end-to-end IT recruitment for roles in Java, Spring Boot and cloud technologies</li>
                    <li>Conducted Boolean search optimization on platforms like Naukri to enhance candidate sourcing</li>
                    <li>Screened and assessed technical candidates based on expertise in software development and system design</li>
                    <li>Coordinated interviews, negotiated offers, and facilitated smooth onboarding for selected candidates</li>
                </ul>
            </div>

            <div class="timeline-item">
                <div class="timeline-date">June 2020 - June 2024</div>
                <div class="timeline-title">Bachelor's in Computer Science - AI and Robotics</div>
                <p><strong>Vellore Institute of Technology</strong></p>
                <p>Graduated with strong foundation in AI, machine learning, computer vision, and robotics.</p>
            </div>
        `
    },
    projects: {
        title: "Featured Projects",
        body: `
            <div class="project-card">
                <div class="project-title">Helmet Detection and License Plate Recognition</div>
                <p>Developed a real-time helmet detection system using YOLOv8 and CNNs, achieving 95% accuracy in helmet compliance detection. Enhanced license plate recognition with OCR, achieving 98% accuracy in text extraction.</p>
                <ul>
                    <li>Processed 50,000+ traffic images</li>
                    <li>Reduced manual enforcement effort by 60%</li>
                    <li>Automated violation documentation, improving reporting efficiency by 40%</li>
                </ul>
                <div class="project-tech">
                    <span class="tech-tag">YOLOv8</span>
                    <span class="tech-tag">CNN</span>
                    <span class="tech-tag">OCR</span>
                    <span class="tech-tag">OpenCV</span>
                    <span class="tech-tag">Python</span>
                </div>
                <p style="margin-top: 10px;"><a href="https://github.com/abraham13202/Helmet-Detection" target="_blank" rel="noopener noreferrer" style="color: var(--terminal-prompt);">View on GitHub</a></p>
            </div>

            <div class="project-card">
                <div class="project-title">Dynamic Music Recommendation Based on Mood</div>
                <p>Developed an AI-driven music recommendation engine that detects user emotions via facial expressions and suggests mood-aligned playlists.</p>
                <ul>
                    <li>Achieved 92% accuracy in emotion detection using CNN-based facial feature extraction</li>
                    <li>Processed 10,000+ song data points to classify tracks based on tempo, energy, and melody</li>
                    <li>Reduced playlist mismatch by 35% by integrating ML-driven mood analysis</li>
                    <li>Automated real-time emotion recognition with OpenCV, TensorFlow, and Python</li>
                </ul>
                <div class="project-tech">
                    <span class="tech-tag">CNN</span>
                    <span class="tech-tag">TensorFlow</span>
                    <span class="tech-tag">OpenCV</span>
                    <span class="tech-tag">Python</span>
                </div>
                <p style="margin-top: 10px;"><a href="https://github.com/abraham13202/Dynamic-Music-Recomendation" target="_blank" rel="noopener noreferrer" style="color: var(--terminal-prompt);">View on GitHub</a></p>
            </div>

            <div class="project-card">
                <div class="project-title">Club Recruitment Assistant using Personality Analysis</div>
                <p>Developed an AI assistant to suggest club departments based on user interests using NLP & ML.</p>
                <ul>
                    <li>Achieved 88% recommendation accuracy by analyzing user preferences with NLP</li>
                    <li>Processed 5,000+ user responses to refine department matching</li>
                    <li>Improved classification efficiency by 30% using ML-based ranking models</li>
                    <li>Deployed in Python for real-time data processing & recommendation</li>
                </ul>
                <div class="project-tech">
                    <span class="tech-tag">NLP</span>
                    <span class="tech-tag">Machine Learning</span>
                    <span class="tech-tag">Python</span>
                </div>
                <p style="margin-top: 10px;"><a href="https://github.com/abraham13202/Personality-Trait-Classifier" target="_blank" rel="noopener noreferrer" style="color: var(--terminal-prompt);">View on GitHub</a></p>
            </div>

            <div class="project-card">
                <div class="project-title">Coronary Disease Risk Assessment System</div>
                <p>Developed a predictive system for coronary disease risk assessment using machine learning, achieving 87% accuracy in early risk prediction.</p>
                <ul>
                    <li>Integrated IoT to capture real-time health data</li>
                    <li>Improved diagnostic response time by 40%</li>
                    <li>Designed the solution for hospital use, reducing manual diagnosis time by 50%</li>
                    <li>Implemented a secure database for patient health data</li>
                </ul>
                <div class="project-tech">
                    <span class="tech-tag">Machine Learning</span>
                    <span class="tech-tag">IoT</span>
                    <span class="tech-tag">Databases</span>
                    <span class="tech-tag">Python</span>
                </div>
            </div>

            <div class="project-card">
                <div class="project-title">AI-Powered Job Application Automation System</div>
                <p>Built a comprehensive automation system to streamline the job search and application process with intelligent resume tailoring and automated application tracking.</p>
                <ul>
                    <li>Developed web scrapers for Seek, Indeed, and LinkedIn to collect job postings with filtering by keywords and location</li>
                    <li>Created NLP-based resume tailoring system using TF-IDF and Word2Vec to match skills with job requirements</li>
                    <li>Implemented automated cover letter generation with context-aware content based on job descriptions</li>
                    <li>Built Selenium-based auto-fill system for LinkedIn Easy Apply and generic application forms</li>
                    <li>Designed comprehensive tracking dashboard with application statistics, status monitoring, and follow-up reminders</li>
                    <li>Developed Chrome extension for one-click job application workflow</li>
                </ul>
                <div class="project-tech">
                    <span class="tech-tag">Python</span>
                    <span class="tech-tag">NLP</span>
                    <span class="tech-tag">Web Scraping</span>
                    <span class="tech-tag">Selenium</span>
                    <span class="tech-tag">Flask</span>
                    <span class="tech-tag">TF-IDF</span>
                    <span class="tech-tag">Word2Vec</span>
                </div>
            </div>

            <h3 style="margin-top: 30px;">Awards & Recognition</h3>
            <ul>
                <li>2nd Place - ScreenCraft Hackathon (VIT)</li>
                <li>3rd Place - AI Tech-Thon (VIT)</li>
                <li>Participant - Hack Off (VIT)</li>
            </ul>
        `
    },
    publications: {
        title: "Research Publications",
        body: `
            <div class="project-card">
                <div class="project-title">Emotion Detection with CNN Model and Song Recommendations</div>
                <p><strong>International Journal of Advanced Research in Science, Communication and Technology (IJARSCT)</strong></p>
                <div class="timeline-date">June 2023</div>
                <p>Published research on emotion detection using convolutional neural networks for real-time facial expression analysis and intelligent music recommendation based on detected emotional states.</p>
                <ul>
                    <li>Developed CNN-based architecture for facial emotion recognition achieving 92% accuracy</li>
                    <li>Integrated emotion detection with music recommendation engine using mood-based playlist generation</li>
                    <li>Validated model performance across diverse datasets with real-time processing capabilities</li>
                    <li>Published methodology, experimental results, and comparative analysis with existing approaches</li>
                </ul>
                <div class="project-tech">
                    <span class="tech-tag">Deep Learning</span>
                    <span class="tech-tag">CNN</span>
                    <span class="tech-tag">Computer Vision</span>
                    <span class="tech-tag">Emotion Recognition</span>
                    <span class="tech-tag">TensorFlow</span>
                </div>
            </div>

            <div class="project-card">
                <div class="project-title">Swarm Drone System with YOLOv8 Algorithm</div>
                <p><strong>International Journal of Advanced Research in Science, Communication and Technology (IJARSCT)</strong></p>
                <div class="timeline-date">June 2023</div>
                <p>Published research on coordinated swarm drone systems using YOLOv8 for real-time object detection and autonomous navigation in collaborative multi-drone environments.</p>
                <ul>
                    <li>Designed swarm coordination algorithms for autonomous multi-drone systems</li>
                    <li>Implemented YOLOv8-based object detection for real-time environmental perception</li>
                    <li>Developed communication protocols for inter-drone data sharing and task allocation</li>
                    <li>Demonstrated system performance in complex navigation and object tracking scenarios</li>
                </ul>
                <div class="project-tech">
                    <span class="tech-tag">YOLOv8</span>
                    <span class="tech-tag">Computer Vision</span>
                    <span class="tech-tag">Robotics</span>
                    <span class="tech-tag">Swarm Intelligence</span>
                    <span class="tech-tag">Object Detection</span>
                </div>
            </div>

            <h3 style="margin-top: 30px;">Research Interests</h3>
            <ul>
                <li>Deep Learning for Computer Vision</li>
                <li>Natural Language Processing & LLMs</li>
                <li>Autonomous Systems & Robotics</li>
                <li>AI-driven Automation</li>
                <li>Human-Computer Interaction</li>
            </ul>
        `
    },
    feedback: {
        title: "Leave Feedback",
        body: `
            <p>I'd love to hear your thoughts about this portfolio! Your feedback helps me improve.</p>

            <div style="margin-top: 30px;">
                <form id="feedbackForm" style="display: flex; flex-direction: column; gap: 20px;">
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <label for="feedbackName" style="color: var(--terminal-prompt); font-size: 14px;">Your Name</label>
                        <input type="text" id="feedbackName" name="feedbackName" placeholder="Enter your name" required
                               style="background: var(--folder-bg); border: 1px solid var(--border-color);
                                      border-radius: 4px; padding: 12px; color: var(--text-primary);
                                      font-family: 'JetBrains Mono', monospace; font-size: 14px;">
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <label for="feedbackEmail" style="color: var(--terminal-prompt); font-size: 14px;">Your Email (Optional)</label>
                        <input type="email" id="feedbackEmail" name="feedbackEmail" placeholder="your.email@example.com"
                               style="background: var(--folder-bg); border: 1px solid var(--border-color);
                                      border-radius: 4px; padding: 12px; color: var(--text-primary);
                                      font-family: 'JetBrains Mono', monospace; font-size: 14px;">
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <label style="color: var(--terminal-prompt); font-size: 14px;">Rating</label>
                        <div id="ratingStars" role="radiogroup" aria-label="Rating" style="display: flex; gap: 8px; font-size: 24px; cursor: pointer;">
                            <span class="star" data-rating="1" role="radio" aria-checked="false" tabindex="0">☆</span>
                            <span class="star" data-rating="2" role="radio" aria-checked="false" tabindex="0">☆</span>
                            <span class="star" data-rating="3" role="radio" aria-checked="false" tabindex="0">☆</span>
                            <span class="star" data-rating="4" role="radio" aria-checked="false" tabindex="0">☆</span>
                            <span class="star" data-rating="5" role="radio" aria-checked="false" tabindex="0">☆</span>
                        </div>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <label for="feedbackMessage" style="color: var(--terminal-prompt); font-size: 14px;">Your Feedback</label>
                        <textarea id="feedbackMessage" name="feedbackMessage" rows="6" required placeholder="What do you think about this portfolio? Any suggestions?"
                                  style="background: var(--folder-bg); border: 1px solid var(--border-color);
                                         border-radius: 4px; padding: 12px; color: var(--text-primary);
                                         font-family: 'JetBrains Mono', monospace; font-size: 14px;
                                         resize: vertical;"></textarea>
                    </div>

                    <button type="submit" id="submitFeedback"
                            style="background: var(--terminal-prompt); color: var(--terminal-bg);
                                   border: none; border-radius: 4px; padding: 12px 24px;
                                   font-family: 'JetBrains Mono', monospace; font-size: 14px;
                                   font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
                        Submit Feedback
                    </button>
                </form>

                <div id="feedbackSuccess" role="alert" style="display: none; margin-top: 20px; padding: 15px;
                                                  background: var(--folder-bg); border: 1px solid var(--terminal-text);
                                                  border-radius: 4px; color: var(--terminal-text);">
                    Thank you for your feedback! I really appreciate it.
                </div>
            </div>

            <h3 style="margin-top: 40px;">Recent Feedback</h3>
            <div id="feedbackList" style="margin-top: 15px;">
                <p style="color: var(--text-secondary); font-size: 13px;">Be the first to leave feedback!</p>
            </div>
        `
    },
    connect: {
        title: "Connect & Collaborate",
        body: `
            <p>I'm always interested in collaborating on innovative data science projects and discussing new opportunities. Feel free to reach out!</p>

            <div class="contact-links">
                <a href="mailto:abrahamkuriakosevit@gmail.com" class="contact-link" aria-label="Email Abraham Kuriakose">
                    <span aria-hidden="true">[Email]</span>
                    <div>
                        <div style="color: var(--terminal-prompt);">Email</div>
                        <div style="font-size: 12px;">abrahamkuriakosevit@gmail.com</div>
                    </div>
                </a>

                <a href="https://linkedin.com/in/abraham13202" class="contact-link" target="_blank" rel="noopener noreferrer" aria-label="Connect on LinkedIn">
                    <span aria-hidden="true">[LinkedIn]</span>
                    <div>
                        <div style="color: var(--terminal-prompt);">LinkedIn</div>
                        <div style="font-size: 12px;">linkedin.com/in/abraham13202</div>
                    </div>
                </a>

                <a href="https://github.com/abraham13202" class="contact-link" target="_blank" rel="noopener noreferrer" aria-label="View GitHub profile">
                    <span aria-hidden="true">[GitHub]</span>
                    <div>
                        <div style="color: var(--terminal-prompt);">GitHub</div>
                        <div style="font-size: 12px;">github.com/abraham13202</div>
                    </div>
                </a>

                <a href="tel:+61494395881" class="contact-link" aria-label="Call Abraham Kuriakose">
                    <span aria-hidden="true">[Phone]</span>
                    <div>
                        <div style="color: var(--terminal-prompt);">Phone</div>
                        <div style="font-size: 12px;">+61 494 395 881</div>
                    </div>
                </a>

                <a href="./CV_Abraham Kuriakose.pdf" class="contact-link" download aria-label="Download Resume">
                    <span aria-hidden="true">[Resume]</span>
                    <div>
                        <div style="color: var(--terminal-prompt);">Download Resume</div>
                        <div style="font-size: 12px;">CV_Abraham Kuriakose.pdf</div>
                    </div>
                </a>
            </div>

            <h3 style="margin-top: 30px;">Location</h3>
            <p>Ashfield, NSW, Australia</p>
            <p>University of Sydney Student (Visa Subclass 500)</p>

            <h3 style="margin-top: 20px;">Beyond Tech</h3>
            <ul>
                <li>Soccer - Played in Mumbai Football League (state level competition)</li>
                <li>Guitar - Lead guitarist in VITC Music Club</li>
                <li>Volunteering - Team Member at Light and Love Home, Sydney</li>
                <li>Leadership - Team Lead at Enactus (Feb 2022 - June 2024)</li>
            </ul>

            <h3 style="margin-top: 20px;">Languages</h3>
            <ul>
                <li>English - Bilingual</li>
                <li>Hindi - Bilingual</li>
                <li>Malayalam - Native</li>
            </ul>
        `
    }
};

// ============================================
// AI KNOWLEDGE BASE & ASSISTANT
// ============================================

const aiKnowledgeBase = {
    name: "Abraham Kuriakose",
    role: "Data Scientist | ML Engineer",
    skills: ["Python", "TensorFlow", "PyTorch", "NLP", "Computer Vision", "AWS"],
    projects: ["Helmet Detection", "Music Recommendation", "AI Job Automation"],
    contact: "abrahamkuriakosevit@gmail.com"
};

function generateAIResponse(question) {
    const q = question.toLowerCase();

    if (q.match(/^(hi|hello|hey|howdy)/)) {
        return "Hey there! I'm an AI assistant trained on Abraham's portfolio. Ask me anything about his experience, skills, or projects!";
    }

    if (q.includes('skill') || q.includes('tech') || q.includes('know')) {
        return `Abraham is an expert in Python, specializing in ML/AI. His key skills include:\n• Machine Learning: TensorFlow, PyTorch, Scikit-learn\n• NLP & Computer Vision\n• Cloud: AWS (Certified)\n• Data Viz: Tableau, Power BI`;
    }

    if (q.includes('experience') || q.includes('work') || q.includes('job')) {
        return `Abraham worked as a Data Scientist at Zenith Management Consultants, where he:\n• Improved candidate sourcing by 30% using AI\n• Reduced screening time by 40% with NLP\n• Built ML models for candidate-job matching`;
    }

    if (q.includes('project')) {
        return `Abraham's top projects:\n1. Helmet Detection (YOLOv8, 95% accuracy)\n2. Music Recommendation via Emotion (92% accuracy)\n3. AI Job Application Automation`;
    }

    if (q.includes('contact') || q.includes('email') || q.includes('hire')) {
        return `You can reach Abraham at:\n📧 abrahamkuriakosevit@gmail.com\n💼 linkedin.com/in/abraham13202\n📱 +61 494 395 881`;
    }

    return `I'm not sure about that. Try asking about Abraham's skills, experience, projects, or contact information. Type 'help' to explore the portfolio!`;
}

// ============================================
// TERMINAL COMMANDS
// ============================================

const commands = {
    help: function() {
        return '<span class="success">Available Commands:</span><br>' +
                '<span class="output">  about        - Learn about me</span><br>' +
                '<span class="output">  skills       - View technical skills</span><br>' +
                '<span class="output">  journey      - Professional journey</span><br>' +
                '<span class="output">  projects     - Featured projects</span><br>' +
                '<span class="output">  publications - Research publications</span><br>' +
                '<span class="output">  feedback     - Leave feedback</span><br>' +
                '<span class="output">  connect      - Get in touch</span><br>' +
                '<span class="output">  ai [question]- Chat with AI assistant</span><br>' +
                '<span class="output">  clear        - Clear terminal</span><br>' +
                '<span class="output">  ls           - List all folders</span><br>' +
                '<span class="output">  cat resume   - Display resume</span><br>' +
                '<span class="output">  download     - Download resume</span><br>' +
                '<span class="output">  fortune      - Get a tech fortune</span><br>' +
                '<span class="output">  stats        - Show statistics</span>';
    },
    about: function() {
        openFolder('about');
        return '<span class="success">Opening about folder...</span>';
    },
    skills: function() {
        openFolder('skills');
        createInteractiveSkillsViz();
        return '<span class="success">Loading skills visualization...</span>';
    },
    journey: function() {
        openFolder('journey');
        return '<span class="success">Opening journey folder...</span>';
    },
    projects: function() {
        openFolder('projects');
        return '<span class="success">Opening projects folder...</span>';
    },
    publications: function() {
        openFolder('publications');
        return '<span class="success">Opening publications folder...</span>';
    },
    feedback: function() {
        openFolder('feedback');
        initFeedbackForm();
        return '<span class="success">Opening feedback folder...</span>';
    },
    connect: function() {
        openFolder('connect');
        return '<span class="success">Opening connect folder...</span>';
    },
    ai: function(args) {
        if (!args[1]) {
            return '<span class="success">AI Assistant Active!</span><br>' +
                   '<span class="output">Usage: ai [your question]</span><br>' +
                   '<span class="output">Example: ai what are your skills?</span>';
        }
        const question = args.slice(1).join(' ');
        const response = generateAIResponse(question);
        return '<span class="success">🤖 AI:</span><br><span class="output" style="white-space: pre-line;">' + response + '</span>';
    },
    ls: function() {
        return '<span class="success">Available folders:</span><br>' +
                '<span class="output">  about/  skills/  journey/  projects/</span><br>' +
                '<span class="output">  publications/  feedback/  connect/</span>';
    },
    pwd: function() {
        return '<span class="output">/home/abraham/portfolio' + (currentFolder ? '/' + currentFolder : '') + '</span>';
    },
    whoami: function() {
        return '<span class="success">Abraham Kuriakose</span><br>' +
                '<span class="output">Data Scientist | ML Engineer</span><br>' +
                '<span class="output">University of Sydney | Ashfield, NSW</span>';
    },
    cat: function(args) {
        if (args[1] === 'resume' || args[1] === 'resume.pdf') {
            return '<span class="success">Abraham Kuriakose - Data Scientist</span><br>' +
                    '<span class="output">📧 abrahamkuriakosevit@gmail.com</span><br>' +
                    '<span class="output">📱 +61 494 395 881</span><br>' +
                    '<span class="output">💼 linkedin.com/in/abraham13202</span><br><br>' +
                    '<span class="output">Type "download" to get the full PDF resume</span>';
        }
        return '<span class="error">cat: No such file. Try: cat resume</span>';
    },
    fortune: function() {
        const quote = fortunes[Math.floor(Math.random() * fortunes.length)];
        return '<span class="success">Your Fortune:</span><br><span class="output">"' + quote + '"</span>';
    },
    stats: function() {
        const topCommands = Object.entries(commandStats)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([cmd, count]) => '  ' + cmd + ': ' + count + ' times')
            .join('<br>');

        return '<span class="success">System Statistics:</span><br>' +
                '<span class="output">Session uptime: ' + getUptime() + '</span><br>' +
                '<span class="output">Total visitors: ' + visitorCount + '</span><br>' +
                '<span class="output">Commands executed: ' + commandHistory.length + '</span><br><br>' +
                '<span class="success">Most used commands:</span><br>' +
                '<span class="output">' + (topCommands || '  No commands yet') + '</span>';
    },
    download: function() {
        window.open('./CV_Abraham Kuriakose.pdf', '_blank');
        return '<span class="success">Downloading resume...</span>';
    },
    clear: function() {
        terminal.innerHTML = '';
        return null;
    }
};

// ============================================
// INTERACTIVE SKILLS VISUALIZATION
// ============================================

function createInteractiveSkillsViz() {
    setTimeout(() => {
        const contentBody = document.querySelector('.content-body');
        if (!contentBody) {
            setTimeout(createInteractiveSkillsViz, 100);
            return;
        }

        let vizHTML = '<h3 style="margin-top: 40px;">Skill Proficiency</h3>';
        vizHTML += '<div style="margin: 20px 0;">';

        Object.entries(skillLevels).forEach(([skill, level]) => {
            vizHTML += `
                <div class="interactive-skill" data-level="${level}" style="margin-bottom: 20px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <span style="color: var(--text-primary); font-weight: 500;">${skill}</span>
                        <span class="skill-percentage" style="color: var(--terminal-prompt); font-weight: 600;">0%</span>
                    </div>
                    <div style="background: var(--folder-bg); border-radius: 8px; overflow: hidden; height: 12px;">
                        <div class="skill-bar" style="
                            background: linear-gradient(90deg, var(--terminal-prompt), var(--terminal-text));
                            width: 0%;
                            height: 100%;
                            transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1);
                            box-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
                        "></div>
                    </div>
                </div>
            `;
        });

        vizHTML += '</div>';
        contentBody.innerHTML += vizHTML;

        setTimeout(() => {
            document.querySelectorAll('.interactive-skill').forEach(skillEl => {
                const level = parseInt(skillEl.dataset.level);
                const bar = skillEl.querySelector('.skill-bar');
                const percentage = skillEl.querySelector('.skill-percentage');

                bar.style.width = level + '%';

                let current = 0;
                const interval = setInterval(() => {
                    if (current >= level) {
                        clearInterval(interval);
                        percentage.textContent = level + '%';
                    } else {
                        current += 2;
                        percentage.textContent = Math.min(current, level) + '%';
                    }
                }, 30);
            });
        }, 200);
    }, 400);
}

// ============================================
// FOLDER NAVIGATION
// ============================================

function openFolder(folderName) {
    currentFolder = folderName;
    folders.forEach(f => f.classList.remove('active'));
    const folder = document.querySelector('[data-folder="' + folderName + '"]');
    if (folder) {
        folder.classList.add('active');
        folder.setAttribute('aria-current', 'page');
    }

    const folderContent = content[folderName];
    if (folderContent) {
        contentDisplay.innerHTML = '<div class="loading"><span class="success">Loading ' + folderName + '...</span></div>';
        contentDisplay.setAttribute('aria-live', 'polite');
        contentDisplay.setAttribute('aria-busy', 'true');

        setTimeout(() => {
            contentDisplay.innerHTML =
                '<div class="content-header">' + folderContent.title + '</div>' +
                '<div class="content-body">' + folderContent.body + '</div>';
            contentDisplay.setAttribute('aria-busy', 'false');
        }, 300);
    }
}

// ============================================
// TERMINAL INPUT HANDLING
// ============================================

commandInput.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        e.preventDefault();
        const input = commandInput.value.toLowerCase();
        const matches = Object.keys(commands).filter(cmd => cmd.startsWith(input));
        if (matches.length === 1) {
            commandInput.value = matches[0];
        } else if (matches.length > 1) {
            addOutput('<span class="output">' + matches.join('  ') + '</span>');
        }
        return;
    }

    if (e.key === 'Enter') {
        const command = commandInput.value.trim();
        const args = command.split(' ');
        const cmd = args[0].toLowerCase();

        const cmdLine = document.createElement('div');
        cmdLine.className = 'terminal-line';
        cmdLine.innerHTML = '<span class="prompt">abraham@portfolio:~$</span> <span class="command">' + command + '</span>';

        const inputLine = document.querySelector('.terminal-input-line');
        terminal.removeChild(inputLine);
        terminal.appendChild(cmdLine);

        if (command) {
            let output;
            if (commands[cmd]) {
                output = commands[cmd](args);
                trackCommand(cmd);
            } else {
                output = '<span class="error">Command not found: ' + cmd + '. Type \'help\' for commands.</span>';
            }

            if (output !== null) {
                const outputLine = document.createElement('div');
                outputLine.className = 'terminal-line output';
                outputLine.innerHTML = output;
                terminal.appendChild(outputLine);
            }
        }

        terminal.appendChild(inputLine);
        commandInput.value = '';
        terminal.scrollTop = terminal.scrollHeight;

        if (command) {
            commandHistory.push(command);
            historyIndex = commandHistory.length;
            localStorage.setItem('commandHistory', JSON.stringify(commandHistory.slice(-50)));
        }
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex > 0) {
            historyIndex--;
            commandInput.value = commandHistory[historyIndex];
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            commandInput.value = commandHistory[historyIndex];
        } else {
            historyIndex = commandHistory.length;
            commandInput.value = '';
        }
    }
});

function addOutput(html) {
    const outputLine = document.createElement('div');
    outputLine.className = 'terminal-line output';
    outputLine.innerHTML = html;
    const inputLine = document.querySelector('.terminal-input-line');
    terminal.insertBefore(outputLine, inputLine);
    terminal.scrollTop = terminal.scrollHeight;
}

// ============================================
// FOCUS MANAGEMENT
// ============================================

document.addEventListener('click', function(e) {
    if (!['A', 'INPUT', 'TEXTAREA', 'BUTTON'].includes(e.target.tagName)) {
        e.preventDefault();
        commandInput.focus();
    }
});

window.addEventListener('load', function() {
    commandInput.focus();
});

document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        commandInput.focus();
    }
});

// ============================================
// FOLDER CLICK HANDLERS
// ============================================

folders.forEach(function(folder) {
    folder.addEventListener('click', function(e) {
        e.preventDefault();
        const folderName = this.getAttribute('data-folder');
        openFolder(folderName);
        commandInput.focus();
    });

    // Keyboard accessibility
    folder.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const folderName = this.getAttribute('data-folder');
            openFolder(folderName);
        }
    });

    folder.setAttribute('tabindex', '0');
    folder.setAttribute('role', 'button');
});

// ============================================
// FEEDBACK FORM
// ============================================

function initFeedbackForm() {
    setTimeout(() => {
        const form = document.getElementById('feedbackForm');
        const stars = document.querySelectorAll('.star');
        let selectedRating = 0;

        stars.forEach((star, index) => {
            star.addEventListener('click', function() {
                selectedRating = parseInt(this.getAttribute('data-rating'));
                updateStars(selectedRating);
            });

            star.addEventListener('keypress', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectedRating = parseInt(this.getAttribute('data-rating'));
                    updateStars(selectedRating);
                }
            });
        });

        function updateStars(rating) {
            stars.forEach((s, idx) => {
                if (idx < rating) {
                    s.textContent = '★';
                    s.style.color = 'var(--terminal-text)';
                    s.setAttribute('aria-checked', 'true');
                } else {
                    s.textContent = '☆';
                    s.style.color = 'var(--text-secondary)';
                    s.setAttribute('aria-checked', 'false');
                }
            });
        }

        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();

                const name = document.getElementById('feedbackName').value;
                const email = document.getElementById('feedbackEmail').value;
                const message = document.getElementById('feedbackMessage').value;

                if (!name || !message) {
                    alert('Please fill in your name and feedback!');
                    return;
                }

                const feedbacks = JSON.parse(localStorage.getItem('portfolioFeedback') || '[]');
                const newFeedback = {
                    name: name,
                    email: email,
                    rating: selectedRating || 5,
                    message: message,
                    date: new Date().toLocaleDateString()
                };
                feedbacks.unshift(newFeedback);
                localStorage.setItem('portfolioFeedback', JSON.stringify(feedbacks.slice(0, 10)));

                document.getElementById('feedbackSuccess').style.display = 'block';
                form.reset();
                selectedRating = 0;
                updateStars(0);
                displayFeedbacks();

                setTimeout(() => {
                    document.getElementById('feedbackSuccess').style.display = 'none';
                }, 5000);
            });
        }

        displayFeedbacks();
    }, 500);
}

function displayFeedbacks() {
    const feedbackList = document.getElementById('feedbackList');
    if (!feedbackList) return;

    const feedbacks = JSON.parse(localStorage.getItem('portfolioFeedback') || '[]');

    if (feedbacks.length === 0) {
        feedbackList.innerHTML = '<p style="color: var(--text-secondary); font-size: 13px;">Be the first to leave feedback!</p>';
        return;
    }

    feedbackList.innerHTML = feedbacks.map(fb => `
        <div class="project-card" style="margin-bottom: 15px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <div style="color: var(--terminal-prompt); font-weight: 600;">${fb.name}</div>
                <div style="color: var(--text-secondary); font-size: 12px;">${fb.date}</div>
            </div>
            <div style="margin-bottom: 8px;">${'★'.repeat(fb.rating)}${'☆'.repeat(5-fb.rating)} (${fb.rating}/5)</div>
            <p style="color: var(--text-secondary); font-size: 14px;">${fb.message}</p>
        </div>
    `).join('');
}

// ============================================
// VISUAL EFFECTS (Optimized)
// ============================================

// Lazy load effects for better performance
function initVisualEffects() {
    // Subtle matrix rain effect
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        pointer-events: none; opacity: 0.03; z-index: 1;
    `;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '01';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1).map(() => Math.random() * canvas.height / fontSize);

    function draw() {
        ctx.fillStyle = 'rgba(10, 14, 20, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#00ff41';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    setInterval(draw, 50);
}

// Initialize on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVisualEffects);
} else {
    initVisualEffects();
}

console.log('%c[SYSTEM] Portfolio initialized', 'color: #00ff41; font-weight: bold;');
console.log('%c[TIP] Try "help" or click a folder to explore', 'color: #00d4ff;');
