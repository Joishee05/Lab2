import { useCallback } from "react";
import CommentList from "./CommentList";
import CommentForm from "./CommentForm";


export default function PostCard({ post, setPosts }) {
  const toggleLike = useCallback(() => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id !== post.id) return p;
        const likedByMe = !p.likedByMe;
        const likeCount = p.likeCount + (likedByMe ? 1 : -1);
        return { ...p, likedByMe, likeCount };
      })
    );
  }, [post.id, setPosts]);

  return (
    <article
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        overflow: "hidden",
        margin: "12px 0",
        background: "white"
      }}
      aria-label={`post by ${post.author}`}
    >
      <header style={{ display: "flex", alignItems: "center", gap: 8, padding: 8 }}>
        <img
          src={post.avatar}
          alt={`${post.author} avatar`}
          width="36"
          height="36"
          style={{ borderRadius: "50%" }}
        />
        <strong style={{ color: "#000000", fontSize: "14px" }}>@{post.author}</strong>
      </header>

      <img
        src={post.imageUrl}
        alt={post.caption ? post.caption : `Photo by @${post.author}`}
        style={{ width: "100%", display: "block" }}
      />

      <div style={{ padding: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            onClick={toggleLike}
            aria-pressed={post.likedByMe}
            aria-label={post.likedByMe ? "Unlike" : "Like"}
            title={post.likedByMe ? "Unlike" : "Like"}
            style={{ 
              background: "#f5f5f5", 
              border: "1px solid #dbdbdb", 
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "14px",
              padding: "6px 12px",
              color: "#000000"
            }}
          >
            {post.likedByMe ? "❤️" : "🤍"} Like
          </button>
          <span style={{ fontSize: "14px", color: "#262626", fontWeight: "600" }}>
            {post.likeCount} {post.likeCount === 1 ? "like" : "likes"}
          </span>
        </div>

        {post.caption && (
          <p style={{ 
            marginTop: 8, 
            color: "#262626", 
            fontSize: "14px", 
            lineHeight: "1.4",
            marginBottom: "0"
          }}>
            <strong style={{ color: "#000000" }}>@{post.author}</strong> {post.caption}
          </p>
        )}

        <CommentList comments={post.comments ?? []} />
        <CommentForm postId={post.id} setPosts={setPosts} />
      </div>

    </article>
  );
}
