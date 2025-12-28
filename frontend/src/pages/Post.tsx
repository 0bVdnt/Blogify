import { Navbar } from "../components/Navbar";
import { PostComponent } from "../components/PostComponent";
import { PostSkeleton } from "../components/PostSkeleton";
import { usePost } from "../hooks";
import { useParams } from "react-router-dom";

export const Post = () => {
    const { id } = useParams()
    const { loading, post } = usePost({ id: id || "" });
    if (loading) {
        return <div>
            <Navbar />
            <div className="flex justify-center">
                <div className="flex pt-20">
                    <PostSkeleton />
                </div >
            </div>
        </div>
    }
    return <PostComponent post={post || {
        "id": 1,
        "title": "...",
        "content": "*******",
        "author": {
            "name": "Anonymous"
        }
    }} />
}