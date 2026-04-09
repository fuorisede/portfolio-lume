import React, { useState } from 'react';
import { X } from 'lucide-react';

const projects = [
  {
    id: "001",
    title: "FRONTIERA",
    category: "SHORT",
    image: "/covers/frontiera.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/a735d04b-c83f-4e92-af84-646eb5064cde?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "Produzione Kavac Film & Emma Film // In concorso 75° Mostra d'arte cinematografica di Venezia nella sezione Settimana della critica 2018 // Miglior Cortometraggio David di Donatello 2019 // In concorso Clermont-Ferrand International Short Film Festival 2020 // Miglior Regia e Miglior Attore Tangier Mediterranean Short Film Festival 2019 // Miglior Cortometraggio Festival del Cinema Italiano di Madrid 2019",
  },
  {
    id: "002",
    title: "LES RESISTANTS",
    category: "COMMERCIAL",
    image: "/covers/resistants.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/b7a6fa50-f0ec-4bcb-9d86-b81e3ebe8ccc?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: <>Produzione Slow Food // Les Résistants è un progetto nato da un gruppo di amici che vuole creare un collegamento diretto e trasparente tra piccoli produttori “resistenti” e chi mangia. Nei loro ristoranti di Parigi il menu cambia ogni giorno in base agli arrivi e il 100% degli ingredienti — dal burro al sale — proviene da questi produttori, selezionati secondo una carta etica che tutela gusto, benessere animale, agricoltura contadina/biologica, prezzi giusti, biodiversità e lotta allo spreco (anche lavorando l’animale intero e riutilizzando gli scarti). // <a href="https://lesresistants.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-white transition-colors">lesresistants.fr</a></>,
  },
  {
    id: "003",
    title: "QUELLO SCEMO DELL'ORSO",
    category: "SHORT",
    image: "/covers/orso.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/5bdf030e-f56a-4062-aae1-3cc85f56e274?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "Produzione Slow Food // Una storia vera con bambini veri e, forse, un vero orso.",
  },
  {
    id: "004",
    title: "UN MARE DI VITA",
    category: "SOCIAL CAMPAIGN COMMERCIAL",
    image: "/covers/mare.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/7d89dfba-aefc-428a-8993-f9c0bccfe696?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "Produzione Marconi Communication // Campagna Hello Fish! finanziata dal Ministero dell’Agricoltura, della Sovranità Alimentare e delle Foreste",
  },
  {
    id: "005",
    title: "IL TOCCO DI VICTOIRE",
    category: "TV SHOW",
    image: "/covers/victoire.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/7d6d7a51-b891-4e70-9051-f7aacd0e3de8?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "Produzione Media Production per Gambero Rosso Channel // Stagione 1, episodi 10 // Ogni piatto racconta una storia e ogni storia può essere trasformata in un piatto. Così la pensa Victoire Gouloubi, Chef italiana di origine congolese che crea ricette su misura facendosi ispirare dai racconti e dalla personalità dei suoi ospiti, personaggi noti del mondo dello spettacolo, della moda, della cultura.",
  },
  {
    id: "006",
    title: "LA CANTINA FRENTANA",
    category: "ADV",
    image: "/covers/cantina.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/13ae93e2-a481-482c-b04b-cefaeccec96e?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "Produzione Nientestorie // Cooperativa Sociale Cantina Frentana",
  },
  {
    id: "007",
    title: "FEDERICA",
    category: "PORTRAIT",
    image: "/covers/federica.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/4b76bfef-36b5-45b5-a5d7-e9c1fd53d525?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "Produzione Jmotion // Jmotion - Agenzia di comunicazione pubblicitaria",
  },
  {
    id: "008",
    title: "BABACAR",
    category: "DOCUMENTARY",
    image: "/covers/babacar.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/a2ef0444-0e5d-4bf4-8e2d-91093cc38bcd?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "La storia di Babacar, dal Senegal all'Italia // Produzione Nientestorie // Progetto co-finanziato dall'Unione Europea con Regione Abruzzo, Ministero del Lavoro e delle Politiche Sociali e Ministero dell'Interno // Fondo Asilo Migrazione Integrazione (FAMI) 2014-2020",
  },
  {
    id: "009",
    title: "SOMAYYEH",
    category: "DOCUMENTARY",
    image: "/covers/somayyeh.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/72a870f0-289a-4775-8805-8986d61e4e99?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "La storia di Somayyeh, dall'Afghanistan all'Italia // Produzione Nientestorie // Progetto co-finanziato dall'Unione Europea con Regione Abruzzo, Ministero del Lavoro e delle Politiche Sociali e Ministero dell'Interno // Fondo Asilo Migrazione Integrazione (FAMI) 2014-2020",
  },
  {
    id: "010",
    title: "LA CAPATOSTA",
    category: "ADV",
    image: "/covers/capatosta.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/a55a6ca8-18be-46bc-b2ad-53ea6a9a2214?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: <>Produzione Nientestorie // Frantoio Muraglia // <a href="https://frantoiomuraglia.it" target="_blank" rel="noopener noreferrer" className="underline hover:text-white transition-colors">frantoiomuraglia.it</a></>,
  },
  {
    id: "011",
    title: "COSTA DEI TRABOCCHI IL PESCATORE",
    category: "ADV",
    image: "/covers/pescatore.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/d242816d-636b-485e-8521-f38948e949c8?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "Produzione Nientestorie // Terre dei trabocchi della DMC “Terre del Sangro Aventino” finanziato dall’UE",
  },
  {
    id: "012",
    title: "COSTA DEI TRABOCCHI IL BRODETTO",
    category: "ADV",
    image: "/covers/brodetto.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/9122b6d8-ffff-4081-a792-5d4d0661417a?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "Produzione Nientestorie // Terre dei trabocchi della DMC “Terre del Sangro Aventino” finanziato dall’UE",
  },
  {
    id: "013",
    title: "MAIELLA WALKING",
    category: "ADV",
    image: "/covers/maiella.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/6cce466f-ace5-42d3-b7e9-bb2f9531999c?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "GAL Maiella Verde",
  },
  {
    id: "014",
    title: "PUB CRAWL",
    category: "MUSIC VIDEO",
    image: "/covers/pubcrawl.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/8b2bf751-c1f8-41df-8a6b-4bc19de53d53?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: <>Produzione Stamen film // "Pub Crawl" di Dj Trax + Assorted Anonymous dall'EP The Trasmission 01 EP FREE // <a href="https://djtrax.org" target="_blank" rel="noopener noreferrer" className="underline hover:text-white transition-colors">djtrax.org</a></>,
  },
  {
    id: "015",
    title: "BERARDINO",
    category: "ADV",
    image: "/covers/berardino.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/4bb87037-fcab-4e07-a919-644cad8a4102?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: <>Produzione Nientestorie per Italia Sweet Italia // Agriturismo Caniloro // <a href="https://italiasweetitalia.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-white transition-colors">italiasweetitalia.com</a></>,
  },
  {
    id: "016",
    title: "90dB FESTIVAL DI MUSICA ELETTRONICA",
    category: "ADV",
    image: "/covers/90db.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/0edf19fd-079d-4ed0-be22-0599952f1d7b?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "Produzione Mooroom // 90dB FESTIVAL INTERNAZIONALE ARTI SONORE Winter edition",
  },
  {
    id: "017",
    title: "8744",
    category: "DOCUMENTARY",
    image: "/covers/8744.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/9fb97b06-5d25-4ed4-948f-c8bf4013623f?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "Produzione Alhambra Factory // Da quel giorno il nostro nome fu spento; quel nome avuto nel santo battesimo, scelto dai nostri genitori (…) ci fu tolto per sostituirlo con un numero, un numero qualunque fattoci capitare dal destino. Con quel numero ci chiamavano al lavoro, all’appello, alla visita medica; perfino le punizioni venivano inflitte al numero. Anselmo Mazzi da Memorie di un internato militare italiano",
  },
  {
    id: "018",
    title: "PER CHI SUONA LA CAMPANELLA",
    category: "DOCUMENTARY",
    image: "/covers/campanella.jpg",
    videoUrl: "https://iframe.mediadelivery.net/embed/630457/fa3b08cf-533b-433d-a514-3a8472e02470?autoplay=true&loop=false&muted=false&preload=true&responsive=true",
    description: "Produzione Wilder // Ad Acquaformosa, un piccolo paese della Calabria, i nonni tornano dietro ai banchi di scuola, insieme ai loro nipoti, per salvarla dalla chiusura",
  }
];

const App = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);

  const openModal = (project) => {
    setActiveVideo(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setActiveVideo(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className="relative min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black overflow-hidden">
      
      {/* Immagini di Sfondo Dinamiche */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-black">
        {projects.map((project) => (
          <img 
            key={project.id}
            src={project.image}
            alt=""
            /* transform-gpu forza l'accelerazione hardware e previene bug di rendering */
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out z-10 transform-gpu ${hoveredProject === project.id ? 'opacity-50 scale-105 grayscale-0' : 'opacity-0 scale-100 grayscale'}`}
          />
        ))}
      </div>

      {/* Contenuto in Primo Piano */}
      <div className="relative z-30 flex flex-col min-h-screen p-6 md:p-12 max-w-screen-2xl mx-auto">
        
        {/* Header Tipografico */}
        <header className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-24">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter leading-none text-neutral-100">
              Alessandro<br />Di Gregorio
            </h1>
            <p className="mt-3 text-xs font-mono tracking-widest text-neutral-500 uppercase">
              Videomaker / Storyteller
            </p>
          </div>
          <div className="flex gap-8 text-xs font-mono tracking-widest uppercase">
            <a href="https://www.instagram.com/fuorisede/" target="_blank" rel="noopener noreferrer" className="hover:text-white text-neutral-500 transition-colors">IG</a>
            <a href="mailto:alessandro.digregorio@gmail.com" className="hover:text-white text-neutral-500 transition-colors">Mail</a>
          </div>
        </header>

        {/* Indice / Catalogo */}
        <main className="flex-grow flex flex-col justify-center">
          <div className="flex flex-col w-full">
            {projects.map((project) => (
              <div 
                key={project.id} 
                onClick={() => openModal(project)}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                className="group flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 py-6 md:py-8 border-b border-white/10 cursor-pointer hover:border-white/50 transition-colors"
              >
                {/* Seriale */}
                <span className="text-sm md:text-lg font-mono text-neutral-600 group-hover:text-white transition-colors">
                  {project.id}.
                </span>
                
                {/* Titolo Principale */}
                <h2 className="text-4xl md:text-6xl lg:text-8xl font-black uppercase tracking-tighter text-neutral-400 group-hover:text-white transition-colors leading-none">
                  {project.title}
                </h2>
                
                {/* Metadati (Categoria) */}
                <div className="hidden md:flex flex-row md:flex-col ml-auto text-left md:text-right text-[10px] md:text-xs font-mono tracking-[0.2em] uppercase text-neutral-500 group-hover:text-neutral-300 transition-colors gap-1 md:gap-2">
                  <span>{project.category}</span>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-24 pt-8 flex justify-between text-[10px] md:text-xs font-mono text-neutral-600 uppercase tracking-widest border-t border-white/10">
          <p>&copy; {new Date().getFullYear()}</p>
          <p>Roma, Italia</p>
        </footer>
      </div>

      {/* Lightbox Video Bunny.net */}
      {activeVideo && (
        <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl overflow-y-auto animate-in fade-in duration-300" onClick={closeModal}>
          
          {/* Pulsante Chiusura Fisso */}
          <button 
            className="fixed top-6 right-6 md:top-10 md:right-10 text-neutral-500 hover:text-white transition-colors z-[70] bg-black/40 p-2 rounded-full md:bg-transparent md:p-0 backdrop-blur-md md:backdrop-blur-none"
            onClick={closeModal}
          >
            <X size={40} strokeWidth={1} />
          </button>
          
          {/* Contenitore con margini per scorrimento naturale */}
          <div className="w-full max-w-7xl mx-auto px-4 md:px-12 py-20 md:py-24 relative" onClick={(e) => e.stopPropagation()}>
            <div className="aspect-video bg-neutral-900 relative shadow-2xl overflow-hidden group border border-white/5">
              <iframe 
                src={activeVideo.videoUrl} 
                loading="lazy"
                className="w-full h-full absolute inset-0 border-0" 
                allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;" 
                allowFullScreen
              ></iframe>
            </div>
            
            {/* Blocco Metadati e Descrizione */}
            <div className="mt-6 md:mt-10 flex flex-col md:flex-row gap-6 md:gap-16 items-start justify-between animate-in slide-in-from-bottom-4 duration-500 delay-200">
              <div className="w-full md:w-1/3">
                <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter text-white leading-none mb-3">{activeVideo.title}</h3>
                <span className="text-[10px] md:text-xs font-mono tracking-[0.2em] uppercase text-neutral-500 border border-white/10 px-3 py-1 rounded-full">
                  {activeVideo.category}
                </span>
              </div>
              
              <div className="w-full md:w-2/3">
                <p className="text-sm md:text-base text-neutral-400 font-light leading-relaxed">
                  {activeVideo.description || "Descrizione in aggiornamento..."}
                </p>
              </div>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
};

export default App;