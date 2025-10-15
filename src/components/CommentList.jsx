export default function CommentList({ comments }) {
  if (!comments.length) return (
    <p style={{ 
      opacity: 0.7, 
      color: "#8e8e8e", 
      fontSize: "14px", 
      marginTop: "8px",
      marginBottom: "0"
    }}>
      Be the first to comment.
    </p>
  );
  
  return (
    <ul style={{ 
      listStyle: 'none', 
      paddingLeft: 0, 
      marginTop: "8px",
      marginBottom: "0"
    }}>
      {comments.map(c => (
        <li 
          key={c.id}
          style={{
            color: "#262626",
            fontSize: "14px",
            marginBottom: "4px",
            lineHeight: "1.4"
          }}
        >
          <strong>@{c.author}</strong> {c.text}
        </li>
      ))}
    </ul>
  );
}
