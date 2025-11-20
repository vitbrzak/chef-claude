import ChefClaudeIcon from "./images/chef-claude-icon.png"

function Header() {
    return (
        <header>
            <nav>
                <img src={ChefClaudeIcon} alt="Chef Claude Logo" />
                <h1>Chef Claude</h1>
            </nav>
        </header>
    )
}

export default Header