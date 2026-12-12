import type { Metadata } from "next";
import { About } from "@/components/pages/About";

export const metadata: Metadata = {
  title: "Sobre mí",
  description: "Quién es Facundo Ferreyra: Técnico Universitario en Programación (UTN) y desarrollador full-stack en Reconquista, Santa Fe.",
};

export default function Page() {
  return <About />;
}
