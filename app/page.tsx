import {getPortfolioData} from '@/sanity/lib/data'

import Background from './components/Background'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'

export default async function Home() {
  const {profile, skills, experiences, projects} = await getPortfolioData()

  return (
    <main>
      <Hero
        greeting={profile.greeting}
        name={profile.name}
        headline={profile.headline}
        email={profile.email}
      />
      <Background />
      <Skills skills={skills} />
      <Experience experiences={experiences} resumeUrl={profile.resumeUrl} />
      <Projects projects={projects} />
      <Contact
        title={profile.contactTitle}
        description={profile.contactDescription}
        buttonText={profile.contactButtonText}
        email={profile.email}
      />
      <Footer />
    </main>
  )
}
