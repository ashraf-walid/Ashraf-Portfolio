"use client";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { trackAction } from "@/lib/trackAction";

export default function ProjectsSection() {
  const projects = [
    {
      id: 9,
      name: "Amanat — Client Accounts System",
      description: "Port client accounts were managed across disconnected records, making balances, deposits, and invoice deductions hard to verify. As the sole developer, I built an internal Arabic RTL system covering client balances, deposit submission and accounting approval, NAVIS invoice deductions, and role-based permissions. Key decisions: offline-first caching with IndexedDB, Arabic-insensitive search, web push notifications, and an audit trail for sensitive actions. The result is one system where staff and clients see the same consolidated balance, even on a weak connection. Internal system — shown as a case study without a public demo.",
      image: "/projects/amanat.PNG",
      technologies: ["Next.js 16", "React 19", "MongoDB", "Mongoose", "Dexie.js", "Service Workers", "Web Push", "JWT", "Tailwind CSS v4"],
      featured: true,
      isPrivate: true
    },
    {
      id: 8,
      name: "Offline-First ERP PWA",
      description: "Small businesses need ERP workflows that do not stop when the internet does. I built an Arabic-first ERP that runs in the browser with IndexedDB as its primary database: sales, purchases, inventory, customers, suppliers, treasury, and profit reports. Key decisions: a revision-based sync queue for data consistency, role-based access control, audit logs, backup and recovery, licensing, and optional cloud synchronization. It delivers a desktop-like experience with reliable offline usage and secure server-side validation.",
      image: "/projects/erpsahl.PNG",
      technologies: ["Next.js", "React", "Tailwind CSS", "PWA", "IndexedDB", "MongoDB", "JWT", "Revision-based Sync"],
      liveDemo: "https://www.erpsahl.online/ar",
      githubRepo: "https://github.com/ashraf-walid/SaaS-PWA",
      featured: true,
      isPrivate: false,
      demoNote: "Click (Launch Demo Mode) on the homepage to start — no account needed"
    },
    {
      id: 10,
      name: "LifeCore — Personal Finance PWA",
      image: "/projects/lifecore.svg",
      description: "Personal finance tracking fails when entry is slow and reminders are missed. I built a mobile-first, offline-first Arabic RTL PWA for accounts, installments, statements, tasks, notes, and links. Key decisions: server-side installment reminders via push notifications, persistent local caching so repeat opens are instant on mobile data, and Arabic-insensitive search across records. The result is a one-question-per-screen tool designed around daily use, not accounting completeness.",
      technologies: ["Next.js 16", "TypeScript", "Tailwind CSS", "Zustand", "IndexedDB", "MongoDB", "Web Push"],
      githubRepo: "https://github.com/ashraf-walid/LifeCore",
      featured: true,
      isPrivate: false
    },
    {
      id: 6,
      name: "DCHC Billing Portal",
      description: "Customers needed a clear way to see and download their invoices, while staff needed control over accounts. I built a billing portal that ingests NAVIS billing feeds, lets admins manage user accounts, and lets authenticated customers view, search, and download PDF invoices. Key decisions: JWT-based auth, MongoDB for user data, and Arabic-first PDF invoices generated from NAVIS XML and webhook payloads. Internal system — shown as a case study without a public demo.",
      image: "/projects/dchc.jpeg",
      technologies: ["Next.js 15", "React 19", "Tailwind CSS", "MongoDB", "React Query", "JWT", "pdfmake"],
      featured: true,
      isPrivate: true
    },
    {
      id: 7,
      name: "Buy Tech Store",
      description: "A tech retailer needed an Arabic RTL store with real order management, not just a catalog. I built an e-commerce application for laptops and computer devices with product search and filtering, cart and order management, cash-on-delivery workflows, and image management. Key decisions: Next.js App Router with server-side API validation, MongoDB, and Zustand state management, plus a full administration interface. The result is a complete store the owner can operate day to day.",
      image: "/projects/buy-tech-store.png",
      technologies: ["Next.js 14", "MongoDB", "Zustand", "Tailwind CSS", "Cloudinary"],
      liveDemo: "https://buy-tech-store.vercel.app/",
      githubRepo: "https://github.com/ashraf-walid/Buy-Tech-Store",
      featured: true,
      isPrivate: false
    },
    {
      id: 1,
      name: "E-Commerce Website",
      description: "A full-featured online store with product catalog, shopping cart, favorites, payment and confirmation pages, advanced filtering, and user authentication — a modern, responsive interface for businesses selling online.",
      image: "/projects/ecommerce.PNG",
      technologies: ["Next.js", "Firebase", "Zustand", "Tailwind CSS", "Lucide", "Node.js"],
      liveDemo: "https://e-commerce-version-arabic.vercel.app/",
      githubRepo: "https://github.com/ashraf-walid/e-commerce-version-arabic",
      featured: false
    },
    {
      id: 2,
      name: "Admin Panel",
      description: "A modern admin dashboard built with React and Firebase, featuring user management, authentication, and dashboard analytics for administrators.",
      image: "/projects/admin-dashboard.PNG",
      technologies: ["React 19", "Firebase", "React Router DOM", "Vite", "Tailwind CSS", "Zustand", "Lucide React"],
      liveDemo: "https://admin-panel-ten-mu.vercel.app/",
      githubRepo: "https://github.com/ashraf-walid/Admin-Panel",
      featured: false
    }
  ];

  return (
    <section id="projects" className="min-h-screen px-2 sm:px-4 py-10 sm:py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="bg-slate-200 w-fit text-stone-700 font-bold text-lg sm:text-xl px-4 sm:px-5 py-2 sm:py-3 rounded-3xl mx-auto mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            My Projects
          </motion.div>
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Featured Projects
          </motion.h2>
          <motion.p
            className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Production systems and products I designed and built end to end — financial and operational workflows, offline-first PWAs, and e-commerce.
          </motion.p>
        </motion.div>

        {/* Featured Projects */}
        <motion.div
          className="mb-8 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.h3
            className="text-2xl sm:text-3xl font-bold text-accent mb-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Featured Work
          </motion.h3>
          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2,
                  delayChildren: 0.4
                }
              }
            }}
          >
            {projects.filter(project => project.featured).map((project, index) => (
              <motion.div
                key={project.id}
                className="group"
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 40,
                    scale: 0.95
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.6,
                      ease: "easeOut"
                    }
                  }
                }}
              >
                <div className="bg-surface rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  {/* Project Image */}
                  <div className="relative w-full aspect-video overflow-hidden rounded-lg bg-gray-100">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover hover:scale-105 transition-transform duration-500"
                        priority={index === 0}
                        unoptimized={project.image.endsWith(".svg")}
                        placeholder="blur"
                        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII="
                      />) : (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 z-10"></div>
                        <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                          <span className="text-4xl font-bold text-gray-300">{project.name.charAt(0)}</span>
                        </div>
                      </>)
                    }
                    {/* Overlay on hover */}
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer">
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                          <div className="text-center text-white">
                            <p className="text-lg font-semibold mb-2">View Project</p>
                            <p className="text-sm opacity-90">Open live demo</p>
                          </div>
                        </div>
                      </a>
                    )}
                  </div>

                  {/* Project Content */}
                  <div className="p-6 sm:p-8">
                    <h4 className="text-xl sm:text-2xl font-bold text-accent mb-3 flex items-center gap-3">
                      {project.name}
                      {project.isPrivate && (
                        <span className="px-3 py-1 bg-amber-500/10 text-amber-500 text-xs font-medium rounded-full border border-amber-500/20">
                          Internal System
                        </span>
                      )}
                    </h4>
                    <p className="text-gray-300 text-sm sm:text-base mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Demo note - only for public demo mode, never credentials */}
                    {project.demoNote && (
                      <div className="mb-4 p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl border border-blue-500/20">
                        <p className="text-xs text-blue-100 font-medium">{project.demoNote}</p>
                      </div>
                    )}

                    {/* Technologies */}
                    <div className="mb-6">
                      <h5 className="text-sm font-semibold text-accent mb-2">Technologies Used:</h5>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-[#1b1b1b] text-gray-300 text-xs rounded-full border border-gray-600"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackAction({
                            actionType: "live_demo",
                            projectName: project.name,
                            projectUrl: project.liveDemo,
                            buttonLabel: "Live Demo"
                          })}
                          className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-100 text-zinc-700 font-semibold rounded-xl hover:bg-[#cacaca] focus:ring-2 focus:ring-accent focus:outline-none duration-500 transition flex-1"
                        >
                          <ExternalLink size={18} />
                          Live Demo
                        </a>
                      )}
                      {project.githubRepo && (
                        <a
                          href={project.githubRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackAction({
                            actionType: "github",
                            projectName: project.name,
                            projectUrl: project.githubRepo,
                            buttonLabel: "GitHub"
                          })}
                          className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-neutral-200 text-zinc-200 font-semibold rounded-xl hover:bg-[#5f5f5f] focus:ring-2 focus:ring-accent focus:outline-none duration-500 transition flex-1"
                        >
                          <Github size={18} />
                          GitHub
                        </a>
                      )}
                      {!project.liveDemo && !project.githubRepo && (
                        <p className="text-sm text-gray-400 flex items-center">
                          Internal production system — details available on request.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Other Projects */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.h3
            className="text-2xl sm:text-3xl font-bold text-accent mb-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Other Projects
          </motion.h3>
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.4
                }
              }
            }}
          >
            {projects.filter(project => !project.featured).map((project) => (
              <motion.div
                key={project.id}
                className="group"
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 30,
                    scale: 0.95
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.5,
                      ease: "easeOut"
                    }
                  }
                }}
              >
                <div className="bg-surface rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 z-10"></div>
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover w-full h-full"
                        placeholder="blur"
                        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII="
                      // style={{ maxWidth: '100%', height: 'auto' }}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                        <span className="text-3xl font-bold text-gray-300">{project.name.charAt(0)}</span>
                      </div>
                    )}
                    {/* Overlay on hover */}
                    {project.liveDemo ? (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo of ${project.name}`}
                        className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20"
                      >
                        <span className="text-center text-white">
                          <span className="block text-sm font-semibold">View Project</span>
                        </span>
                      </a>
                    ) : null}
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <h4 className="text-lg sm:text-xl font-bold text-accent mb-2 flex items-center flex-wrap gap-2">
                      {project.name}
                      {project.note && <span className="px-2 py-1 bg-yellow-500 text-black text-xs rounded-full">{project.note}</span>}
                      {project.isPrivate && (
                        <span className="px-2 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-medium rounded-full border border-amber-500/20">
                          Private
                        </span>
                      )}
                    </h4>
                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 5).map((tech, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-[#1b1b1b] text-gray-300 text-xs rounded-full border border-gray-600"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-1 bg-[#1b1b1b] text-gray-300 text-xs rounded-full border border-gray-600">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackAction({
                          actionType: "live_demo",
                          projectName: project.name,
                          projectUrl: project.liveDemo,
                          buttonLabel: "Demo"
                        })}
                        className="flex items-center justify-center gap-1 px-3 py-2 bg-slate-100 text-zinc-700 font-semibold rounded-lg hover:bg-[#cacaca] focus:ring-2 focus:ring-accent focus:outline-none duration-500 transition text-sm flex-1"
                      >
                        <ExternalLink size={14} />
                        Demo
                      </a>
                      {project.githubRepo && (
                        <a
                          href={project.githubRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackAction({
                            actionType: "github",
                            projectName: project.name,
                            projectUrl: project.githubRepo,
                            buttonLabel: "Code"
                          })}
                          className="flex items-center justify-center gap-1 px-3 py-2 border border-neutral-200 text-zinc-200 font-semibold rounded-lg hover:bg-[#5f5f5f] focus:ring-2 focus:ring-accent focus:outline-none duration-500 transition text-sm flex-1"
                        >
                          <Github size={14} />
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-8 sm:mt-12 md:mt-16 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="bg-surface rounded-3xl p-6 sm:p-8"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.h3
              className="text-xl sm:text-2xl font-bold text-accent mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Want to see more?
            </motion.h3>
            <motion.p
              className="text-gray-300 text-base sm:text-lg mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Check out my GitHub profile for more projects and contributions.
            </motion.p>
            <motion.a
              href="https://github.com/ashraf-walid"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackAction({
                actionType: "github_profile",
                buttonLabel: "View All Projects on GitHub"
              })}
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 text-zinc-700 font-semibold rounded-xl hover:bg-[#cacaca] focus:ring-2 focus:ring-accent focus:outline-none duration-500 transition"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github size={20} />
              View All Projects on GitHub
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
