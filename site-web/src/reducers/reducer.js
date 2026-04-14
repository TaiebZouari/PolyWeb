import { Action, Category } from '../utils/constants';

export const initialState = {
    pseudo: '',
    title: '',
    category: Category.DEBATE,
    content: '',
    image: '',
};

export const reducer = (state, action) => {
    switch (action.type) {
        case Action.LOGIN:
            return { ...state, pseudo: action.pseudo };
        // TODO : Compléter l'action de déconnexion pour la gestion du pseudonyme
        case Action.LOGOUT:
            return { ...state, pseudo: '' };
        // TODO : Compléter les actions suivantes pour sauvegarder l'état d'un post en cours de rédaction
        case Action.NEW_POST_CONTENT:
            return { ...state, content: action.content };
        case Action.NEW_POST_TITLE:
            return { ...state, title: action.title };
        case Action.NEW_POST_CATEGORY:
            return { ...state, category: action.category };
        case Action.NEW_POST_IMAGE:
            return { ...state, image: action.image };
        case Action.RESET_NEW_POST:
            return { ...state, title: '', category: Category.DEBATE, content: '', image: '' };
        default:
            return state;
    }
};
