import Home from "@/components/home/Home";
import Header from "@/components/layout/Header";

export default function Page() {
  return (
    <div className="flex h-dvh flex-col">
      <Header />
      <Home />
    </div>
  );
}
