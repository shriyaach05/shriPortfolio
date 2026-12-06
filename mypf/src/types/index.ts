export interface HeroProps {
  name: string;
  role: string;
  tagline: string;
}

export interface AboutData {
  heading: string;
  paragraphs: string[];
  highlights: { label: string; value: string }[];
}