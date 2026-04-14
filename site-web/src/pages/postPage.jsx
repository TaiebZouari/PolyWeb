import { useParams, useNavigate } from "react-router";
import { useEffect, useState, useContext } from "react";
import { getPost, upvotePost, downvotePost, deletePost, deleteComment, addComment } from "../utils/post.http";
import Comment from "../components/comment";
import "../assets/css/pages/postPage.css";
import ReactionContainer from "../components/reactionContainer";
import { StateContext } from "../contexts/context";
import NewComment from "../components/newComment";

const PostPage = () => {
    const { postId } = useParams();
    const [post, setPost] = useState();
    const [reactions, setReactions] = useState(0);
    const { pseudo } = useContext(StateContext);
    const navigate = useNavigate();

    async function loadPost() {
        const currentPost = await getPost(postId);
        setPost(currentPost);
        if (!currentPost) {
            navigate("/");
        }
    }

    // TODO : Charger la publication au chargement de la page

    // TODO : Mettre à jour les réactions lorsque la publication est chargée
    useEffect(() => {
        if (post) setReactions(post.reactions);
    }, [post]);

    useEffect(() => {
        loadPost();
    }, [postId]);

    let dateAffiche;
    if (post) {
        const dateObject = new Date(post.date);
        dateAffiche = dateObject.toLocaleString("fr-CA", {
            dateStyle: "long",
            timeStyle: "short",
        });
    }

    async function reactPost(reactionEffect) {
        await reactionEffect(postId);
        loadPost();
    }

    // TODO : Supprimer la publication
    async function deleteAction() {
        if (await deletePost(postId, pseudo)) navigate("/");
    }

    // TODO : Supprimer un commentaire
    async function removeComment(id) {
        await deleteComment(postId, id, pseudo);
        loadPost();
    }

    // TODO : Ajouter un commentaire
    async function sendComment(content) {
        const res = await addComment(postId, content, pseudo);
        if (!res) return;
        loadPost();
    }

    // TODO : Afficher les informations de la publication
    return (
        post ?
            <>
                <div className="post-container">
                    <section className="post-info">
                        <p className="post-author">{post.author}</p>
                        <p className="post-category">{post.category}</p>
                        <p className="post-date">{dateAffiche}</p>
                    </section>
                    <h3 className="post-title">{post.title}</h3>
                    {post.image ? <img src={post.image} className="post-image" alt={post.title} /> : null}
                    <p className="post-content">{post.content}</p>
                    {/* TODO : Afficher le bouton de suppression seulement si l'utilisateur est l'auteur */}
                    {
                        pseudo === post.author ?
                            <button className="delete-button" onClick={deleteAction}>
                                <img src="../trash.svg" className="delete-icon" />
                            </button>
                            : <></>
                    }
                    {/* TODO : Afficher le gestionnaire de réactions */}
                    <ReactionContainer
                        reactions={reactions}
                        upvoteCallback={() => reactPost(upvotePost)}
                        downvoteCallback={() => reactPost(downvotePost)}
                    />
                </div>
                <section className="comments-container">
                    <h3>Commentaires : </h3>
                    <div className="comment-list">
                        {/* TODO : Afficher la liste des commentaires */}
                        {
                            post.comments.map((comment) => {
                                return <Comment
                                    key={comment.id}
                                    comment={comment}
                                    onClick={() => removeComment(comment.id)}
                                />;
                            })
                        }
                    </div>
                    {/* TODO : Afficher le formulaire pour ajouter un nouveau commentaire si l'utilisateur est authentifié */}
                    {
                        pseudo ? <NewComment sendComment={sendComment} /> : <></>
                    }
                </section>
            </>
            : <></>
    );
};

export default PostPage;
