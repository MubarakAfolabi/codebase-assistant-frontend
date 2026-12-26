import { Question } from "@/types/questions";
import { ChevronRight } from "lucide-react";

type Props = {
  question: Question;
};

export default function QuestionCard({ question }: Props) {
  return (
    <li className="flex items-center justify-between bg-panel text-lg ring ring-line p-4 rounded-lg">
      <div>
        <p>{question.question}</p>
        <p className="hidden lg:block text-sm text-muted">
          {question.category}
        </p>
      </div>
      <button className="lg:hidden text-muted cursor-pointer">
        <ChevronRight />
      </button>
    </li>
  );
}
