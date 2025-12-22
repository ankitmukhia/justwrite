import { Docs } from "@/components/docs";

interface Params {
  params: Promise<{ slug: string }>;
}

export default async function Page({ params }: Params) {
  const slug = (await params).slug;

  return <Docs slug={slug} />;
}
