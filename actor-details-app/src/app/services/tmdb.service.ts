import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';


export interface TMDBPerson {
  id: number;
  name: string;
  profile_path: string;
  known_for_department: string;
  biography: string;
  birthday: string;
  place_of_birth: string;
  known_for: any[];
}

@Injectable({
  providedIn: 'root'
})
export class TmdbService {
  private apiKey = environment.tmdbApiKey;
  private baseUrl = 'https://api.themoviedb.org/3';
  private imageBaseUrl = 'https://image.tmdb.org/t/p/w500';

  constructor(private http: HttpClient) { }
}
