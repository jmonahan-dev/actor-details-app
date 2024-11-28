import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';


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

  getPopularActors(page: number = 1): Observable<any> {
    return this.http.get(`${this.baseUrl}/person/popular`, {
      params: {
        api_key: this.apiKey,
        page: page.toString()
      }
    }).pipe(
      map((response: any) => ({
        ...response,
        results: response.results.map((person: any) => ({
          ...person,
          profile_path: person.profile_path 
            ? `${this.imageBaseUrl}${person.profile_path}`
            : null
        }))
      }))
    );
  }

  getActorDetails(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/person/${id}`, {
      params: {
        api_key: this.apiKey,
        append_to_response: 'movie_credits,external_ids'
      }
    }).pipe(
      map((person: any) => ({
        ...person,
        profile_path: person.profile_path 
          ? `${this.imageBaseUrl}${person.profile_path}`
          : null
      }))
    );
  }

 
  searchActors(query: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/search/person`, {
      params: {
        api_key: this.apiKey,
        query: query
      }
    }).pipe(
      map((response: any) => ({
        ...response,
        results: response.results.map((person: any) => ({
          ...person,
          profile_path: person.profile_path 
            ? `${this.imageBaseUrl}${person.profile_path}`
            : null
        }))
      }))
    );
  }
}