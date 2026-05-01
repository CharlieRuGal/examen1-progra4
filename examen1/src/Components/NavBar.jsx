import { Link } from "@tanstack/react-router";
const Navbar = () => {
    return (
     <nav style={{display: "flex", gap: "1rem", padding: "1rem"}}>
                    <Link to="/Home" activeProps={{style:{fontWeight:'bold'}}}>Home</Link>
                    <Link to="/CarParts" activeProps={{style:{fontWeight:'bold'}}}>Car Parts</Link>
                </nav>
    );
}
export default Navbar;