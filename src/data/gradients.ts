export type GradientAsset = {
  id: string;
  title: string;
  description: string;
  author: string;
  cssGradient: string;
  price: string;
  colorStops: string[];
  properties: string[];
  useCases: string[];
};

export const GRADIENTS: GradientAsset[] = [
  {
    id: "g-01",
    title: "Aura / 01",
    description: "Deep, resonant chromatic shifts engineered for immersive spatial design. Optimized for P3 displays.",
    author: "Studio Lumin",
    cssGradient: "radial-gradient(at 0% 0%, hsla(253,16%,7%,1) 0, transparent 50%), radial-gradient(at 50% 0%, hsla(225,39%,30%,1) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(339,49%,30%,1) 0, transparent 50%), radial-gradient(at 100% 100%, hsla(20,78%,51%,1) 0, transparent 50%), radial-gradient(at 0% 100%, hsla(222,46%,20%,1) 0, transparent 50%), #0e0024",
    price: "$49",
    colorStops: ["#120D1E", "#304369", "#722941", "#EC5E28", "#1E2A41"],
    properties: ["High Chroma", "Non-linear", "Display P3"],
    useCases: ["Hero Backgrounds", "Dark Mode Accents"]
  },
  {
    id: "g-02",
    title: "Flux / 02",
    description: "High-frequency tension maps exploring the boundaries of perceptual contrast. Cold, precise, unforgiving.",
    author: "Kinetics",
    cssGradient: "radial-gradient(at 0% 0%, hsla(217,100%,13%,1) 0, transparent 50%), radial-gradient(at 50% 100%, hsla(208,100%,35%,1) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(175,100%,32%,1) 0, transparent 50%), radial-gradient(at 100% 100%, hsla(167,100%,89%,1) 0, transparent 50%), radial-gradient(at 0% 100%, hsla(218,100%,15%,1) 0, transparent 50%), #000b1e",
    price: "$39",
    colorStops: ["#000B22", "#002146", "#00475E", "#C2FFED", "#001D3A"],
    properties: ["Cold Tone", "High Frequency", "Tension Focus"],
    useCases: ["Technical UIs", "Data Vis Presentations"]
  },
  {
    id: "g-03",
    title: "Vesper / 03",
    description: "Subtle luminance gradients designed to establish an emotional baseline for editorial interfaces.",
    author: "Vesper Labs",
    cssGradient: "radial-gradient(at 0% 0%, hsla(23,19%,10%,1) 0, transparent 50%), radial-gradient(at 50% 100%, hsla(28,18%,25%,1) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(25,15%,48%,1) 0, transparent 50%), radial-gradient(at 100% 100%, hsla(27,24%,78%,1) 0, transparent 50%), radial-gradient(at 0% 100%, hsla(23,19%,13%,1) 0, transparent 50%), #1c1815",
    price: "$59",
    colorStops: ["#1B1714", "#2B221A", "#524436", "#CFBDB2", "#27221D"],
    properties: ["Subtle Luminance", "Warm Wash", "Matte Finish"],
    useCases: ["Background Washes", "Editorial Layouts"]
  }
];
