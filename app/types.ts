export interface ExperienceItem {
  name: string;
  startDate: string;
  endDate?: string;
  position: string;
  location: string;
}

export interface EducationItem {
  name: string;
  graduation: string;
  programme: string;
}

export interface ProjectItem {
  name: string;
  url: string;
  description: string;
}
