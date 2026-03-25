import { ModalContext, DispatchContext, StateContext } from '../contexts/context';
import { useContext } from 'react';

function LoginButton() {
    const setModal = useContext(ModalContext);
    const { pseudo } = useContext(StateContext);

    // TODO : Ouvrir la modale de connexion si l'utilisateur n'est pas connecté ou se déconnecter sinon
    const handleClick = () => {
        !pseudo ? setModal(true) : () => { };
    };

    return (
        <div>
            {/* TODO : Afficher le nom ou "Anonyme" si non connecté avec le bouton */}
            <span>({"Anonyme"}) </span>
            <button onClick={handleClick}>
                {"Se connecter"}
            </button>
        </div>
    );
}

export default LoginButton;
