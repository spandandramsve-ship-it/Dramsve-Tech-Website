import {
    HiOutlineCodeBracket,
    HiOutlineGlobeAlt,
    HiOutlineAcademicCap,
    HiOutlineDevicePhoneMobile,
} from 'react-icons/hi2';

const portfolioProjects = [

    {
        id: 1,
        client: 'MyTestCart',
        tagline: 'Online Examination & Test Preparation',
        description: 'An advanced online examination platform offering practice tests, timed assessments, and detailed analytics for competitive exam preparation across multiple subjects and categories.',
        industry: 'EdTech',
        image: '/images/portfolio-mytestcart.png',
        url: 'https://www.mytestcart.com/',
        iconName: 'HiOutlineCodeBracket',
        gradient: 'linear-gradient(135deg, var(--primary-light), var(--accent))',
        results: ['10,000+ Tests', 'Real-time Analytics', 'Timed Assessments', 'Multi-Subject'],
    },
    {
        id: 2,
        client: 'Amerglobs – School Management Platform',
        tagline: 'Modern Educational Institution Website',
        description: 'Dramsve Software Solutions developed a comprehensive school management platform for Amerglobs School, California, USA, to simplify academic administration and enhance the overall learning experience. The platform integrates student management, attendance tracking, academic activities, and communication between teachers, students, parents, and administrators into a centralized digital solution, helping streamline school operations and improve efficiency.',
        industry: 'Education',
        image: '/images/Amerglobs-portfolio.png',
        url: 'https://learn.amerglobs.org/',
        iconName: 'HiOutlineDevicePhoneMobile',
        gradient: 'linear-gradient(135deg, var(--accent-dark), var(--primary))',
        results: ['Online Admissions', 'School Management', 'Attendance Tracking', 'Parent-Teacher Communication'],
    },

    /* Temporarily removed from the site — restore by uncommenting:
    {
        id: 3,
        client: 'Future Doctor Education',
        tagline: 'Medical Entrance Exam Preparation Platform',
        description: 'A comprehensive online education platform designed for medical aspirants. Features course listings, study materials, mock tests, and student dashboards to help students prepare for competitive medical entrance exams.',
        industry: 'EdTech',
        tech: ['React', 'Node.js', 'MongoDB', 'AWS'],
        image: '/images/portfolio-futuredoctor.png',
        url: 'https://futuredoctoreducation.com/',
        iconName: 'HiOutlineAcademicCap',
        gradient: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
        results: ['5,000+ Students', 'Mock Test Engine', 'Live Classes', 'Mobile Friendly'],
    },
    */
];

export const iconMap = {
    HiOutlineAcademicCap: HiOutlineAcademicCap,
    HiOutlineGlobeAlt: HiOutlineGlobeAlt,
    HiOutlineCodeBracket: HiOutlineCodeBracket,
    HiOutlineDevicePhoneMobile: HiOutlineDevicePhoneMobile,
};

export function getProjectIcon(iconName) {
    const Icon = iconMap[iconName];
    return Icon ? <Icon /> : null;
}

export default portfolioProjects;
