import React from "react";
import Hero from "../components/Hero";
import ActivityCalendar from "../components/ActivityCalendar";
import ExperienceTimeline from "../components/ExperienceTimeline";
import SocialLinks from "../components/SocialLinks";
import FeaturedProjects from "../components/FeaturedProjects";
import Footer from "../components/Footer";
import DockNavbar from "../components/DockNavbar";

export const Home: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] antialiased">
      <main className="page">
        <div className="animate-fade-up">
          <Hero />
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "100ms" }}>
          <ActivityCalendar />
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
          <ExperienceTimeline />
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "300ms" }}>
          <SocialLinks />
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "400ms" }}>
          <FeaturedProjects />
        </div>
        <Footer />
      </main>

      {/* Floating Bottom Dock Navigation Menu */}
      <DockNavbar />

      {/* Bottom Progressive Blur Gradient Overlay */}
      <div className="bottom-progressive-blur" />
    </div>
  );
};

export default Home;
