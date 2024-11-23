export interface Actor {
    id: string;
    name: string;
    biography: string;
    birthDate: string;
    imageUrl: string;
    genres: string[];
    movies: Movie[];
    awards: Award[];
    socialMedia: SocialMedia;
  }
  
  export interface Movie {
    id: string;
    title: string;
    year: number;
    role: string;
    genre?: string;  // Made optional with '?'
  }
  
  export interface Award {
    name: string;
    year: number;
    category: string;
  }
  
  export interface SocialMedia {
    instagram?: string;
    twitter?: string;
    facebook?: string;
  }