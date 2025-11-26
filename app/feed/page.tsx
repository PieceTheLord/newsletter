import { remark } from "remark";
import html from "remark-html";
import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";
import { Card, CardContent } from "@/components/ui/card";
import "./feed.css";
import Link from "next/link";

interface DataType {
  link: string;
  text: string;
}

function parseFirstHeader(markdown: string): string {
  const lines = markdown.split("\n");
  return lines[0];
}

async function NewsDetails() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("news")
    .select("text, link")
    .overrideTypes<DataType[]>();

  if (!data) return "There's no news";
  if (error) return "Something went wrong";
  console.log();

  return (
    <>
      {data.map(async (item) => {
        return (
          <Card>
            <CardContent className="py-6 px-6 max-w-3xl">
              <Link
                href={`feed/${item.link
                  .split("/")
                  .filter((item, index) => index > 2 && item != "")
                  .join("-")}?link=${item.link}`}
              >
                <div
                  dangerouslySetInnerHTML={{
                    __html: (
                      await remark()
                        .use(html)
                        .process(parseFirstHeader(item.text))
                    ).toString(),
                  }}
                ></div>
              </Link>
            </CardContent>
          </Card>
        );
      })}
    </>
  );
}

export default async function ProtectedPage() {
  return (
    <div className="flex-1 w-full flex flex-col gap-12 h-[2000px]">
      <Suspense fallback={<p>Loading...</p>}>
        <NewsDetails />
      </Suspense>
    </div>
  );
}
