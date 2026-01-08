"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Replace 'YOUR_GITHUB_USERNAME' with your actual GitHub username
  const GITHUB_USERNAME = "Stormlite12";

  useEffect(() => {
    fetchGitHubProjects();
  }, []);

  const fetchGitHubProjects = async () => {
    try {
      const response = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
      );
      const data = await response.json();
      
      // Check if data is an array before filtering
      if (!Array.isArray(data)) {
        console.error("GitHub API error:", data.message || "Invalid response");
        setProjects([]);
        return;
      }
      
      // Filter and format the projects
      const formattedProjects = data
        .filter(repo => !repo.fork) // Exclude forked repositories
        .map(repo => ({
          id: repo.id,
          name: repo.name,
          description: repo.description || "No description available",
          url: repo.html_url,
          homepage: repo.homepage,
          stars: repo.stargazers_count,
          language: repo.language,
          topics: repo.topics || [],
          updatedAt: new Date(repo.updated_at).toLocaleDateString()
        }));

      setProjects(formattedProjects);
    } catch (error) {
      console.error("Error fetching GitHub projects:", error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="Works" className="bg-[#0a0a0a] px-6 py-16 text-white md:px-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-8 md:mb-16">
          <h1 className="text-balance text-5xl font-bold md:text-7xl">
            Featured Works /
          </h1>
          
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
            <span className="font-mono text-sm font-medium uppercase tracking-wider text-gray-500">
              (Projects)
            </span>
            <p className="max-w-[40ch] text-base font-medium leading-relaxed text-gray-300 md:text-lg">
              A collection of my recent work and personal projects. Each built with modern technologies 
              and best practices to solve real-world problems.
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-800 border-t-white"></div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group relative flex flex-col overflow-hidden rounded-lg border border-gray-800 bg-[#0f0f0f] transition-all duration-300 hover:border-gray-700"
                style={{
                  animation: `fade-in-item 0.6s ease-out forwards ${index * 0.1}s`,
                  opacity: 0
                }}
              >
                {/* Project Content */}
                <div className="flex flex-1 flex-col gap-4 p-6">
                  {/* Language Badge */}
                  {project.language && (
                    <div className="flex items-center gap-2">
                      <span className="inline-block rounded-full bg-gray-800 px-3 py-1 font-mono text-xs font-medium text-gray-400">
                        {project.language}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-xs text-gray-500">
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        {project.stars}
                      </span>
                    </div>
                  )}

                  {/* Project Title */}
                  <h3 className="text-2xl font-bold text-white transition-colors group-hover:text-[#e63946]">
                    {project.name.split("-").map(word => 
                      word.charAt(0).toUpperCase() + word.slice(1)
                    ).join(" ")}
                  </h3>

                  {/* Description */}
                  <p className="flex-1 text-sm leading-relaxed text-gray-400">
                    {project.description}
                  </p>

                  {/* Topics */}
                  {project.topics.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.topics.slice(0, 3).map((topic) => (
                        <span
                          key={topic}
                          className="rounded-md bg-gray-800/50 px-2 py-1 font-mono text-xs text-gray-500"
                        >
                          #{topic}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Footer */}
                  <div className="flex items-center justify-between border-t border-gray-800 pt-4">
                    <span className="font-mono text-xs text-gray-600">
                      Updated: {project.updatedAt}
                    </span>
                    
                    <div className="flex gap-3">
                      {project.homepage && (
                        <a
                          href={project.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 transition-colors hover:text-white"
                          aria-label="View live demo"
                        >
                          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      )}
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 transition-colors hover:text-white"
                        aria-label="View on GitHub"
                      >
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in-item {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}