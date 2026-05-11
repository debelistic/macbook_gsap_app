import { navItems } from "../constants";

const Navbar = () => {
    return (
        <header>
            <nav>
                <img src={"/logo.svg"} alt="logo" />

                <ul>
                    {
                        navItems.map((item, i) => (
                            <li key={`navItem-${i}-${item.link}`}>
                                <a href={item.link}>{
                                    item.label
                                }</a>
                            </li>
                        ))
                    }
                </ul>


                <div className="flex-center gap-3">
                    <button>
                        <img src={"/search.svg"} alt="Search" />
                    </button>

                    <button>
                        <img src={"/cart.svg"} alt="Cart" />
                    </button>
                </div>

            </nav>
        </header>

    )
}

export default Navbar