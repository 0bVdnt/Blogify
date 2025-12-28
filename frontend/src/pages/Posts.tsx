import { PostCard } from "../components/PostCard"
import { Navbar } from "../components/Navbar"
import { usePosts } from "../hooks"
import { PostSkeleton } from "../components/PostSkeleton"
export const Posts = () => {
    const { loading, posts } = usePosts();

    if (loading) {
        return <div>
            <Navbar />
            <div className="flex justify-center">
                <div>
                    <PostSkeleton />
                    <PostSkeleton />
                    <PostSkeleton />
                    <PostSkeleton />
                    <PostSkeleton />
                    <PostSkeleton />
                </div>
            </div>
        </div>
    }
    return <div> <Navbar />
        <div className="flex justify-center">
            <div>
                {posts.map(post => <PostCard
                    authorName={post.author.name || "Anonymous"}
                    title={post.title}
                    content={post.content}
                    publishDate="10-10-2020"
                    id={post.id}
                />
                )}
            </div>
        </div>
    </div>
}