import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutEducation from './components/AboutEducation';
import SkillsMatrix from './components/SkillsMatrix';
import ProjectsGallery from './components/ProjectsGallery';
import CaseStudyModal from './components/CaseStudyModal';
import ExperienceSection from './components/ExperienceSection';
import ContactFooter from './components/ContactFooter';
import {
  fetchProjects,
  fetchProjectById,
  fetchSkills,
  fetchExtracurriculars,
} from './services/api';

export default function App() {
  const [skills, setSkills] = useState([]);
  const [skillsLoading, setSkillsLoading] = useState(true);

  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');

  const [extracurriculars, setExtracurriculars] = useState([]);
  const [expLoading, setExpLoading] = useState(true);

  const [selectedProject, setSelectedProject] = useState(null);
  const [apiNotice, setApiNotice] = useState('');

  // Initial load for skills & extracurriculars
  useEffect(() => {
    const loadStaticMatrices = async () => {
      try {
        const [skillsRes, expRes] = await Promise.all([
          fetchSkills(),
          fetchExtracurriculars(),
        ]);
        setSkills(skillsRes.data || []);
        setExtracurriculars(expRes.data || []);
      } catch (error) {
        setApiNotice(
          'Backend API not reachable. Start the Express server on port 5000 to load live portfolio data.'
        );
      } finally {
        setSkillsLoading(false);
        setExpLoading(false);
      }
    };

    loadStaticMatrices();
  }, []);

  // Fetch projects whenever filter changes
  const loadProjects = useCallback(async (filterTab) => {
    setProjectsLoading(true);
    try {
      const res = await fetchProjects({
        category: filterTab,
        featured: filterTab === 'Featured',
      });
      setProjects(res.data || []);
    } catch (error) {
      setApiNotice(
        'Backend API not reachable. Start the Express server on port 5000 to load live projects.'
      );
    } finally {
      setProjectsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects(activeFilter);
  }, [activeFilter, loadProjects]);

  // Fetch detailed case study on card click
  const handleSelectProject = async (project) => {
    setSelectedProject(project);
    if (project?._id) {
      try {
        const res = await fetchProjectById(project._id);
        if (res?.data) setSelectedProject(res.data);
      } catch {
        // Keep already-loaded project object if detail call fails
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#111827]">
      <Navbar />

      {apiNotice && (
        <div className="fixed bottom-4 right-4 z-30 max-w-sm bg-[#0F172A] text-white text-xs px-4 py-3 rounded-xl shadow-lg border border-blue-500/40">
          {apiNotice}
        </div>
      )}

      <main>
        <Hero />
        <AboutEducation />
        <SkillsMatrix skills={skills} loading={skillsLoading} />
        <ProjectsGallery
          projects={projects}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectProject={handleSelectProject}
          loading={projectsLoading}
        />
        <ExperienceSection items={extracurriculars} loading={expLoading} />
      </main>

      <ContactFooter />

      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
