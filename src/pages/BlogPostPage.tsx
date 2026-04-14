import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Mail,
  Copy,
  User,
  ExternalLink,
  Share2,
  Check,
  BookOpen,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogPosts, categories } from "@/data/blogPosts";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

// Custom SVG icons for LinkedIn and X (Twitter)
const LinkedInIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const XIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768" />
    <path d="M14.667 8l5.333 -4" />
  </svg>
);

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const post = blogPosts.find((p) => p.slug === slug);

  // Scroll to hash on load
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, []);

  if (!post) return <Navigate to="/blog" replace />;

  const cat = categories[post.category];

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    toast({
      title: "Link copied!",
      description: "Share this article with your network.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const related = blogPosts
    .filter(
      (p) =>
        p.slug !== post.slug &&
        (p.category === post.category ||
          p.tags.some((t) => post.tags.includes(t))),
    )
    .slice(0, 3);

  // Parse headings for TOC
  const headings = post.content
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => {
      const text = line.replace(/^##\s+/, "");
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      return { text, id };
    });

  // Calculate estimated read time more accurately
  const wordCount = post.content.split(/\s+/).length;
  const readTimeMinutes = Math.ceil(wordCount / 200); // 200 words per minute

  // Render markdown-like content to JSX
  const renderContent = (content: string) => {
    const blocks: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeLines: string[] = [];
    let codeLanguage = "";
    let inTable = false;
    let tableRows: string[] = [];

    const lines = content.split("\n");

    const flushTable = () => {
      if (tableRows.length === 0) return;
      const headerCells = tableRows[0]
        .split("|")
        .map((c) => c.trim())
        .filter(Boolean);
      const dataRows = tableRows.slice(2);
      blocks.push(
        <div key={`table-${blocks.length}`} className="overflow-x-auto my-6">
          <table className="w-full text-sm border border-border rounded-lg">
            <thead>
              <tr className="bg-muted/50">
                {headerCells.map((cell, ci) => (
                  <th
                    key={ci}
                    className="px-4 py-3 text-left text-foreground font-semibold border-b border-border"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dataRows.map((row, ri) => {
                const cells = row
                  .split("|")
                  .map((c) => c.trim())
                  .filter(Boolean);
                return (
                  <tr
                    key={ri}
                    className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                  >
                    {cells.map((cell, ci) => (
                      <td key={ci} className="px-4 py-3 text-muted-foreground">
                        {cell}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>,
      );
      tableRows = [];
      inTable = false;
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Code blocks
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          blocks.push(
            <div key={`code-${blocks.length}`} className="my-6 relative">
              {codeLanguage && (
                <span className="absolute right-3 top-3 text-[10px] font-mono text-muted-foreground bg-muted/80 px-2 py-0.5 rounded">
                  {codeLanguage}
                </span>
              )}
              <pre className="rounded-lg bg-muted/70 border border-border p-4 overflow-x-auto">
                <code className="text-sm font-mono text-foreground whitespace-pre">
                  {codeLines.join("\n")}
                </code>
              </pre>
            </div>,
          );
          codeLines = [];
          inCodeBlock = false;
          codeLanguage = "";
        } else {
          if (inTable) flushTable();
          codeLanguage = line.slice(3).trim();
          inCodeBlock = true;
        }
        continue;
      }
      if (inCodeBlock) {
        codeLines.push(line);
        continue;
      }

      // Table detection
      if (line.includes("|") && line.trim().startsWith("|")) {
        inTable = true;
        tableRows.push(line);
        continue;
      }
      if (inTable) {
        flushTable();
      }

      // Headings with anchor links
      if (line.startsWith("## ")) {
        const text = line.slice(3);
        const id = text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        blocks.push(
          <h2
            key={`h2-${blocks.length}`}
            id={id}
            className="group text-2xl font-bold text-foreground mt-12 mb-4 scroll-mt-24"
          >
            {text}
            <a
              href={`#${id}`}
              className="ml-2 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-primary transition-opacity"
            >
              #
            </a>
          </h2>,
        );
        continue;
      }
      if (line.startsWith("### ")) {
        const text = line.slice(4);
        const id = text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        blocks.push(
          <h3
            key={`h3-${blocks.length}`}
            id={id}
            className="group text-xl font-semibold text-foreground mt-8 mb-3 scroll-mt-24"
          >
            {text}
            <a
              href={`#${id}`}
              className="ml-2 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-primary transition-opacity text-base"
            >
              #
            </a>
          </h3>,
        );
        continue;
      }

      // Blockquote
      if (line.startsWith("> ")) {
        blocks.push(
          <blockquote
            key={`bq-${blocks.length}`}
            className="my-6 border-l-4 border-primary pl-5 py-3 bg-primary/5 rounded-r-lg text-muted-foreground"
          >
            <p className="leading-relaxed">{renderInline(line.slice(2))}</p>
          </blockquote>,
        );
        continue;
      }

      // Info boxes (!> for info)
      if (line.startsWith("!> ")) {
        blocks.push(
          <div
            key={`info-${blocks.length}`}
            className="my-6 p-4 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-start gap-3"
          >
            <span className="text-blue-500 text-lg">ℹ️</span>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">
              {renderInline(line.slice(3))}
            </p>
          </div>,
        );
        continue;
      }

      // Warning boxes (!!> for warning)
      if (line.startsWith("!!> ")) {
        blocks.push(
          <div
            key={`warning-${blocks.length}`}
            className="my-6 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/30 flex items-start gap-3"
          >
            <span className="text-yellow-500 text-lg">⚠️</span>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">
              {renderInline(line.slice(4))}
            </p>
          </div>,
        );
        continue;
      }

      // List items
      if (line.startsWith("- ")) {
        const items: string[] = [line.slice(2)];
        while (i + 1 < lines.length && lines[i + 1].startsWith("- ")) {
          i++;
          items.push(lines[i].slice(2));
        }
        blocks.push(
          <ul key={`ul-${blocks.length}`} className="my-5 ml-4 space-y-2">
            {items.map((item, idx) => (
              <li
                key={idx}
                className="text-muted-foreground leading-relaxed flex items-start gap-3"
              >
                <span className="text-primary mt-2 text-xs">▸</span>
                <span className="flex-1">{renderInline(item)}</span>
              </li>
            ))}
          </ul>,
        );
        continue;
      }

      // Numbered list
      if (/^\d+\.\s/.test(line)) {
        const items: string[] = [line.replace(/^\d+\.\s/, "")];
        while (i + 1 < lines.length && /^\d+\.\s/.test(lines[i + 1])) {
          i++;
          items.push(lines[i].replace(/^\d+\.\s/, ""));
        }
        blocks.push(
          <ol
            key={`ol-${blocks.length}`}
            className="my-5 ml-4 space-y-2 list-decimal list-inside marker:text-primary marker:font-mono"
          >
            {items.map((item, idx) => (
              <li
                key={idx}
                className="text-muted-foreground leading-relaxed pl-2"
              >
                {renderInline(item)}
              </li>
            ))}
          </ol>,
        );
        continue;
      }

      // Horizontal rule
      if (line === "---" || line === "***") {
        blocks.push(
          <hr key={`hr-${blocks.length}`} className="my-8 border-border" />,
        );
        continue;
      }

      // Empty line
      if (line.trim() === "") continue;

      // Paragraph
      blocks.push(
        <p
          key={`p-${blocks.length}`}
          className="text-muted-foreground leading-relaxed mb-5"
        >
          {renderInline(line)}
        </p>,
      );
    }
    if (inTable) flushTable();

    return blocks;
  };

  const renderInline = (text: string) => {
    const parts: React.ReactNode[] = [];
    const regex = /(\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\))/g;
    let last = 0;
    let match: RegExpExecArray | null;
    let key = 0;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > last) parts.push(text.slice(last, match.index));
      if (match[2]) {
        // Bold
        parts.push(
          <strong key={key++} className="text-foreground font-semibold">
            {match[2]}
          </strong>,
        );
      } else if (match[3]) {
        // Inline code
        parts.push(
          <code
            key={key++}
            className="px-1.5 py-0.5 rounded bg-muted text-primary font-mono text-sm"
          >
            {match[3]}
          </code>,
        );
      } else if (match[4] && match[5]) {
        // Link
        parts.push(
          <a
            key={key++}
            href={match[5]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            {match[4]}
          </a>,
        );
      }
      last = match.index + match[0].length;
    }
    if (last < text.length) parts.push(text.slice(last));
    return parts.length ? parts : text;
  };

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Back */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to all articles
          </Link>

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className={`text-xs font-mono px-3 py-1 rounded-full border ${cat?.badgeClass ?? "bg-muted text-muted-foreground border-border"}`}
              >
                {post.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" /> {readTimeMinutes} min read
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <BookOpen className="h-3.5 w-3.5" /> {wordCount} words
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
              {post.title}
            </h1>

            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-8 border-b border-border">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" /> {formatDate(post.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4" /> Dhanasekar Venkatesan
                </span>
              </div>

              {/* Share buttons */}
              <div className="flex items-center gap-1">
                <span className="text-xs text-muted-foreground mr-1 flex items-center gap-1">
                  <Share2 className="h-3 w-3" /> Share:
                </span>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md bg-muted/50 hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                  title="Share on LinkedIn"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md bg-muted/50 hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                  title="Share on X (Twitter)"
                >
                  <XIcon />
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`Check out this article: ${window.location.href}`)}`}
                  className="p-2 rounded-md bg-muted/50 hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                  title="Share via Email"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <button
                  onClick={copyLink}
                  className="p-2 rounded-md bg-muted/50 hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                  title="Copy link"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </motion.header>

          {/* Table of Contents */}
          {headings.length > 2 && (
            <motion.nav
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-10 p-5 rounded-lg bg-gradient-card border border-border"
            >
              <h4 className="text-sm font-semibold text-foreground mb-3 font-mono flex items-center gap-2">
                <span className="text-primary">//</span> On this page
              </h4>
              <ol className="space-y-1.5">
                {headings.map((h, idx) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .getElementById(h.id)
                          ?.scrollIntoView({ behavior: "smooth" });
                        history.pushState(null, "", `#${h.id}`);
                      }}
                    >
                      <span className="text-xs text-primary font-mono opacity-60 group-hover:opacity-100 transition-opacity">
                        {idx + 1}.
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform">
                        {h.text}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </motion.nav>
          )}

          {/* Tags */}
          {post.tags.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="mb-8"
            >
              <div className="flex items-center gap-2 mb-2">
                <Tag className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                  Topics
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2.5 py-1 rounded-full bg-muted/50 text-muted-foreground border border-border/50"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Article Content */}
          <motion.article
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="prose-custom"
          >
            {renderContent(post.content)}
          </motion.article>

          {/* Post footer with share again */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <p className="text-sm text-muted-foreground">
                Found this helpful? Share it with others!
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-md bg-muted/50 hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2"
                >
                  <LinkedInIcon /> Share on LinkedIn
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-md bg-muted/50 hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2"
                >
                  <XIcon /> Share on X
                </a>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 p-6 rounded-lg bg-gradient-to-br from-primary/5 via-secondary/5 to-transparent border border-primary/20 text-center">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Need help with your cloud infrastructure?
            </h3>
            <p className="text-sm text-muted-foreground mb-4 max-w-md mx-auto">
              I help teams build secure, scalable systems on AWS. Let's discuss
              your project.
            </p>
            <Link to="/contact">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">
                Work with me
              </Button>
            </Link>
          </div>

          {/* Author Bio */}
          <div className="mt-10 p-6 rounded-lg bg-gradient-card border border-border flex items-start gap-5">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border-2 border-primary/30">
              <User className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-lg">
                Dhanasekar Venkatesan
              </p>
              <p className="text-xs text-primary font-mono mb-2">
                AWS Cloud Manager
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                7+ years of experience in cloud infrastructure, DevOps, and
                cybersecurity. I hold 10+ certifications across AWS, Kubernetes,
                and security. I write about practical cloud solutions and best
                practices.
              </p>
              <div className="flex gap-3 mt-3">
                <a
                  href="mailto:dhanasekarvill5@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-1"
                >
                  <Mail className="h-3.5 w-3.5" /> Email
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-1"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Related Posts */}
          {related.length > 0 && (
            <div className="mt-16">
              <h3 className="text-xl font-bold text-foreground mb-6 font-mono">
                <span className="text-primary">//</span> More articles you might
                like
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map((rp) => {
                  const rc = categories[rp.category];
                  return (
                    <Link
                      key={rp.slug}
                      to={`/blog/${rp.slug}`}
                      className="group p-5 rounded-lg bg-gradient-card border border-border hover:border-primary/30 transition-all hover:shadow-md"
                    >
                      <span
                        className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${rc?.badgeClass ?? "bg-muted text-muted-foreground border-border"}`}
                      >
                        {rp.category}
                      </span>
                      <h4 className="text-sm font-semibold text-foreground mt-3 group-hover:text-primary transition-colors leading-snug line-clamp-2">
                        {rp.title}
                      </h4>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-muted-foreground">
                          {rp.readingTime} min read
                        </span>
                        <span className="text-primary text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                          Read <ArrowLeft className="h-3 w-3 rotate-180" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;
