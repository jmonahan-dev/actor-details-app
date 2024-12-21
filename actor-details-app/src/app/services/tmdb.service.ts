// This service handles all interactions with The Movie Database (TMDB) API
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FirebaseService } from './firebase.service';
import { firstValueFrom } from 'rxjs';
import { TMDBSearchResponse, TMDBPerson, TMDBPersonDetails, TMDBCredit, GenreMap } from '../models/tmdb';

@Injectable({
  providedIn: 'root'
})
export class TmdbService {
  // TMDB API credentials and base URL
  private apiKey = '6d74063167c0542efea172540371043c';
  private baseUrl = 'https://api.themoviedb.org/3';

  // Map of genre IDs to their human-readable names
  private genreMap: GenreMap = {
    28: 'Action',
    12: 'Adventure',
    16: 'Animation',
    35: 'Comedy',
    80: 'Crime',
    99: 'Documentary',
    18: 'Drama',
    10751: 'Family',
    14: 'Fantasy',
    36: 'History',
    27: 'Horror',
    10402: 'Music',
    9648: 'Mystery',
    10749: 'Romance',
    878: 'Science Fiction',
    10770: 'TV Movie',
    53: 'Thriller',
    10752: 'War',
    37: 'Western'
  };

  constructor(
    private http: HttpClient,
    private firebaseService: FirebaseService
  ) {}

  // Search for actors using TMDB API
  async searchActors(query: string): Promise<TMDBPerson[]> {
    const url = `${this.baseUrl}/search/person`;
    const response = await firstValueFrom(
      this.http.get<TMDBSearchResponse>(url, {
        params: {
          api_key: this.apiKey,
          query,
          include_adult: false
        }
      })
    );
    return response.results;
  }

  // Import an actor's details from TMDB into our database
  async importActorToDatabase(actorId: number) {
    const url = `${this.baseUrl}/person/${actorId}`;
    const actorDetails = await firstValueFrom(
      this.http.get<TMDBPersonDetails>(url, {
        params: {
          api_key: this.apiKey,
          append_to_response: 'combined_credits'
        }
      })
    );

    const actor = {
      id: actorDetails.id.toString(),
      name: actorDetails.name,
      biography: actorDetails.biography || '',
      birthDate: actorDetails.birthday || '',
      imageUrl: actorDetails.profile_path 
        ? `https://image.tmdb.org/t/p/w500${actorDetails.profile_path}`
        : 'assets/placeholder.png',
      genres: this.extractGenres(actorDetails.combined_credits),
      movies: this.transformMovies(actorDetails.combined_credits),
      awards: [], // TMDB doesn't provide awards info
      socialMedia: {
        instagram: actorDetails.instagram_id || '',
        twitter: actorDetails.twitter_id || '',
        facebook: actorDetails.facebook_id || ''
      }
    };

    await this.firebaseService.addActor(actor);
  }

  // Get detailed information about a specific actor
  async getActorDetails(id: string) {
    try {
      const response = await this.http
        .get(`${this.baseUrl}/person/${id}?api_key=${this.apiKey}`)
        .toPromise();
      return response;
    } catch (error) {
      console.error('Error fetching actor details:', error);
      throw error;
    }
  }

  // Helper method to extract unique genres from an actor's movie credits
  private extractGenres(credits: { cast: TMDBCredit[] }): string[] {
    const genres = new Set<string>();
    credits.cast?.forEach((credit: TMDBCredit) => {
      if (credit.genre_ids?.length) {
        credit.genre_ids.forEach(genreId => {
          const genreName = this.genreMap[genreId];
          if (genreName) {
            genres.add(genreName);
          }
        });
      }
    });
    return Array.from(genres);
  }

  // Transform TMDB movie credits into our app's format
  private transformMovies(credits: { cast: TMDBCredit[] }) {
    return credits.cast?.map((movie: TMDBCredit) => ({
      id: movie.id.toString(),
      title: movie.title || movie.name || 'Unknown Title',
      year: this.extractYear(movie.release_date || movie.first_air_date),
      role: movie.character || 'Unknown Role',
      genre: movie.genre_ids?.length 
        ? this.genreMap[movie.genre_ids[0]] || 'Other'
        : 'Other'
    })) || [];
  }

  // Helper method to extract year from a date string
  private extractYear(dateString: string | undefined): number {
    if (!dateString) return 0;
    const date = new Date(dateString);
    return date.getFullYear() || 0;
  }
}