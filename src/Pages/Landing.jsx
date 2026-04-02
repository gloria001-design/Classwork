import "../Css/Landing.css";
import Header from "../components/Header";
import About from "../components/About";
import Contact from "../components/Contact";
import Skills from "../components/Skills";

import Exp from "../components/Exp";
import Education from "../components/Education";
import Language from "../components/Language";
import Hobbies from "../components/Hobbies";
import Location from "../components/Location";
import Button from "../components/Button";
const Landing = () => {
  const userData = {
    name: "Ekurume",
    age: 20,
    email: "gloriaekurume05@gmail.com",
    phone: "08068046010",
    skills: ["React", "Javascript"],
    job: "Frontend Developer",
    years: "2",
    school: "TCA",
    degree: "bsc",
    lang: "English",
    hobbies: ["reading", "coding", "eating"],
    city: "lagos",
    country: "Nigeria",
  };
  const handleClick = () => {
    alert("Button clicked!");
  };
  return (
    <div className="main">
      <Header text="Profile" />

      <About name={userData.name} age={userData.age} />
      <Contact email={userData.email} phone={userData.phone} />
      <Skills skills={userData.skills} />
      <Exp job={userData.job} years={userData.years} />
      <Education school={userData.school} degree={userData.degree} />
      <Language lang={userData.lang} />
      <Hobbies hobbies={userData.hobbies} />
      <Location city={userData.city} country={userData.country} />
      <Button onClick={handleClick} />
    </div>
  );
};

export default Landing;
