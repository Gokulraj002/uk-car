import { Suspense } from "react";
import { AddedService } from "@/components/service/AddedService";

export const metadata = { title: "Our services | Detail Circuit" };

/** Services added in the admin panel after the build: /services/more/?service=their-id */
export default function MoreServices() {
  return <Suspense><AddedService /></Suspense>;
}
