/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Languages, 
  User,
  ExternalLink,
  ChevronRight,
  Database,
  Terminal,
  Layout,
  Cpu,
  ArrowRight
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-50/40 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-50/30 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
      </div>

      {/* Header / Hero */}
      <header className="relative pt-24 pb-20 px-6 border-b border-slate-200/60 bg-white/40 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100/50 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Available for Internships
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-6 text-gradient">
              PARTHEEPAN <span className="text-indigo-600">N</span>
            </h1>
            <p className="text-xl md:text-3xl text-slate-500 font-medium max-w-2xl leading-tight mb-10">
              Computer Science Student specializing in <span className="text-slate-900 border-b-4 border-emerald-400/30">Data Analytics</span>
            </p>
          </motion.div>

          <motion.div 
            className="flex flex-wrap gap-4"
            variants={stagger}
            initial="initial"
            animate="animate"
          >
            {[
              { icon: <MapPin className="w-4 h-4" />, text: "Saravanampatti, Coimbatore", href: null },
              { icon: <Phone className="w-4 h-4" />, text: "8925346586", href: "tel:8925346586" },
              { icon: <Mail className="w-4 h-4" />, text: "partheepanncsda2024@sankara.ac.in", href: "mailto:partheepanncsda2024@sankara.ac.in" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,1)" }}
                className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/60 border border-slate-200/50 text-sm font-medium text-slate-600 shadow-sm transition-all"
              >
                <div className="text-indigo-600">{item.icon}</div>
                {item.href ? (
                  <a href={item.href} className="hover:text-indigo-600 transition-colors font-mono">{item.text}</a>
                ) : (
                  <span>{item.text}</span>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-24 space-y-32">
        
        {/* Summary */}
        <motion.section 
          variants={fadeIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-12 gap-12"
        >
          <div className="md:col-span-4 section-label">
            <User className="w-4 h-4" />
            <h2>Professional Summary</h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-2xl md:text-3xl leading-[1.4] text-slate-700 font-medium tracking-tight">
              A motivated <span className="text-indigo-600">Computer Science</span> student with a deep interest in <span className="text-slate-900">Data Analytics</span>. 
              Focused on leveraging programming and digital tools to solve practical problems and drive academic excellence.
            </p>
          </div>
        </motion.section>

        {/* Education */}
        <motion.section 
          variants={fadeIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-12 gap-12"
        >
          <div className="md:col-span-4 section-label">
            <GraduationCap className="w-4 h-4" />
            <h2>Education</h2>
          </div>
          <div className="md:col-span-8 space-y-8">
            <motion.div 
              whileHover={{ x: 10 }}
              className="group relative pl-8 border-l-2 border-indigo-100 transition-colors hover:border-indigo-500"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-indigo-500 group-hover:bg-indigo-500 transition-colors" />
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-bold text-slate-900">B.Sc Computer Science with Data Analytics</h3>
                <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded uppercase tracking-wider">2024 – 2027</span>
              </div>
              <p className="text-lg text-slate-600">Sankara College of Science and Commerce, Coimbatore</p>
            </motion.div>

            <motion.div 
              whileHover={{ x: 10 }}
              className="group relative pl-8 border-l-2 border-slate-200 transition-colors hover:border-slate-400"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-slate-300 group-hover:bg-slate-400 transition-colors" />
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-bold text-slate-900">Higher Secondary Certificate (HSC)</h3>
                <span className="text-xs font-black text-slate-500 bg-slate-100 px-2 py-1 rounded uppercase tracking-wider">Year: 2023</span>
              </div>
              <p className="text-lg text-slate-600">R. Nadesanar Boys Higher Secondary School</p>
              <div className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                Academic Score: 73%
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section 
          variants={fadeIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-12 gap-12"
        >
          <div className="md:col-span-4 section-label">
            <Cpu className="w-4 h-4" />
            <h2>Core Competencies</h2>
          </div>
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: "Basic Python", icon: <Terminal className="w-5 h-5" /> },
              { name: "Data Analysis", icon: <Database className="w-5 h-5" /> },
              { name: "MS Excel", icon: <Layout className="w-5 h-5" /> },
              { name: "AI Tools", icon: <Cpu className="w-5 h-5" /> },
              { name: "Teamwork", icon: <User className="w-5 h-5" /> },
              { name: "Communication", icon: <Languages className="w-5 h-5" /> },
              { name: "Time Mgmt", icon: <ArrowRight className="w-5 h-5" /> },
              { name: "Adaptability", icon: <ArrowRight className="w-5 h-5" /> },
            ].map((skill, idx) => (
              <motion.div 
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -5, borderColor: "var(--color-primary)" }}
                className="glass-card p-5 rounded-2xl group cursor-default"
              >
                <div className="text-indigo-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <span className="text-sm font-bold text-slate-800 tracking-tight">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section 
          variants={fadeIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-12 gap-12"
        >
          <div className="md:col-span-4 section-label">
            <Briefcase className="w-4 h-4" />
            <h2>Key Projects</h2>
          </div>
          <div className="md:col-span-8 space-y-6">
            {[
              {
                title: "Student Data Analysis Mini Project",
                desc: "Analyzed sample student datasets using spreadsheet tools to understand patterns and basic analytics concepts. Focused on data cleaning and visualization of academic performance.",
                tags: ["Spreadsheets", "Data Visualization"]
              },
              {
                title: "Basic Python Practice Programs",
                desc: "Developed small Python programs for learning programming logic such as loops, conditions, and simple data processing. Built a foundation for algorithmic thinking.",
                tags: ["Python", "Logic Building"]
              }
            ].map((project) => (
              <motion.div 
                key={project.title}
                whileHover={{ y: -8 }}
                className="glass-card glass-card-hover p-8 rounded-3xl"
              >
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-slate-900">{project.title}</h3>
                  <div className="p-2 rounded-full bg-slate-50 group-hover:bg-indigo-50 transition-colors">
                    <ExternalLink className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 transition-colors" />
                  </div>
                </div>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  {project.desc}
                </p>
                <div className="flex gap-3">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-black uppercase tracking-widest bg-slate-100 text-slate-500 px-3 py-1.5 rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Languages */}
        <motion.section 
          variants={fadeIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-12 gap-12"
        >
          <div className="md:col-span-4 section-label">
            <Languages className="w-4 h-4" />
            <h2>Languages</h2>
          </div>
          <div className="md:col-span-8 flex flex-wrap gap-12">
            <motion.div whileHover={{ scale: 1.05 }}>
              <p className="text-2xl font-bold text-slate-900">Tamil</p>
              <p className="text-sm font-medium text-slate-400 uppercase tracking-widest mt-1">Native Speaker</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <p className="text-2xl font-bold text-slate-900">English</p>
              <p className="text-sm font-medium text-slate-400 uppercase tracking-widest mt-1">Professional Working</p>
            </motion.div>
          </div>
        </motion.section>

      </main>

      <footer className="bg-white border-t border-slate-200/60 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-black text-gradient mb-2">PARTHEEPAN N</h2>
              <p className="text-slate-400 font-medium">Computer Science & Data Analytics Student</p>
            </div>
            <div className="flex gap-4">
              <motion.a 
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:partheepanncsda2024@sankara.ac.in" 
                className="p-4 rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
              >
                <Mail className="w-6 h-6" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
                href="tel:8925346586" 
                className="p-4 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:border-indigo-200 hover:text-indigo-600 transition-all"
              >
                <Phone className="w-6 h-6" />
              </motion.a>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <p>© {new Date().getFullYear()} All Rights Reserved</p>
            <p>Designed for Impact</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


