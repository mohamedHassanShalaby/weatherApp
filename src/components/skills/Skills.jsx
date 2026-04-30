import myPhoto from "../../assets/myphoto1.jpg";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";

function Skills() {
  return (
    <section className="pt-32" id="skills">
      <h2 className="mb-10 text-xl shadow-lg shadow-gray-500/50 rounded-full w-60 h-12 flex justify-center items-center m-auto">
        Expert Developer
      </h2>
      <h4 className="font-semibold text-4xl text-center mb-10 max-lg:text-3xl max-md:text-2xl max-sm:text-md">
        Mohamed Shalaby,
        <span className="ml-2 text-gray-500">Your Frontend Developer</span>
      </h4>
      <p className="mb-20 text-center text-gray-500 text-xl max-sm:text-md">
        brief initial presentation of myself and my previous skills
      </p>
      <div className="p-10 flex justify-between items-center max-lg:flex-col">
        <div className=" bg-neutral-900 p-10 rounded-4xl max-lg:mb-20">
          <div className="mb-5">
            <img
              className="w-sm h-96 object-cover"
              src={myPhoto}
              alt="my photo"
            />
          </div>
          <h3 className="text-xl mb-3">Hello Iam Mohamed Shalaby</h3>
          <h4 className="">Frontend Developer & Coding Instructor</h4>

          <div className="flex items-center justify-l mt-3 pb-10 border-b border-neutral-700">
            <a
              href="https://www.facebook.com/mohamed.shalby.1426876"
              target="_blank"
            >
              <FaFacebook className="mr-5 text-neutral-500 duration-300 hover:text-white text-xl hover:text-4xl" />
            </a>
            <a
              href="https://www.linkedin.com/in/mohamed-shalaby-01ba93394/"
              target="_blank"
            >
              <FaLinkedin className="mr-5 text-neutral-500 duration-300 hover:text-white text-xl hover:text-4xl" />
            </a>
            <a href="https://wa.me/201550325010" target="_blank">
              <FaWhatsapp className="mr-5 text-neutral-500 duration-300 hover:text-white text-xl hover:text-4xl" />
            </a>
          </div>
          <div className="mt-12">
            <a
              href="#contact"
              className=" cursor-pointer mr-10 bg-neutral-800 duration-300 hover:bg-neutral-950 px-10 py-5 rounded-full text-xl"
            >
              Contact with me
            </a>
          </div>
        </div>
        <div className="lg:w-1/2 md:w-full bg-neutral-900 p-10 rounded-4xl">
          <p className="text-neutral-500 border-b border-neutral-700 pb-10 text-xl mb-5">
            I'm a passionate Front-End Developer & Instructor, specializing in
            crafting creative and responsive web interfaces with seamless
            technical execution to deliver exceptional digital experiences.
          </p>
          <div className="pb-10">
            <div className="max-w-5xl mx-auto px-4">
              <div className="grid grid-cols-2 lg:grid-cols-3 max-sm:grid-cols-1  items-center justify-center gap-2 text-center">
                {[
                  "HTML5",
                  "CSS3",
                  "Tailwind CSS",
                  "Bootstrap",
                  "SASS",
                  "JavaScript",
                  "React.js",
                  "Redux",
                  "Redux Toolkit",
                  "Formik",
                  "Yup",
                  "React Hook Form",
                  "Zod",
                  "FullCalendar",
                  "Chart",
                  "React-Chart-2",
                  "Material UI",
                  "Git & GitHub",
                  "Responsive Design",
                  "UI/UX Basics",
                  "REST APIs",
                  "Instructor",
                ].map((skill, index) => (
                  <div
                    key={index}
                    className="cursor-pointer border border-neutral-700 rounded-xl py-2 px-4 duration-300 hover:bg-neutral-800"
                  >
                    <p className="text-lg font-semibold text-gray-700">
                      {skill}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
