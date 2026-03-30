import { motion } from "framer-motion"; // 'motion/react' hata verirse 'framer-motion' kullanın
import {
  Code2,
  Github,
  Instagram,
  Linkedin, // Instagram ikonunu ekledik
  Mail,
  Palette,
  Terminal,
} from "lucide-react";
import { useState } from "react";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  // Yumuşak kaydırma fonksiyonu
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  const navLinks = [
    { name: "Hakkımda", id: "about" },
    { name: "İşler", id: "projects" },
    { name: "Yazılar", id: "blog" },
    { name: "İletişim", id: "contact" },
  ];

  // Projelerimizi bir veri dizisi olarak tanımlıyoruz
  const projectsData = [
    {
      title: "Favorita Bijuteri",
      desc: "Web projesi",
      url: "https://www.favoritabijuteri.com",
      tags: ["Web", "WordPress", "PHP"],
      image: "https://picsum.photos/seed/favorita/800/600",
    },
    {
      title: "Korupark Evleri",
      desc: "Web projesi",
      url: "https://www.koruparkevleri.com",
      tags: ["Web", "ASP.NET", "SQL"],
      image: "https://picsum.photos/seed/korupark/800/600",
    },
    {
      title: "Onay Osgb",
      desc: "Web projesi",
      url: "https://www.onayosgb.com",
      tags: ["Web", "WordPress", "PHP"],
      image: "https://picsum.photos/seed/onay/800/600",
    },
    {
      title: "Sevindik Egzoz",
      desc: "Web projesi",
      url: "#", // Buraya link eklenecek
      tags: ["Web"], // Buraya etiket eklenecek
      image: "https://picsum.photos/seed/sevindik/800/600",
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 selection:bg-yellow-200 font-sans overflow-x-hidden">
      {/* Navigation - Centered Glass UI */}
      <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <div className="bg-white/40 backdrop-blur-xl border border-white/50 shadow-lg rounded-full px-6 py-3 md:px-8 md:py-4 flex items-center gap-6 md:gap-12">
          {/* Logo Kısmı */}
          <div
            className={`text-xl md:text-2xl cursor-pointer font-bold transition-all duration-300 hover:scale-110 active:scale-95 ${
              activeSection === "home" ? "text-indigo-600" : "text-stone-800"
            }`}
            style={{ fontFamily: "'DynaPuff', cursive" }}
            onClick={() => scrollToSection("home")}
          >
            aiyldz
          </div>

          {/* Linkler */}
          <div className="flex gap-4 md:gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-sm md:text-base font-bold transition-colors hover:text-indigo-600 ${
                  activeSection === link.id
                    ? "text-indigo-600"
                    : "text-stone-600"
                }`}
                style={{ fontFamily: "'DynaPuff', cursive" }}
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center pt-32 relative overflow-hidden bg-stone-50"
      >
        <div
          className="absolute inset-0 z-0 opacity-30"
          style={{
            backgroundImage: `
        linear-gradient(#d1d5db 1px, transparent 1px),
        linear-gradient(90deg, #d1d5db 1px, transparent 1px)
      `,
            backgroundSize: "30px 30px",
            maskImage:
              "radial-gradient(circle at center, black, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(circle at center, black, transparent 80%)",
          }}
        ></div>

        <div className="absolute inset-0 z-10 opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-[100px] animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-[100px] animate-bounce"></div>
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className="text-2xl md:text-3xl font-medium text-stone-500 mb-4"
              style={{ fontFamily: "'DynaPuff', cursive" }}
            >
              Merhaba, Ben
            </h2>

            <h1
              className="text-6xl md:text-8xl lg:text-9xl leading-none mb-8 font-bold text-stone-900"
              style={{ fontFamily: "'DynaPuff', cursive" }}
            >
              Bir şeyler
              <br />
              Tasarlıyorum
            </h1>

            <p
              className="text-xl md:text-2xl text-stone-600 max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
              style={{ fontFamily: "'DynaPuff', cursive" }}
            >
              Kullanımı, görünümü kadar keyifli olan dijital deneyimler inşa
              ediyorum.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-8 py-4 bg-black text-white rounded-full text-lg font-bold hover:scale-105 transition-transform shadow-xl"
                style={{ fontFamily: "'DynaPuff', cursive" }}
              >
                Projelerim
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-8 py-4 bg-white border-2 border-stone-200 text-stone-900 rounded-full text-lg font-bold hover:border-stone-900 transition-colors"
                style={{ fontFamily: "'DynaPuff', cursive" }}
              >
                İletişime geçelim!
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2
                className="text-5xl md:text-6xl mb-8 font-bold"
                style={{ fontFamily: "'DynaPuff', cursive" }}
              >
                Hakkımda
              </h2>
              <h3 className="text-3xl md:text-4xl mb-8 font-bold text-stone-800">
                Ali İhsan Yıldız
              </h3>
              <div className="space-y-6 text-lg text-stone-600 font-medium">
                <p>
                  2023 yılında Uludağ Üniversitesi Bilgisayar Programcılığı
                  bölümünden mezun oldum. Mezuniyetimin ardından web tasarımı ve
                  3D tasarım alanlarında profesyonel deneyim kazandım.
                </p>
                <p>
                  Kullanıcı deneyimi (UX) odaklı, mobil uyumlu ve performans
                  odaklı projeler geliştirmek benim için bir tutku.
                </p>
                <p>
                  Şu anda freelance Front-End Developer olarak React.js ve
                  modern web teknolojileri ile markalara dijital çözümler
                  sunuyorum.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6">
                {[
                  {
                    icon: <Code2 className="text-indigo-500" />,
                    label: "Frontend",
                  },
                  {
                    icon: <Palette className="text-pink-500" />,
                    label: "Design",
                  },
                  {
                    icon: <Terminal className="text-emerald-500" />,
                    label: "Backend",
                  },
                ].map((skill, idx) => (
                  <div
                    key={idx}
                    className="p-4 md:p-6 bg-white rounded-2xl text-center shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
                  >
                    <div className="w-8 h-8 mx-auto mb-3">{skill.icon}</div>
                    <div
                      className="font-bold text-stone-900 text-sm md:text-base"
                      style={{ fontFamily: "'DynaPuff', cursive" }}
                    >
                      {skill.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square rounded-[2rem] overflow-hidden bg-stone-100 shadow-xl rotate-3 hover:rotate-0 transition-all duration-500 group">
                <img
                  src="https://picsum.photos/seed/portfolio/800/800"
                  alt="Profile"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-yellow-300 rounded-full -z-10 blur-2xl opacity-40"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-stone-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-5xl md:text-6xl mb-4 font-bold"
              style={{ fontFamily: "'DynaPuff', cursive" }}
            >
              İŞLERİM
            </h2>
            <p className="text-xl text-stone-500 font-medium">
              Bazı seçkin projelerim
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 hover:-translate-y-2 flex flex-col"
              >
                <div className="aspect-video overflow-hidden bg-stone-200 relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-black px-6 py-2 rounded-full font-bold"
                      style={{ fontFamily: "'DynaPuff', cursive" }}
                    >
                      İncele
                    </a>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3
                    className="text-2xl mb-2 font-bold"
                    style={{ fontFamily: "'DynaPuff', cursive" }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-stone-600 mb-4 flex-1">{project.desc}</p>
                  <div className="flex gap-2 flex-wrap">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-xs font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2
            className="text-5xl md:text-6xl mb-12 font-bold"
            style={{ fontFamily: "'DynaPuff', cursive" }}
          >
            YAZILAR
          </h2>
          <div className="py-16 px-8 bg-white rounded-3xl border border-stone-100 shadow-sm inline-block">
            <p
              className="text-2xl text-stone-600 font-medium"
              style={{ fontFamily: "'DynaPuff', cursive" }}
            >
              Yakında yazılar gelecek... 🚀
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-24 bg-stone-900 text-white rounded-t-[3rem]"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2
            className="text-5xl md:text-7xl mb-8 font-bold"
            style={{ fontFamily: "'DynaPuff', cursive" }}
          >
            BİRLİKTE ÇALIŞALIM
          </h2>
          <p className="text-xl text-stone-400 mb-12">
            Aklınızda bir proje mi var? Hemen iletişime geçin.
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-6 mb-16">
            <a
              href="mailto:info@aiyldz.com"
              className="flex items-center justify-center gap-3 px-8 py-4 bg-white text-black rounded-full text-lg font-bold hover:bg-stone-200 transition-colors shadow-xl"
              style={{ fontFamily: "'DynaPuff', cursive" }}
            >
              <Mail className="w-5 h-5" />
              info@aiyldz.com
            </a>
            <div className="flex justify-center gap-4">
              <a
                href="https://github.com/aiyldz"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-stone-800 rounded-full hover:bg-stone-700 transition-colors"
              >
                <Github />
              </a>
              <a
                href="https://www.linkedin.com/in/aiyldz/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-stone-800 rounded-full hover:bg-stone-700 transition-colors"
              >
                <Linkedin />
              </a>
              <a
                href="https://instagram.com/aiyldzz"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-stone-800 rounded-full hover:bg-stone-700 transition-colors"
              >
                <Instagram />
              </a>
            </div>
          </div>
          <footer className="pt-12 border-t border-stone-800 text-stone-500">
            © {new Date().getFullYear()} Portfolio. Built with love.
          </footer>
        </div>
      </section>
    </div>
  );
}
