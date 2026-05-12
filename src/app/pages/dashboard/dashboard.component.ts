import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AnalysisService, HistoryEntry, AnalysisResponse } from '../../core/services/analysis.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private analysisService = inject(AnalysisService);

  thoughtText = '';
  isAnalyzing = false;
  analysisResult: AnalysisResponse | null = null;
  history: HistoryEntry[] = [];
  
  maxChars = 500;

  ngOnInit(): void {
    this.loadHistory();
  }

  get textLength(): number {
    return this.thoughtText.length;
  }

  analyzeEmotion() {
    if (!this.thoughtText.trim() || this.textLength > this.maxChars) return;

    this.isAnalyzing = true;
    this.analysisResult = null;

    this.analysisService.analyze({ text: this.thoughtText }).subscribe({
      next: (res) => {
        this.analysisResult = res;
        this.isAnalyzing = false;
        this.loadHistory(); // Reload history to include the new entry
      },
      error: (err) => {
        console.error('Analysis failed', err);
        this.isAnalyzing = false;
      }
    });
  }

  loadHistory() {
    this.analysisService.getHistory().subscribe({
      next: (response) => {
        // limit to top 10 as requested
        this.history = response.data.slice(0, 10);
      },
      error: (err) => {
        console.error('Failed to load history', err);
      }
    });
  }

  getEmotionColor(emotion: string): string {
    const e = emotion.toLowerCase();
    if (e.includes('positive') || e.includes('joy') || e.includes('happy')) return 'var(--emotion-positive)';
    if (e.includes('negative') || e.includes('sad') || e.includes('angry')) return 'var(--emotion-negative)';
    return 'var(--emotion-neutral)';
  }

  getEmotionEmoji(emotion: string): string {
    const e = emotion.toLowerCase();
    if (e.includes('positive') || e.includes('joy') || e.includes('happy')) return '😊';
    if (e.includes('negative') || e.includes('sad') || e.includes('angry')) return '😔';
    return '😐';
  }
}
