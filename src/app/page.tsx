'use client';

import { useQuery } from '@apollo/client';
import { Hero, Projects, Skills, Experience, Testimonials, Contact } from '@/components/sections';
import { GET_ALL_DATA } from '@/graphql/queries';
import { Loader2 } from 'lucide-react';

// Loading skeleton component
function LoadingSkeleton() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary-500 mx-auto mb-4" />
        <p className="text-dark-400">Loading portfolio data...</p>
      </div>
    </div>
  );
}

// Error component
function ErrorDisplay({ message }: { message: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-white mb-2">Oops! Something went wrong</h2>
        <p className="text-dark-400 mb-6">{message}</p>
        <button
          onClick={() => window.location.reload()}
          className="btn-primary"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { data, loading, error } = useQuery(GET_ALL_DATA);

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return <ErrorDisplay message={error.message} />;
  }

  const { profile, projects, skills, experiences, testimonials } = data;

  return (
    <>
      <Hero
        name={profile.name}
        title={profile.title}
        bio={profile.bio}
        socialLinks={profile.socialLinks}
      />
      
      <Projects projects={projects} />
      
      <Skills skills={skills} />
      
      <Experience experiences={experiences} />
      
      <Testimonials testimonials={testimonials} />
      
      <Contact email={profile.email} location={profile.location} />
    </>
  );
}

