import logo from "../../assets/logo/logo.png";
import "./HeaderStyles.css";

export default function HeaderCM() {
  return (
    <header className="flex justify-around items-center">
      <div className="img-logo">
        <img className="logo" src={logo} alt="" />
      </div>
      <nav>
        <ul className="flex gap-x-4 text-[grey]">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">Pricing</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
