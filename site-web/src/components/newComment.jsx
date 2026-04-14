import { useState } from "react";

const NewComment = ({ sendComment }) => {
    const [text, setText] = useState("");
    // TODO : Gérer la soumission du formulaire sans recharger la page
    return (
        <>
            <form onSubmit={(e) => {
                e.preventDefault();
                if (!text.trim()) return;
                sendComment(text);
                setText("");
            }}>
                <label htmlFor="comment"> Ajouter un commentaire : </label>
                {/* TODO : Gérer la saisie du commentaire */}
                <input id="comment" name="comment" onChange={(e) => setText(e.target.value)} value={text} />
                <button type="submit">Envoyer</button>
            </form>
        </>
    );

};

export default NewComment;