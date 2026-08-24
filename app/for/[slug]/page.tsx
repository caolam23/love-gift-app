import { getGiftData } from "@/data/gifts";
import { Experience } from "@/components/experience/Experience";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function GiftPage({ params }: PageProps) {
  const { slug } = await params;
  const giftData = getGiftData(slug);

  if (!giftData) {
    notFound();
  }

  return <Experience data={giftData} />;
}
