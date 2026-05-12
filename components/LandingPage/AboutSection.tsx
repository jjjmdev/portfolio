interface TechStackProps {
  name: string
  icon: {
    link: string
    height: number
    width: number
  }
  color: string
}

export function AboutSection() {
  return <section id='about'>This is the About section</section>
}
