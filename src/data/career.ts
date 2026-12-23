// Months are counted as year + (month - 1) / 12. Dates come from LinkedIn.
export type Field = 'Engineering' | 'Data science' | 'Teaching' | 'Founding';
export interface Role { title: string; org: string; field: Field; from: number; to?: number; dates: string; href?: string; note: string }

const at = (year: number, month: number) => year + (month - 1) / 12;

export const roles: Role[] = [
  { title: 'Founder', org: 'Telvana', href: 'https://telvana.com/', field: 'Founding', from: at(2024, 7), dates: 'July 2024 to now', note: 'AI agents that answer calls, texts and chats for contact centers.' },
  { title: 'Co-founder and CTO', org: 'VantaSoft', href: 'https://www.vantasoft.com/', field: 'Founding', from: at(2021, 11), dates: 'November 2021 to now', note: 'AI agents, fractional CTO advisory and custom software.' },
  { title: 'Engineering instructor', org: 'Thinkful', field: 'Teaching', from: at(2021, 3), to: at(2022, 12), dates: 'March 2021 to November 2022', note: 'Taught the full-time software engineering program.' },
  { title: 'Data science instructor and mentor', org: 'Thinkful', field: 'Teaching', from: at(2019, 1), to: at(2021, 4), dates: 'January 2019 to March 2021', note: 'Mentored students one to one, answered technical questions, then taught the full-time specializations.' },
  { title: 'Data science manager', org: 'Method Data Science', field: 'Data science', from: at(2018, 5), to: at(2019, 10), dates: 'May 2018 to September 2019', note: 'Managed team leads on client projects in banking, healthcare, insurance and IoT.' },
  { title: 'Senior tutor', org: 'Trilogy Education', field: 'Teaching', from: at(2018, 2), to: at(2020, 4), dates: 'February 2018 to March 2020', note: 'Helped data boot camp students keep up and stay in.' },
  { title: 'Teaching assistant', org: 'UC Irvine', field: 'Teaching', from: at(2017, 9), to: at(2020, 4), dates: 'September 2017 to March 2020', note: 'Python, SQL, JavaScript visualization, R, Tableau and machine learning.' },
  { title: 'Data scientist', org: 'Orange County Data Science', field: 'Data science', from: at(2017, 5), to: at(2018, 6), dates: 'May 2017 to May 2018', note: 'Built a prototype model that flagged fraud in user account data.' },
  { title: 'Product analyst', org: 'Doctor’s Best', field: 'Data science', from: at(2017, 4), to: at(2017, 8), dates: 'April to July 2017', note: 'Forecast sales and helped the sales team decide what to promote.' },
  { title: 'Undergraduate research assistant', org: 'USC Viterbi School of Engineering', field: 'Engineering', from: at(2015, 5), to: at(2016, 6), dates: 'May 2015 to May 2016', note: 'Measured flow over porous surfaces in a water channel, and built the dye and UV rig that made it visible.' },
  { title: 'Manufacturing engineer intern', org: 'Calnetix Technologies', field: 'Engineering', from: at(2013, 5), to: at(2013, 9), dates: 'May to August 2013', note: 'Remodeled stator tooling in SolidWorks and designed a table for winding the copper coils.' },
];
