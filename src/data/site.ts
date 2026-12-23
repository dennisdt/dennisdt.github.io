export const url = 'https://www.dennisdt.com';
export const vantasoft = 'https://www.vantasoft.com';
export const telvana = 'https://telvana.com';
export const linkedin = 'https://www.linkedin.com/in/dennisdt';
export const github = 'https://github.com/dennisdt';

export const person = {
  '@type': 'Person',
  '@id': `${url}/#dennis`,
  name: 'Dennis Tran',
  url: `${url}/`,
  image: `${url}/dennis-tran.jpg`,
  jobTitle: 'Co-founder and CTO',
  description: 'Dennis Tran builds AI agents. Co-founder and CTO of VantaSoft and founder of Telvana.',
  worksFor: [
    { '@type': 'Organization', name: 'VantaSoft', url: `${vantasoft}/` },
    { '@type': 'Organization', name: 'Telvana', url: `${telvana}/`, award: 'Twilio AI Startup Searchlight 2026' },
  ],
  workLocation: { '@type': 'Place', name: 'Irvine, California' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Southern California', url: 'https://www.usc.edu/' },
  knowsLanguage: ['en', 'vi'],
  knowsAbout: ['AI agents', 'Voice AI', 'Machine learning', 'Software architecture', 'Fractional CTO advisory', 'Fluid dynamics'],
  sameAs: [linkedin, github],
};
