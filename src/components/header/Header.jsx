// import logo from "../../assets/logo.png";
// function Header() {
//   return (
//     <section className="fixed top-0 left-0 w-full">
//       <div
//         className="flex justify-center items-center p-10 w-1/2 m-auto rounded-full h-5 shadow-lg shadow-gray-500/50
//       mt-10"
//       >
//         <div className="w-12 mr-10">
//           <img className=" rounded-full" src={logo} alt="Logo" />
//         </div>
//         <nav>
//           <ul className="flex justify-center items-center">
//             <li className="mr-10 text-lg">
//               <a
//                 className="text-gray-500 duration-300 hover:text-white"
//                 href="#"
//               >
//                 Home
//               </a>
//             </li>
//             <li className="mr-10 text-lg">
//               <a
//                 className="text-gray-500 duration-300 hover:text-white"
//                 href="#skills"
//               >
//                 Skills
//               </a>
//             </li>
//             <li className="mr-10 text-lg">
//               <a
//                 className="text-gray-500 duration-300 hover:text-white"
//                 href="#projects"
//               >
//                 Projects
//               </a>
//             </li>
//             <li className="mr-10 text-lg">
//               <a
//                 className="text-gray-500 duration-300 hover:text-white"
//                 href="#services"
//               >
//                 Service
//               </a>
//             </li>
//             <li className="mr-10 text-lg">
//               <a
//                 className="text-gray-500 duration-300 hover:text-white"
//                 href="#contact"
//               >
//                 Contact
//               </a>
//             </li>
//           </ul>
//         </nav>
//       </div>
//     </section>
//   );
// }
// export default Header;

import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import logo from "../../assets/logo.png";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <section className="fixed top-0 left-0 w-full z-50">
      <div
        className="flex justify-center items-center p-10 w-1/2 lg:w-2/3 md:w-3/4 m-auto rounded-full h-5 shadow-lg shadow-gray-500/50 mt-10"
      >
        <div className="w-12 mr-10">
          <img className="rounded-full" src={logo} alt="Logo" />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:block">
          <ul className="flex justify-center items-center">
            <li className="mr-10 text-lg">
              <a className="text-gray-300 duration-300 hover:text-white" href="#">Home</a>
            </li>
            <li className="mr-10 text-lg">
              <a className="text-gray-300 duration-300 hover:text-white" href="#skills">Skills</a>
            </li>
            <li className="mr-10 text-lg">
              <a className="text-gray-300 duration-300 hover:text-white" href="#projects">Projects</a>
            </li>
            <li className="mr-10 text-lg">
              <a className="text-gray-300 duration-300 hover:text-white" href="#services">Service</a>
            </li>
            <li className="mr-10 text-lg">
              <a className="text-gray-300 duration-300 hover:text-white" href="#contact">Contact</a>
            </li>
          </ul>
        </nav>

        {/* Mobile Icon */}
        <div
          className="md:hidden text-3xl ml-auto cursor-pointer text-gray-300"
          onClick={() => setOpen(true)}
        >
          <HiMenu />
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 w-64 h-full p-8 pt-20 shadow-xl transform duration-300 z-50 bg-black
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="absolute top-5 right-5 text-3xl cursor-pointer" onClick={() => setOpen(false)}>
          <HiX className="duration-300 hover:text-red-900" />
        </div>

        <ul className="flex flex-col space-y-6 text-gray-300 text-lg">
          <li><a className="duration-300 hover:text-white" onClick={() => setOpen(false)} href="#">Home</a></li>
          <li><a className="duration-300 hover:text-white" onClick={() => setOpen(false)} href="#skills">Skills</a></li>
          <li><a className="duration-300 hover:text-white" onClick={() => setOpen(false)} href="#projects">Projects</a></li>
          <li><a className="duration-300 hover:text-white" onClick={() => setOpen(false)} href="#services">Service</a></li>
          <li><a className="duration-300 hover:text-white" onClick={() => setOpen(false)} href="#contact">Contact</a></li>
        </ul>
      </div>
    </section>
  );
}

export default Header;
