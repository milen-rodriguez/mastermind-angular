import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Score } from '../model/score.model';

@Injectable({ providedIn: 'root' })
export class ScoresService {
  private baseUrl = 'http://fenw.etsisi.upm.es:4500/scores';
  protected http = inject(HttpClient);

  getScores(): Observable<Score[]> {
    return this.http.get<Score[]>(this.baseUrl);
  }

  getScoresOfUser(username: string): Observable<Score[]> {
    return this.http.get<Score[]>(`${this.baseUrl}/${username}`);
  }
}
