import { useParams } from "react-router";
import "../assets/css/components/comment.css";
import ReactionContainer from "../components/reactionContainer";
import { useContext, useState } from "react";
import { downvoteComment, upvoteComment } from "../utils/post.http";
import { StateContext } from "../contexts/context";

function Comment({ comment, onClick }) {
    const { postId } = useParams();
    const { pseudo } = useContext(StateContext);

    const {
        author,
        content,
        reactions,
        date,
        id,
    } = comment;

    const [shownReaction, setShownReaction] = useState(reactions);

    const dateObject = new Date(date);
    const dateAffiche = dateObject.toLocaleString("fr-CA", {
        dateStyle: "long",
        timeStyle: "short",
    });

    // TODO : Afficher les réactions dans le composant ReactionContainer
    async function reactComment(reactEffect) {
        const updated = await reactEffect(postId, id);
        if (updated?.reactions !== undefined) {
            setShownReaction(updated.reactions);
        }
    }


    return (
        <div className="comment" >
            <section className="comment-info">
                <p className="comment-author">{author}</p>
                <p className="comment-date">{dateAffiche}</p>
            </section>
            <p className="comment-content">{content}</p>
            {/* TODO : Afficher le gestionnaire de réactions */}
            <ReactionContainer
                reactions={shownReaction}
                upvoteCallback={() => reactComment(upvoteComment)}
                downvoteCallback={() => reactComment(downvoteComment)}
            />
            {/* TODO : Afficher le bouton de suppression seulement si l'utilisateur est l'auteur */}
            {
                pseudo === author ? (
                    <button className="delete-button" onClick={onClick}>
                        <img src="../trash.svg" className="delete-icon" />
                    </button>
                ) : null
            }
        </div>
    );
}

export default Comment;
