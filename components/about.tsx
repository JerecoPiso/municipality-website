"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { personalInfo } from "@/data/personal-info"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, Globe, Server, Smartphone, Palette, Wrench, Cpu } from "lucide-react"

export default function About() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const getSkillIcon = (category: string) => {
    switch (category) {
      case "Frontend":
        return <Globe className="h-6 w-6 text-primary" />
      case "Backend":
        return <Server className="h-6 w-6 text-primary" />
      case "Database":
        return <Database className="h-6 w-6 text-primary" />
      case "Mobile":
        return <Smartphone className="h-6 w-6 text-primary" />
      case "Design":
        return <Palette className="h-6 w-6 text-primary" />
      case "DevOps":
        return <Wrench className="h-6 w-6 text-primary" />
      case "Languages":
        return <Code className="h-6 w-6 text-primary" />
      default:
        return <Cpu className="h-6 w-6 text-primary" />
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  return (
    <div className="container mx-auto px-4 py-16 md:py-24" ref={sectionRef}>
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
        <div className="h-1 w-20 bg-gradient-to-r from-primary to-purple-400 mx-auto mb-8 rounded-full"></div>
      </motion.div>

      <div className="flex flex-col gap-12">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.div className="space-y-4 max-w-3xl mx-auto mb-8">
            {personalInfo.aboutParagraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                className="text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.h3
            className="text-2xl font-semibold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            My Skills
          </motion.h3>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {personalInfo.skills.map((skillCategory, categoryIndex) => (
              <motion.div key={skillCategory.category} variants={itemVariants}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      {getSkillIcon(skillCategory.category)}
                      <h4 className="text-lg font-medium">{skillCategory.category}</h4>
                    </div>
                    <div className="space-y-3">
                      {skillCategory.items.map((skill, skillIndex) => (
                        <div key={skill.name}>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium">{skill.name}</span>
                            <span className="text-sm text-muted-foreground">{skill.level}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-primary to-purple-400 rounded-full"
                              initial={{ width: 0 }}
                              animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                              transition={{
                                duration: 1,
                                delay: 0.8 + categoryIndex * 0.1 + skillIndex * 0.05,
                                ease: "easeOut",
                              }}
                            ></motion.div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
