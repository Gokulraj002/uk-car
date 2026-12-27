import { notFound } from "next/navigation";
import { ServiceView } from "@/components/service/ServiceView";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageBySlug, serviceHref, servicePages } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";

export const dynamicParams = false;
export const generateStaticParams = () => servicePages.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const page = pageBySlug((await params).slug);
  return page ? pageMetadata({ path: serviceHref(page), title: page.title, description: page.description, image: page.image }) : {};
}

export default async function ServiceLanding({ params }) {
  const page = pageBySlug((await params).slug);
  if (!page) notFound();
  return (
    <>
      <JsonLd data={serviceSchema(page)} />
      <ServiceView id={page.id} />
    </>
  );
}
