"use client";

import React, { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReactMarkdown from "react-markdown";
import {
  AlertTriangle,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Send,
  Terminal,
  User,
} from "lucide-react";
import { TacticalShell } from "@/components/layout/TacticalShell";
import { TacticalCard } from "@/components/ui/tactical-card";
import { TacticalButton } from "@/components/ui/tactical-button";
import { useAuth } from "@/components/providers/QueryProvider";
import {
  fetchDevlogComments,
  fetchDevlogs,
  postDevlogComment,
  type DevlogItem,
} from "@/lib/wiki-api";
import { commentSchema, type CommentFormValues } from "@/lib/schemas/comment";

export default function DevlogPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [commentError, setCommentError] = useState<string | null>(null);

  const devlogsQuery = useQuery({
    queryKey: ["v1", "devlogs", page],
    queryFn: () => fetchDevlogs(page),
  });

  const devlogs = devlogsQuery.data?.results ?? [];
  const activePost: DevlogItem | undefined = useMemo(() => {
    if (devlogs.length === 0) return undefined;
    return devlogs.find((d) => d.slug === selectedSlug) ?? devlogs[0];
  }, [devlogs, selectedSlug]);

  const commentsQuery = useQuery({
    queryKey: ["v1", "devlog-comments", activePost?.slug],
    queryFn: () => fetchDevlogComments(activePost!.slug),
    enabled: Boolean(activePost?.slug),
  });

  const form = useForm<CommentFormValues>({
    resolver: zodResolver(commentSchema),
    defaultValues: { content: "" },
  });

  const commentMutation = useMutation({
    mutationFn: (values: CommentFormValues) =>
      postDevlogComment(activePost!.slug, values.content),
    onSuccess: () => {
      form.reset();
      setCommentError(null);
      queryClient.invalidateQueries({
        queryKey: ["v1", "devlog-comments", activePost?.slug],
      });
      queryClient.invalidateQueries({
        queryKey: ["v1", "devlogs", page],
      });
    },
    onError: () => {
      setCommentError(
        "Không thể gửi bình luận. Hãy đảm bảo bạn đã đăng nhập và Django API đang hoạt động."
      );
    },
  });

  return (
    <TacticalShell>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 border-b border-[#1e2a3a] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#00e5ff]">
              <Terminal className="h-3.5 w-3.5" />
              <span>DEVLOG &amp; PATCH ARCHIVE // MARKDOWN FEED</span>
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold uppercase tracking-wider sm:text-3xl">
              Nhật Ký Phát Triển &amp; Thảo Luận
            </h1>
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center gap-2 font-mono text-xs">
            <TacticalButton
              variant="outline"
              size="sm"
              disabled={!devlogsQuery.data?.previous || page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              TRƯỚC
            </TacticalButton>
            <span className="border border-[#1e2a3a] bg-[#0d121a] px-3 py-1.5 text-[#00e5ff]">
              TRANG {page}
            </span>
            <TacticalButton
              variant="outline"
              size="sm"
              disabled={!devlogsQuery.data?.next}
              onClick={() => setPage((p) => p + 1)}
            >
              SAU
              <ChevronRight className="h-3.5 w-3.5" />
            </TacticalButton>
          </div>
        </div>

        {devlogsQuery.isError && (
          <TacticalCard accent="crimson" className="p-5 font-mono text-sm text-[#ff2a54]">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>
                Không kết nối được tới Django API (`GET /api/v1/devlogs/`). Hãy khởi động server Django tại `localhost:8000`.
              </span>
            </div>
          </TacticalCard>
        )}

        {devlogsQuery.isLoading && (
          <div className="h-64 animate-pulse border border-[#1e2a3a] bg-[#0d121a] clip-chamfer" />
        )}

        {activePost && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Post List */}
            <div className="space-y-3 lg:col-span-4">
              {devlogs.map((post) => {
                const isSelected = post.slug === activePost.slug;
                return (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => setSelectedSlug(post.slug)}
                    className={`w-full cursor-pointer border p-4 text-left transition-all clip-chamfer-sm ${
                      isSelected
                        ? "border-[#ff4d00] bg-[#ff4d00]/10"
                        : "border-[#1e2a3a] bg-[#0d121a] hover:border-[#00e5ff]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="text-[#ff4d00] font-bold">{post.version}</span>
                      <span className="text-[#7c8ea6]">{post.published_at}</span>
                    </div>
                    <div className="mt-1 font-display text-base font-bold uppercase text-[#e6edf3]">
                      {post.title}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-[#8fa1b9]">
                      {post.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Post + Comments */}
            <div className="space-y-6 lg:col-span-8">
              <TacticalCard accent="amber" chamfer="lg" className="p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#1e2a3a] pb-4 font-mono text-xs text-[#7c8ea6]">
                  <span className="font-bold text-[#ff4d00]">
                    {activePost.version} // {activePost.slug.toUpperCase()}
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-[#00e5ff]" />
                      {activePost.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#00e5ff]" />
                      {activePost.published_at}
                    </span>
                  </div>
                </div>

                <h2 className="mb-4 font-display text-2xl font-bold uppercase tracking-wide text-[#e6edf3]">
                  {activePost.title}
                </h2>

                <div className="prose prose-invert max-w-none text-sm leading-relaxed text-[#b7c4d6] [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-bold [&_h3]:uppercase [&_h3]:text-[#e6edf3] [&_h3]:mt-4 [&_h3]:mb-2 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_strong]:text-[#e6edf3] [&_code]:bg-[#07090d] [&_code]:border [&_code]:border-[#1e2a3a] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-[#00e5ff]">
                  <ReactMarkdown>{activePost.content_markdown}</ReactMarkdown>
                </div>
              </TacticalCard>

              {/* Comments Section */}
              <TacticalCard accent="cyan" className="p-6">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00e5ff]">
                  <MessageSquare className="h-4 w-4" />
                  <span>
                    BÌNH LUẬN CHIẾN THUẬT ({commentsQuery.data?.length ?? activePost.comments_count})
                  </span>
                </div>

                {/* Comment Form (React Hook Form + Zod) */}
                {user ? (
                  <form
                    onSubmit={form.handleSubmit((v) => commentMutation.mutate(v))}
                    className="mb-6 space-y-3"
                  >
                    <textarea
                      rows={3}
                      placeholder={`Bình luận với tư cách ${user.codename}...`}
                      className="w-full border border-[#1e2a3a] bg-[#07090d] p-3 font-sans text-sm text-[#e6edf3] placeholder:text-[#55657d] focus:border-[#00e5ff] focus:outline-none clip-chamfer-sm"
                      {...form.register("content")}
                    />
                    {form.formState.errors.content && (
                      <p className="font-mono text-xs text-[#ff2a54]">
                        {form.formState.errors.content.message}
                      </p>
                    )}
                    {commentError && (
                      <p className="font-mono text-xs text-[#ff2a54]">
                        {commentError}
                      </p>
                    )}
                    <div className="flex justify-end">
                      <TacticalButton
                        type="submit"
                        size="sm"
                        disabled={commentMutation.isPending}
                      >
                        <Send className="h-3.5 w-3.5" />
                        {commentMutation.isPending ? "ĐANG GỬI..." : "GỬI BÌNH LUẬN"}
                      </TacticalButton>
                    </div>
                  </form>
                ) : (
                  <div className="mb-6 border border-[#1e2a3a] bg-[#07090d] px-4 py-3 font-mono text-xs text-[#9fb0c7] clip-chamfer-sm">
                    Vui lòng <span className="text-[#00e5ff]">Đăng nhập</span> ở thanh trên để gửi bình luận.
                  </div>
                )}

                {/* Comment List */}
                <div className="space-y-3">
                  {(commentsQuery.data ?? []).map((c) => (
                    <div
                      key={c.id}
                      className="border border-[#1e2a3a] bg-[#07090d] p-4 clip-chamfer-sm"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span
                          className={
                            c.author_faction === "PHANTOM"
                              ? "font-bold text-[#00e5ff]"
                              : "font-bold text-[#ff4d00]"
                          }
                        >
                          {c.author_codename} [{c.author_faction}]
                        </span>
                        <span className="text-[#6d7f97]">{c.created_at}</span>
                      </div>
                      <p className="mt-2 text-sm text-[#cbd5e1]">{c.content}</p>
                    </div>
                  ))}
                  {!commentsQuery.isLoading && (commentsQuery.data?.length ?? 0) === 0 && (
                    <p className="font-mono text-xs text-[#6d7f97]">
                      Chưa có bình luận nào cho bản cập nhật này.
                    </p>
                  )}
                </div>
              </TacticalCard>
            </div>
          </div>
        )}
      </div>
    </TacticalShell>
  );
}
