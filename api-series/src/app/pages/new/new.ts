import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { SeriesService } from '../../services/series';

@Component({
  selector: 'app-new',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './new.html',
})
export class New {

  form!: FormGroup;
  submitting = false;
  message = '';

  constructor(
    private fb: FormBuilder,
    private seriesService: SeriesService,
    private router: Router
  ) {

    // 👇 Ahora lo inicializamos aquí
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      channel: ['', [Validators.required]],
      rating: [null, [
        Validators.required,
        Validators.min(0),
        Validators.max(10)
      ]]
    });
  }

  submit(): void {
    if (this.form.invalid) return;

    this.submitting = true;
    this.message = '';

    const payload = {
      title: this.form.value.title as string,
      channel: this.form.value.channel as string,
      rating: Number(this.form.value.rating),
    };

    this.seriesService.create(payload).subscribe({
      next: (res: any) => {

        const id = res?.id ?? res?._id ?? '(id no encontrado)';
        this.message = `Serie creada correctamente. ID devuelto: ${id}`;

        setTimeout(() => {
          this.router.navigateByUrl('/home');
        }, 8000);

        this.submitting = false;
      },
      error: () => {
        this.message = 'Error al crear la serie';
        this.submitting = false;
      }
    });
  }
}
