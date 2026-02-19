import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeriesService } from '../../services/series';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
})
export class Home implements OnInit {

  series: any[] = [];
  loading = false;
  error = '';

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.fetchSeries();
  }
  
  fetchSeries(): void {
    this.loading = true;
    this.error = '';
  
    this.seriesService.getAll().subscribe({
      next: (res: any) => {
  
        let data: any[] = [];
  
        if (Array.isArray(res)) {
          data = res;
        } else if (res?.results) {
          data = res.results;
        } else if (res?.series) {
          data = res.series;
        }
  
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Error cargando series';
        this.loading = false;
      },
      complete: () => {
        // 👇 Por seguridad extra
        this.loading = false;
      }
    });
  }
  
  }
  
    
  

