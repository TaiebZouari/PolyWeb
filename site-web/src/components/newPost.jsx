import { StateContext, DispatchContext } from '../contexts/context';
import { useContext } from 'react';
import { Category, Action } from '../utils/constants';
import '../assets/css/components/newPost.css';

const NewPost = ({ sendPost }) => {
    const { title, content, category, image } = useContext(StateContext);
    const dispatch = useContext(DispatchContext);

    // TODO : Compléter le formulaire pour créer une nouvelle publication
    // TODO : Sauvegarder l'état du formulaire en cours d'édition (titire, catégorie et contenu) et la récupérer à l'ouverture du formulaire
    function handleImageChange(event) {
        const file = event.target.files?.[0];
        if (!file) {
            dispatch({ type: Action.NEW_POST_IMAGE, image: '' });
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
            dispatch({
                type: Action.NEW_POST_IMAGE,
                image: typeof reader.result === 'string' ? reader.result : '',
            });
        };
        reader.readAsDataURL(file);
    }

    return (
        <form onSubmit={(e) => { e.preventDefault(); sendPost(); }}>
            <h3>Créer un nouveau post</h3>
            <section>
                <label htmlFor="title">Titre : </label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    value={title}
                    onChange={(e) => dispatch({ type: Action.NEW_POST_TITLE, title: e.target.value })}
                />
            </section>
            <section>
                <label htmlFor="content">Contenu : </label>
                <textarea
                    id="content"
                    name="content"
                    value={content}
                    onChange={(e) => dispatch({ type: Action.NEW_POST_CONTENT, content: e.target.value })}
                />
            </section>
            <section>
                <label htmlFor="category">Catégorie : </label>
                <select
                    id="category"
                    name="category"
                    value={category}
                    onChange={(e) => dispatch({ type: Action.NEW_POST_CATEGORY, category: e.target.value })}
                >
                    {Object.keys(Category).map((key) =>
                        <option key={Category[key]} value={Category[key]}>{Category[key]}</option>
                    )}
                </select>
            </section>
            <section>
                <label htmlFor="image">Image (bonus) : </label>
                <input id="image" name="image" type="file" accept="image/png,image/jpeg" onChange={handleImageChange} />
                {image ? <p>Image sélectionnée</p> : null}
            </section>
            <button type="submit">
                Publier
            </button>
        </form>
    );
};

export default NewPost;
