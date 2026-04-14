import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  Clock,
  ArrowRight,
  Calendar,
  BookOpen,
  TrendingUp,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { blogPosts, categories } from "@/data/blogPosts";

const allCategories = ["All", ...Object.keys(categories)];

const BlogPage = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesSearch =
        !search ||
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  // Calculate category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    blogPosts.forEach((post) => {
      counts[post.category] = (counts[post.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        {/* Search & Filters */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for topics like AWS, Kubernetes, or Security..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-card border-border focus:border-primary/50"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {allCategories.map((cat) => {
              const isActive = activeCategory === cat;
              const count =
                cat === "All" ? blogPosts.length : categoryCounts[cat] || 0;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-muted/30 text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
                  }`}
                >
                  {cat}
                  <span className="ml-1.5 text-[10px] opacity-70">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results count */}
        {filtered.length > 0 && (
          <div className="max-w-6xl mx-auto mb-6">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="text-foreground font-medium">
                {filtered.length}
              </span>{" "}
              {filtered.length === 1 ? "article" : "articles"}
              {search && (
                <span>
                  {" "}
                  for "<span className="text-foreground">{search}</span>"
                </span>
              )}
              {activeCategory !== "All" && (
                <span>
                  {" "}
                  in <span className="text-foreground">{activeCategory}</span>
                </span>
              )}
            </p>
          </div>
        )}

        {/* Posts Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground font-mono mb-2">
              No articles found
            </p>
            <p className="text-sm text-muted-foreground/70">
              Try searching for something else or check back later for new
              content.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-4 text-sm text-primary hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filtered.map((post, i) => {
              const cat = categories[post.category];
              const isNew =
                new Date(post.date) >
                new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

              return (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex flex-col rounded-lg bg-gradient-card border border-border hover:border-primary/30 transition-all duration-300 overflow-hidden"
                >
                  <div className="p-6 flex flex-col flex-1">
                    {/* Category & New Badge */}
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-xs font-mono px-2 py-0.5 rounded-full border ${cat?.badgeClass ?? "bg-muted text-muted-foreground border-border"}`}
                      >
                        {post.category}
                      </span>
                      <div className="flex items-center gap-2">
                        {isNew && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/30 animate-pulse">
                            NEW
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" /> {post.readingTime}m
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <Link to={`/blog/${post.slug}`}>
                      <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
                        {post.title}
                      </h3>
                    </Link>

                    {/* Excerpt */}
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1 line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-muted/50 text-muted-foreground border border-border/50 hover:border-primary/30 hover:text-foreground transition-colors"
                        >
                          #{tag}
                        </span>
                      ))}
                      {post.tags.length > 3 && (
                        <span className="text-[10px] font-mono px-2 py-0.5 text-muted-foreground">
                          +{post.tags.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {formatDate(post.date)}
                      </span>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="flex items-center gap-1 text-xs font-medium text-primary hover:gap-2 transition-all"
                      >
                        Read <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        {filtered.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto mt-12 p-6 rounded-lg bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/20 text-center"
          >
            <TrendingUp className="h-5 w-5 text-primary mx-auto mb-2" />
            <h3 className="text-foreground font-semibold mb-1">
              Want to stay updated?
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              I share practical tips about cloud, DevOps, and security. No spam,
              just useful content.
            </p>
            <button className="text-sm text-primary hover:underline flex items-center gap-1 mx-auto">
              Subscribe for updates <ArrowRight className="h-3 w-3" />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
