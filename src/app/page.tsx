import { Navigation } from "@/components/navigation";
import { ProfileImage } from "@/components/ui/profile-image";
import Link from "next/link";
import { ArrowRight, Code, Database, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section 
        id="main-content"
        className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-950 dark:to-neutral-900 flex items-center"
        aria-label="Hero section with personal introduction"
      >
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Personal Photo */}
            <ProfileImage size="lg" />
            
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 dark:text-neutral-100">
                Hi, I&apos;m <span className="text-blue-600 dark:text-blue-400">Clay</span>!
              </h1>
              
              <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
                Business Intelligence Analyst, Adjunct Professor, and data enthusiast passionate about turning complex data into actionable insights that drive meaningful business decisions.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
                <Link 
                  href="/resume"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                  View My Resume
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link 
                  href="/blog"
                  className="border border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600 text-neutral-700 dark:text-neutral-300 px-8 py-3 rounded-lg font-medium transition-colors"
                >
                  Read My Blog
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <section className="py-20 bg-white dark:bg-neutral-950">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-neutral-900 dark:text-neutral-100 mb-12">
              What I Do
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                  Business Intelligence
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Transforming raw data into strategic insights that empower organizations to make informed, data-driven decisions.
                </p>
              </div>
              
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <Database className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                  Data Science
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Applying statistical analysis, machine learning, and data visualization to uncover patterns and predict trends.
                </p>
              </div>
              
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <Code className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                  Teaching & Mentoring
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Sharing knowledge as an Adjunct Professor and helping others navigate the world of data analytics and technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Quick Links Section */}
      <section className="py-16 bg-neutral-50 dark:bg-neutral-900">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              Explore More
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <Link 
                href="/resume"
                className="bg-white dark:bg-neutral-800 p-6 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600 transition-colors space-y-3"
              >
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Professional Experience
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                  Learn about my background in business intelligence, education, and technical expertise.
                </p>
              </Link>
              <Link 
                href="/blog"
                className="bg-white dark:bg-neutral-800 p-6 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600 transition-colors space-y-3"
              >
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Insights & Articles
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                  Read my thoughts on analytics best practices, data science methodologies, and AI applications.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
