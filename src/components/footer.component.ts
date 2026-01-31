import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-slate-900 text-white pt-16 pb-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div class="flex items-center mb-6">
              <div class="w-8 h-8 bg-blue-600 rounded flex items-center justify-center mr-2">
                <span class="text-white font-bold">L</span>
              </div>
              <span class="text-2xl font-bold">LocalHero</span>
            </div>
            <p class="text-slate-400 mb-6">
              Nous aidons les commerces locaux invisibles à devenir la référence de leur quartier en moins de 48h.
            </p>
          </div>
          
          <div>
            <h3 class="text-lg font-bold mb-4 border-b border-slate-700 pb-2">Navigation</h3>
            <ul class="space-y-3 text-slate-300">
              <li><a href="#" class="hover:text-blue-400 transition">Accueil</a></li>
              <li><a href="#/services" class="hover:text-blue-400 transition">Nos Services</a></li>
              <li><a href="#/contact" class="hover:text-blue-400 transition">Audit Gratuit</a></li>
              <li><a href="#" class="hover:text-blue-400 transition">Mentions Légales</a></li>
            </ul>
          </div>

          <div>
            <h3 class="text-lg font-bold mb-4 border-b border-slate-700 pb-2">Contact</h3>
            <p class="text-slate-300 mb-2">📍 75000 Paris, France</p>
            <p class="text-slate-300 mb-2">📧 contact@localhero.fr</p>
            <p class="text-slate-300">📞 01 23 45 67 89</p>
          </div>
        </div>
        
        <div class="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
          &copy; 2024 LocalHero - Expert en Domination Locale. Tous droits réservés.
        </div>
      </div>
    </footer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {}