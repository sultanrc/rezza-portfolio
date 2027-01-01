import {experiences as fallbackExperiences} from '@/app/data/experience'
import {projects as fallbackProjects} from '@/app/data/projects'
import {skills as fallbackSkills} from '@/app/data/skills'

import {client} from './client'
import {urlFor} from './image'
import {
  EXPERIENCES_QUERY,
  PROFILE_QUERY,
  PROJECTS_QUERY,
  SKILLS_QUERY,
} from './queries'

export interface ProfileData {
  greeting: string
  name: string
  headline: string
  email: string
  resumeUrl?: string | null
  contactTitle: string
  contactDescription: string
  contactButtonText: string
}

export interface ExperienceItem {
  id: string
  company: string
  position: string
  period: string
}

export interface SkillGroup {
  id: string
  category: string
  items: string[]
}

export interface ProjectItem {
  id: string
  title: string
  description: string
  image: string
  imageAlt?: string
  detailsUrl?: string
}

export interface PortfolioData {
  profile: ProfileData
  experiences: ExperienceItem[]
  skills: SkillGroup[]
  projects: ProjectItem[]
}

export const defaultProfile: ProfileData = {
  greeting: 'Hello',
  name: 'Rezza',
  headline:
    'Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi.',
  email: 'rezzahanafiah@gmail.com',
  resumeUrl: null,
  contactTitle: 'Your Next Project Starts with a Conversation',
  contactDescription:
    'Looking for someone with hands-on engineering experience and a commitment to quality? Let’s connect and explore what we can accomplish together. Feel free to click the button below to get in touch with me via email.',
  contactButtonText: 'Get in Touch',
}

const defaultExperiences: ExperienceItem[] = fallbackExperiences.map(
  (exp, index) => ({
    id: `fallback-exp-${index}`,
    company: exp.company,
    position: exp.position,
    period: exp.period,
  }),
)

const defaultSkills: SkillGroup[] = fallbackSkills.map((skill, index) => ({
  id: `fallback-skill-${index}`,
  category: skill.category,
  items: skill.items,
}))

const defaultProjects: ProjectItem[] = fallbackProjects.map((project) => ({
  id: String(project.id),
  title: project.title,
  description: project.description,
  image: project.image,
  imageAlt: project.title,
  detailsUrl: '#',
}))

const FETCH_OPTIONS = {
  next: {revalidate: 60},
} as const

interface SanityProfileResult {
  greeting?: string | null
  name?: string | null
  headline?: string | null
  email?: string | null
  resumeUrl?: string | null
  contactTitle?: string | null
  contactDescription?: string | null
  contactButtonText?: string | null
}

interface SanityExperienceResult {
  _id: string
  company?: string | null
  position?: string | null
  period?: string | null
}

interface SanitySkillResult {
  _id: string
  category?: string | null
  items?: Array<string | null> | null
}

interface SanityProjectResult {
  _id: string
  title?: string | null
  description?: string | null
  image?: {
    asset?: {_ref?: string; _type?: string} | null
    alt?: string | null
  } | null
  detailsUrl?: string | null
}

export async function getPortfolioData(): Promise<PortfolioData> {
  try {
    const [sanityProfile, sanityExperiences, sanitySkills, sanityProjects] =
      await Promise.all([
        client.fetch<SanityProfileResult | null>(PROFILE_QUERY, {}, FETCH_OPTIONS),
        client.fetch<SanityExperienceResult[]>(
          EXPERIENCES_QUERY,
          {},
          FETCH_OPTIONS,
        ),
        client.fetch<SanitySkillResult[]>(SKILLS_QUERY, {}, FETCH_OPTIONS),
        client.fetch<SanityProjectResult[]>(PROJECTS_QUERY, {}, FETCH_OPTIONS),
      ])

    const profile: ProfileData = {
      greeting: sanityProfile?.greeting || defaultProfile.greeting,
      name: sanityProfile?.name || defaultProfile.name,
      headline: sanityProfile?.headline || defaultProfile.headline,
      email: sanityProfile?.email || defaultProfile.email,
      resumeUrl: sanityProfile?.resumeUrl ?? defaultProfile.resumeUrl,
      contactTitle: sanityProfile?.contactTitle || defaultProfile.contactTitle,
      contactDescription:
        sanityProfile?.contactDescription || defaultProfile.contactDescription,
      contactButtonText:
        sanityProfile?.contactButtonText || defaultProfile.contactButtonText,
    }

    const experiences: ExperienceItem[] =
      Array.isArray(sanityExperiences) && sanityExperiences.length > 0
        ? sanityExperiences
            .filter((exp) => exp.company && exp.position && exp.period)
            .map((exp) => ({
              id: exp._id,
              company: exp.company!,
              position: exp.position!,
              period: exp.period!,
            }))
        : defaultExperiences

    const skills: SkillGroup[] =
      Array.isArray(sanitySkills) && sanitySkills.length > 0
        ? sanitySkills
            .filter(
              (skill) =>
                skill.category &&
                Array.isArray(skill.items) &&
                skill.items.length > 0,
            )
            .map((skill) => ({
              id: skill._id,
              category: skill.category!,
              items: skill.items!.filter(
                (item): item is string => typeof item === 'string' && item.length > 0,
              ),
            }))
        : defaultSkills

    const projects: ProjectItem[] =
      Array.isArray(sanityProjects) && sanityProjects.length > 0
        ? sanityProjects
            .filter((project) => project.title && project.description)
            .map((project, index) => {
              const fallbackImage =
                defaultProjects[index % defaultProjects.length]?.image ??
                '/images/projects/tank-12.jpg'
              const imageUrl = project.image?.asset
                ? urlFor(project.image).width(1200).auto('format').url()
                : fallbackImage

              return {
                id: project._id,
                title: project.title!,
                description: project.description!,
                image: imageUrl,
                imageAlt: project.image?.alt || project.title!,
                detailsUrl: project.detailsUrl || '#',
              }
            })
        : defaultProjects

    return {
      profile,
      experiences: experiences.length > 0 ? experiences : defaultExperiences,
      skills: skills.length > 0 ? skills : defaultSkills,
      projects: projects.length > 0 ? projects : defaultProjects,
    }
  } catch (error) {
    console.error('Failed to fetch Sanity portfolio data, using fallback:', error)
    return {
      profile: defaultProfile,
      experiences: defaultExperiences,
      skills: defaultSkills,
      projects: defaultProjects,
    }
  }
}
