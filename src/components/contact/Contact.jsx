// function Contact() {
//   return (
//     <section id="contact" className="pt-32 h-lvh">
//       <h2 className="mb-10 text-xl shadow-lg shadow-gray-500/50 rounded-full w-60 h-12 flex justify-center items-center m-auto">
//         Contact me
//       </h2>
//     </section>
//   );
// }
// export default Contact;
import {
  FaWhatsapp,
  FaFacebookMessenger,
  FaEnvelope,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 text-center">
      <h2 className="mb-10 text-xl shadow-lg shadow-gray-500/50 rounded-full w-60 h-12 flex justify-center items-center m-auto">
        Contact me
      </h2>
      <p className="text-gray-300 mb-10">
        اختر وسيلة التواصل المناسبة ليك، وإحنا جاهزين نرد عليك في أي وقت.
      </p>
      <div className="flex justify-center gap-8 flex-wrap">
        {/* WhatsApp */}
        <a
          href="https://wa.me/201550325010"
          target="_blank"
          className="flex flex-col items-center gap-3 bg-green-900/20 hover:bg-green-900/30 transition px-8 py-6 rounded-2xl shadow border border-green-700/40"
        >
          <FaWhatsapp className="text-5xl text-green-500" />
          <span className="text-lg font-semibold text-gray-200">WhatsApp</span>
        </a>

        {/* Messenger */}
        <a
          href="https://m.me/mohamed.shalby.1426876"
          target="_blank"
          className="flex flex-col items-center gap-3 bg-blue-900/20 hover:bg-blue-900/30 transition px-8 py-6 rounded-2xl shadow border border-blue-700/40"
        >
          <FaFacebookMessenger className="text-5xl text-blue-400" />
          <span className="text-lg font-semibold text-gray-200">Messenger</span>
        </a>

        {/* Email */}
        <a
          href="https://mail.google.com/mail/?view=cm&to=mohamedshalaby5010@gmail.com"
          target="_blank"
          className="flex flex-col items-center gap-3 bg-red-900/20 hover:bg-red-900/30 transition px-8 py-6 rounded-2xl shadow border border-red-700/40"
        >
          <FaEnvelope className="text-5xl text-red-400" />
          <span className="text-lg font-semibold text-gray-200">Email</span>
        </a>

        {/* Linkedin */}
        <a
          href="https://www.linkedin.com/in/mohamed-shalaby-01ba93394/"
          target="_blank"
          className="flex flex-col items-center gap-3 bg-blue-900/20 hover:bg-blue-900/30 transition px-8 py-6 rounded-2xl shadow border border-blue-700/40"
        >
          <FaLinkedin className="text-5xl text-blue-500" />
          <span className="text-lg font-semibold text-gray-200">Linkedin</span>
        </a>
      </div>
    </section>
  );
}
