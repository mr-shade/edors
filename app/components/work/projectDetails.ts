import {
    SiCplusplus,
    SiFramer,
    SiGithub, SiNeovim,
    SiNextdotjs,
    SiReact,
    SiRust,
    SiTailwindcss,
    SiTypescript,
    SiWebgl,
    SiZig
} from "react-icons/si";
import {IconType} from "react-icons";

export type ProjectProps = {
  id: number;
  name: string;
  description: string;
  technologies: IconType[];
  techNames: string[];
  techLinks: string[];
  github: string;
  demo: string;
  image: string;
  available: boolean;
};

export const projects = [
    {
        id: 0,
        name: "Apex SaaS Launch",
        description:
            "Successfully launched Apex SaaS with a 10x ROI. Designed high-converting interactive pages using Next.js and Framer Motion, and managed their full-funnel digital marketing strategy.",
        technologies: [SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiFramer],
        techNames: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"],
        techLinks: ["https://www.typescriptlang.org/", "https://reactjs.org/", "https://nextjs.org/", "https://tailwindcss.com/", "https://www.framer.com/motion/"],
        github: "https://github.com/karthikmudunuri/eldoraui",
        demo: "https://www.eldoraui.site/",
        image: "/projects/eldoraui.png",
        available: true,
    },
    {
        id: 1,
        name: "VR Odyssey Commerce",
        description:
            "Designed and marketed an immersive 3D retail experience that increased digital brand engagement by 320%. Built using WebGL, React, and custom interactive components.",
        technologies: [SiWebgl, SiTypescript, SiReact],
        techNames: ["WebGL", "TypeScript", "React"],
        techLinks: ["https://get.webgl.org/", "https://www.typescriptlang.org/", "https://reactjs.org/"],
        github: "https://github.com/karthikmudunuri/VRMALL",
        demo: "https://vrmalldemo.netlify.app/",
        image: "/projects/vrmall.png",
        available: true,
    },
];
