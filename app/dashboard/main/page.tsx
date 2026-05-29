import { SimpleWidget } from "@/components";
import { WidgetsGrid } from "@/components/dasboard/WidgetsGrid";


export const metadata = {
 title: 'Admin Dashboard',
 description: 'Admin Dashboard',
};

export default function NamePage() {
  return (
    <div className="text-black text-center">
      <h1 className="mt-2 text-3xl">Dashboard</h1>
      <span className="text-xl">Informacion general</span>
      <WidgetsGrid></WidgetsGrid>
    </div>
  );
}