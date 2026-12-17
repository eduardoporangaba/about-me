/**
 * Experiências exibidas na linha do tempo da Home, da mais recente
 * para a mais antiga. `current: true` destaca a posição atual.
 */
export type Experience = {
  role: string;
  company: string;
  area: string;
  period: string;
  current?: boolean;
  highlights: string[];
  skills: string[];
};

export const experiences: Experience[] = [
  {
    role: "Assistente de T.I. Júnior",
    company: "Joinville Implementos",
    area: "T.I.",
    period: "Set 2025 — atual",
    current: true,
    highlights: [
      "Desenvolvi a tela de cadastro de dispositivos do sistema web interno da empresa, com React, TypeScript e Node.js.",
      "Suporte e manutenção de software e hardware para os colaboradores.",
      "Cuidado da infraestrutura: rede, servidores e estações de trabalho.",
    ],
    skills: ["React", "TypeScript", "Node.js", "Redes", "Suporte"],
  },
  {
    role: "Jovem Aprendiz de ADM/T.I.",
    company: "Joinville Implementos",
    area: "Aprendiz",
    period: "Out 2024 — Ago 2025",
    highlights: [
      "Rotina de verificação da rede Wi-Fi, dos ramais e dos e-mails.",
      "Uso de sistema ERP: controle de estoque, cadastros e gestão de materiais.",
      "Primeiros passos em manutenção de hardware e software.",
    ],
    skills: ["ERP", "Estoque", "Hardware"],
  },
];
