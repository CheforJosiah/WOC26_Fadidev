import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class TmdbService {
  private readonly BASE_URL = 'https://api.themoviedb.org/3';
  private headers = new HttpHeaders({
    Authorization: `Bearer ${environment.tmdbToken}`,
    'Content-Type': 'application/json',
  });

  constructor(private http: HttpClient) {}

  getTrendingMovies(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/trending/movie/week`, { headers: this.headers });
  }
  getMovies(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/movie/now_playing`, { headers: this.headers });
  }

  getPopularMovies(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/movie/popular`, { headers: this.headers });
  }

  getTrendingTvShows(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/trending/tv/week`, { headers: this.headers });
  }

  getPopularTvShows(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/tv/popular`, { headers: this.headers });
  }

  getMovieDetails(id: number): Observable<any> {
    return this.http.get(`${this.BASE_URL}/movie/${id}`, { headers: this.headers });
  }

  getTvShowDetails(id: number): Observable<any> {
    return this.http.get(`${this.BASE_URL}/tv/${id}`, { headers: this.headers });
  }
}
