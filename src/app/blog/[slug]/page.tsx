import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/data";
import { getBlogImage } from "@/lib/blogImages";
import { BLUR_PLACEHOLDER } from "@/lib/ui-data";
import { ArrowLeft, Calendar, Tag, Clock, Fish } from "lucide-react";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import SchemaMarkup from "@/components/SchemaMarkup";
import { generateBlogPostSchema, generateBreadcrumbSchema } from "@/lib/structured-data";
import { getRelatedTrips } from "@/lib/related";
import { SITE_URL, SITE_NAME } from "@/lib/constants";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  const cover = getBlogImage(post);
  const ogImage = post.ogImage?.asset?.url
    ? {
        url: post.ogImage.asset.url,
        width: 1200,
        height: 630,
        alt: post.ogImage.alt || `${post.title} — ${SITE_NAME}`,
      }
    : {
        url: `${SITE_URL}${cover.src}`,
        width: 1200,
        height: 630,
        alt: cover.alt,
      };
  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      url: `${SITE_URL}/blog/${slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
      images: [ogImage.url],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedTrips = getRelatedTrips(post);
  const cover = getBlogImage(post);
  const blogSchema = generateBlogPostSchema(post);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: post.title, url: `/blog/${slug}` },
  ]);

  const readMinutes = Math.max(2, Math.ceil(post.body.split(/\s+/).length / 200));

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <SchemaMarkup schema={[blogSchema, breadcrumbSchema]} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/blog" className="hover:text-primary-600 transition-colors">Blog</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-primary-950 font-medium truncate max-w-[50vw]">{post.title}</span>
      </nav>

      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Blog
      </Link>

      <header className="mb-10">
        <h1 className="font-display text-3xl sm:text-4xl tracking-tight text-primary-950 mb-4">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {readMinutes} min read
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Tag className="h-4 w-4" />
            {post.primaryKeyword}
          </span>
        </div>
      </header>

      <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 mb-10">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
          placeholder="blur"
          blurDataURL={BLUR_PLACEHOLDER}
        />
      </div>

      <MarkdownRenderer content={post.body} />

      {(post.secondaryKeywords?.length ?? 0) > 0 && (
        <footer className="mt-12 pt-8 border-t border-slate-200">
          <div className="flex flex-wrap gap-2">
            {post.secondaryKeywords?.map((kw) => (
              <span
                key={kw}
                className="inline-block rounded-full bg-primary-50 border border-primary-100 px-3 py-1 text-xs font-medium text-primary-800"
              >
                {kw}
              </span>
            ))}
          </div>
        </footer>
      )}

      {/* End-of-post CTA */}
      <div className="mt-12 rounded-2xl bg-primary-950 text-white p-8 text-center">
        <Fish className="h-8 w-8 text-gold-400 mx-auto mb-3" />
        <h2 className="font-display text-2xl mb-2">Fish these waters yourself</h2>
        <p className="text-slate-300 mb-6 max-w-md mx-auto">
          We run private charters out of Serangan every day — all-inclusive, hotel pickup,
          you keep the catch.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link
            href="/trips"
            className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary-950 hover:bg-sand-100 transition-colors"
          >
            Explore Trip Packages
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border-2 border-white/30 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Make an Inquiry
          </Link>
        </div>
      </div>

      {relatedTrips.length > 0 && (
        <div className="mt-8">
          <h2 className="font-display text-xl text-primary-950 mb-4">Related Trips</h2>
          <div className="flex flex-wrap gap-3">
            {relatedTrips.map((t) => (
              <Link
                key={t.slug}
                href={`/trips/${t.slug}`}
                className="rounded-full bg-white border border-slate-200 px-4 py-2 text-sm font-semibold text-primary-700 hover:border-primary-400 hover:bg-primary-50 transition-colors"
              >
                {t.label} →
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}