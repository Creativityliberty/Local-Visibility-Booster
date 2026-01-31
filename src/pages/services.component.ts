import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="bg-white min-h-screen pt-12 pb-24">
      <div class="max-w-7xl mx-auto px-6">
        
        <div class="text-center max-w-3xl mx-auto mb-20">
          <h1 class="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Nos Solutions de Visibilité</h1>
          <p class="text-xl text-slate-600">
            De la création de votre fiche à la domination totale de votre zone de chalandise.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          
          <!-- Pack Starter -->
          <div class="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden flex flex-col">
            <div class="absolute top-0 right-0 bg-slate-100 text-slate-600 px-4 py-1 rounded-bl-2xl font-bold text-sm">ESSENTIEL</div>
            <h3 class="text-2xl font-bold text-slate-900 mb-2">Pack Starter</h3>
            <div class="text-4xl font-extrabold text-blue-600 mb-6">490€ <span class="text-lg text-slate-400 font-normal">/one-shot</span></div>
            <p class="text-slate-600 mb-8 flex-grow">L'indispensable pour exister sur Google Maps et être trouvable.</p>
            
            <ul class="space-y-4 mb-8 text-slate-700">
              <li class="flex items-center gap-3"><span class="text-green-500 font-bold">✓</span> Audit de l'existant</li>
              <li class="flex items-center gap-3"><span class="text-green-500 font-bold">✓</span> Création Fiche GMB</li>
              <li class="flex items-center gap-3"><span class="text-green-500 font-bold">✓</span> Optimisation Mots-clés</li>
              <li class="flex items-center gap-3"><span class="text-green-500 font-bold">✓</span> 10 Photos HD</li>
            </ul>

            <a routerLink="/contact" class="block text-center w-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold py-3 rounded-xl transition">Choisir le Starter</a>
          </div>

          <!-- Pack Pro -->
          <div class="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col transform md:-translate-y-4">
            <div class="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 rounded-bl-2xl font-bold text-sm">RECOMMANDÉ</div>
            <h3 class="text-2xl font-bold mb-2">Pack Croissance</h3>
            <div class="text-4xl font-extrabold text-blue-400 mb-6">990€ <span class="text-lg text-slate-400 font-normal">/one-shot</span></div>
            <p class="text-slate-300 mb-8 flex-grow">Pour les commerçants qui veulent doubler leur trafic local.</p>
            
            <ul class="space-y-4 mb-8 text-slate-300">
              <li class="flex items-center gap-3"><span class="text-blue-400 font-bold">✓</span> Tout le Pack Starter</li>
              <li class="flex items-center gap-3"><span class="text-blue-400 font-bold">✓</span> Mini-Site Web Mobile</li>
              <li class="flex items-center gap-3"><span class="text-blue-400 font-bold">✓</span> Kit QR Code Avis</li>
              <li class="flex items-center gap-3"><span class="text-blue-400 font-bold">✓</span> Formation Réponse Avis</li>
            </ul>

            <a routerLink="/contact" class="block text-center w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-blue-900/50">Choisir la Croissance</a>
          </div>

          <!-- Pack Premium -->
          <div class="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden flex flex-col">
             <div class="absolute top-0 right-0 bg-amber-100 text-amber-700 px-4 py-1 rounded-bl-2xl font-bold text-sm">DOMINATION</div>
            <h3 class="text-2xl font-bold text-slate-900 mb-2">Pack Domination</h3>
            <div class="text-4xl font-extrabold text-amber-500 mb-6">Sur Devis</div>
            <p class="text-slate-600 mb-8 flex-grow">Gestion mensuelle complète de votre e-réputation.</p>
            
            <ul class="space-y-4 mb-8 text-slate-700">
              <li class="flex items-center gap-3"><span class="text-amber-500 font-bold">✓</span> Tout le Pack Croissance</li>
              <li class="flex items-center gap-3"><span class="text-amber-500 font-bold">✓</span> Posts GMB Hebdomadaires</li>
              <li class="flex items-center gap-3"><span class="text-amber-500 font-bold">✓</span> Réponses aux avis (24h)</li>
              <li class="flex items-center gap-3"><span class="text-amber-500 font-bold">✓</span> Rapport Mensuel</li>
            </ul>

            <a routerLink="/contact" class="block text-center w-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold py-3 rounded-xl transition">Demander un Devis</a>
          </div>

        </div>

        <!-- FAQ Section -->
        <div class="mt-24 max-w-3xl mx-auto">
          <h2 class="text-3xl font-bold text-slate-900 mb-8 text-center">Questions Fréquentes</h2>
          <div class="space-y-6">
            <div class="bg-slate-50 p-6 rounded-xl">
              <h4 class="font-bold text-lg mb-2 text-slate-900">Combien de temps avant de voir des résultats ?</h4>
              <p class="text-slate-600">Dès la validation de votre fiche Google, vous pouvez apparaître dans les 48h. Le référencement naturel complet prend environ 3 à 4 semaines.</p>
            </div>
            <div class="bg-slate-50 p-6 rounded-xl">
              <h4 class="font-bold text-lg mb-2 text-slate-900">Ai-je besoin d'un site web complexe ?</h4>
              <p class="text-slate-600">Non ! Pour un commerce local, une fiche Google optimisée et une simple page mobile (landing page) suffisent pour capter 90% du trafic.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ServicesComponent {}