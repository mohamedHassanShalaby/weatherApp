import { useState } from "react";
import food from "../../assets/foodImg.png";
import special from "../../assets/specialWeb.png";
import competitive from "../../assets/competitive.png";
import bootstrap from "../../assets/bootstrap.png";
import tailwind from "../../assets/twitterTaliwind.png";
import animate from "../../assets/animateWeb.png";
import dashboard from "../../assets/dashboard.png";
import dubai from "../../assets/safari.png";
import shopping from "../../assets/shopping.png";
import prayer from "../../assets/prayer.png";
import book from "../../assets/book store.png";
import ecommerceJs from "../../assets/ecommerceJS.png";
import imageEdit from "../../assets/imageEdit.png";
import drag from "../../assets/darg&drop.png";
import cruds from "../../assets/cruds.png";
import edu from "../../assets/edu.png";
import moon from "../../assets/moon.png";
import shose from "../../assets/shose.png";
const projectsData = [
  {
    id: 10,
    title: "Prayer Times | Islamic Web App",
    category: "React",
    image: prayer,
    demo: "https://radiant-donut-04216b.netlify.app/",
    github: "https://github.com/mohamedHassanShalaby/prayer",
  },
  {
    id: 1,
    title: "E-Restaurant | Smart Food Ordering Experience",
    category: "React",
    image: food,
    demo: "https://ecommercerestaurant-19131.web.app/",
    github: "https://github.com/mohamedHassanShalaby/e-restaurant",
  },
  {
    id: 2,
    title: "Experimental personal website",
    category: "HTML & CSS",
    image: animate,
    demo: "https://mohamedhassanshalaby.github.io/shalaby/",
    github: "https://github.com/mohamedHassanShalaby/shalaby",
  },
  {
    id: 17,
    title: "Moon | Creative Landing Page Web Design",
    category: "JavaScript",
    image: moon,
    demo: "https://mohamedhassanshalaby.github.io/moon",
    github: "https://github.com/mohamedHassanShalaby/moon",
  },
  {
    id: 18,
    title: "Nike Shoes | Modern E-Commerce Landing Page",
    category: "HTML & CSS",
    image: shose,
    demo: "https://mohamedhassanshalaby.github.io/NikeShose/",
    github: "https://github.com/mohamedHassanShalaby/NikeShose",
  },
  {
    id: 4,
    title: "Modern Responsive Website – Bandi Design",
    category: "HTML & CSS",
    image: bootstrap,
    demo: "https://mohamedhassanshalaby.github.io/bandiDesign/",
    github: "https://github.com/mohamedHassanShalaby/bandiDesign",
  },
  {
    id: 5,
    title: "Responsive Web Template | Tailwind CSS",
    category: "HTML & CSS",
    image: tailwind,
    demo: "https://mohamedhassanshalaby.github.io/websiteTailwind/",
    github: "https://github.com/mohamedHassanShalaby/websiteTailwind",
  },
  {
    id: 3,
    title: "Stylish Responsive Website Built with Sass",
    category: "HTML & CSS",
    image: competitive,
    demo: "https://mohamedhassanshalaby.github.io/websitebySass/",
    github: "https://github.com/mohamedHassanShalaby/websitebySass",
  },
  {
    id: 6,
    title: "Creative Web Design with HTML, CSS & JavaScript",
    category: "JavaScript",
    image: special,
    demo: "https://mohamedhassanshalaby.github.io/specialDesign/",
    github: "https://github.com/mohamedHassanShalaby/specialDesign",
  },
  {
    id: 7,
    title: "Admin Dashboard | Responsive Control Panel UI",
    category: "HTML & CSS",
    image: dashboard,
    demo: "https://mohamedhassanshalaby.github.io/Dashboard/",
    github: "https://github.com/mohamedHassanShalaby/Dashboard",
  },
  {
    id: 8,
    title: "Dubai Web App | Discover Places & Attractions",
    category: "React",
    image: dubai,
    demo: "https://vocal-kataifi-af315e.netlify.app/",
    github: "https://github.com/mohamedHassanShalaby/DubaiApp",
  },
  {
    id: 9,
    title: "Online Shopping Platform with React.js",
    category: "React",
    image: shopping,
    demo: "https://myshopping-card.netlify.app/",
    github: "https://github.com/mohamedHassanShalaby/shopping",
  },
  {
    id: 11,
    title: "Book Store | Modern Online Bookshop Web App",
    category: "React",
    image: book,
    demo: "https://book-shopping-store.netlify.app/",
    github: "https://github.com/mohamedHassanShalaby/book-store",
  },
  {
    id: 12,
    title: "Image Editor | Online Photo Editing Web App",
    category: "JavaScript",
    image: imageEdit,
    demo: "https://mohamedhassanshalaby.github.io/imageEditor/",
    github: "https://github.com/mohamedHassanShalaby/imageEditor",
  },
  {
    id: 13,
    title: "eCommerce JS | Modern Online Store with Vanilla JavaScript",
    category: "JavaScript",
    image: ecommerceJs,
    demo: "https://mohamedhassanshalaby.github.io/ecommerceJS/",
    github: "https://github.com/mohamedHassanShalaby/ecommerceJS",
  },
  {
    id: 14,
    title: "Drag & Drop | Interactive JavaScript Web Project",
    category: "JavaScript",
    image: drag,
    demo: "https://mohamedhassanshalaby.github.io/drag-drop/",
    github: "https://github.com/mohamedHassanShalaby/drag-drop",
  },
  {
    id: 15,
    title: "CRUDS App | Create, Read, Update, Delete & Search Web App",
    category: "JavaScript",
    image: cruds,
    demo: "https://mohamedhassanshalaby.github.io/CRUDS",
    github: "https://github.com/mohamedHassanShalaby/CRUDS",
  },
  {
    id: 16,
    title: "Elnagah | Educational Website for Online Learning",
    category: "JavaScript",
    image: edu,
    demo: "https://mohamedhassanshalaby.github.io/elnagah/",
    github: "https://github.com/mohamedHassanShalaby/elnagah",
  },
  {
    id: 17,
    title: "",
    category: "React",
    image: edu,
    demo: "https://myweatherapponecity.netlify.app/",
    github: "",
  },
  
];

function Projects() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "HTML & CSS", "JavaScript", "React"];

  const filteredProjects =
    filter === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  return (
    <section className="pt-32 mb-40" id="projects">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="mb-10 text-xl shadow-lg shadow-gray-500/50 rounded-full w-60 h-12 flex justify-center items-center m-auto">
          My Projects
        </h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center max-md:flex-col gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full font-medium transition duration-300 cursor-pointer ${
                filter === cat
                  ? "bg-neutral-700 text-white"
                  : "bg-neutral-400 text-gray-700 hover:bg-neutral-700 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-neutral-700 p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="mb-5">
                <img className="rounded-xl" src={project.image} alt="" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-200 mb-5">
                {project.title}
              </h3>
              <div className="flex">
                <button className="bg-neutral-600 text-white py-3 px-6 mr-5 rounded-xl cursor-pointer duration-300 hover:bg-neutral-500">
                  <a href={project.demo} target="_blank">
                    Demo
                  </a>
                </button>
                <button className="bg-neutral-600 text-white py-3 px-6 rounded-xl cursor-pointer duration-300 hover:bg-neutral-500">
                  <a href={project.github} target="_blank">
                    Github
                  </a>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
