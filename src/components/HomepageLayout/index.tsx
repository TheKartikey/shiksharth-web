import { Outlet, useLocation } from "react-router-dom";
import Footer from "../Footer";
import Header from "../Header";

const ROUTES_WITHOUT_HEADER_FOOTER = [
  '/student', 
  '/login', 
  '/signup' 
];

const HomepageLayout = () => {
  const location = useLocation();
  const hideHeaderFooter = ROUTES_WITHOUT_HEADER_FOOTER.some(route => 
    location.pathname.startsWith(route)
  );

  return (
    <>
      <div className="w-full min-h-screen">
        {!hideHeaderFooter && <Header />}
        <div>
          <Outlet />
        </div>
        {!hideHeaderFooter && <Footer />}
      </div>
    </>
  );
};

export default HomepageLayout;