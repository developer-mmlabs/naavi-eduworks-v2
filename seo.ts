export const origin = 'https://developer-mmlabs.github.io/naavi-eduworks-v2'
export const brand = 'Naavi EduWorks'
export const pages: Record<string, [string, string]> = {
  '/': ['Education Consulting & Professional Development', 'Teacher training, professional development and end-to-end school consulting to create purposeful, future-ready learning environments.'],
  '/about/': ['About Us', 'Meet the educators and school builders behind Naavi EduWorks and discover what we stand for.'],
  '/services/': ['Our Services', 'Explore professional development, school consulting, school setup and design, curriculum and learning design, and leadership development.'],
  '/workshops/': ['Workshops and Resources', 'Explore upcoming workshops for educators, school-based training and leadership programmes in Bengaluru.'],
}
export function metadata(path: string) {
  const [label, description] = pages[path]
  const title = label.includes(brand) ? label : label + ' | ' + brand
  return { title, description, url: origin + path }
}
