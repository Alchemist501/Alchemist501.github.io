import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, RefreshCw, X, BarChart3, FileText, Home } from "lucide-react";
import { BlogPost, getBlogs } from "@/lib/blog";
import { getBlogViewKey, getPageViews, HOME_VIEW_KEY } from "@/lib/analytics";

export const HiddenViewerStats = () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [homeViews, setHomeViews] = useState<number | null>(null);
  const [postViews, setPostViews] = useState<Record<string, number>>({});

  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const fetchedBlogs = await getBlogs();
      setBlogs(fetchedBlogs);
      const [homeCount, ...blogCounts] = await Promise.all([
        getPageViews(HOME_VIEW_KEY),
        ...fetchedBlogs.map(async (b) => ({
          slug: b.slug,
          count: await getPageViews(getBlogViewKey(b.slug)),
        })),
      ]);
      setHomeViews(homeCount);
      const map: Record<string, number> = {};
      blogCounts.forEach(({ slug, count }) => {
        map[slug] = count;
      });
      setPostViews(map);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "v") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };

    const onCustomToggle = () => setOpen((prev) => !prev);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("toggle-hidden-stats", onCustomToggle);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("toggle-hidden-stats", onCustomToggle);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      fetchStats();
    }
  }, [open, fetchStats]);

  const totalBlogViews = Object.values(postViews).reduce((sum, n) => sum + n, 0);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl bg-zinc-950/95 border border-emerald-400/30 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <BarChart3 className="w-4 h-4 text-emerald-400" />
                <div>
                  <h2 className="text-sm font-bold text-white font-mono tracking-wide">
                    PRIVATE VIEWER TELEMETRY
                  </h2>
                  <p className="text-[11px] text-zinc-400 font-mono">
                    Shortcut: Ctrl+Shift+V or triple-click SIYA P P
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={fetchStats}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-mono text-zinc-200 transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close viewer stats"
                  className="p-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-zinc-300 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-3 p-5 border-b border-white/10">
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <Home className="w-3.5 h-3.5 text-emerald-400" />
                  HOMEPAGE VIEWS
                </div>
                <div className="text-2xl font-bold text-white font-mono mt-1.5">
                  {homeViews === null ? "..." : homeViews.toLocaleString()}
                </div>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <Eye className="w-3.5 h-3.5 text-cyan-400" />
                  TOTAL BLOG VIEWS
                </div>
                <div className="text-2xl font-bold text-white font-mono mt-1.5">
                  {loading && Object.keys(postViews).length === 0
                    ? "..."
                    : totalBlogViews.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Per-post list */}
            <div className="flex-1 overflow-y-auto p-5 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                Blog Post Views ({blogs.length})
              </div>
              {blogs.map((post) => (
                <div
                  key={post.slug}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="text-xs font-medium text-white truncate">
                        {post.title}
                      </span>
                    </div>
                    <div className="text-[10px] font-mono text-zinc-500 mt-0.5 pl-5">
                      {post.series || "General"} · /{post.slug}
                    </div>
                  </div>
                  <div className="px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-400/30 font-mono text-xs font-semibold text-emerald-300 shrink-0">
                    {postViews[post.slug] !== undefined
                      ? postViews[post.slug].toLocaleString()
                      : "..."}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
