import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Wifi,
  Printer,
  FileText,
  Palette,
  GraduationCap,
  Scan,
  Stamp,
  Calculator,
  Globe,
  IdCard,
  FileCheck,
  Hash,
} from "lucide-react";
import { ServicesImage, ImageWithFallback } from "@/lib/generated-images";
import servicesImage from "@/assets/Services1.png";
import services1Image from "@/assets/Services1.png";

const Services = () => {
  const services = [
    {
      icon: Wifi,
      title: "Cyber Café & Internet",
      description:
        "Connexion internet haut débit fibre optique. Postes modernes équipés Windows 11. Idéal pour navigation, téléchargements, streaming, réseaux sociaux, recherches, emails.",
      tarifs: [
        { label: "1 heure", price: "300 FCFA" },
        { label: "3 heures", price: "2000 FCFA" },
        { label: "Journée complète", price: "3000 FCFA" },
        { label: "Forfait semaine", price: "10,000 FCFA" },
       
      ],
      equipements: [
        "15 postes PC performants",
        "WiFi gratuit clients",
        "Imprimantes en réseau",
        "Casques audio disponibles",
      ],
    },
    {
      icon: Printer,
      title: "Impression & Photocopie",
      description:
        "Services d'impression professionnelle en noir & blanc et couleur. Impression photos, documents, affiches. Reliure, plastification et laminage.",
      tarifs: [
        { label: "Impression N&B A4", price: "25 FCFA" },
        { label: "Impression N&B A3", price: "100 FCFA" },
        { label: "Impression Couleur A4", price: "50 FCFA" },
        { label: "Impression Couleur A3", price: "300 FCFA" },
        { label: "Photo A4", price: "800 FCFA" },
        { label: "Photocopie N&B", price: "20 FCFA" },
        { label: "Photocopie Couleur", price: "100 FCFA" },
        { label: "Reliure spirale", price: "300 FCFA" },
        { label: "Reliure thermique", price: "1,000 FCFA" },
        { label: "Plastification A4", price: "300 FCFA" },
      ],
    },
    {
      icon: FileText,
      title: "Bureautique & Saisie",
      description:
        "Saisie de documents, création de CV professionnels, mise en page de rapports et mémoires, présentations PowerPoint.",
      tarifs: [
        { label: "Saisie page simple", price: "300 FCFA" },
        { label: "Saisie page complexe", price: "400 FCFA" },
        { label: "CV standard", price: "500 FCFA" },
        { label: "CV premium design", price: "1,000 FCFA" },
        { label: "Lettre motivation", price: "400 FCFA" },
        { label: "Package CV+Lettre", price: "1500 FCFA" },
        { label: "Mise en page documents", price: "1,000 FCFA" },
        { label: "Rapports/Mémoires", price: "5,000 FCFA" },
        { label: "PowerPoint (10 slides)", price: "1,000 FCFA" },
        { label: "Traduction FR↔EN", price: "1000 FCFA" },
      ],
    },
    {
      icon: Palette,
      title: "Infographie & Design",
      description:
        "Création de logos, cartes de visite, flyers, affiches, banderoles. Design pour réseaux sociaux. Retouche photo professionnelle.",
      tarifs: [
        { label: "Logo simple", price: "3,000 FCFA" },
        { label: "Logo professionnel", price: "4,000 FCFA" },
        { label: "Logo premium", price: "5,000 FCFA" },
        { label: "Charte graphique", price: "15,000 FCFA" },
        { label: "Carte visite (500)", price: "5,000 FCFA" },
        { label: "Flyer A5 (100)", price: "4,000 FCFA" },
        { label: "Flyer A4 (100)", price: "5,000 FCFA" },
        { label: "Brochure 3 volets", price: "10,000 FCFA" },
        { label: "Affiche A3", price: "7,000 FCFA" },
        { label: "Banderole (par m²)", price: "15,000 FCFA" },
        { label: "Post réseaux sociaux", price: "2,000 FCFA" },
        { label: "Retouche photo", price: "1,000 FCFA" },
      ],
    },
    {
      icon: GraduationCap,
      title: "Formation Informatique",
      description:
        "Modules de formation en bureautique, infographie, web et multimédia. Certificat délivré à la fin de chaque formation.",
      tarifs: [
        { label: "Word (débutant/avancé)", price: "25,000 FCFA" },
        { label: "Excel (débutant/avancé)", price: "25,000 FCFA" },
        { label: "PowerPoint", price: "25,000 FCFA" },
        { label: "Photoshop", price: "40,000 FCFA" },
        { label: "Illustrator", price: "40,000 FCFA" },
        { label: "Montage vidéo", price: "50,000 FCFA" },
        { label: "Pack Bureautique complet", price: "60,000 FCFA" },
        { label: "Pack Infographie", price: "100,000 FCFA" },
      ],
      note: "Durée: 1 mois (8 séances) par module",
    },
    {
      icon: Scan,
      title: "Services Divers",
      description:
        "Scan et numérisation, gravure CD/DVD, transferts Mobile Money, recharges téléphoniques.",
      tarifs: [
        { label: "Scan document A4", price: "100 FCFA" },
        { label: "Scan photo", price: "200 FCFA" },
        { label: "CD vierge + gravure", price: "300 FCFA" },
        { label: "DVD vierge + gravure", price: "500 FCFA" },
   
        { label: "Recharge téléphonique", price: "Disponible" },
        { label: "Laminage documents", price: "500 FCFA" },
      ],
    },
    {
      icon: Stamp,
      title: "Tampons & Cachets",
      description: "Fabrication de tampons sur mesure pour entreprises et professionnels. Délai 24-48h.",
      tarifs: [
        { label: "Tampon bois simple", price: "3,000 FCFA" },
        { label: "Tampon automatique", price: "5,000 FCFA" },
        { label: "Tampon personnalisé", price: "7,000 FCFA" },
      ],
    },
    {
      icon: IdCard,
      title: "Services d'Enrôlement",
      description: "Assistance complète pour vos démarches administratives en ligne. Services rapides et sécurisés.",
      tarifs: [
        { label: "Enrôlement CNI", price: "1,500 FCFA" },
        { label: "Enrôlement Passeport", price: "2,000 FCFA" },
        { label: "Certificat médical en ligne", price: "1,500 FCFA" },
        { label: "Réalisation numéro d'identification unique", price: "2,000 FCFA" },
      ],
    },
    {
      icon: Globe,
      title: "Conception de Sites Web",
      description: "Création de sites web modernes et professionnels. Portfolio professionnel et sites web d'entreprise avec designs de nouvelle génération.",
      tarifs: [
        { label: "Portfolio professionnel", price: "Sur devis" },
        { label: "Site web d'entreprise", price: "Sur devis" },
      ],
      websites: [
        {
          name: "Portfolio Professionnel",
          link: "https://portfolio-professionnel.netlify.app/",
          images: [
            "/src/assets/site web professionnel portfolio professionnel 1.png",
            "/src/assets/site web professionnel portfolio professionnel 2.png",
            "/src/assets/site web professionnel portfolio professionnel 3.png",
          ],
        },
        {
          name: "Luxecars",
          link: "https://kfg-luxecars.vercel.app/",
          images: [
            "/src/assets/site web next js kfg luxecars vente de voitures.png",
            "/src/assets/site web next js kfg luxecars vente de voitures 2.png",
          ],
        },
      ],
    },
     ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20 relative">
        {/* Hero */}
        <div className="relative h-[600px] md:h-[700px] overflow-hidden pattern-dots">
          <div className="absolute inset-0 overflow-hidden">
            <ImageWithFallback
              src={services1Image}
              alt="Services"
              fallback={<ServicesImage className="w-full h-full object-cover" />}
              className="w-full h-full object-cover image-glow transition-transform duration-1000 scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary/20" />
          </div>
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="max-w-2xl text-white animate-fade-in">
              <h1 className="font-heading font-bold text-4xl md:text-6xl mb-6 leading-tight drop-shadow-lg">
                Nos Services Détaillés
              </h1>
              <p className="text-lg md:text-xl mb-8 text-white/90">
                Des solutions complètes pour tous vos besoins numériques et
                créatifs
              </p>
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className="container mx-auto px-4 my-8">
          <div className="relative h-[400px] md:h-[500px] overflow-hidden pattern-dots rounded-2xl shiny-image image-shine floating-particles group">
            <ImageWithFallback
              src={servicesImage}
              alt="Services"
              fallback={<ServicesImage className="w-full h-full object-cover" />}
              className="w-full h-full object-cover image-glow group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
          </div>
        </div>

        {/* Services */}
        <div className="container mx-auto px-4 py-16 pattern-grid relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
          <div className="space-y-12 relative z-10">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden shiny-border hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 group animate-fade-in floating-particles card-hover-effect" style={{ animationDelay: `${index * 100}ms` }}>
                <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b border-primary/20 p-4 sm:p-6">
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl gradient-primary flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 animated-glow flex-shrink-0">
                      <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg sm:text-xl md:text-2xl">
                        {service.title}
                      </CardTitle>
                      <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                  {service.equipements && (
                    <div className="mb-4 sm:mb-6">
                      <h4 className="font-semibold mb-2 sm:mb-3 text-sm sm:text-base">Équipements:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {service.equipements.map((eq, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                            <span className="text-xs sm:text-sm text-muted-foreground">
                              {eq}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {service.websites && (
                    <div className="mb-6">
                      <h4 className="font-semibold mb-4 text-base sm:text-lg">Nos Réalisations:</h4>
                      <div className="space-y-4 sm:space-y-6">
                        {service.websites.map((website, webIdx) => (
                          <div key={webIdx} className="border rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6 bg-muted/30 hover:bg-muted/50 transition-colors">
                            <h5 className="font-semibold mb-3 sm:mb-4 text-primary text-sm sm:text-base md:text-lg">{website.name}</h5>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-3 sm:mb-4">
                              {website.images.map((img, imgIdx) => (
                                <div key={imgIdx} className="aspect-video rounded-md sm:rounded-lg overflow-hidden bg-muted group cursor-pointer" onClick={() => {
                                  const modal = document.getElementById(`modal-${webIdx}`);
                                  if (modal) modal.style.display = 'flex';
                                }}>
                                  <img 
                                    src={img} 
                                    alt={`${website.name} ${imgIdx + 1}`}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                    }}
                                  />
                                </div>
                              ))}
                            </div>
                            <div className="flex flex-col sm:flex-row gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => {
                                  const modal = document.getElementById(`modal-${webIdx}`);
                                  if (modal) modal.style.display = 'flex';
                                }}
                                className="flex-1 text-xs sm:text-sm"
                              >
                                Voir les interfaces
                              </Button>
                              <Button 
                                variant="default" 
                                size="sm"
                                asChild
                                className="flex-1 gradient-primary text-xs sm:text-sm"
                              >
                                <a href={website.link} target="_blank" rel="noopener noreferrer">
                                  Découvrir le site
                                </a>
                              </Button>
                            </div>
                            
                            {/* Modal pour afficher les images */}
                            <div 
                              id={`modal-${webIdx}`}
                              className="hidden fixed inset-0 z-50 bg-black/90 backdrop-blur-md items-center justify-center p-0 sm:p-4"
                              onClick={(e) => {
                                if (e.target === e.currentTarget) {
                                  e.currentTarget.style.display = 'none';
                                }
                              }}
                            >
                              <div className="bg-background w-full h-full sm:h-auto sm:max-h-[95vh] sm:rounded-lg sm:shadow-2xl overflow-hidden flex flex-col">
                                {/* Header */}
                                <div className="flex justify-between items-center p-4 sm:p-6 border-b bg-gradient-to-r from-primary/10 to-secondary/10 sticky top-0 z-10">
                                  <h3 className="font-heading font-bold text-lg sm:text-2xl md:text-3xl text-primary">{website.name}</h3>
                                  <Button 
                                    variant="ghost" 
                                    size="sm"
                                    className="text-lg sm:text-xl font-bold hover:bg-destructive hover:text-destructive-foreground transition-colors"
                                    onClick={() => {
                                      const modal = document.getElementById(`modal-${webIdx}`);
                                      if (modal) modal.style.display = 'none';
                                    }}
                                  >
                                    ✕
                                  </Button>
                                </div>
                                
                                {/* Images Container - Full Width */}
                                <div className="flex-1 overflow-y-auto p-0 sm:p-4">
                                  <div className="space-y-4 sm:space-y-6">
                                    {website.images.map((img, imgIdx) => (
                                      <div key={imgIdx} className="w-full">
                                        <div className="bg-muted/30 rounded-lg sm:rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                                          <img 
                                            src={img} 
                                            alt={`${website.name} interface ${imgIdx + 1}`}
                                            className="w-full h-auto object-contain"
                                            loading="lazy"
                                            onError={(e) => {
                                              e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23ddd" width="400" height="300"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="20" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EImage non disponible%3C/text%3E%3C/svg%3E';
                                            }}
                                          />
                                        </div>
                                        <p className="text-center text-xs sm:text-sm text-muted-foreground mt-2 px-2">
                                          Interface {imgIdx + 1} - {website.name}
                                        </p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                                
                                {/* Footer */}
                                <div className="p-4 sm:p-6 border-t bg-gradient-to-r from-primary/5 to-secondary/5 sticky bottom-0">
                                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                    <Button 
                                      variant="default"
                                      className="gradient-primary"
                                      asChild
                                    >
                                      <a href={website.link} target="_blank" rel="noopener noreferrer">
                                        Visiter le site →
                                      </a>
                                    </Button>
                                    <Button 
                                      variant="outline"
                                      onClick={() => {
                                        const modal = document.getElementById(`modal-${webIdx}`);
                                        if (modal) modal.style.display = 'none';
                                      }}
                                    >
                                      Fermer
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <h4 className="font-semibold mb-2 sm:mb-3 text-sm sm:text-base">Tarifs:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                    {service.tarifs.map((tarif, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center p-2 sm:p-3 rounded-lg bg-muted/50"
                      >
                        <span className="text-xs sm:text-sm break-words pr-2">{tarif.label}</span>
                        <span className="font-semibold text-primary text-xs sm:text-sm whitespace-nowrap">
                          {tarif.price}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  {service.note && (
                    <p className="text-xs sm:text-sm text-muted-foreground mt-3 sm:mt-4 italic">
                      {service.note}
                    </p>
                  )}
                  
                  <div className="mt-4 sm:mt-6">
                    <Button className="w-full sm:w-auto gradient-primary shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-xs sm:text-sm" asChild>
                      <Link to="/contact">Commander ce Service</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Promotion Étudiants */}
        <div className="bg-gradient-to-r from-secondary/20 to-accent/20 py-8 relative pattern-dots overflow-hidden border-t border-secondary/30">
          <div className="container mx-auto px-4 text-center relative z-10">
            <p className="text-lg font-semibold text-secondary">
              🎓 Promotion sur tous les services accordés aux étudiants
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12 relative pattern-dots overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5" />
          <div className="container mx-auto px-4 text-center relative z-10">
            <h3 className="font-heading font-bold text-2xl mb-4 text-primary">
              Besoin d'un Service Personnalisé ?
            </h3>
            <p className="text-muted-foreground mb-6">
              Contactez-nous pour un devis sur mesure adapté à vos besoins
            </p>
            <Button size="lg" className="gradient-primary shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105" asChild>
              <Link to="/contact">Demander un Devis Gratuit</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
