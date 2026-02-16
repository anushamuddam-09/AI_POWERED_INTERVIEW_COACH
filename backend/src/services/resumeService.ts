import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs';
import * as path from 'path';

const execPromise = promisify(exec);

// Keywords for skill extraction
const SKILL_KEYWORDS = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Ruby', 'PHP', 'Go', 'Rust',
  'React', 'Vue', 'Angular', 'Node.js', 'Express', 'Django', 'Flask', 'Spring', 'FastAPI',
  'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch', 'SQL', 'NoSQL',
  'AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'Git', 'Jenkins', 'CI/CD',
  'REST API', 'GraphQL', 'WebSocket', 'Microservices', 'System Design',
  'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Scikit-learn',
  'HTML', 'CSS', 'SCSS', 'Tailwind', 'Bootstrap', 'Material UI',
  'Agile', 'Scrum', 'JIRA', 'Linux', 'Windows', 'macOS',
];

// Keywords for experience/job detection
const JOB_TITLE_KEYWORDS = [
  'Software Engineer', 'Developer', 'Full Stack', 'Frontend', 'Backend',
  'Data Scientist', 'Data Engineer', 'DevOps', 'QA Engineer', 'Product Manager',
  'intern', 'Associate', 'Senior', 'Lead', 'Manager', 'Architect',
];

// Keywords for education detection
const EDUCATION_KEYWORDS = [
  'B.Tech', 'B.Sc', 'M.Tech', 'M.Sc', 'MBA', 'Bachelor', 'Master',
  'BSc', 'BE', 'ME', 'MS', 'MTech', 'BTech', 'B.E', 'M.E',
  'Bachelor of Technology', 'Master of Technology', 'Computer Science',
  'Information Technology', 'BCA', 'MCA', 'EC', 'EEE', 'Mechanical',
];

export const parseResumeText = async (text: string): Promise<any> => {
  try {
    // Convert to lowercase for easier parsing
    const lowerText = text.toLowerCase();
    
    // Extract skills
    const extractedSkills = extractSkills(text);
    
    // Extract experience
    const experience = extractExperience(text);
    
    // Extract education
    const education = extractEducation(text);
    
    // Extract projects
    const projects = extractProjects(text);

    return {
      text: text.substring(0, 1000), // Store truncated resume text
      skills: extractedSkills,
      experience,
      education,
      projects,
    };
  } catch (error) {
    console.error('Error parsing resume:', error);
    throw new Error('Failed to parse resume');
  }
};

export const extractSkills = (text: string): string[] => {
  const skills = new Set<string>();
  
  SKILL_KEYWORDS.forEach((skill) => {
    const regex = new RegExp(`\\b${skill}\\b`, 'gi');
    if (regex.test(text)) {
      skills.add(skill);
    }
  });

  return Array.from(skills);
};

export const extractExperience = (
  text: string
): Array<{ company: string; position: string; duration: string; description: string }> => {
  const experiences: Array<{
    company: string;
    position: string;
    duration: string;
    description: string;
  }> = [];

  // Split text into paragraphs
  const paragraphs = text.split(/\n\n+/);

  // Look for experience section
  let inExperienceSection = false;
  let currentExperience: {
    company: string;
    position: string;
    duration: string;
    description: string;
  } | null = null;

  paragraphs.forEach((para) => {
    const lowerPara = para.toLowerCase();

    // Check for experience section header
    if (lowerPara.includes('experience') || lowerPara.includes('work experience')) {
      inExperienceSection = true;
      return;
    }

    // Check for education section (stop experience parsing)
    if (lowerPara.includes('education') || lowerPara.includes('skills')) {
      inExperienceSection = false;
      return;
    }

    if (inExperienceSection) {
      // Try to extract job title
      let jobTitle = '';
      let company = '';
      let duration = '';

      JOB_TITLE_KEYWORDS.forEach((title) => {
        if (lowerPara.includes(title.toLowerCase())) {
          jobTitle = title;
        }
      });

      // Extract company name (usually appears with | or - or at start)
      const companyMatch = para.match(/(?:^|\s)([A-Z][A-Za-z\s]+?)(?:\s*[-|]|\s+\()/);
      if (companyMatch) {
        company = companyMatch[1].trim();
      }

      // Extract duration (dates like 2020-2021 or Jan 2020 - Dec 2021)
      const durationMatch = para.match(/(\d{1,2}\/\d{1,2}\/\d{4}|\w+\s+\d{4})[^a-zA-Z0-9]*(\d{1,2}\/\d{1,2}\/\d{4}|\w+\s+\d{4}|Present|Current)/gi);
      if (durationMatch) {
        duration = durationMatch[0];
      }

      if (jobTitle || company) {
        if (currentExperience) {
          experiences.push(currentExperience);
        }
        currentExperience = {
          position: jobTitle,
          company: company,
          duration: duration,
          description: para.substring(0, 200),
        };
      }
    }
  });

  if (currentExperience) {
    experiences.push(currentExperience);
  }

  return experiences.slice(0, 5); // Return top 5 experiences
};

export const extractEducation = (
  text: string
): Array<{ school: string; degree: string; field: string; year: string }> => {
  const educations: Array<{
    school: string;
    degree: string;
    field: string;
    year: string;
  }> = [];

  const paragraphs = text.split(/\n\n+/);
  let inEducationSection = false;

  paragraphs.forEach((para) => {
    const lowerPara = para.toLowerCase();

    // Check for education section header
    if (lowerPara.includes('education')) {
      inEducationSection = true;
      return;
    }

    // Check for other sections (stop education parsing)
    if (lowerPara.includes('experience') || lowerPara.includes('skills')) {
      inEducationSection = false;
      return;
    }

    if (inEducationSection) {
      let degree = '';
      let school = '';
      let field = '';
      let year = '';

      // Extract degree
      EDUCATION_KEYWORDS.forEach((edu) => {
        if (lowerPara.includes(edu.toLowerCase())) {
          degree = edu;
        }
      });

      // Extract field/subject
      const fieldMatch = para.match(/(Computer Science|Information Technology|Electronics|Electrical|Mechanical|Civil|Chemical|BCA|MCA|IT|CS|ECE|EEE|CE|ME)/i);
      if (fieldMatch) {
        field = fieldMatch[1];
      }

      // Extract school/university name
      const schoolMatch = para.match(/(?:from|at|,|^)\s+([A-Z][A-Za-z\s.,-]+?)(?:\s+[-|,]|\d{4}|$)/);
      if (schoolMatch) {
        school = schoolMatch[1].trim();
      }

      // Extract year
      const yearMatch = para.match(/(\d{4})/);
      if (yearMatch) {
        year = yearMatch[1];
      }

      if (degree || school) {
        educations.push({
          degree: degree,
          school: school,
          field: field,
          year: year,
        });
      }
    }
  });

  return educations.slice(0, 3); // Return top 3 educations
};

export const extractProjects = (
  text: string
): Array<{ name: string; description: string }> => {
  const projects: Array<{ name: string; description: string }> = [];

  const paragraphs = text.split(/\n\n+/);
  let inProjectSection = false;

  paragraphs.forEach((para) => {
    const lowerPara = para.toLowerCase();

    // Check for projects section header
    if (lowerPara.includes('project') || lowerPara.includes('personal projects')) {
      inProjectSection = true;
      return;
    }

    // Check for other sections
    if (
      lowerPara.includes('education') ||
      lowerPara.includes('experience') ||
      lowerPara.includes('skills')
    ) {
      inProjectSection = false;
      return;
    }

    if (inProjectSection && para.trim().length > 10) {
      // Extract project name (usually at the start)
      const lines = para.split('\n');
      const projectName = lines[0].trim();

      projects.push({
        name: projectName.substring(0, 100),
        description: para.substring(0, 300),
      });
    }
  });

  return projects.slice(0, 5); // Return top 5 projects
};

export const extractTextFromPDF = async (filePath: string): Promise<string> => {
  try {
    // Use pdftotext if available on system
    const { stdout } = await execPromise(`pdftotext "${filePath}" -`);
    return stdout;
  } catch (error) {
    console.error('Error extracting text from PDF:', error);
    // Fallback: return empty string if pdftotext not available
    // In production, you might want to use a library like 'pdf-parse'
    return '';
  }
};

export const readResumeFile = async (filePath: string): Promise<string> => {
  try {
    if (filePath.endsWith('.pdf')) {
      return await extractTextFromPDF(filePath);
    } else if (filePath.endsWith('.txt')) {
      return fs.readFileSync(filePath, 'utf-8');
    } else {
      throw new Error('Unsupported file format');
    }
  } catch (error) {
    console.error('Error reading resume file:', error);
    throw error;
  }
};
