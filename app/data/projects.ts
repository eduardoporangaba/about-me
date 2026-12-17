/**
 * Projetos exibidos na seção "Projetos" da Home.
 *
 * Para adicionar um projeto, copie um item e preencha os campos.
 * - `repo` e `demo` são opcionais: sem eles, o card mostra `note`.
 * - `image` é opcional: coloque o arquivo em /public/projects/ e
 *   informe o caminho (ex.: "/projects/meu-app.png").
 */
export type Project = {
  title: string;
  description: string;
  tags: string[];
  status: string;
  repo?: string;
  demo?: string;
  image?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    title: "Portfólio pessoal",
    description:
      "Este site. Next.js com App Router, design system em tokens no Tailwind v4 e animações com Framer Motion que respeitam a preferência por menos movimento.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "Em evolução",
    repo: "https://github.com/eduardoporangaba/about-me",
  },
  {
    title: "Cadastro de dispositivos",
    description:
      "Tela de cadastro de dispositivos no sistema web interno da Joinville Implementos, integrada ao back-end da empresa.",
    tags: ["React", "TypeScript", "Node.js"],
    status: "Projeto interno",
    note: "Código privado da empresa",
  },
];

/** Card final convidando a acompanhar os próximos projetos. */
export const moreProjectsHref = "https://github.com/eduardoporangaba";
