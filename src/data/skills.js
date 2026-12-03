import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiVuedotjs,
  SiTailwindcss,
  SiPhp,
  SiLaravel,
  SiOpenjdk,
  SiSpringboot,
  SiStrapi,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiPostman,
  SiTrello,
} from 'react-icons/si'
import { Code2 } from 'lucide-react'

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    accent: 'from-primary to-fuchsia-400',
    skills: [
      { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS', icon: SiCss, color: '#1572B6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Vue', icon: SiVuedotjs, color: '#42B883' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    accent: 'from-secondary to-emerald-400',
    skills: [
      { name: 'PHP', icon: SiPhp, color: '#777BB4' },
      { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
      { name: 'Java', icon: SiOpenjdk, color: '#F89820' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
      { name: 'Strapi', icon: SiStrapi, color: '#4945FF' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    accent: 'from-amber-400 to-orange-500',
    skills: [
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    accent: 'from-sky-400 to-indigo-500',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#E5E7EB' },
      { name: 'VS Code', icon: Code2, color: '#007ACC' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'Trello', icon: SiTrello, color: '#0052CC' },
    ],
  },
]