import myPhoto from "../../assets/myphoto1.jpg";
function About() {
  return (
    <section className="mt-20 pt-16">
      <div className="p-10 flex justify-between items-center max-lg:flex-col">
        <div className="w-1/2 mr-80 max-lg:mr-0 max-lg:w-full max-lg:mb-24 max-lg:text-center">
          <h3 className="mb-10 text-xl max-md:text-sm w-xl max-md:w-md max-sm:w-sm shadow-lg shadow-gray-500/50 rounded-full h-20 flex justify-center items-center max-lg:m-auto max-lg:mb-10">
            React Front-End Developer & Coding Instructor
          </h3>
          <h4 className="font-bold text-5xl lg:text-3xl max-sm:text-2xl text-center">
            Mohamed <span className="ml-2 text-gray-500">Shalaby</span>
          </h4>
          <p className="mt-10 text-gray-500 text-center">
            I'm a passionate Front-End Developer and Instructor dedicated to
            building modern, responsive, and user-friendly web interfaces using
            React.js, Tailwind CSS, and JavaScript. I also love teaching and
            helping others learn how to create beautiful and functional web
            experiences.
          </p>
          <div className="flex justify-center items-center mt-16 max-sm:flex-col">
            <div className="max-sm:pb-20">
              <a
                href="#projects"
                className="cursor-pointer mr-10 bg-neutral-800 duration-300 hover:bg-neutral-900 px-10 py-5 rounded-full text-xl max-sm:mr-0"
              >
                See All Projects
              </a>
            </div>
            <div className="">
              <a
                href="#contact"
                className="cursor-pointer bg-gray-300 duration-300 hover:bg-gray-500 text-black px-10 py-5 rounded-full text-xl"
              >
                Contact Now
              </a>
            </div>
          </div>
        </div>
        <div className="w-1/2 max-lg:text-center max-lg:flex max-lg:justify-center">
          <img
            className="w-72 h-72 max-lg:w-72 max-lg:h-72 max-sm:w-50 max-sm:h-50 object-cover rounded-2xl"
            src={myPhoto}
            alt="Special Photo"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
