import {defineQuery} from 'next-sanity'

export const PROFILE_QUERY = defineQuery(`
  *[_type == "profile" && _id == "profile"][0]{
    greeting,
    name,
    headline,
    email,
    "resumeUrl": resume.asset->url,
    contactTitle,
    contactDescription,
    contactButtonText
  }
`)

export const EXPERIENCES_QUERY = defineQuery(`
  *[_type == "experience"] | order(coalesce(order, 9999) asc, _createdAt desc){
    _id,
    company,
    position,
    period
  }
`)

export const SKILLS_QUERY = defineQuery(`
  *[_type == "skill"] | order(coalesce(order, 9999) asc, _createdAt asc){
    _id,
    category,
    items
  }
`)

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project"] | order(coalesce(order, 9999) asc, _createdAt asc){
    _id,
    title,
    description,
    image {
      asset,
      alt
    },
    detailsUrl
  }
`)
