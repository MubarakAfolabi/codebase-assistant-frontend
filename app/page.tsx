import Hero from "@/components/home/Hero";
import QuestionCard from "@/components/home/QuestionCard";
import Header from "@/components/layout/Header";
import { questionArr } from "@/data/questions";

export default function Home() {
  return (
    <div className="space-y-4">
      <Header />
      <Hero />

      <section className="px-4 space-y-4">
        <p className="text-muted">TRY ASKING</p>

        <ul className="space-y-4">
          {questionArr.map((question) => (
            <QuestionCard key={question.question} question={question} />
          ))}
        </ul>
      </section>
    </div>
  );
}
