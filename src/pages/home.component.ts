import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AiService } from '../services/ai.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <!-- Hero Section -->
    <header class="relative bg-gradient-to-b from-white to-blue-50 pt-20 pb-32 overflow-hidden">
      <div class="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
      <div class="max-w-5xl mx-auto px-6 text-center relative z-10">
        <div class="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-bold mb-6 tracking-wide uppercase">
          Visibilité Locale Garantie
        </div>
        <h1 class="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8 leading-tight">
          Aujourd'hui, si vous n'êtes pas sur Google, 
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">vous n'existez pas.</span>
        </h1>
        <p class="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          Votre score de visibilité est critique ? Vos concurrents prennent vos clients chaque minute. 
          Reprenez le contrôle en 48h.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a routerLink="/contact" class="w-full sm:w-auto bg-blue-600 text-white px-10 py-5 rounded-xl text-lg font-bold shadow-lg hover:shadow-blue-500/30 hover:-translate-y-1 transition-all">
            Activer mon Pack Starter
          </a>
          <a href="#audit-tool" class="w-full sm:w-auto bg-white border-2 border-slate-200 text-slate-700 px-10 py-5 rounded-xl text-lg font-bold hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-all">
            Faire le test gratuit
          </a>
        </div>
      </div>
    </header>

    <!-- Pain Points Section -->
    <section class="py-24 px-6 bg-white">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl font-bold text-center mb-16 text-slate-900">Pourquoi perdez-vous des clients ?</h2>
        <div class="grid md:grid-cols-3 gap-10">
          
          <div class="group p-10 bg-slate-50 rounded-3xl border border-slate-100 hover:border-red-200 hover:shadow-xl hover:shadow-red-500/10 transition-all duration-300">
            <div class="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform">
              📍
            </div>
            <h3 class="font-bold text-2xl mb-4 text-slate-900">Invisible sur Maps</h3>
            <p class="text-slate-600 leading-relaxed">
              Quand on cherche "votre activité + ville", vous n'apparaissez pas dans le top 3. 
              Résultat : 0 appel.
            </p>
          </div>

          <div class="group p-10 bg-slate-50 rounded-3xl border border-slate-100 hover:border-red-200 hover:shadow-xl hover:shadow-red-500/10 transition-all duration-300">
            <div class="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform">
              📱
            </div>
            <h3 class="font-bold text-2xl mb-4 text-slate-900">Pas de Site Mobile</h3>
            <p class="text-slate-600 leading-relaxed">
              60% des recherches sont mobiles. Si votre site est lent ou illisible, le client part chez le concurrent.
            </p>
          </div>

          <div class="group p-10 bg-slate-50 rounded-3xl border border-slate-100 hover:border-red-200 hover:shadow-xl hover:shadow-red-500/10 transition-all duration-300">
            <div class="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform">
              ⭐
            </div>
            <h3 class="font-bold text-2xl mb-4 text-slate-900">Zéro Avis</h3>
            <p class="text-slate-600 leading-relaxed">
              Pas de preuve sociale = pas de confiance. Les clients choisissent toujours le commerce le mieux noté.
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- AI Audit Tool Section -->
    <section id="audit-tool" class="py-24 px-6 bg-slate-900 text-white relative overflow-hidden">
      <!-- Background decorations -->
      <div class="absolute top-0 left-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20"></div>
      <div class="absolute bottom-0 right-0 w-80 h-80 bg-purple-600 rounded-full blur-[100px] opacity-20"></div>

      <div class="max-w-4xl mx-auto relative z-10">
        <div class="text-center mb-12">
          <span class="text-blue-400 font-bold tracking-wider text-sm uppercase">Intelligence Artificielle</span>
          <h2 class="text-3xl md:text-5xl font-bold mt-4 mb-6">Simulateur d'Audit Rapide</h2>
          <p class="text-slate-300 text-lg">
            Entrez le nom de votre commerce et votre ville. Notre IA analysera votre potentiel de perte de clientèle.
          </p>
        </div>

        <div class="bg-white/10 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl">
          <div class="grid md:grid-cols-2 gap-6 mb-8">
            <div class="space-y-2">
              <label class="text-sm font-medium text-slate-300">Nom du Commerce</label>
              <input 
                type="text" 
                [(ngModel)]="businessName" 
                placeholder="Ex: Boulangerie Délices"
                class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              >
            </div>
            <div class="space-y-2">
              <label class="text-sm font-medium text-slate-300">Ville</label>
              <input 
                type="text" 
                [(ngModel)]="city" 
                placeholder="Ex: Lyon"
                class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              >
            </div>
          </div>

          <button 
            (click)="generateAudit()" 
            [disabled]="isLoading() || !businessName() || !city()"
            class="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xl font-bold py-5 rounded-xl transition-all flex items-center justify-center gap-3">
            @if (isLoading()) {
              <svg class="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyse en cours...
            } @else {
              <span>Générer mon rapport</span>
              <span>⚡</span>
            }
          </button>

          @if (auditResult()) {
            <div class="mt-10 p-6 bg-slate-800/50 rounded-2xl border border-slate-700 animate-fade-in">
              <h3 class="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
                ⚠️ Résultat de l'analyse préliminaire
              </h3>
              <div class="prose prose-invert text-slate-300 leading-relaxed" [innerHTML]="auditResult()"></div>
              
              <div class="mt-8 pt-6 border-t border-slate-700 text-center">
                <p class="text-white font-bold mb-4">Ne laissez pas cette situation durer.</p>
                <a routerLink="/contact" class="inline-block bg-white text-slate-900 hover:bg-slate-100 px-8 py-3 rounded-lg font-bold transition">
                  Réserver un audit complet (Offert)
                </a>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Solutions Section -->
    <section class="py-24 px-6 bg-slate-50">
      <div class="max-w-6xl mx-auto">
        <div class="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 class="text-4xl font-bold text-slate-900 mb-8">La Solution Clé en Main</h2>
            <p class="text-xl text-slate-600 mb-10">
              Nous ne vendons pas du "vent". Nous vendons des appels téléphoniques et des visites en magasin.
            </p>
            <ul class="space-y-6">
              <li class="flex items-start gap-4">
                <div class="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold">✓</div>
                <div>
                  <h4 class="font-bold text-slate-900 text-lg">Optimisation Google Business Profile</h4>
                  <p class="text-slate-500">Fiche complète, photos HD, horaires et catégories optimisées.</p>
                </div>
              </li>
              <li class="flex items-start gap-4">
                <div class="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold">✓</div>
                <div>
                  <h4 class="font-bold text-slate-900 text-lg">Landing Page Mobile First</h4>
                  <p class="text-slate-500">Une page ultra-rapide conçue pour convertir les visiteurs en appelants.</p>
                </div>
              </li>
              <li class="flex items-start gap-4">
                <div class="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold">✓</div>
                <div>
                  <h4 class="font-bold text-slate-900 text-lg">Système d'Avis Automatisé</h4>
                  <p class="text-slate-500">QR Codes et relances SMS pour obtenir 5 étoiles facilement.</p>
                </div>
              </li>
            </ul>
            <div class="mt-12">
              <a routerLink="/services" class="text-blue-600 font-bold hover:text-blue-800 hover:underline flex items-center gap-2 text-lg">
                Voir tous les détails de l'offre <span>→</span>
              </a>
            </div>
          </div>
          <div class="relative">
            <div class="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-3xl transform rotate-3 opacity-20"></div>
            <img src="https://picsum.photos/600/600" alt="Dashboard Visibilité" class="relative rounded-3xl shadow-2xl border-4 border-white transform -rotate-2 hover:rotate-0 transition duration-500" />
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  private aiService = inject(AiService);
  
  businessName = signal('');
  city = signal('');
  auditResult = signal<string>('');
  isLoading = signal(false);

  async generateAudit() {
    if (!this.businessName() || !this.city()) return;
    
    this.isLoading.set(true);
    this.auditResult.set('');
    
    const result = await this.aiService.generateAudit(this.businessName(), this.city());
    
    this.auditResult.set(result);
    this.isLoading.set(false);
  }
}