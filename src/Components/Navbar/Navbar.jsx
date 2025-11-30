import menu_icon from '../../assets/menu.png'
import logo from '../../assets/logo.png'
import search from '../../assets/search.png'
import upload_icon from '../../assets/upload.png'
import more_icon from '../../assets/more.png'
import notification_icon from '../../assets/notification.png'
import profile_icon from '../../assets/jack.png'
import './Navbar.css'
import { Link } from 'react-router-dom'

const Navbar = ({ setToggle }) => {
    return (
        <nav className='flex-div'>
            <div className="nav-left flex-div">
                <img className='menu-icon' onClick={() => setToggle(prev => prev === false ? true : false)} src={menu_icon} alt="menu_icon" />
                <Link to='/'><img className='logo' src={logo} alt="logo" /></Link>
            </div>
            <div className="nav-middle flex-div">
                <div className="search-box flex-div">
                    <input type="text" placeholder='Search' />
                    <img src={search} alt="search-icon" />
                </div>
            </div>
            <div className="nav-right flex-div">
                <img src={upload_icon} alt="" />
                <img src={more_icon} alt="" />
                <img src={notification_icon} alt="" />
                <img className='user-icon' src={profile_icon} alt="" />
            </div>
        </nav>
    )
}

export default Navbar