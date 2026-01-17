import { useEffect, useState } from 'react'
import PocketBase from 'pocketbase'

// 连接到你的本地后端
const pb = new PocketBase('http://127.0.0.1:8090');

function App() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    // 获取数据的方法
    async function fetchPosts() {
      try {
        const records = await pb.collection('posts').getFullList();
        setPosts(records);
      } catch (error) {
        console.error("读取数据失败:", error);
      }
    }

    fetchPosts();
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h1>PocketBase 数据列表</h1>
      {posts.length === 0 ? <p>正在加载或没有数据...</p> : (
        <ul>
          {posts.map(post => (
            <li key={post.id} style={{ fontSize: '20px', margin: '10px 0' }}>
              {post.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App
