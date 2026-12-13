"use client";
import { motion } from "framer-motion";
import {
  Database,
  WifiOff,
  LayoutDashboard,
  Smartphone,
  Globe,
  Shield,
  Settings,
  GitBranch
} from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      title: "Business Systems",
      description: "Custom systems for the work your business runs on: client accounts, invoicing, balances, installments, inventory, and reports — designed around your actual rules, with an Arabic RTL interface your team can use all day.",
      icon: Database,
      features: ["Client Accounts & Balances", "Invoicing & Statements", "Inventory & Treasury", "Excel Import Workflows", "Reports & Reconciliation"],
      color: "hover:bg-blue-500/10 hover:border-blue-500/50"
    },
    {
      id: 2,
      title: "Offline-First Web Apps",
      description: "Installable PWAs that keep working when the connection drops and sync when it returns — local-first storage, background sync, and push reminders for due dates and approvals.",
      icon: WifiOff,
      features: ["PWA & Service Workers", "IndexedDB Local Storage", "Sync Queues & Backup", "Web Push Reminders", "Mobile-First Design"],
      color: "hover:bg-green-500/10 hover:border-green-500/50"
    },
    {
      id: 3,
      title: "Dashboards & Admin Tools",
      description: "Admin interfaces with the controls sensitive work needs: role-based permissions, approval flows, audit logs, and search that understands Arabic — so every action is traceable to who did it.",
      icon: LayoutDashboard,
      features: ["Role-Based Permissions", "Approval Workflows", "Audit Logs", "Arabic Search", "Analytics Dashboards"],
      color: "hover:bg-purple-500/10 hover:border-purple-500/50"
    }
  ];

  return (
    <section id="services" className="min-h-screen px-2 sm:px-4 py-10 sm:py-16 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }} 
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <div className="bg-slate-200 w-fit text-stone-700 font-bold text-lg sm:text-xl px-4 sm:px-5 py-2 sm:py-3 rounded-3xl mx-auto mb-6">
            My Services
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-4">
            What I Can Do For You
          </h2>
          <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto">
            Focused on one thing: financial and operational systems
            that match how your business actually works.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { 
                staggerChildren: 0.1,
                delayChildren: 0.2
              }
            }
          }}
        >
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <motion.div 
                key={service.id} 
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
                <div className={`
                  bg-surface rounded-3xl p-6 sm:p-8 h-full
                  border border-gray-700/50
                  transition-all duration-300 transform hover:-translate-y-2
                  hover:shadow-xl hover:shadow-black/20
                  ${service.color}
                `}>
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-[#1b1b1b] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent size={32} className="text-accent" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-accent mb-4">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional Services Info */}
        <div className="mt-8 sm:mt-12 md:mt-16">
          <div className="bg-surface rounded-3xl p-6 sm:p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-accent mb-4">
                  Why Choose My Services?
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Smartphone className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-accent">Responsive Design</h4>
                      <p className="text-gray-300 text-sm">Works perfectly on all devices and screen sizes</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-accent">Modern Technologies</h4>
                      <p className="text-gray-300 text-sm">Using the latest frameworks and best practices</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Database className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-accent">Scalable Solutions</h4>
                      <p className="text-gray-300 text-sm">Built to grow with your business needs</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-accent mb-4">
                  Development Process
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-accent">Quality Assurance</h4>
                      <p className="text-gray-300 text-sm">Thorough testing and code review process</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Settings className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-accent">Maintenance Support</h4>
                      <p className="text-gray-300 text-sm">Ongoing support and updates after launch</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <GitBranch className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-accent">Version Control</h4>
                      <p className="text-gray-300 text-sm">Professional Git workflow and documentation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 sm:mt-12 md:mt-16 text-center">
          <div className="bg-surface rounded-3xl p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold text-accent mb-4">
              Have a system in mind?
            </h3>
            <p className="text-gray-300 text-base sm:text-lg mb-6">
              Tell me about the workflow — accounts, invoices, approvals — and I'll tell you honestly what it needs.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 text-zinc-700 font-semibold rounded-xl hover:bg-[#cacaca] focus:ring-2 focus:ring-accent focus:outline-none duration-500 transition"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
