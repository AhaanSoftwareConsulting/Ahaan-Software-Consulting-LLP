import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import DOMPurify from "dompurify"; // npm i dompurify
import { getPolicyBySlug } from "../../../api/WordpressAPI";
import type { WPCustomPost } from "../../../api/WordpressAPI";
import { SEO } from "../../seo/SEO";

// WordPress returns HTML entities (&#8217; &amp;), so convert to plain text for title/SEO
const toText = (html: string) =>
  new DOMParser().parseFromString(html, "text/html").body.textContent?.trim() ?? "";

export function PolicyDetails() {
  const { slug } = useParams<{ slug: string }>();
  const [policy, setPolicy] = useState<WPCustomPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false; // stops an old response overwriting a newer page
    setLoading(true);
    getPolicyBySlug(slug)
      .then((data) => { if (!cancelled) setPolicy(data); })
      .catch(() => { if (!cancelled) setPolicy(null); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [slug]);

  // hooks must run before any early return
  const html = useMemo(
    () => (policy ? DOMPurify.sanitize(policy.content.rendered) : ""),
    [policy],
  );

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6" aria-busy="true">
        <div className="h-8 w-2/3 animate-pulse rounded bg-gray-200" />
        <div className="mt-6 space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-4 animate-pulse rounded bg-gray-200" />
          ))}
        </div>
      </div>
    );
  }

  if (!policy) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h2 className="text-xl font-semibold">Policy not found</h2>
        <Link to="/" className="text-amber-700 underline">Back to home</Link>
      </div>
    );
  }

  const title = toText(policy.title.rendered);
  const banner = policy._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? "";
  const description =
    toText(policy.content.rendered).slice(0, 160) ||
    "Read our official policy terms and conditions.";

  return (
    <>
      <SEO title={title} description={description} path={`/policy/${slug}`} />

      {/* Banner: min-height instead of fixed 420px, so long titles never get clipped */}
      <section
        className="relative flex min-h-[200px] items-center bg-gray-900 bg-cover bg-center py-10 sm:min-h-[280px] lg:min-h-[380px]"
        style={banner ? { backgroundImage: `url("${banner}")` } : undefined}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="max-w-3xl break-words text-2xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="bg-gray-100 py-10 sm:py-14 lg:py-20">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white p-5 shadow-lg sm:p-8 lg:p-12">
            <div
              className="
                prose prose-base lg:prose-lg max-w-none
                break-words [overflow-wrap:anywhere]
                prose-headings:font-bold prose-headings:text-gray-900
                prose-p:text-gray-700 prose-li:text-gray-700
                prose-a:text-amber-700 prose-a:no-underline hover:prose-a:underline
                prose-img:h-auto prose-img:max-w-full
                prose-pre:overflow-x-auto
                prose-table:block prose-table:overflow-x-auto
                [&_iframe]:max-w-full
              "
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        </div>
      </section>
    </>
  );
}