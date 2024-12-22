[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/zv-2SUYh)
[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-2972f46106e565e64193e422d61a12cf1da4916b45550586e14ef0a7c637dd04.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=17242018)
# Project Name

**Title:** Actor Details App
**Name:** Josh Monahan
**Student ID:** G00409871

## Application Function

The Actor Details App is a mobile application designed for exploring actor details and their filmography using Ionic and Angular. The app allows users to:

- Search for actors by name or movies they have appeared in.
- View actor details, including their biography, movies, and awards.
- See AI-generated insights and actor rankings.
- Leave and view reviews for actors.
- Compare actor images through a photo comparison feature.

 Add a screenshot image of the application in use. 
 ![alt text](image.png)
 ![alt text](image-1.png)
 ![alt text](image-2.png)
 ![alt text](image-3.png)

## Link to a video of my app in use on my phone.

https://youtube.com/shorts/0lK8I0KPpNs?feature=share

## Running the Application

### Prerequisites

Ensure you have the following installed on your system:

- **Node.js** (version 16 or later)
- **npm** (Node Package Manager)
- **Capacitor CLI** (for Android/iOS builds)
- **Firebase CLI** (if not already installed, `npm install -g firebase-tools`)
- **Android Studio** (for Android builds, optional for testing locally)

### Instructions to Run

Follow these steps to set up and run the application:

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd actor-details-app

- npm install
- firebase login
- npm run start
- npx cap add android
- npx cap open android

In case of dependency conflicts during installation or if needed, you can use the --legacy-peer-deps flag. For example:

npm install --legacy-peer-deps
This ensures that the dependencies are installed, bypassing peer dependency conflicts.

## Minimum Project Requirments

## Confirmed Features

1. **Git Repository**  
   The entire project, including code and documentation, is contained in the provided Git repository.

2. **Working Ionic Angular App**  
   The application is functional and aligns with the described project scope.

3. **Angular Router**  
   Fully integrated for navigating between pages.

4. **Backend Service**  
   Firebase is implemented for actor data and review management.

5. **Capacitor Plugin**  
   Camera plugin is integrated for potential photo comparison or image capturing features.

6. **Unique App**  
   This app is not based on any previously developed project and is original.

7. **Compiling Code**  
   The application compiles successfully without errors.

8. **Consistent Code Format**  
   Code is formatted consistently following standard practices.

9. **Comments**  
   Each class, method, and variable is appropriately commented.

10. **Regular Commits**  
    Commit history reflects regular updates with meaningful messages.

11. **Error-Free Documentation**  
    Free of spelling and grammar mistakes.


## Project Requirments above and beyond

1. **AI-Generated Insights**  
   Uses generative AI to display unique professional insights about actors.

2. **Actor Comparison Feature**  
   Allows users to compare actor images and attributes side-by-side.

3. **Advanced Search Filters**  
   Enables searching by genres, awards, and sorting by various attributes (e.g., number of movies).

4. **Offline Capability**  
   Integrated Service Worker for offline use with a custom fallback page.

5. **Mobile App Deployment**  
   Prepared for deployment on Android with Capacitor integration.

6. **FAB for Actor Info Sharing**
    The app includes a Floating Action Button (FAB) on actor detail pages, allowing users to share actor information quickly.
   
7. **Cypress End-to-End Testing**
    The app includes Cypress-based E2E tests to verify functionality. Key tests:
     - Verifying home page load.
     - Testing dark mode toggle.
     - Searching for actors.
     - Navigating to the TMDB search page.

8. **Enhanced UI with Animations**
   Implemented hover effects and transitions for ion-item and ion-card elements, providing a more interactive and visually appealing user experience.

## Application Architecture

The Actor Details App is built using a modular and scalable Angular structure. Each feature is encapsulated in its own page, component, or service for maintainability and reusability.

### Pages
- **Home**: Main interface with search and filter options.
- **Actor Details**: Displays detailed actor information including biography, movies, awards, and reviews.
- **Actor Search**: Advanced actor search with filters for genres, awards, etc.
- **TMDB Actor Details**: Fetches detailed actor data from the TMDB API.

### Components
- **Actor Info**: Shows actor details (name, biography, etc.).
- **Actor Movies**: Displays actor’s filmography.
- **Actor Reviews**: Manages user reviews and ratings.
- **Actor AI Insights**: Provides generative AI insights.
- **Actor Photo Comparison**: Allows side-by-side photo comparisons.
- **Actor Social**: Displays actor social media links.
- **Actor Awards**: Displays actor awards.

### Services
- **Actor Service**:
      - Manages the retrieval, caching, and searching of actor data.
      - Retrieves actors from Firebase and falls back to locally cached or mock data when offline.
      - Provides functionality to search actors based on user queries.
- **Firebase Service**: Handles CRUD operations for actor data and reviews.
- **AI Recommendation Service**: Provides actor recommendations and insights.
- **Ratings Service**: Manages user reviews and calculates average ratings.
- **TMDB Service**: Integrates with TMDB API for additional actor data.
- **Camera Service**: Utilizes Capacitor’s Camera plugin for capturing images.
- **Error Handler Service**: Manages application-wide error handling and displays user-friendly messages.
- **Gemini Service**: Integrates with Google's generative AI API to fetch professional actor insights.
- **Network Service**: Monitors the device's network status and handles online/offline scenarios.
- **Storage Service**: Manages local data caching for offline use and preferences storage.
- **Theme Service**: Handles application theme toggling between light and dark modes.

### Data Storage
- **Firebase Firestore**: Stores actor details, ratings, and reviews.
- **TMDB API**: Fetches up-to-date actor and movie data.
- **Local Storage**: Caches data for offline access.
- **Service Worker Cache**: Ensures offline availability for critical assets.

Add a screenshot of the application architecture.
![alt text](image-4.png)
![alt text](image-5.png)

## Roadblocks and Unfinished Functionality

Discuss the issues you faced with creating your application. Provide possible solutions to these issues. What would you have done differently if you had to do this again? What did you not get finished?


### Challenges Faced

1. **Dependency Conflicts**  
   Resolved issues with Angular dependencies while adding Capacitor plugins.

2. **Testing Environment**
   Setting up Cypress tests for a real-time, dynamic application was time-consuming and required multiple retries.

### Unfinished Features
  
- Full unit and integration test coverage for all components and services.


### What Could Be Improved
  
- Enhance documentation with more visuals and architecture diagrams.
- Prioritize writing unit tests, integration tests, and end-to-end tests to ensure app reliability.

## Resources

* [YouTube](https://www.youtube.com/watch?v=Y0vH5Cm3HAk) - YouTube Tutorial I found helpful
