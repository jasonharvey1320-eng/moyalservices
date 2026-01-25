import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white relative overflow-hidden pattern-dots">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/80 to-blue-900/90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.3),transparent_70%)]" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6 drop-shadow-lg">
            Prêt à Démarrer Votre Projet ?
          </h2>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            Contactez-nous dès maintenant pour un devis gratuit ou visitez-nous
            directement
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/25 transition-all duration-300 hover:scale-105 hover:-translate-y-2 shadow-2xl hover:shadow-blue-500/50 border-2 border-white/30 group floating-particles animated-glow">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/30 to-white/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                <Phone className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Appelez-nous</h3>
              <p className="text-sm text-white/90 mb-4">
                Lun-Dim: 7h00 - 22h00
              </p>
              <a
                href="tel:+237693378712"
                className="gradient-white-orange inline-block font-semibold text-lg text-foreground"
              >
                +237 693 37 87 12
              </a>
            </div>

            <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/25 transition-all duration-300 hover:scale-105 hover:-translate-y-2 shadow-2xl hover:shadow-blue-500/50 border-2 border-white/30 group floating-particles animated-glow" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/30 to-white/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                <MessageCircle className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="font-semibold text-lg mb-2">WhatsApp</h3>
              <p className="text-sm text-white/90 mb-4">Réponse rapide 24/7</p>
              <a
                href="https://wa.me/237693378712"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-blue-200 transition-colors font-semibold text-lg"
              >
                Chattez maintenant
              </a>
            </div>

            <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/25 transition-all duration-300 hover:scale-105 hover:-translate-y-2 shadow-2xl hover:shadow-blue-500/50 border-2 border-white/30 group floating-particles animated-glow" style={{ animationDelay: '0.4s' }}>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/30 to-white/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                <MapPin className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Visitez-nous</h3>
              <p className="text-sm text-white/90 mb-4">Douala, Cameroun</p>
              <a
                href="#"
                className="text-white hover:text-blue-200 transition-colors font-semibold text-lg"
              >
                Voir l'itinéraire
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 border-2 border-white/30 px-8 py-6 text-lg font-semibold"
              asChild
            >
              <Link to="/contact">Demander un Devis Gratuit</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white/50 text-white hover:bg-white/20 hover:border-white backdrop-blur-sm shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:scale-105 px-8 py-6 text-lg font-semibold"
              asChild
            >
              <Link to="/services">Voir Nos Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
