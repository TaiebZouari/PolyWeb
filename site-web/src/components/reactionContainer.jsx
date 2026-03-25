import "../assets/css/components/reactionContainer.css";
import { useContext } from "react";
import { StateContext } from "../contexts/context";

function ReactionContainer({ upvoteCallback, downvoteCallback, reactions }) {

    const { pseudo } = useContext(StateContext);

    // TODO : Afficher le gestionnaire de réactions seulement si l'utilisateur est connecté
    return (
        <div className="reactions-container">
            <span className="reactions">{reactions}</span>
            {/* TODO : Gérer les clics sur les boutons de réaction */}
            <button className="reaction-up" onClick={() => { }}>&uarr;</button>
            <button className="reaction-down" onClick={() => { }}>&darr;</button>
        </div>
    );
}

export default ReactionContainer;
