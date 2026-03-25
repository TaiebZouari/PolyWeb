import { useContext, useState } from 'react';
import { StateContext } from '../contexts/context';
import { getAllPosts, publishPost } from '../utils/post.http';
import NewPost from '../components/newPost';
import PreviewPost from '../components/previewPost';
import '../assets/css/pages/homePage.css';

const HomePage = () => {
    const { title, content, category, pseudo } = useContext(StateContext);
    const [posts, setPosts] = useState([]);
    const isLoggedIn = false; // TODO : remplacer par le vrai état de connexion

    async function loadPosts() {
        setPosts(await getAllPosts());
    }

    // TODO : Publier une nouvelle publication, mettre à jour la liste et réinitialiser le formulaire
    async function sendPost() {
        const res = await publishPost(title, content, pseudo, category);
        if (!res) return;
    }

    // TODO : Charger les publications au chargement de la page


    return (
        <div id="post-list">
            {
                // TODO : afficher la liste des publications à l'aide du bon composant
                <PreviewPost
                    title={'todo : title'}
                    author={'todo : author'}
                    category={'todo : category'}
                    date={new Date()}
                    count={'todo : commentCount'}
                    id={'todo.id'}
                />
            }
            {/* TODO : Afficher le formulaire de nouvelle publication seulement si l'utilisateur est connecté */}
            <NewPost sendPost={sendPost} />
            {<h3>Veuillez vous connecter pour publier</h3>}
        </div>
    );
};

export default HomePage;
