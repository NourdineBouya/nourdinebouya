// components/ServiceAccordion.tsx
"use client";
import {
  BarChart3,
  FileSpreadsheet,
  PieChart,
  MailCheck,
  MapPin,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const services = [
  {
    icon: <BarChart3 className="h-5 w-5 text-pink-500" />,
    title: "Tableaux de bord dynamiques",
    description: "Création de tableaux interactifs pour analyser vos performances en temps réel.",
  },
  {
    icon: <FileSpreadsheet className="h-5 w-5 text-pink-500" />,
    title: "Automatisation Excel",
    description: "Automatiser vos fichiers Excel avec des macros, formules avancées ou Power Query.",
  },
  {
    icon: <PieChart className="h-5 w-5 text-pink-500" />,
    title: "Visualisations percutantes",
    description: "Des graphiques clairs et impactants pour vos réunions ou présentations.",
  },
  {
    icon: <BarChart3 className="h-5 w-5 text-pink-500" />,
    title: "Analyse & optimisation",
    description: "Analyse des données pour prendre des décisions stratégiques et améliorer vos KPI.",
  },
  {
    icon: <MailCheck className="h-5 w-5 text-pink-500" />,
    title: "Missions à distance ou sur place",
    description: "Disponible pour des interventions en ligne ou en présentiel selon vos besoins.",
  },
  {
    icon: <MapPin className="h-5 w-5 text-pink-500" />,
    title: "Basé à Marrakech",
    description: "Intervention rapide partout au Maroc depuis Marrakech.",
  },
];

const ServiceAccordion = () => {
  return (
    <section className="bg-gray-800 py-12 px-8 md:px-20">
      <h2 className="text-3xl md:text-7xl text-center font-bold text-pink-500 mb-10">
        Mes Services
      </h2>
      <Accordion type="single" collapsible className="w-full max-w-2xl mx-auto space-y-2">
        {services.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="flex items-center gap-3 text-white text-left text-base font-medium">
              <span>{item.icon}</span>
              {item.title}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-300 px-2">
              {item.description}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="border-b-1 border-white py-2"/>
    </section>
  );
};

export default ServiceAccordion;
