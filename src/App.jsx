import { useState } from 'react';
import { seedPosts } from './data/posts';
import Feed from './components/Feed';
import Navbar from './components/Navbar';
import Composer from './components/Composer';

export default function App() {
  const [posts, setPosts] = useState(seedPosts);

  return (
    <div style={{ 
      backgroundColor: "white", 
      minHeight: "100vh", 
      width: "100vw",
      margin: 0, 
      padding: 0 
    }}>
      <Navbar />
      <main className="container">
        <Composer setPosts={setPosts} />
        <Feed posts={posts} setPosts={setPosts} />
      </main>
    </div>
  );
}
