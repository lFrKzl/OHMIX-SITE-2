import { motion } from "motion/react";
import { 
  Plug, 
  Server, 
  Smartphone, 
  Cctv, 
  UtilityPole 
} from "lucide-react";

const services = [
  {
    icon: Plug,
    title: "Instalação e manutenção elétrica geral",
    description: "Execução completa de projetos elétricos do zero, reparos e manutenções preventivas para imóveis residenciais, comerciais e industriais com total segurança e eficiência."
  },
  {
    icon: Server,
    title: "Quadros de distribuição elétrica",
    description: "Montagem, organização, balanceamento de fases e instalação de dispositivos de proteção (DR, DPS e disjuntores) para máxima segurança do seu imóvel."
  },
  {
    icon: UtilityPole,
    title: "Padrão de Entrada de energia",
    description: "Instalação, montagem e adequação do padrão de energia junto à concessionária local, garantindo aprovação rápida e fornecimento seguro."
  },
  {
    icon: Smartphone,
    title: "Automação Residencial",
    description: "Transforme sua casa em um ambiente inteligente. Controle iluminação, climatização e dispositivos diretamente pelo seu smartphone ou por voz."
  },
  {
    icon: Cctv,
    title: "CFTV, Monitoramento & Segurança",
    description: "Sistemas de monitoramento 24 horas com câmeras de alta resolução e acesso remoto, proporcionando tranquilidade e proteção para seu patrimônio."
  }
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#0a1d37 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-dourado font-bold tracking-widest uppercase text-sm mb-2 block"
          >
            Excelência Técnica
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-azul-escuro uppercase">Nossos Serviços</h2>
          <p className="text-gray-600 font-semibold tracking-wide mt-4 text-base md:text-lg">
            Residencial • Comercial • Industrial
          </p>
          <div className="w-24 h-1.5 bg-dourado mx-auto mt-6 rounded-full"></div>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -12 }}
              className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)] relative bg-white p-8 rounded-2xl text-center transition-all shadow-[0_10px_40px_-15px_rgba(10,29,55,0.1)] hover:shadow-[0_20px_60px_-15px_rgba(197,160,89,0.2)] border border-gray-100 group overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-azul-escuro to-dourado opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-center mb-8">
                <div className="p-4 bg-cinza-claro rounded-2xl group-hover:bg-azul-escuro transition-colors duration-300">
                  <service.icon size={40} className="text-azul-escuro group-hover:text-dourado transition-colors duration-300" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-azul-escuro mb-4 min-h-[3.5rem] flex items-center justify-center leading-tight">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed flex-grow">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
