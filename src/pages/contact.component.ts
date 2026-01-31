import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen py-16 px-6">
      <div class="max-w-xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div class="bg-blue-600 px-8 py-10 text-center">
          <h1 class="text-3xl font-bold text-white mb-2">Prêt à décoller ? 🚀</h1>
          <p class="text-blue-100">Remplissez ce formulaire pour votre audit gratuit.</p>
        </div>
        
        <div class="p-8 md:p-10">
          @if (submitted()) {
            <div class="text-center py-10">
              <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span class="text-4xl">🎉</span>
              </div>
              <h3 class="text-2xl font-bold text-slate-900 mb-4">Message Envoyé !</h3>
              <p class="text-slate-600 mb-8">
                Merci {{ contactForm.get('name')?.value }}.<br>
                Un expert va analyser votre présence et vous recontacter sous 24h.
              </p>
              <button (click)="reset()" class="text-blue-600 font-bold hover:underline">Envoyer un autre message</button>
            </div>
          } @else {
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="space-y-6">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
                <input formControlName="name" type="text" class="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition" placeholder="Votre nom">
                @if (contactForm.get('name')?.touched && contactForm.get('name')?.invalid) {
                  <p class="text-red-500 text-xs mt-1">Ce champ est requis</p>
                }
              </div>

              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Nom du commerce</label>
                <input formControlName="business" type="text" class="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition" placeholder="Votre entreprise">
              </div>

              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input formControlName="email" type="email" class="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition" placeholder="vous@exemple.com">
                @if (contactForm.get('email')?.touched && contactForm.get('email')?.invalid) {
                  <p class="text-red-500 text-xs mt-1">Email valide requis</p>
                }
              </div>

              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Téléphone</label>
                <input formControlName="phone" type="tel" class="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition" placeholder="06 12 34 56 78">
              </div>

              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Votre besoin principal</label>
                <select formControlName="interest" class="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition">
                  <option value="audit">Je veux un audit gratuit</option>
                  <option value="starter">Pack Starter (490€)</option>
                  <option value="pro">Pack Croissance (990€)</option>
                  <option value="other">Autre demande</option>
                </select>
              </div>

              <button type="submit" [disabled]="contactForm.invalid" class="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Demander mon Audit Gratuit
              </button>
            </form>
          }
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {
  contactForm: FormGroup;
  submitted = signal(false);

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      business: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      interest: ['audit']
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      // Mock submission
      this.submitted.set(true);
      console.log('Form Submitted', this.contactForm.value);
    }
  }

  reset() {
    this.contactForm.reset({ interest: 'audit' });
    this.submitted.set(false);
  }
}