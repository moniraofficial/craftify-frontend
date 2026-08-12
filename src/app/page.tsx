import { Benefits } from "@/components/Benefits";
import { Hero } from "@/components/Hero";
import { PopularCategories } from "@/components/PopularCategories";
import { ProductCard } from "@/components/ProductCard";
import { Badge } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Hero />
<Benefits />
<PopularCategories />
    </main>
  );
}
