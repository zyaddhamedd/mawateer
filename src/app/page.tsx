import HeroCanvas from "@/components/HeroCanvas";
import Categories from "@/components/Categories";
import WaterJourney from "@/components/WaterJourney";
import Products from "@/components/Products";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col overflow-visible bg-black">
      <HeroCanvas />
      <Categories />
      <WaterJourney />
      <Products />
      
      {/* Footer / Extra spacing for demonstration */}
      <footer className="py-12 border-t border-white/10 text-center text-gray-500 relative z-20 bg-black">
        <p>© {new Date().getFullYear()} الاتحاد لمواتير المياه. جميع الحقوق محفوظة.</p>
      </footer>
    </main>
  );
}
