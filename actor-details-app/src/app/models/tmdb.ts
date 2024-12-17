// src/app/models/tmdb.interface.ts

export interface TMDBSearchResponse {
    results: TMDBPerson[];
    page: number;
    total_pages: number;
    total_results: number;
  }
  
  export interface TMDBPerson {
    id: number;
    name: string;
    profile_path: string | null;
    known_for_department: string;
  }
  
  export interface TMDBPersonDetails {
    id: number;
    name: string;
    biography: string;
    birthday: string;
    profile_path: string;
    instagram_id: string;
    twitter_id: string;
    facebook_id: string;
    combined_credits: {
      cast: TMDBCredit[];
    };
  }
  
  export interface TMDBCredit {
    id: number;
    title?: string;
    name?: string;
    release_date?: string;
    first_air_date?: string;
    character: string;
    genre_ids: number[];
  }
  
  export interface GenreMap {
    [key: number]: string;
  }