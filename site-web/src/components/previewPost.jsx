import { Link } from 'react-router';
import { useContext } from 'react';
import { StateContext } from '../contexts/context';
import '../assets/css/components/previewPost.css';

function PreviewPost({ title, author, category, date, count, id }) {
    const { pseudo } = useContext(StateContext);
    const dateObject = new Date(date);
    const dateAffiche = dateObject.toLocaleString("fr-CA", {
        dateStyle: "long",
        timeStyle: "short",
    });

    // TODO : Afficher les informations du post. Ajouter la classe "own-post" seulement si l'utilisateur est l'auteur du post.
    return (
        <Link to={`/post/${id}`} className={"post own-post"} >
            <section className="post-info">
                <p className="post-author">{'TODO : Author'}</p>
                <p className="post-category">{'TODO : Category'}</p>
                <p className="post-date">{dateAffiche}</p>
            </section>
            <h3 className="post-title">{'TODO : Titre'}</h3>
            <span className="post-comments">{'TODO : Nombre de commentaires'} commentaire(s)</span>
        </Link>
    );
}

export default PreviewPost;
