"use client";
import { createClient } from "@/lib/supabase/client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { remark } from "remark";
import html from "remark-html";
import Link from "next/link";

export default function Page({
  params,
}: {
  params: Promise<{ newsid: string }>;
}) {
  const [data, setData] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const supabase = createClient();
  const searchParams = useSearchParams();

  useEffect(() => {
    async function fetchData() {
      try {
        const { data: responseData, error } = await supabase
          .from("news")
          .select("text")
          .like("link", searchParams.get("link")!);

        if (error) {
          setError(error.message);
        } else {
          const processedHtml = (
            await remark().use(html).process(responseData[0].text)
          ).toString();
          setData(processedHtml);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!data) {
    return <p>No data available.</p>;
  }

  console.log(data);

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <div className="flex flex-col gap-y-8">
        <div dangerouslySetInnerHTML={{ __html: data }}></div>
        <Link href={"/feed"} className=" no-underline w-fit text-xs">Close</Link>
      </div>
    </Suspense>
  );
}
