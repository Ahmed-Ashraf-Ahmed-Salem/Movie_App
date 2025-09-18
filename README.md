MovieApp - Full Stack Movie Database Application

A comprehensive full-stack web application designed for browsing, searching, and managing movie information. The application integrates with the OMDB API to provide extensive movie data and offers administrators the ability to curate a personal movie database.

Features
User Features

Movie Search: Search for movies using the OMDB API with real-time results.

Movie Details: View detailed information about movies, including ratings, plot, and cast.

User Authentication: Secure login and registration system.

Responsive Design: Mobile-friendly interface built with Angular.

Movie Ratings: Rate and review movies in your personal collection.

Admin Features

Movie Management: Add and remove movies from the application database.

Database Curation: Build and maintain a curated collection of movies.

Admin Dashboard: Specialized interface for content management.

User Management: Administrator control over user accounts and permissions.

Technology Stack
Backend

Java 17+: Core programming language.

Spring Boot 3.1+: RESTful API development.

Spring Security: Authentication and authorization.

Spring Data JPA: Database operations and ORM.

MySQL 8+: Relational database management.

Maven: Dependency management and build automation.

Frontend

Angular 16+: Component-based framework.

TypeScript: Type-safe JavaScript development.

RxJS: Reactive programming library.

HTML5/CSS3: Modern web standards and responsive design.

Bootstrap: CSS framework for styling.

API Integration

OMDB API: External movie database integration.

RESTful Architecture: Standard API design principles.

CORS Configuration: Cross-origin resource sharing.

Prerequisites

Before running this application, ensure the following dependencies are installed:

Java JDK 17 or higher

Node.js 16.x or higher

Angular CLI 16.x or higher

MySQL 8.x or higher

Maven 3.6.x or higher

Git for version control.

Installation & Setup
1. Clone the Repository
git clone https://github.com/Ahmed-Ashraf-Ahmed-Salem/Movie_App.git

2. Backend Setup (Spring Boot)
Database Configuration

Create a MySQL database named movieapp.

Update the database configuration in src/main/resources/application.properties:
spring.datasource.url=jdbc:mysql://localhost:3306/movieapp
spring.datasource.username=root
spring.datasource.password=
spring.jpa.hibernate.ddl-auto=update

OMDB API Configuration
Obtain a free API key from the OMDB API.
Add the API key to application.properties:
omdb.api.key=your_omdb_api_key
omdb.api.url=http://www.omdbapi.com/

Build and Run the Backend
mvn clean install
mvn spring-boot:run

The backend server will start at http://localhost:8080.

3. Frontend Setup (Angular)
Install Dependencies
npm install

Configure API Base URL

Update the environment file src/environments/environment.ts:
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};


Serve the Application
ng serve

The frontend application will be available at http://localhost:4200.

API Documentation
Authentication Endpoints

POST /api/auth/register: User registration.

POST /api/auth/login: User authentication.

Movie Endpoints

GET /api/movies/search?title={title}&type={type}&page={page}: Search movies via OMDB.

GET /api/movies/omdb/{imdbId}: Get movie details from OMDB.

GET /api/movies: Get all movies from the database.

GET /api/movies/paged?page={page}&size={size}: Get paginated movies.

GET /api/movies/search-db?title={title}: Search movies in the database.

Admin Endpoints (Requires ADMIN role)

POST /api/admin/movies/from-omdb?imdbId={imdbId}: Add movie from OMDB to the database.

DELETE /api/admin/movies/{id}: Remove movie by ID.

DELETE /api/admin/movies/by-imdb/{imdbId}: Remove movie by IMDb ID.

User Roles & Permissions
Regular Users

Browse and search movies.

View movie details.

Rate and review movies.

Maintain personal watchlists.

Administrator Users

All regular user privileges.

Add movies to the application database.

Remove movies from the database.

Manage user accounts and permissions.

Curate movie collections.

Development
Project Structure
movieapp/
├── backend/                 # Spring Boot application
│   ├── src/main/java/
│   │   ├── controller/     # REST controllers
│   │   ├── entity/         # JPA entities
│   │   ├── repository/     # Data access layer
│   │   ├── service/        # Business logic
│   │   └── dto/           # Data transfer objects
│   └── src/main/resources/
│       └── application.properties
├── frontend/                # Angular application
│   ├── src/app/
│   │   ├── components/     # Angular components
│   │   ├── services/       # API services
│   │   ├── models/         # TypeScript interfaces
│   │   └── guards/         # Route guards
│   └── src/environments/
└── README.md



Building for Production
Backend
mvn clean package -DskipTests
java -jar target/movieapp-0.0.1-SNAPSHOT.jar

Frontend
ng build --configuration production

API Testing
Use Postman or curl to test API endpoints:
# Search for movies
curl "http://localhost:8080/api/movies/search?title=avatar"

# Get movie details
curl "http://localhost:8080/api/movies/omdb/tt0499549"