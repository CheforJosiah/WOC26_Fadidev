import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { MoviesComponent } from './pages/movies/movies';
import { TvShowsComponent } from './pages/tv-shows/tv-shows';
import { MovieDetailComponent } from './pages/movie-detail/movie-detail';
import { LoginComponent } from './pages/login/login';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'movies', component: MoviesComponent },
    { path: 'tv-shows', component: TvShowsComponent },
    { path: 'movies/:id', component: MovieDetailComponent },
    { path: 'tv-shows/:id', component: MovieDetailComponent },
    { path: 'login', component: LoginComponent },
    { path: '**', redirectTo: '' },
];
