import Hero from "@/components/home/Hero";
import QuestionCard from "@/components/home/QuestionCard";
import QuestionForm from "@/components/home/QuestionForm";
import Header from "@/components/layout/Header";
import { questionArr } from "@/data/questions";

export default function Home() {
  return (
    <div className="min-h-dvh flex flex-col gap-4 lg:h-dvh lg:items-center lg:justify-center">
      <Header />

      <main className="flex-1 flex flex-col w-full lg:flex-none lg:max-w-4xl">
        <Hero />

        <section className="lg:hidden flex-1 px-4 space-y-4">
          <p className="text-muted">TRY ASKING</p>

          <ul className="space-y-4">
            {questionArr.map((question) => (
              <QuestionCard key={question.question} question={question} />
            ))}
          </ul>
        </section>

        <div className="mt-auto space-y-2 lg:mt-0 lg:space-y-6 p-4 w-full">
          <QuestionForm />

          <ul className="hidden lg:grid lg:grid-cols-2 w-full gap-4">
            {questionArr.map((question) => (
              <QuestionCard key={question.question} question={question} />
            ))}
          </ul>

          <p className="text-sm text-center text-muted">
            AI answers can be wrong. Check the linked lines.
          </p>
        </div>
      </main>
    </div>
  );
}
