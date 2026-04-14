import '../assets/css/components/header.css';
import LoginButton from '../components/loginButton';
import { Link } from 'react-router';

function Header() {

    return (
        <header>
            {/* TODO : Transformer l'image en lien vers la page d'accueil en utilisant le routeur de React*/}
            <Link to="/">
                <img src="logo.png" className='site-logo' />
            </Link>
            <h1>PolyPost</h1>
            <LoginButton />
        </header>
    );
}

export default Header;
