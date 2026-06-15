import ThemeToggle from "./components/ThemeToggle";
import Section1 from "./components/Section1";
import Section2 from "./components/Section2";

export default function Home() {
  return (
    <main>
      <ThemeToggle />
      <Section1 />
      <Section2 />
    </main>
  );
}
