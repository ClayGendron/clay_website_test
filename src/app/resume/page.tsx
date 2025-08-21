import { Navigation } from "@/components/navigation";
import { ProfileImage } from "@/components/ui/profile-image";
import { MapPin, Mail, Phone, Calendar, Award, GraduationCap, Briefcase } from "lucide-react";

export default function Resume() {
  return (
    <>
      <Navigation />
      
      <main id="main-content" className="min-h-screen bg-white dark:bg-neutral-950 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="text-center space-y-6 mb-12">
            <ProfileImage size="md" />
            
            <div>
              <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                Clay Gendron
              </h1>
              <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-4">
                Business Intelligence Analyst & Adjunct Professor
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                <div className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  clay.gendron@email.com
                </div>
                <div className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  (555) 123-4567
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  New Hampshire, USA
                </div>
              </div>
            </div>
          </div>

          {/* Profile Summary */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6 flex items-center gap-2">
              <Award className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              Profile Summary
            </h2>
            <div className="bg-neutral-50 dark:bg-neutral-900 p-6 rounded-lg">
              <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Experienced Business Intelligence Analyst and Adjunct Professor with a strong background in data analytics, 
                business intelligence, and education. Passionate about transforming complex data into actionable insights 
                that drive strategic business decisions. Committed to continuous learning and sharing knowledge with the 
                next generation of data professionals.
              </p>
            </div>
          </section>

          {/* Experience */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6 flex items-center gap-2">
              <Briefcase className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              Professional Experience
            </h2>
            
            <div className="space-y-8">
              {/* Business Intelligence Analyst */}
              <div className="border-l-4 border-blue-500 pl-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                    Business Intelligence Analyst
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400">
                    <Calendar className="h-4 w-4" />
                    2020 - Present
                  </div>
                </div>
                <p className="text-neutral-600 dark:text-neutral-400 mb-3 font-medium">
                  Technology Solutions Company
                </p>
                <ul className="list-disc list-inside space-y-2 text-neutral-700 dark:text-neutral-300">
                  <li>Developed and maintained comprehensive business intelligence dashboards using Power BI and Tableau</li>
                  <li>Collaborated with stakeholders to identify key performance indicators and business requirements</li>
                  <li>Designed and implemented data warehouse solutions to support analytical reporting</li>
                  <li>Performed statistical analysis and predictive modeling to forecast business trends</li>
                  <li>Automated reporting processes, reducing manual effort by 60% and improving data accuracy</li>
                </ul>
              </div>

              {/* Adjunct Professor */}
              <div className="border-l-4 border-purple-500 pl-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                    Adjunct Professor
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400">
                    <Calendar className="h-4 w-4" />
                    2019 - Present
                  </div>
                </div>
                <p className="text-neutral-600 dark:text-neutral-400 mb-3 font-medium">
                  Southern New Hampshire University
                </p>
                <ul className="list-disc list-inside space-y-2 text-neutral-700 dark:text-neutral-300">
                  <li>Taught undergraduate and graduate courses in data analytics and business intelligence</li>
                  <li>Developed curriculum for emerging technologies in data science and AI applications</li>
                  <li>Mentored students on capstone projects involving real-world data analysis challenges</li>
                  <li>Maintained 95% student satisfaction rating across all courses taught</li>
                </ul>
              </div>

              {/* Production Support Engineer */}
              <div className="border-l-4 border-green-500 pl-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                    Production Support Engineer
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400">
                    <Calendar className="h-4 w-4" />
                    2017 - 2020
                  </div>
                </div>
                <p className="text-neutral-600 dark:text-neutral-400 mb-3 font-medium">
                  Financial Services Corporation
                </p>
                <ul className="list-disc list-inside space-y-2 text-neutral-700 dark:text-neutral-300">
                  <li>Monitored and maintained critical production systems ensuring 99.9% uptime</li>
                  <li>Performed root cause analysis for system incidents and implemented preventive measures</li>
                  <li>Collaborated with development teams to optimize application performance</li>
                  <li>Created and maintained technical documentation for production support procedures</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Education */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6 flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              Education & Certifications
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-neutral-900 p-6 rounded-lg border border-neutral-200 dark:border-neutral-700">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  MIT Professional Certificate
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-2">
                  Applied Data Science Program
                </p>
                <p className="text-sm text-neutral-500 dark:text-neutral-500">
                  Massachusetts Institute of Technology • 2023
                </p>
              </div>
              
              <div className="bg-white dark:bg-neutral-900 p-6 rounded-lg border border-neutral-200 dark:border-neutral-700">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  Master of Science
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-2">
                  Information Technology
                </p>
                <p className="text-sm text-neutral-500 dark:text-neutral-500">
                  Southern New Hampshire University • 2019
                </p>
              </div>
              
              <div className="bg-white dark:bg-neutral-900 p-6 rounded-lg border border-neutral-200 dark:border-neutral-700">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  Bachelor of Science
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-2">
                  Computer Science
                </p>
                <p className="text-sm text-neutral-500 dark:text-neutral-500">
                  Southern New Hampshire University • 2017
                </p>
              </div>
              
              <div className="bg-white dark:bg-neutral-900 p-6 rounded-lg border border-neutral-200 dark:border-neutral-700">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  DataCamp Certificate
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-2">
                  Data Scientist Professional
                </p>
                <p className="text-sm text-neutral-500 dark:text-neutral-500">
                  DataCamp • 2022
                </p>
              </div>
            </div>
          </section>

          {/* Skills */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
              Technical Skills
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  Programming
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'R', 'SQL', 'JavaScript', 'TypeScript', 'C#'].map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  Data Science
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'Jupyter', 'Matplotlib'].map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  Business Intelligence
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['Power BI', 'Tableau', 'SQL Server', 'Azure', 'Excel', 'SSRS'].map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}