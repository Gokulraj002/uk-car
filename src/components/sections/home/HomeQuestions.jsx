"use client";

import { FaqList, useFaqs } from "@/components/ui/FaqList";

export function HomeQuestions() {
  return <FaqList items={useFaqs("faqs").slice(0, 5)} />;
}
