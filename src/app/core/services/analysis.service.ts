import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface AnalysisRequest {
  text: string;
}

export interface AnalysisResponse {
  sentiment: string;
  confidenceScore: number;
  aiExplanation: string;
}

export interface HistoryEntry {
  id?: number;
  textInput: string;
  sentiment: string;
  confidenceScore: number;
  aiExplanation: string;
  analyzedAt: string;
}

export interface HistoryResponse {
  data: HistoryEntry[];
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class AnalysisService {
  private http = inject(HttpClient);

  constructor() {}

  analyze(request: AnalysisRequest): Observable<AnalysisResponse> {
    return this.http.post<AnalysisResponse>(`${environment.apiUrl}/analysis/analyze`, request);
  }

  getHistory(): Observable<HistoryResponse> {
    return this.http.get<HistoryResponse>(`${environment.apiUrl}/analysis/history`);
  }
}
