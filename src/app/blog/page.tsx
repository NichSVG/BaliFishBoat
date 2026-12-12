import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getBlogPosts } from "@/lib/data";
import { getBlogImage } from "@/lib/blogImages";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/constants";
import { BLUR_PLACEHOLDER } from "@/lib/ui-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Bali Fishing Blog — Tips, Species & Seasonal Guides",
  description:
    "Bali fishing blog with species guides, seasonal tips, and local knowledge from captains who fish Serangan waters daily.",
  alternates: { canonical: "/blog" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Bali Fishing Blog — Tips, Species & Seasonal Guides",
    description:
      "Bali fishing blog with species guides, seasonal tips, and local knowledge from Serangan captains.",
    url: `${SITE_URL}/blog`,
  },
  twitter: {
    images: [DEFAULT_OG_IMAGE.url],
    card: "summary_large_image",
    title: "Bali Fishing Blog — Tips, Species & Seasonal Guides",
    description:
      "Bali fishing blog with species guides, seasonal tips, and local knowledge from Serangan captains.",
  },
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
      <div className="mb-10 lg:mb-14 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-600 mb-3">Blog</p>
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight text-primary-950 mb-4">
          Fishing Blog
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          Species guides, seasonal tips, and what to expect on the water — straight from the
          captains at BaliFishBoat.
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="text-center text-slate-500 py-12">No blog posts yet. Check back soon.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((post) => {
            const cover = getBlogImage(post);
            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl bg-white border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Cover photo */}
                <div className="relative h-40 bg-slate-100 overflow-hidden">
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    placeholder="blur"
                    blurDataURL={BLUR_PLACEHOLDER}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-primary-950/10 to-transparent" />
                  <span className="absolute top-4 left-4 inline-block rounded-full bg-gold-400 px-3 py-1 text-xs font-semibold text-primary-950">
                    {post.primaryKeyword}
                  </span>
                </div>
                <div className="flex flex-col grow p-6">
                  <h2 className="font-display text-xl text-primary-950 group-hover:text-primary-600 transition-colors mb-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-4">
                    {post.metaDescription}
                  </p>
                  <time className="mt-auto text-xs text-slate-400" dateTime={post.publishedAt}>
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
