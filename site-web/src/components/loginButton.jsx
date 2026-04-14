import { ModalContext, DispatchContext, StateContext } from '../contexts/context';
import { useContext } from 'react';
import { Action } from '../utils/constants';

function LoginButton() {
    const setModal = useContext(ModalContext);
    const dispatch = useContext(DispatchContext);
    const { pseudo } = useContext(StateContext);

    // TODO : Ouvrir la modale de connexion si l'utilisateur n'est pas connecté ou se déconnecter sinon
    const handleClick = () => {
        if (!pseudo) {
            setModal(true);
            return;
        }
        dispatch({ type: Action.LOGOUT });
    };

    return (
        <div>
            {/* TODO : Afficher le nom ou "Anonyme" si non connecté avec le bouton */}
            <span>({pseudo || "Anonyme"}) </span>
            <button onClick={handleClick}>
                {pseudo ? "Se déconnecter" : "Se connecter"}
            </button>
        </div>
    );
}

export default LoginButton;
