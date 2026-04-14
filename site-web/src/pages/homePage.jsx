import { useContext, useEffect, useState } from 'react';
import { DispatchContext, StateContext } from '../contexts/context';
import { getAllPosts, publishPost } from '../utils/post.http';
import NewPost from '../components/newPost';
import PreviewPost from '../components/previewPost';
import { Action } from '../utils/constants';
import '../assets/css/pages/homePage.css';

const HomePage = () => {
    const { title, content, category, pseudo, image } = useContext(StateContext);
    const dispatch = useContext(DispatchContext);
    const [posts, setPosts] = useState([]);
    const isLoggedIn = !!pseudo; // TODO : remplacer par le vrai état de connexion

    async function loadPosts() {
        setPosts(await getAllPosts());
    }

    // TODO : Publier une nouvelle publication, mettre à jour la liste et réinitialiser le formulaire
    async function sendPost() {
        const res = await publishPost(title, content, pseudo, category, image);
        if (!res) return;
        dispatch({ type: Action.RESET_NEW_POST });
        loadPosts();
    }

    // TODO : Charger les publications au chargement de la page
    useEffect(() => {
        loadPosts();
    }, []);

    return (
        <div id="post-list">
            {
                // TODO : afficher la liste des publications à l'aide du bon composant
                posts.map((post) => (
                    <PreviewPost
                        key={post.id}
                        title={post.title}
                        author={post.author}
                        category={post.category}
                        date={post.date}
                        count={post.commentCount}
                        id={post.id}
                    />
                ))
            }
            {/* TODO : Afficher le formulaire de nouvelle publication seulement si l'utilisateur est connecté */}
            {isLoggedIn ? <NewPost sendPost={sendPost} /> : <h3>Veuillez vous connecter pour publier</h3>}
        </div>
    );
};

export default HomePage;
