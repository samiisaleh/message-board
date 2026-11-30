import { useCallback, useEffect, useState } from 'react'
import { api, type Post } from './api'
import { AuthForm } from './components/AuthForm'
import { PostForm } from './components/PostForm'
import { PostItem } from './components/PostItem'
import { useSession } from './useSession'

export default function App() {
  const { session, signIn, signOut } = useSession()
  const [posts, setPosts] = useState<Post[]>([])
  const [error, setError] = useState<string | null>(null)
  const token = session?.token

  const refresh = useCallback(async () => {
    try {
      setPosts((await api.listPosts(token)).content)
      setError(null)
    } catch (err) {
      setError((err as Error).message)
    }
  }, [token])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const replace = (updated: Post) => setPosts((ps) => ps.map((p) => (p.id === updated.id ? updated : p)))

  async function create(content: string) {
    const post = await api.createPost(token!, content)
    setPosts((ps) => [post, ...ps])
  }

  async function toggleLike(post: Post) {
    replace(await (post.likedByMe ? api.unlike(token!, post.id) : api.like(token!, post.id)))
  }

  async function remove(post: Post) {
    await api.deletePost(token!, post.id)
    setPosts((ps) => ps.filter((p) => p.id !== post.id))
  }

  return (
    <main>
      <header className="row">
        <h1>Message Board</h1>
        {session && (
          <span>
            @{session.username}{' '}
            <button className="link" onClick={signOut}>
              Log out
            </button>
          </span>
        )}
      </header>

      {session ? <PostForm onSubmit={create} /> : <AuthForm onSignedIn={signIn} />}
      {error && <p role="alert">{error}</p>}

      <section aria-label="posts">
        {posts.length === 0 && <p className="muted">No posts yet.</p>}
        {posts.map((p) => (
          <PostItem
            key={p.id}
            post={p}
            currentUser={session?.username ?? null}
            onToggleLike={toggleLike}
            onDelete={remove}
          />
        ))}
      </section>
    </main>
  )
}
