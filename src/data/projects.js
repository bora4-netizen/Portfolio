import portfolioImg from '../assets/images/project-portfolio.svg'
import lumiereImg from '../assets/images/project-lumiere.svg'
import busImg from '../assets/images/project-bus.svg'
import lockerImg from '../assets/images/project-locker.svg'
import cherryImg from '../assets/images/project-cherry.svg'

import gallerywalkImg from '../assets/images/project-gallerywalk.svg'
import hanseiImg from '../assets/images/project-hansei.svg'
import peoplecoreImg from '../assets/images/project-peoplecore.svg'
import shopaseImg from '../assets/images/project-shopase.svg'
import craftbeerImg from '../assets/images/project-craftbeer.svg'
import dolistImg from '../assets/images/project-dolist.svg'
import jinlongImg from '../assets/images/project-jinlong.svg'
import sneatImg from '../assets/images/project-sneat.svg'
import toothsyImg from '../assets/images/project-toothsy.svg'
import springapiImg from '../assets/images/project-springapi.svg'
import strapicmsImg from '../assets/images/project-strapicms.svg'
import weatherappImg from '../assets/images/project-weatherapp.svg'
import jubhaImg from '../assets/images/project-jubha.svg'
import myungmartImg from '../assets/images/project-myungmart.svg'

export const projectFilters = ['All Projects', 'Frontend', 'Backend', 'Full Stack']

export const projects = [
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    category: 'Full Stack',
    year: '2024',
    description:
      'A premium, animated developer portfolio built with React, Tailwind CSS, and Framer Motion — glassmorphism UI, scroll reveals, and a fully responsive layout.',
    image: portfolioImg,
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: true,
  },
  {
    id: 'lumiere',
    title: 'Lumiere Beauty E-commerce',
    category: 'Full Stack',
    year: '2023',
    description:
      'A complete beauty e-commerce platform with product catalog, cart, checkout, and an admin dashboard for orders and inventory.',
    image: lumiereImg,
    tech: ['Laravel', 'MySQL', 'Tailwind CSS'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: true,
  },
  {
    id: 'bus',
    title: 'SwiftRide Bus Booking',
    category: 'Full Stack',
    year: '2023',
    description:
      'SwiftRide Mobility AG — a bus reservation platform with route search, seat selection, real-time availability, and online payments. React frontend with a Spring Boot backend.',
    image: busImg,
    tech: ['React', 'Spring Boot', 'PostgreSQL'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'locker',
    title: 'Smart Locker System',
    category: 'Backend',
    year: '2022',
    description:
      'An IoT-enabled smart locker backend managing secure access, real-time status, and automated package delivery workflows.',
    image: lockerImg,
    tech: ['Laravel', 'PHP', 'MySQL'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'cherry',
    title: 'Cherry Cheeks Cosmetic Shop',
    category: 'Frontend',
    year: '2022',
    description:
      'A polished cosmetic storefront with a refined visual identity, responsive product pages, and smooth micro-interactions.',
    image: cherryImg,
    tech: ['React', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'hansei',
    title: 'HanSei Electronics',
    category: 'Full Stack',
    year: '2024',
    description:
      'An electronics retail platform with a Nuxt storefront, employee management module, and a Laravel backend powering catalog, orders, and staff workflows.',
    image: hanseiImg,
    tech: ['Nuxt', 'Vue', 'Tailwind CSS', 'Laravel'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: true,
  },
  {
    id: 'shopase',
    title: 'ShopEase Online Shopping',
    category: 'Full Stack',
    year: '2024',
    description:
      'A responsive e-commerce app with a customer storefront and a protected admin area for managing products, users, and orders. React + Vite frontend with an Express JSON API.',
    image: shopaseImg,
    tech: ['React', 'Vite', 'Express'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: true,
  },
  {
    id: 'toothsy',
    title: 'Toothsy Dental Clinic',
    category: 'Full Stack',
    year: '2024',
    description:
      'A dental clinic platform with a Nuxt patient-facing site and a Laravel backend handling appointments, patients, and clinic administration.',
    image: toothsyImg,
    tech: ['Nuxt', 'Vue', 'Laravel', 'MySQL'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'peoplecore',
    title: 'PeopleCore Solutions',
    category: 'Full Stack',
    year: '2023',
    description:
      'A people/HR management solution pairing a Nuxt frontend with a Strapi headless CMS backend for content, roles, and employee data.',
    image: peoplecoreImg,
    tech: ['Nuxt', 'Vue', 'Strapi'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'jinlong',
    title: 'Jinlong Rental Home',
    category: 'Full Stack',
    year: '2023',
    description:
      'A property rental platform built with Laravel and Tailwind CSS, covering listings, bookings, and an admin dashboard for property managers.',
    image: jinlongImg,
    tech: ['Laravel', 'Tailwind CSS', 'MySQL'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'dolist',
    title: 'Do-List Manager',
    category: 'Full Stack',
    year: '2023',
    description:
      'A task and to-do management application with a clean Laravel + Tailwind interface for organizing projects, tasks, and priorities.',
    image: dolistImg,
    tech: ['Laravel', 'Tailwind CSS', 'MySQL'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'sneat',
    title: 'Sneat Phone System',
    category: 'Full Stack',
    year: '2023',
    description:
      'A device/phone management system built on Laravel, handling inventory, assignments, and status tracking with an administrative dashboard.',
    image: sneatImg,
    tech: ['Laravel', 'PHP', 'MySQL'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'craftbeer',
    title: 'Cambodian Craft Beer Crown',
    category: 'Frontend',
    year: '2023',
    description:
      'A brand website for a Cambodian craft beer label, built with Nuxt and Tailwind CSS with rich visuals and smooth page transitions.',
    image: craftbeerImg,
    tech: ['Nuxt', 'Vue', 'Tailwind CSS'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'gallerywalk',
    title: 'Gallery Walk',
    category: 'Frontend',
    year: '2022',
    description:
      'An interactive virtual art gallery — visitors walk through themed rooms and step inside frames via a lightbox. Built with vanilla HTML, CSS, and JavaScript.',
    image: gallerywalkImg,
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'weatherapp',
    title: 'Weather App',
    category: 'Frontend',
    year: '2022',
    description:
      'A responsive weather dashboard built with Vue 3 and Vite, featuring location search and clean, glanceable forecast cards.',
    image: weatherappImg,
    tech: ['Vue', 'Vite', 'Tailwind CSS'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'springapi',
    title: 'Spring Boot REST API',
    category: 'Backend',
    year: '2023',
    description:
      'A RESTful backend service built with Java and Spring Boot, providing structured endpoints, validation, and data persistence for client apps.',
    image: springapiImg,
    tech: ['Java', 'Spring Boot', 'MySQL'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'strapicms',
    title: 'Strapi CMS Backend',
    category: 'Backend',
    year: '2023',
    description:
      'A headless content management backend powered by Strapi, exposing flexible content types and a REST API for frontends to consume.',
    image: strapicmsImg,
    tech: ['Strapi', 'Node.js', 'REST API'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'jubha',
    title: 'Jubha Hospital',
    category: 'Full Stack',
    year: '2022',
    description:
      'A hospital website and content platform built on WordPress, covering departments, services, and information architecture for patients.',
    image: jubhaImg,
    tech: ['WordPress', 'PHP', 'MySQL'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
  {
    id: 'myungmart',
    title: 'Myung Mart',
    category: 'Full Stack',
    year: '2022',
    description:
      'An online mart and storefront built on WordPress with a custom catalog and shopping flow for a retail business.',
    image: myungmartImg,
    tech: ['WordPress', 'PHP', 'MySQL'],
    github: 'https://github.com/borachork',
    demo: '#',
    featured: false,
  },
]