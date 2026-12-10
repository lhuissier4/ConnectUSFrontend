import type { ComponentPropsWithoutRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * react-markdown passe une prop `node` (AST) à chaque composant personnalisé :
 * l'étaler sur un élément DOM produirait `node="[object Object]"` dans le HTML.
 */
function domProps<T extends object>(props: T): Omit<T, "node"> {
  const rest = { ...props } as Record<string, unknown>;
  delete rest.node;
  return rest as Omit<T, "node">;
}

/** Rendu du markdown des CGU (composant serveur, sans état). */
export function TermsContent({ content }: { content: string }) {
  return (
    <div className="space-y-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: (p: ComponentPropsWithoutRef<"h1">) => (
            <h1 className="text-xl font-semibold text-black dark:text-zinc-50" {...domProps(p)} />
          ),
          h2: (p: ComponentPropsWithoutRef<"h2">) => (
            <h2 className="pt-2 text-base font-semibold text-black dark:text-zinc-50" {...domProps(p)} />
          ),
          ul: (p: ComponentPropsWithoutRef<"ul">) => (
            <ul className="list-disc space-y-1 pl-5" {...domProps(p)} />
          ),
          ol: (p: ComponentPropsWithoutRef<"ol">) => (
            <ol className="list-decimal space-y-1 pl-5" {...domProps(p)} />
          ),
          blockquote: (p: ComponentPropsWithoutRef<"blockquote">) => (
            <blockquote
              className="border-l-2 border-zinc-300 pl-3 italic text-zinc-500 dark:border-zinc-700"
              {...domProps(p)}
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
