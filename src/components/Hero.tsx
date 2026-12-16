import { motion } from "framer-motion";
import { ArrowDown, MapPin, Smartphone, Layers, Rocket } from "lucide-react";
import { Button } from "./ui/button";

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const Hero = () => {
  const highlights = [
    { icon: Smartphone, text: "6 apps publicadas en App Store y Google Play" },
    { icon: Layers, text: "iOS, Android y Web con un solo código" },
    { icon: Rocket, text: "De la idea a la publicación en las tiendas" },
  ];

  return (
    <section id="home" className="relative flex items-center justify-center overflow-hidden pt-28 pb-20 sm:pt-36">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(115deg,#181019,#090e18_50%,#0d2135)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#a5c4e30d_1px,transparent_1px),linear-gradient(to_bottom,#a5c4e30d_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_85%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6 max-w-5xl mx-auto">
          <motion.p
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-sm sm:text-base text-foreground"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <MapPin className="w-4 h-4 text-primary shrink-0" />
            <span>
              Hola, soy <span className="font-semibold text-primary">JadrDev</span> · Desarrollador en Canarias
            </span>
          </motion.p>

          {/* Rendered without entry animation so it paints immediately (LCP) */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            Apps móviles y webs que tus clientes{" "}
            <span className="gradient-text">usan de verdad</span>
          </h1>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Diseño y desarrollo apps para iOS y Android y webs a medida para comercios,
            asociaciones y empresas de Canarias y toda España.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button
              size="lg"
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground glow-primary font-semibold text-lg px-8 py-6"
              onClick={() => scrollTo("contact")}
            >
              Pide presupuesto
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-primary text-primary hover:bg-primary/10 font-semibold text-lg px-8 py-6"
              onClick={() => scrollTo("projects")}
            >
              Ver proyectos
            </Button>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            className="pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {/* Stacked, the list is one centered block with the icons in a single column */}
            <ul className="flex flex-col items-start w-fit mx-auto md:w-auto md:flex-row md:justify-center gap-3 md:gap-8 text-sm sm:text-base text-foreground/90">
              {highlights.map((item) => (
                <li key={item.text} className="flex items-start justify-center gap-2 text-left">
                  {/* Centered on the first line of text, so it stays put when the text wraps */}
                  <item.icon className="w-5 h-5 text-primary shrink-0 sm:mt-0.5" />
                  {item.text}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 hidden sm:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <motion.button
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          onClick={() => scrollTo("projects")}
          aria-label="Explorar proyectos"
        >
          <ArrowDown className="w-6 h-6 text-primary" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;
