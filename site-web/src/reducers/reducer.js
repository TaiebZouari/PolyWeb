import { Action, Category } from '../utils/constants';

export const initialState = {
    pseudo: '',
    title: '',
    category: Category.DEBATE,
    content: '',
};

export const reducer = (state, action) => {
    switch (action.type) {
        case Action.LOGIN:
            return { ...state, pseudo: action.pseudo };
        // TODO : Compléter l'action de déconnexion pour la gestion du pseudonyme
        case Action.LOGOUT:
            return state;
        // TODO : Compléter les actions suivantes pour sauvegarder l'état d'un post en cours de rédaction
        case Action.NEW_POST_CONTENT:
        case Action.NEW_POST_TITLE:
        case Action.NEW_POST_CATEGORY:
        case Action.RESET_NEW_POST:
        default:
            return state;
    }
};
