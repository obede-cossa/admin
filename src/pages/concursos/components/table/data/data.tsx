import getCategorias from "@/services/concursos/get-categorias"
// import DynamicIcon from "@/components/dynamic-icon"
import * as Icon from 'lucide-react'
import { ComponentType } from "react";

export const labels = [
    {
        value: 'publico',
        label: "Público"
    },
    {
        value: 'privado',
        label: "Privado"
    },

]

export const categorias = [
    ...getCategorias(30, 'concurso').map((v) => {
      const LucideIcon = Icon[v.icon as keyof typeof Icon] as ComponentType<{ className?: string }>;
  
      return {
        value: v.name,
        label: v.name,
        icon: LucideIcon,
      };
    }),
  ];