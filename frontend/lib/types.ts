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
    gridSpan: string;
    aspectRatio: string;
    description?: string;
    tech?: string;
    link?: string;
    videoSrc?: string;
    youtubeId?: string;
    tracks?: Track[];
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
    rotation: string;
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
