import Hero from "@/components/home/Hero";
import QuestionCard from "@/components/home/QuestionCard";
import QuestionForm from "@/components/home/QuestionForm";
import Header from "@/components/layout/Header";
import { questionArr } from "@/data/questions";

export default function Home() {
  return (
    <div className="h-dvh flex flex-col gap-4">
      <Header />
      <Hero />

      <section className="flex-1 px-4 space-y-4">
        <p className="text-muted">TRY ASKING</p>

        <ul className="space-y-4">
          {questionArr.map((question) => (
            <QuestionCard key={question.question} question={question} />
          ))}
        </ul>
      </section>

      <div className="space-y-2 shrink-0 p-4">
        <QuestionForm />
        <p className="text-sm text-center text-muted">
          AI answers can be wrong. Check the linked lines.
        </p>
      </div>
    </div>
  );
}
