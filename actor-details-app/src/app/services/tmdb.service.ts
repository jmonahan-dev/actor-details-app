import { Injectable } from '@angular/core';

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

  constructor() { }
}
