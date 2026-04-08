import { Link } from "react-router-dom";

import OnepageNav from "./OnepageNav";
import { useModalUI } from "@/context/ModalUIContext";
import { useEffect, useState } from "react";
export default function Header2({
  darkLogo = "/assets/images/logo/white-logo.png",
  lightLogo = "/assets/images/logo/white-logo.png",
}) {
  const { openModal } = useModalUI();
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsSticky(window.scrollY > 150);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <header
      className={`tmp-header-area-start header-one header--sticky header--transparent  ${
        isSticky ? "sticky" : ""
      } `}
    >
      {/* header mid area start */}
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="header-content">
              <div className="logo">
                <Link to={`/`}>
                  <img
                    loading="lazy"
                    className="logo-dark"
                    alt="Ayoub Abdellaoui Portfolio Logo"
                    src={darkLogo}
                    width={121}
                    height={41}
                  />
                  <img
                    loading="lazy"
                    className="logo-white"
                    alt="Ayoub Abdellaoui Portfolio Logo"
                    src={lightLogo}
                    width={121}
                    height={40}
                  />
                </Link>
              </div>
              <div className="tmp-mainmenu-nav d-none d-xl-block">
                <nav className="navbar-example2 onepagenav">
                  <ul className="tmp-mainmenu nav nav-pills">
                    <OnepageNav />
                  </ul>
                </nav>
              </div>
              <div className="tmp-header-right">
                <div className="social-share-wrapper d-none d-md-block">
                  <div className="social-link">
                    <a href="#">
                      <i className="fa-brands fa-instagram" />
                    </a>
                    <a href="https://linkedin.com/in/ayoub-abdellaoui-ai"> <i className="fa-brands fa-linkedin-in" />
                    </a>
                    <a href="#">
                      <i className="fa-brands fa-twitter" />
                    </a>
                    <a href="https://github.com/ayoub-abdellaoui-ai"> <i className="fa-brands fa-github" />
                    </a>
                  </div>
                </div>
                <div className="tmp-side-collups-area d-block d-xl-none">
                  <button
                    className="hamberger-menu humberger_menu_active"
                    onClick={() => openModal("mobileMenu2")}
                  >
                    <i
                      id="menuBtn"
                      className="fa-light fa-bars humberger-menu"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* header mid area end */}
    </header>
  );
}
