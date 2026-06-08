import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TmdbService } from '../../core/services/tmdb';
import { HeaderComponent } from '../../components/header/header';
import { FooterComponent } from '../../components/footer/footer';

@Component({
  selector: 'app-movies',
  imports: [RouterLink, CommonModule, HeaderComponent, FooterComponent],
  templateUrl: './movies.html',
  styleUrl: './movies.css',
})
export class MoviesComponent implements OnInit {
  movies: any[] = [];
  isLoading: boolean = true;
  error: string = '';

  constructor(
    private tmdbService: TmdbService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.tmdbService.getPopularMovies().subscribe({
      next: (data) => {
        console.log('isLoading before: ', this.isLoading);
        this.movies = data.results;
        this.isLoading = false;
        this.cdr.detectChanges();
        console.log('Movies:', this.movies);
        console.log('isLoading after: ', this.isLoading);
      },
      error: (err) => {
        this.error = 'Failed to fetch movies';
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }
}