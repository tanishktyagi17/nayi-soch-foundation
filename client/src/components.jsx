
import {
  Link,
  NavLink,
  useLocation,
} from 'react-router-dom'


import {
  Heart,
  Menu,
  X,
  ArrowUpRight,
  Leaf,
  BookOpen,
  PawPrint,
  Droplets,
  ChevronDown,
  Soup,
  HeartHandshake,

} from 'lucide-react'

import {
  useState,
  useEffect,
  useRef,
} from 'react'

import { organisation } from './content'






// ============================================================
// RESPONSIVE HEADER WITH MISSIONS DROPDOWN
// ============================================================

export function Header() {

  const [open, setOpen] = useState(false);
  const [missionOpen, setMissionOpen] = useState(false);


  const [isMobile, setIsMobile] = useState(false);

  const headerRef = useRef(null);

  const location = useLocation();


  // NAVIGATION LINKS
  // Our Missions is intentionally removed from this array.

  const links = [
  ['Home', '/'],
  ['About', '/about'],
  
  ['Transparency', '/transparency'],
  ['Get Involved', '/get-involved'],
];


  // CHECK SCREEN SIZE

  useEffect(() => {

    const mediaQuery = window.matchMedia(
      '(max-width: 900px)'
    );

    const updateScreen = () => {
      setIsMobile(mediaQuery.matches);
    };

    updateScreen();

    mediaQuery.addEventListener(
      'change',
      updateScreen
    );

    return () => {
      mediaQuery.removeEventListener(
        'change',
        updateScreen
      );
    };

  }, []);


  // CLOSE ALL MENUS AFTER NAVIGATION

  useEffect(() => {

    setOpen(false);
    setMissionOpen(false);

  }, [location.pathname]);


  // CLOSE MENU WHEN CLICKING OUTSIDE

  useEffect(() => {

    const handleOutsideClick = (event) => {

      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {

        setOpen(false);
        setMissionOpen(false);

      }

    };

    document.addEventListener(
      'pointerdown',
      handleOutsideClick
    );

    return () => {

      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      );

    };

  }, []);


  // CLOSE MENUS WITH ESCAPE KEY

  useEffect(() => {

    const handleEscape = (event) => {

      if (event.key === 'Escape') {

        setOpen(false);
        setMissionOpen(false);

      }

    };

    document.addEventListener(
      'keydown',
      handleEscape
    );

    return () => {

      document.removeEventListener(
        'keydown',
        handleEscape
      );

    };

  }, []);


  // TOGGLE MOBILE MENU

  const toggleMenu = () => {

    setOpen(previous => !previous);

    setMissionOpen(false);

  };


  // CLOSE ALL MENUS

  const closeMenu = () => {

    setOpen(false);
    setMissionOpen(false);

  };


  // MOBILE NAVIGATION VISIBILITY

  const showNavigation = !isMobile || open;


  return (

    <header
      className="site-header"
      ref={headerRef}
    >

      <div className="container nav-wrap">


       
{/* FOUNDATION LOGO */}

<Link
  to="/"
  className="brand"
  onClick={closeMenu}
>
  <img
    src="/images/nayi-soch-foundation-logo.png"
    alt="Nayi Soch Ki Nayi Udaan Foundation"
    className="brand-logo"
  />
</Link>



        {/* MOBILE HAMBURGER BUTTON */}

        <button
          type="button"
          className="mobile-toggle"
          onClick={toggleMenu}
          aria-label={
            open
              ? 'Close navigation'
              : 'Open navigation'
          }
          aria-expanded={open}
          aria-controls="main-navigation"
        >

          {open ? (
            <X size={29} />
          ) : (
            <Menu size={29} />
          )}

        </button>


        {/* MAIN NAVIGATION */}

        {showNavigation && (

          <nav
            id="main-navigation"
            className={
              isMobile
                ? 'nav-links open'
                : 'nav-links'
            }
          >


            {/* HOME AND ABOUT */}

           
{/* HOME AND ABOUT */}

{links.slice(0, 2).map(([label, path]) => (

  <NavLink
    key={path}
    to={path}
    end
    onClick={closeMenu}
    className={({ isActive }) =>
      isActive ? 'active' : ''
    }
  >
    {label}
  </NavLink>

))}


{/* OUR MISSIONS DROPDOWN */}

<div className="mission-dropdown">

  <button
  type="button"
  className="mission-dropdown-trigger"
  onClick={() => setMissionOpen(previous => !previous)}
  aria-expanded={missionOpen}
  aria-controls="mission-dropdown-list"
>
    Our Missions

    <ChevronDown
      size={16}
      className={
        missionOpen
          ? 'dropdown-arrow rotated'
          : 'dropdown-arrow'
      }
    />

  </button>


  <div
  id="mission-dropdown-list"
  className={
    missionOpen
      ? 'mission-dropdown-menu show'
      : 'mission-dropdown-menu'
  }
>

    {/* EDUCATION PAGE */}

    <NavLink
      to="/missions/education"
      className="mission-dropdown-item"
      onClick={closeMenu}
    >

      <BookOpen size={20} />

      <span>
        <strong>Education for All</strong>
        <small>Learning and a brighter future</small>
      </span>

      <ArrowUpRight size={15} />

    </NavLink>


    {/* CLEANLINESS PAGE */}

    <NavLink
      to="/missions/cleanliness"
      className="mission-dropdown-item"
      onClick={closeMenu}
    >

      <Droplets size={20} />

      <span>
        <strong>Clean Ganga and Yamuna</strong>
        <small>Protect rivers and our environment</small>
      </span>

      <ArrowUpRight size={15} />

    </NavLink>

    {/* GAUSHALA SEVA PAGE */}

<NavLink
  to="/missions/gaushala-seva"
  className={({ isActive }) =>
    isActive
      ? 'mission-dropdown-item active'
      : 'mission-dropdown-item'
  }
  onClick={closeMenu}
>
  <PawPrint size={20} />

  <span className="mission-dropdown-text">
    <strong>Gaushala Seva</strong>
    <small>Compassionate care and protection for cows</small>
  </span>

  <ArrowUpRight size={16} />
</NavLink>


{/* ANNA SEVA */}

<NavLink
  to="/missions/anna-seva"
  className={({ isActive }) =>
    isActive
      ? 'mission-dropdown-item active'
      : 'mission-dropdown-item'
  }
  onClick={closeMenu}
>
  <span className="mission-dropdown-icon">
    <Soup size={20}  />
  </span>

  <span className="mission-dropdown-text">
    <strong>Anna Seva</strong>

    <small>
      Food nourishment service to humanity
    </small>
  </span>

  <ArrowUpRight size={16} />
</NavLink>


{/* HELPING HAND */}

<NavLink
  to="/missions/helping-hand"
  className={({ isActive }) =>
    isActive
      ? 'mission-dropdown-item active'
      : 'mission-dropdown-item'
  }
  onClick={closeMenu}
>
  <span className="mission-dropdown-icon">
    <HeartHandshake size={22} strokeWidth={1.8} />
  </span>

  <span className="mission-dropdown-text">
    <strong>Helping Hand</strong>

    <small>
      community support and care for people in need
    </small>
  </span>

  <ArrowUpRight size={16} />
</NavLink>




    </div>

  

</div>


{/* REMAINING LINKS */}

{links.slice(2).map(([label, path]) => (

  <NavLink
    key={path}
    to={path}
    end
    onClick={closeMenu}
    className={({ isActive }) =>
      isActive ? 'active' : ''
    }
  >
    {label}
  </NavLink>

))}




           


            {/* ADMIN LOGIN */}

            <Link
              className="admin-nav-login"
              to="/admin/login"
              onClick={closeMenu}
            >
              Admin Login
            </Link>

            {/* DONATE BUTTON */}

            <Link
              className="btn btn-small"
              to="/donate"
              onClick={closeMenu}
            >

              <Heart size={18} />

              Donate

              <ArrowUpRight size={15} />

            </Link>


          </nav>

        )}

      </div>

    </header>

  );

}





// ============================================================
// FOOTER COMPONENT
// ============================================================

export function Footer() {

  return (

    <footer className="footer">

      <div className="container footer-grid">


        {/* FOUNDATION INFORMATION */}

        <div>

          <Link
            to="/"
            className="brand brand-light"
          >

            <span className="brand-mark">
              <Leaf />
            </span>

            <span>

              <b>
                Nayi Soch Ki Nayi Udaan
              </b>

              <small>
                FOUNDATION
              </small>

            </span>

          </Link>


          <p className="footer-copy">

            A New Thought. A Better Tomorrow.

            Working towards education, cleaner rivers
            and compassionate animal care.

          </p>

        </div>



        {/* EXPLORE LINKS */}

        <div>

          <h4>
            Explore
          </h4>

          <Link to="/about">
            About Us
          </Link>

          <Link to="/missions">
            Our Missions
          </Link>

          <Link to="/missions/gaushala">
  Gaushala Seva
</Link>

          <Link to="/transparency">
            Transparency
          </Link>

          <Link to="/get-involved">
            Get Involved
          </Link>

        </div>



        {/* SUPPORT LINKS */}

        <div>

          <h4>
            Support
          </h4>

          <Link to="/donate">
            Donate
          </Link>

          <Link to="/contact">
            Contact
          </Link>

          <Link to="/privacy">
            Privacy Policy
          </Link>

          <Link to="/terms">
            Terms & Conditions
          </Link>

        </div>



        {/* REGISTERED OFFICE */}

        <div>

          <h4>
            Registered Office
          </h4>

          <p>
            {organisation.registeredOffice}
          </p>

          <p className="muted-light">
            Registration No. 652 of 2025
          </p>

        </div>


      </div>


      {/* FOOTER BOTTOM */}

      <div className="container footer-bottom">

        <span>
          © {new Date().getFullYear()} {organisation.name}.
          All rights reserved.
        </span>

        <span>
          Built around transparency, dignity and service.
        </span>

      </div>

    </footer>

  )

}



// ============================================================
// PAGE INTRO COMPONENT
// ============================================================

export function PageIntro({
  eyebrow,
  title,
  description
}) {

  return (

    <section className="page-intro">

      <div className="container">

        <span className="eyebrow">
          {eyebrow}
        </span>

        <h1>
          {title}
        </h1>

        <p>
          {description}
        </p>

      </div>

    </section>

  )

}



// ============================================================
// SECTION TITLE COMPONENT
// ============================================================

export function SectionTitle({
  eyebrow,
  title,
  text,
  centered = false
}) {

  return (

    <div
      className={
        centered
          ? 'section-title centered'
          : 'section-title'
      }
    >

      {eyebrow && (

        <span className="eyebrow">
          {eyebrow}
        </span>

      )}

      <h2>
        {title}
      </h2>

      {text && (

        <p>
          {text}
        </p>

      )}

    </div>

  )

}



// ============================================================
// MISSION ICON COMPONENT
// ============================================================

export function MissionIcon({ slug }) {

  if (slug === 'education') {
    return <BookOpen />
  }

  if (slug === 'river-cleanliness') {
    return <Droplets />
  }

  if (slug === 'anna-seva') {
    return <Soup />
  }

  if (slug === 'helping-hand') {
    return <HeartHandshake />
  }

  return <PawPrint />

}
