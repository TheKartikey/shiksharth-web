import AppDownload from "./AppDownload";
import ChooseUsBenefits from "./ChooseUsBenefits";
import ClassesSection from "./ClassesSection";
import HeaderBanner from "./HeaderBanner";
import Testimonials from "./Testimonials";

const Homepage = ()=>{
return(
    <>
   
    <HeaderBanner/>
  {/* <Partners /> */}
  <ChooseUsBenefits />
  <ClassesSection />
  <Testimonials />
  <AppDownload />
  

  
 
    </>
);
}
export default Homepage;