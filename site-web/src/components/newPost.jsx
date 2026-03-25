import { StateContext } from '../contexts/context';
import { useContext } from 'react';
import { Category } from '../utils/constants';
import '../assets/css/components/newPost.css';

const NewPost = ({ sendPost }) => {
    const { title } = useContext(StateContext);

    // TODO : Compléter le formulaire pour créer une nouvelle publication
    // TODO : Sauvegarder l'état du formulaire en cours d'édition (titire, catégorie et contenu) et la récupérer à l'ouverture du formulaire
    return (
        <form action={sendPost}>
            <h3>Créer un nouveau post</h3>
            <section>
                <label htmlFor="title">Titre : </label>
                <input type="text" id="title" name="title" value={title} onChange={e => console.log('Titre changé!')} />
            </section>
            <section>
                <label htmlFor="content">Contenu : </label>
                <textarea id="content" name="content" value={'todo-content'} />
            </section>
            <section>
                <label htmlFor="category">Catégorie : </label>
                <select id="category" name="category" value={'todo-category'}>
                    {Object.keys(Category).map((key) =>
                        <option key={Category[key]} value={Category[key]}>{Category[key]}</option>
                    )}
                </select>
            </section>
            <button type="submit">
                Publier
            </button>
        </form>
    );
};

export default NewPost;
