 'use client';

import Image from "next/image";
import { useEffect, useState } from "react";
import { Monitor, Video, Scissors, Cpu, Download, Apple } from 'lucide-react';
export default function Home() {
  const [userOS, setUserOS] = useState<'windows' | 'mac' | 'unknown'>('unknown');

  // Liens vers tes Releases GitHub (à remplacer par tes vrais liens)
  const downloadLinks = {
    windows: 'https://github.com/Senitdev/capturevideo_exe/releases/download/V01.00.1/capturevideo-1.0.0.msi',
    mac: '#', // À ajouter quand ton .dmg sera prêt
  };

  useEffect(() => {
    const platform = navigator.platform.toLowerCase();
    if (platform.includes('win')) {
      setUserOS('windows');
    } else if (platform.includes('mac')) {
      setUserOS('mac');
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#121214] text-[#E2E2E6] font-sans selection:bg-[#7C4DFF] selection:text-white">
      
      {/* --- HERO SECTION --- */}
      <header className="max-w-6xl mx-auto px-6 pt-15 pb-16 text-center">
        <div className="inline-block bg-[#1E1E24] border border-gray-800 rounded-full px-4 py-1.5 text-sm font-medium text-[#7C4DFF] mb-6">
          Version 1.0.0 Stable disponible
        </div>
        
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          CaptureVideo<span className="text-[#7C4DFF]">.</span>
        </h1>
        
        <p className="text-xl text-[#8A8A93] max-w-2xl mx-auto mb-10 leading-relaxed">
          L'enregistreur d'écran open-source ultra-léger piloté par un moteur <span className="text-white font-semibold">Go gRPC</span> et <span className="text-white font-semibold">FFmpeg</span>, enveloppé dans une interface <span className="text-white font-semibold">Kotlin Compose</span>.
        </p>

        {/* --- BOUTONS DE TÉLÉCHARGEMENT DYNAMIQUES --- */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href={downloadLinks.windows}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold transition-all transform hover:-translate-y-0.5 ${
              userOS === 'windows'
                ? 'bg-[#7C4DFF] text-white shadow-lg shadow-[#7C4DFF]/30 hover:bg-[#6533ff]'
                : 'bg-[#1E1E24] border border-gray-800 hover:bg-gray-800 text-[#E2E2E6]'
            }`}
          >
            <Monitor className="w-5 h-5" />
            Télécharger pour Windows (.msi)
            {userOS === 'windows' && <span className="text-xs bg-white/20 px-2 py-0.5 rounded ml-1">Recommandé</span>}
          </a>

          <button
            onClick={() => userOS !== 'mac' && alert('La version macOS arrive très bientôt !')}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold transition-all transform hover:-translate-y-0.5 ${
              userOS === 'mac'
                ? 'bg-[#7C4DFF] text-white shadow-lg shadow-[#7C4DFF]/30 hover:bg-[#6533ff]'
                : 'bg-[#1E1E24] border border-gray-800 hover:bg-gray-800 text-[#8A8A93]'
            }`}
          >
            <Apple className="w-5 h-5" />
            Télécharger pour Mac (.dmg)
            {userOS === 'mac' && <span className="text-xs bg-white/20 px-2 py-0.5 rounded ml-1">Recommandé</span>}
          </button>
        </div>
      </header>

      {/* --- SECTION VITRINE : COMMENT ÇA MARCHE --- */}
      <section className="max-w-5xl mx-auto px-6 py-8 border-t border-gray-900">
        <h2 className="text-3xl font-bold text-center mb-12">Comment ça fonctionne ?</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Étape 1 */}
          <div className="bg-[#1E1E24] p-8 rounded-2xl border border-gray-800/50 hover:border-gray-700 transition-all">
            <div className="w-12 h-12 bg-[#7C4DFF]/10 rounded-xl flex items-center justify-center text-[#7C4DFF] mb-6">
              <Video className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">1. Capture Légère</h3>
            <p className="text-[#8A8A93] leading-relaxed text-sm">
              Sélectionne ton micro et ta fenêtre. L'interface Kotlin Compose envoie l'ordre instantanément à un micro-serveur Go via gRPC pour capturer sans latence matérielle.
            </p>
          </div>

          {/* Étape 2 */}
          <div className="bg-[#1E1E24] p-8 rounded-2xl border border-gray-800/50 hover:border-gray-700 transition-all">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 mb-6">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">2. Aperçu Économique</h3>
            <p className="text-[#8A8A93] leading-relaxed text-sm">
              Pas de lecteur vidéo lourd qui sature la RAM. Lorsque tu déplaces le slider d'édition, le serveur Go extrait à la volée des images fixes ultra-rapides via FFmpeg.
            </p>
          </div>

          {/* Étape 3 */}
          <div className="bg-[#1E1E24] p-8 rounded-2xl border border-gray-800/50 hover:border-gray-700 transition-all">
            <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400 mb-6">
              <Scissors className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">3. Découpe FFmpeg</h3>
            <p className="text-[#8A8A93] leading-relaxed text-sm">
              Une fois tes bornes ajustées, FFmpeg découpe ton fichier MP4 instantanément par copie de flux, sans aucun rendu ni ré-encodage lourd pour ton processeur.
            </p>
          </div>

        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="text-center py-12 text-xs text-[#8A8A93] border-t border-gray-900/50 mt-12">
        <p>Projet autonome distribué gratuitement • Propulsé par Go, Kotlin Multiplatform :Ecrire au developpeur : groupsesysteme[add]gmail.com</p>
      </footer>

    </div>
  );
}
