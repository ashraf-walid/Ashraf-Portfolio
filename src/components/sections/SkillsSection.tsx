/* eslint-disable react/no-unescaped-entities */

"use client";
import { useState } from "react";
import { motion } from "framer-motion";

interface Skill {
  name: string;
  icon?: string;
  tooltip: string;
  color: string;
}

interface SkillCategory {
  title: string;
  description: string;
  skills: Skill[];
}

export default function SkillsSection() {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const skillCategories: SkillCategory[] = [
    {
      title: "Frontend",
      description: "Interfaces users can work in all day — including full Arabic RTL",
      skills: [
        { name: "React", icon: "/icons/react.svg", tooltip: "Component-based dashboards and business interfaces", color: "hover:bg-blue-500/20" },
        { name: "Next.js", icon: "/icons/nextjs.svg", tooltip: "Full-stack applications with App Router, SSR, and API routes", color: "hover:bg-black/20" },
        { name: "TypeScript", icon: "/icons/typescript.svg", tooltip: "Type-safe code for financial rules and large codebases", color: "hover:bg-blue-600/20" },
        { name: "JavaScript", icon: "/icons/javascript.svg", tooltip: "Dynamic, interactive web experiences and logic", color: "hover:bg-yellow-500/20" },
        { name: "Tailwind CSS", icon: "/icons/tailwind.svg", tooltip: "Responsive, consistent UI with utility-first CSS", color: "hover:bg-cyan-500/20" },
        { name: "Arabic RTL", tooltip: "Arabic-first interfaces, search normalization, and RTL layouts", color: "hover:bg-green-500/20" },
      ]
    },
    {
      title: "Backend & Data",
      description: "APIs, databases, and local-first storage behind the screens",
      skills: [
        { name: "Next.js Route Handlers", icon: "/icons/nextjs.svg", tooltip: "Server-side APIs with validation and business rules", color: "hover:bg-black/20" },
        { name: "MongoDB", tooltip: "Document data models for accounts, invoices, and balances", color: "hover:bg-green-600/20" },
        { name: "Mongoose", tooltip: "Schemas and validation for MongoDB in production systems", color: "hover:bg-red-500/20" },
        { name: "IndexedDB", tooltip: "Offline-first local storage as a primary database", color: "hover:bg-amber-500/20" },
        { name: "Dexie", tooltip: "Structured IndexedDB access with sync queues", color: "hover:bg-purple-500/20" },
        { name: "Zustand", tooltip: "Lightweight state management for complex workflows", color: "hover:bg-orange-500/20" },
        { name: "Firebase", icon: "/icons/firebase.svg", tooltip: "Real-time database, authentication, and hosting", color: "hover:bg-orange-500/10" },
      ]
    },
    {
      title: "Product Engineering",
      description: "The details that make business software trustworthy",
      skills: [
        { name: "PWA / Offline-First", icon: "/icons/pwa.svg", tooltip: "Installable apps that keep working without a connection", color: "hover:bg-gray-500/10" },
        { name: "Service Workers", tooltip: "Caching strategies and background sync", color: "hover:bg-teal-500/20" },
        { name: "Web Push", tooltip: "Reminders and notifications users actually receive", color: "hover:bg-pink-500/20" },
        { name: "JWT Auth", tooltip: "Authentication with server-side session checks", color: "hover:bg-indigo-500/20" },
        { name: "RBAC", tooltip: "Fine-grained role-based permissions for sensitive actions", color: "hover:bg-rose-500/20" },
        { name: "Audit Logs", tooltip: "Traceability for approvals, balances, and deductions", color: "hover:bg-slate-500/20" },
        { name: "Excel Imports", tooltip: "Importing operational exports with matching and dedupe rules", color: "hover:bg-emerald-500/20" },
      ]
    },
    {
      title: "Business Domain",
      description: "Commerce and accounting knowledge applied to software",
      skills: [
        { name: "Client Accounts", tooltip: "Balances, statements, and consolidated account views", color: "hover:bg-blue-500/20" },
        { name: "Invoicing", tooltip: "Invoice ingestion, deduction, and Arabic PDF generation", color: "hover:bg-cyan-500/20" },
        { name: "Balances", tooltip: "Opening balances and reconciliation against the books", color: "hover:bg-green-500/20" },
        { name: "Installments", tooltip: "Installment plans, due dates, and collection tracking", color: "hover:bg-amber-500/20" },
        { name: "Inventory", tooltip: "Stock, purchases, sales, and cost tracking", color: "hover:bg-orange-500/20" },
        { name: "ERP Workflows", tooltip: "Sales, treasury, suppliers, and profit reports", color: "hover:bg-purple-500/20" },
        { name: "Port Operations", tooltip: "Maritime and container-terminal operational context", color: "hover:bg-sky-500/20" },
      ]
    }
  ];

  return (
    <section id="skills" className="min-h-screen px-2 sm:px-4 py-10 sm:py-16 max-sm:mt-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8 sm:mb-12 md:mb-16"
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
            My Skills
          </motion.div>
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            The skills, tools and technologies I use
          </motion.h2>
          <motion.p
            className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            The stack and domain knowledge behind the systems above — frontend, backend, offline-first engineering, and the business rules themselves.
          </motion.p>
        </motion.div>

        {/* Skills Categories */}
        <motion.div
          className="space-y-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="bg-surface rounded-3xl p-6 sm:p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-accent mb-2">
                  {category.title}
                </h3>
                <p className="text-gray-300 text-base sm:text-lg">
                  {category.description}
                </p>
              </div>

              <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.05,
                      delayChildren: 0.1
                    }
                  }
                }}
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="relative group"
                    onMouseEnter={() => setActiveTooltip(`${categoryIndex}-${skillIndex}`)}
                    onMouseLeave={() => setActiveTooltip(null)}
                    variants={{
                      hidden: {
                        opacity: 0,
                        y: 20,
                        scale: 0.9
                      },
                      visible: {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: {
                          duration: 0.4,
                          ease: "easeOut"
                        }
                      }
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className={`
                      flex flex-col items-center p-4 rounded-2xl transition-all duration-300
                      bg-[#1b1b1b] hover:bg-[#2a2a2a] cursor-pointer
                      transform hover:scale-105 hover:shadow-lg
                      ${skill.color}
                    `}>
                      <div className="w-12 h-12 sm:w-16 sm:h-16 mb-3 flex items-center justify-center">
                        {skill.icon ? (
                          <img
                            src={skill.icon}
                            alt={`${skill.name} logo`}
                            className="w-full h-full object-contain"
                            aria-label={`${skill.name} technology icon`}
                          />
                        ) : (
                          <span className="text-2xl sm:text-3xl font-bold text-gray-300" aria-hidden="true">
                            {skill.name.charAt(0)}
                          </span>
                        )}
                      </div>
                      <span className="text-white text-sm font-medium text-center">
                        {skill.name}
                      </span>
                    </div>

                    {/* Tooltip */}
                    {activeTooltip === `${categoryIndex}-${skillIndex}` && (
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-50">
                        <div className="bg-black text-white text-sm px-3 py-2 rounded-lg shadow-lg max-w-xs text-center">
                          {skill.tooltip}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black"></div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
        {/* Additional Info */}
        <motion.div
          className="mt-8 sm:mt-12 md:mt-16 bg-surface rounded-3xl p-6 sm:p-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-accent mb-4">
                Solving Real Problems
              </h3>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                Technology is a means to an end. I build around the business rules first — who may approve a deposit, how a balance is proven, what happens when the connection drops — then choose the stack that enforces them.
              </p>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-accent mb-4">
                Continuous Evolution
              </h3>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                I keep the stack current where it matters: modern Next.js and React, TypeScript for financial logic, and offline-first patterns for users who cannot depend on a stable connection.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
