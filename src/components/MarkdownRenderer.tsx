"use client";

import ReactMarkdown from "react-markdown";

// Body markdown is rendered below the page's single <h1>, so any `#` headings
// in the content are demoted to <h2> to avoid multiple H1s on one page.
const components = {
  h1: ({ node, ...props }: any) => <h2 className="font-display text-2xl text-primary-950 mt-10 mb-4" {...props} />,
  h2: ({ node, ...props }: any) => <h2 className="font-display text-2xl text-primary-950 mt-10 mb-4" {...props} />,
  h3: ({ node, ...props }: any) => <h3 className="font-display text-xl text-primary-950 mt-8 mb-3" {...props} />,
  p: ({ node, ...props }: any) => <p className="text-slate-700 leading-relaxed mb-4" {...props} />,
  ul: ({ node, ...props }: any) => <ul className="list-disc pl-6 mb-4 space-y-2 text-slate-700" {...props} />,
  ol: ({ node, ...props }: any) => <ol className="list-decimal pl-6 mb-4 space-y-2 text-slate-700" {...props} />,
  li: ({ node, ...props }: any) => <li className="leading-relaxed" {...props} />,
  a: ({ node, ...props }: any) => <a className="text-primary-600 font-medium hover:text-primary-700 underline-offset-4 hover:underline" {...props} />,
  strong: ({ node, ...props }: any) => <strong className="font-semibold text-primary-950" {...props} />,
  blockquote: ({ node, ...props }: any) => <blockquote className="border-l-4 border-gold-400 pl-4 italic text-slate-600 my-4" {...props} />,
  code: ({ node, ...props }: any) => <code className="bg-slate-100 rounded px-1.5 py-0.5 text-sm text-slate-800" {...props} />,
  hr: () => <hr className="my-8 border-slate-200" />,
  table: ({ node, ...props }: any) => <table className="w-full border-collapse mb-4" {...props} />,
  th: ({ node, ...props }: any) => <th className="border border-slate-200 px-4 py-2 bg-sand-50 font-semibold text-left text-primary-950" {...props} />,
  td: ({ node, ...props }: any) => <td className="border border-slate-200 px-4 py-2" {...props} />,
};

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="max-w-none">
      <ReactMarkdown components={components}>{content}</ReactMarkdown>
    </div>
  );
}
