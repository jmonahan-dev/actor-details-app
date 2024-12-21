// Service that handles all Firebase database operations for actors
import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, getDoc, doc, updateDoc, deleteDoc, query, where } from 'firebase/firestore';
import { environment } from '../../environments/environment';
import { Actor } from '../models/actor.interface';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  // Initialize Firebase app and get database instance
  private app = initializeApp(environment.firebaseConfig);
  private _db = getFirestore(this.app);

  // Getter for database instance
  public get db() {
    return this._db;
  }

  constructor() { }

  // Add a new actor to the Firebase collection
  async addActor(actor: Actor): Promise<string> {
    const docRef = await addDoc(collection(this.db, 'actors'), actor);
    return docRef.id;
  }

  // Retrieve all actors from the database
  async getActors(): Promise<Actor[]> {
    const querySnapshot = await getDocs(collection(this.db, 'actors'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Actor));
  }

  // Get a specific actor by their ID
  async getActorById(id: string): Promise<Actor | null> {
    const docRef = doc(this.db, 'actors', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } as Actor : null;
  }

  // Update an existing actor's information
  async updateActor(id: string, actor: Partial<Actor>): Promise<void> {
    const docRef = doc(this.db, 'actors', id);
    await updateDoc(docRef, actor);
  }

  // Remove an actor from the database
  async deleteActor(id: string): Promise<void> {
    await deleteDoc(doc(this.db, 'actors', id));
  }

  // Search for actors by name
  async searchActors(searchTerm: string): Promise<Actor[]> {
    const q = query(
      collection(this.db, 'actors'),
      where('name', '>=', searchTerm),
      where('name', '<=', searchTerm + '\uf8ff')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Actor));
  }

  // Initialize database with sample actor data
  async addInitialActors() {
    const actorsCollection = collection(this.db, 'actors');

    const initialActors = [
      {
        name: 'Tom Hanks',
        biography: 'American actor and filmmaker...',
        birthDate: '1956-07-09',
        imageUrl: 'assets/images/actors/TomHanks.jpg',
        genres: ['Drama', 'Comedy', 'War'],
        movies: [
          { id: '1', title: 'Forrest Gump', year: 1994, role: 'Forrest Gump' },
          { id: '2', title: 'Cast Away', year: 2000, role: 'Chuck Noland' }
        ],
        awards: [
          { name: 'Academy Award', year: 1994, category: 'Best Actor' }
        ],
        socialMedia: {
          twitter: 'https://x.com/tomhanks',
          instagram: 'https://www.instagram.com/tomhanks/?hl=en'
        }
      },
      {
        name: 'Tom Hardy',
        biography: 'British actor known for intense character portrayals',
        birthDate: '1977-09-15',
        imageUrl: 'assets/images/actors/TomHardy.jpg',
        genres: ['Action', 'Drama', 'Thriller'],
        movies: [
          { id: '3', title: 'Mad Max: Fury Road', year: 2015, role: 'Max Rockatansky' },
          { id: '4', title: 'The Dark Knight Rises', year: 2012, role: 'Bane' },
          { id: '5', title: 'Inception', year: 2010, role: 'Eames' },
          { id: '6', title: 'Warrior', year: 2011, role: 'Tommy Conlon' }
        ],
        awards: [
          { name: 'Academy Award Nomination', year: 2016, category: 'Best Supporting Actor' }
        ],
        socialMedia: {
          twitter: 'https://x.com/rtomhardy?lang=en',
          instagram: 'https://www.instagram.com/tomhardy/?hl=en'
        }
      },
      {
        name: 'Leonardo DiCaprio',
        biography: 'Academy Award-winning actor known for dramatic performances',
        birthDate: '1974-11-11',
        imageUrl: 'assets/images/actors/LeonardoDiCaprio.jpg',
        genres: ['Drama', 'Thriller', 'Action', 'Romance'],
        movies: [
          { id: '7', title: 'Titanic', year: 1997, role: 'Jack Dawson' },
          { id: '8', title: 'The Revenant', year: 2015, role: 'Hugh Glass' },
          { id: '9', title: 'Inception', year: 2010, role: 'Cobb' }
        ],
        awards: [
          { name: 'Academy Award', year: 2016, category: 'Best Actor' }
        ],
        socialMedia: {
          twitter: 'lehttps://x.com/leodicaprio?lang=enodicaprio',
          instagram: 'https://www.instagram.com/leonardodicaprio/?hl=en'
        }
      },
      {
        name: 'Morgan Freeman',
        biography: 'Iconic actor known for his distinctive voice and powerful presence',
        birthDate: '1937-06-01',
        imageUrl: 'assets/images/actors/MorganFreeman.jpg',
        genres: ['Drama', 'Crime', 'Action', 'Thriller'],
        movies: [
          { id: '10', title: 'The Shawshank Redemption', year: 1994, role: 'Red', genre: 'Drama' },
          { id: '11', title: 'Million Dollar Baby', year: 2004, role: 'Eddie Scrap-Iron Dupris', genre: 'Drama' }
        ],
        awards: [
          { name: 'Academy Award', year: 2005, category: 'Best Supporting Actor' }
        ],
        socialMedia: {
          twitter: 'https://x.com/morgan_freeman?lang=en',
          instagram: 'https://www.instagram.com/morganfreeman/?hl=en'
        }
      },
      {
        name: 'Jennifer Lawrence',
        biography: 'Versatile actress known for her authentic performances',
        birthDate: '1990-08-15',
        imageUrl: 'assets/images/actors/JenniferLawrence.jpg',
        genres: ['Drama', 'Action', 'Sci-Fi'],
        movies: [
          { id: '12', title: 'Silver Linings Playbook', year: 2012, role: 'Tiffany Maxwell', genre: 'Drama' },
          { id: '13', title: 'The Hunger Games', year: 2012, role: 'Katniss Everdeen', genre: 'Action' }
        ],
        awards: [
          { name: 'Academy Award', year: 2013, category: 'Best Actress' }
        ],
        socialMedia: {
          message: 'Jennifer Lawrence does not maintain any public social media accounts, preferring to maintain her privacy.'
        }
      },
      {
        name: 'Megan Fox',
        biography: 'American actress and model known for her breakthrough role in Transformers',
        birthDate: '1986-05-16',
        imageUrl: 'assets/images/actors/MeganFox.jpg',
        genres: ['Action', 'Horror', 'Comedy', 'Sci-Fi'],
        movies: [
          { id: '14', title: 'Transformers', year: 2007, role: 'Mikaela Banes' },
          { id: '15', title: "Jennifer's Body", year: 2009, role: 'Jennifer Check' },
          { id: '16', title: 'Teenage Mutant Ninja Turtles', year: 2014, role: 'April O\'Neil' }
        ],
        awards: [
          { name: 'Teen Choice Award', year: 2009, category: 'Choice Female Hottie' }
        ],
        socialMedia: {
          twitter: 'https://x.com/meganfox?lang=en',
          instagram: 'https://www.instagram.com/meganfox/'
        }
      },
      {
        name: 'Scarlett Johansson',
        biography: 'Versatile actress known for both indie and blockbuster films',
        birthDate: '1984-11-22',
        imageUrl: 'assets/images/actors/ScarlettJohansson.jpg',
        genres: ['Action', 'Drama', 'Sci-Fi', 'Romance'],
        movies: [
          { id: '17', title: 'Lost in Translation', year: 2003, role: 'Charlotte', genre: 'Drama' },
          { id: '18', title: 'Black Widow', year: 2021, role: 'Natasha Romanoff', genre: 'Action' },
          { id: '19', title: 'Marriage Story', year: 2019, role: 'Nicole Barber', genre: 'Drama' }
        ],
        awards: [
          { name: 'BAFTA', year: 2004, category: 'Best Actress' }
        ],
        socialMedia: {
          message: 'Scarlett Johansson is not active on social media platforms and has spoken about choosing to stay off social media to maintain privacy.'
        }
      },
      {
        name: 'Robert Downey Jr.',
        biography: 'Actor known for his role as Iron Man in the Marvel Cinematic Universe',
        birthDate: '1965-04-04',
        imageUrl: 'assets/images/actors/rdj.jpg',
        genres:  ['Action', 'Drama', 'Comedy', 'Sci-Fi'],
        movies: [
          { id: '20', title: 'Iron Man', year: 2008, role: 'Tony Stark', genre: 'Action' },
          { id: '21', title: 'Sherlock Holmes', year: 2009, role: 'Sherlock Holmes', genre: 'Action' },
          { id: '22', title: 'Tropic Thunder', year: 2008, role: 'Kirk Lazarus', genre: 'Comedy' }
        ],
        awards: [
          { name: 'Golden Globe', year: 2010, category: 'Best Actor' }
        ],
        socialMedia: {
          twitter: 'https://x.com/robertdowneyjr?lang=en',
          instagram: 'https://www.instagram.com/robertdowneyjr/?hl=en'
        }
      },
      {
        name: 'Margot Robbie',
        biography: 'Australian actress known for versatile roles',
        birthDate: '1990-07-02',
        imageUrl: 'assets/images/actors/margot-robbie.jpg',
        genres: ['Drama', 'Comedy', 'Action', 'Crime'],
        movies: [
          { id: '23', title: 'The Wolf of Wall Street', year: 2013, role: 'Naomi Lapaglia', genre: 'Drama' },
          { id: '24', title: 'I, Tonya', year: 2017, role: 'Tonya Harding', genre: 'Drama' },
          { id: '25', title: 'Barbie', year: 2023, role: 'Barbie', genre: 'Comedy' }
        ],
        awards: [
          { name: 'Academy Award Nomination', year: 2018, category: 'Best Actress' }
        ],
        socialMedia: {
          message: 'Margot Robbie has chosen not to have public social media accounts, preferring to keep her personal life private.'
        }
      },
      {
        name: 'Denzel Washington',
        biography: 'Acclaimed actor and director known for powerful performances',
        birthDate: '1954-12-28',
        imageUrl: 'assets/images/actors/denzel-washington.jpg',
        genres:  ['Drama', 'Action', 'Crime', 'Thriller'],
        movies: [
          { id: '26', title: 'Training Day', year: 2001, role: 'Alonzo Harris', genre: 'Crime' },
          { id: '27', title: 'Malcolm X', year: 1992, role: 'Malcolm X', genre: 'Drama' },
          { id: '28', title: 'Fences', year: 2016, role: 'Troy Maxson', genre: 'Drama' }
        ],
        awards: [
          { name: 'Academy Award', year: 2002, category: 'Best Actor' }
        ],
        socialMedia: {
          twitter: 'https://x.com/officiaidenzei?lang=en',
        }
      },
      {
        name: 'Emma Stone',
        biography: 'Academy Award-winning actress known for versatile performances',
        birthDate: '1988-11-06',
        imageUrl: 'assets/images/actors/emma-stone.jpg',
        genres: ['Drama', 'Comedy', 'Musical', 'Romance'],
        movies: [
          { id: '29', title: 'La La Land', year: 2016, role: 'Mia Dolan', genre: 'Musical' },
          { id: '30', title: 'Easy A', year: 2010, role: 'Olive Penderghast', genre: 'Comedy' },
          { id: '31', title: 'The Help', year: 2011, role: 'Skeeter Phelan', genre: 'Drama' }
        ],
        awards: [
          { name: 'Academy Award', year: 2017, category: 'Best Actress' }
        ],
        socialMedia: {
          twitter: 'https://x.com/stoneemma_?lang=en',
        }
      },
      {
        name: 'Chris Hemsworth',
        biography: 'Australian actor known for playing Thor in the Marvel Cinematic Universe',
        birthDate: '1983-08-11',
        imageUrl: 'assets/images/actors/chris-hemsworth.jpg',
        genres:  ['Action', 'Drama', 'Adventure', 'Comedy'],
        movies: [
          { id: '32', title: 'Thor', year: 2011, role: 'Thor', genre: 'Action' },
          { id: '33', title: 'Extraction', year: 2020, role: 'Tyler Rake', genre: 'Action' },
          { id: '34', title: 'Rush', year: 2013, role: 'James Hunt', genre: 'Drama' }
        ],
        awards: [
          { name: 'People\'s Choice Award', year: 2013, category: 'Favorite Action Movie Star' }
        ],
        socialMedia: {
          twitter: 'https://x.com/chrishemsworth?lang=en',
          instagram: 'https://www.instagram.com/chrishemsworth/?hl=en'
        }
      }
    ];

    // Check if actors already exist
    const existingActors = await this.getActors();
    if (existingActors.length === 0) {
      for (const actor of initialActors) {
        try {
          await addDoc(actorsCollection, actor);
          console.log(`Added actor: ${actor.name}`);
        } catch (e) {
          console.error(`Error adding actor ${actor.name}:`, e);
        }
      }
      console.log('Initial actors added to database');
    } else {
      console.log('Database already contains actors');
    }
  }
}
