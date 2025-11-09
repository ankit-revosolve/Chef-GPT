import ChefClaudeIcon from "../../assets/chef_claude_icon.png"
import "./Header.css"

function Header() {
  return (
    <header className="header">
      <figure className="img__container">
        <img src={ChefClaudeIcon} alt="Chef Claude Logo" className="header__img" />
      </figure>
      <span className="header__text">Chef Claude</span>
    </header>
  )
}

export default Header