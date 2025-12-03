import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Code, Smartphone, Server, Cpu, Globe } from "lucide-react";
import { motion, type Variants } from "framer-motion";

export default function Services() {
  const features = [
    {
      icon: <Sparkles className="w-8 h-8 text-white" />,
      title: "AI-Generated UI",
      description: "Clean, modern, responsive layouts in seconds.",
      gradient: "bg-gradient-to-tr from-purple-500 to-pink-500",
    },
    {
      icon: <Code className="w-8 h-8 text-white" />,
      title: "Developer Friendly",
      description: "Write once, scale everywhere with Tailwind.",
      gradient: "bg-gradient-to-tr from-green-400 to-blue-500",
    },
    {
      icon: <Smartphone className="w-8 h-8 text-white" />,
      title: "Fully Responsive",
      description: "Looks great on all screen sizes automatically.",
      gradient: "bg-gradient-to-tr from-yellow-400 to-orange-500",
    },
    {
      icon: <Server className="w-8 h-8 text-white" />,
      title: "Cloud-Ready",
      description: "Easily deploy and scale your projects in the cloud.",
      gradient: "bg-gradient-to-tr from-indigo-500 to-purple-500",
    },
    {
      icon: <Cpu className="w-8 h-8 text-white" />,
      title: "Performance Optimized",
      description: "Fast load times and optimized code for all devices.",
      gradient: "bg-gradient-to-tr from-red-400 to-pink-500",
    },
    {
      icon: <Globe className="w-8 h-8 text-white" />,
      title: "Global Access",
      description: "Reach users worldwide with responsive design.",
      gradient: "bg-gradient-to-tr from-teal-400 to-blue-500",
    },
  ];

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 relative">
          Our Services
        </h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((item, i) => (
            <motion.div key={i} variants={cardVariants}>
              <Card className="p-6 rounded-2xl bg-white shadow-lg transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
                <CardContent className="flex flex-col items-center text-center gap-5">
                  <div
                    className={`w-16 h-16 flex items-center justify-center rounded-full mb-2 ${item.gradient}`}
                  >
                    {item.icon}
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
