import '../assets/css/components/header.css';
import LoginButton from '../components/loginButton';

function Header() {

    return (
        <header>
            {/* TODO : Transformer l'image en lien vers la page d'accueil en utilisant le routeur de React*/}
            <img src="logo.png" className='site-logo'></img>
            <h1>PolyPost</h1>
            <LoginButton />
        </header>
    );
}

export default Header;
