// function Services() {
//   return <section className="pt-32 mb-40"></section>;
// }
// export default Services;

// import { Code, GraduationCap } from "lucide-react";

import { FaCode, FaChalkboardTeacher } from "react-icons/fa";

export default function Services() {
  const services = [
    {
      icon: <FaCode className="w-10 h-10 text-neutral-200" />,
      title: "Frontend Development",
      description:
        "Building modern, responsive web applications using React.js, TailwindCSS, and best UI/UX practices.",
      tags: ["React.js", "Redux.js", "TailwindCSS", "API Integration"],
    },
    {
      icon: <FaChalkboardTeacher className="w-10 h-10 text-neutral-200" />,
      title: "Frontend Instructor",
      description:
        "Helping beginners and aspiring developers learn frontend development through clear, practical lessons and projects.",
      tags: ["HTML", "CSS", "JavaScript", "React", "GitHub Projects"],
    },
  ];

  return (
    <section id="services" className="pt-32">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="mb-10 text-xl shadow-lg shadow-gray-500/50 rounded-full w-60 h-12 flex justify-center items-center m-auto">
          My Services
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-neutral-700 rounded-2xl p-8 shadow hover:shadow-lg transition"
            >
              <div className="flex flex-col items-center gap-4">
                {service.icon}
                <h3 className="text-2xl font-semibold text-neutral-200">
                  {service.title}
                </h3>
                <p className="text-gray-300">{service.description}</p>
                <div className="flex flex-wrap gap-2 mt-4 justify-center">
                  {service.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-neutral-600 text-white py-3 px-6 m-1  rounded-xl cursor-pointer duration-300 hover:bg-neutral-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
