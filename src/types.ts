export interface Track {
  title: string;
  youtubeId: string;
  description?: string;
  tech?: string;
  category?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  gridSpan: string; // Tailwind column span class (e.g., "md:col-span-7")
  aspectRatio: string; // Tailwind aspect class (e.g., "aspect-video")
  description?: string; // Custom description for display
  tech?: string; // Custom tech details for display
  link?: string; // Link to the external resource (GPT)
  youtubeId?: string; // Optional YouTube Video ID for immersive embedded player
  tracks?: Track[]; // Playlist of tracks for grouped projects
}

export interface JournalEntry {
  id: string;
  title: string;
  image: string;
  readTime: string;
  date: string;
  tag: string;
  link?: string;
}

export interface ExplorationItem {
  id: string;
  title: string;
  image: string;
  rotation: string; // inline style rotation or class
}

export interface StatItem {
  number: string;
  label: string;
}

export interface GitHubRepo {
  id: string;
  name: string;
  repoName: string;
  owner: string;
  description: string;
  gitUrl: string;
  repoUrl: string;
  tags: string[];
  stars?: number;
  forks?: number;
  language: string;
  languageColor?: string;
  status: string;
  version?: string;
  featured?: boolean;
}
