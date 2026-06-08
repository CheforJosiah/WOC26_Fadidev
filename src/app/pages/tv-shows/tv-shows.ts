import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';   
import { CommonModule } from '@angular/common';
import { TmdbService } from '../../core/services/tmdb';
import { HeaderComponent } from '../../components/header/header';
import { FooterComponent } from '../../components/footer/footer';

@Component({
  selector: 'app-tv-shows',
  imports: [HeaderComponent, RouterLink, CommonModule, FooterComponent],
  templateUrl: './tv-shows.html',
  styleUrl: './tv-shows.css',
})
export class TvShowsComponent implements OnInit {
  tvShows: any[] = [];
  isLoading: boolean = true;
  error: string = '';

  constructor(
    private tmdbService: TmdbService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.tmdbService.getTrendingTvShows().subscribe({
      next: (data) => {
        console.log('isLoading before: ', this.isLoading);
        this.tvShows = data.results;
        this.isLoading = false;
        this.cdr.detectChanges();
        console.log('Movies:', this.tvShows);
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
