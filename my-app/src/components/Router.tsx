import { useState, useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ThemeProvider } from "./ThemeProvider";
import { AuthProvider, useAuth } from "./AuthProvider";
import HomePage from "./pages/HomePage";
import TalentPage from "./pages/TalentPage";
import CompaniesPage from "./pages/CompaniesPage";
import BlogPage from "./pages/BlogPage";
import UserProfilePage from "./pages/UserProfilePage";
import CommunityPage from "./pages/CommunityPage";
import ProjectHubPage from "./pages/ProjectHubPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import JobBoardPage from "./pages/JobBoardPage";
import JobDetailPage from "./pages/JobDetailPage";
import CompanyDashboardPage from "./pages/CompanyDashboardPage";
import PostJobPage from "./pages/PostJobPage";
import CandidateSearchPage from "./pages/CandidateSearchPage";
import { AuthModal } from "./AuthModal";
import { Toaster } from "./ui/sonner";

export type PageType = 'home' | 'talent' | 'companies' | 'blog' | 'profile' | 'community' | 'projects' | 'project-detail' | 'jobs' | 'job-detail' | 'company-dashboard' | 'post-job' | 'candidate-search';

interface AppContentState {
  currentPage: PageType;
  selectedProjectId?: string;
}

function AppContent() {
  const [appState, setAppState] = useState<AppContentState>({ currentPage: 'home' });
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [hasShownInitialLogin, setHasShownInitialLogin] = useState(false);
  const { isAuthenticated } = useAuth();

  // Show login popup on initial load for unauthenticated users (disabled for auto-login)
  useEffect(() => {
    // Commented out auto-popup since we now have dummy login
    // if (!isAuthenticated && !hasShownInitialLogin) {
    //   const timer = setTimeout(() => {
    //     setShowAuthModal(true);
    //     setHasShownInitialLogin(true);
    //   }, 1000); // Show after 1 second delay

    //   return () => clearTimeout(timer);
    // }
  }, [isAuthenticated, hasShownInitialLogin]);

  const handleNavigation = (page: PageType, projectId?: string) => {
    // Redirect to auth modal if trying to access profile/community without being authenticated
    if ((page === 'profile' || page === 'community') && !isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    setAppState({ currentPage: page, selectedProjectId: projectId });
  };

  const handleAuthSuccess = () => {
    setAppState({ currentPage: 'profile' });
  };

  const handleAuthModalClose = () => {
    setShowAuthModal(false);
    setHasShownInitialLogin(true);
  };

  const renderPage = () => {
    switch (appState.currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigation} />;
      case 'talent':
        return <TalentPage onNavigate={handleNavigation} />;
      case 'companies':
        return <CompaniesPage onNavigate={handleNavigation} />;
      case 'blog':
        return <BlogPage />;
      case 'profile':
        return isAuthenticated ? <UserProfilePage /> : <HomePage onNavigate={handleNavigation} />;
      case 'community':
        return isAuthenticated ? <CommunityPage /> : <HomePage onNavigate={handleNavigation} />;
      case 'projects':
        return <ProjectHubPage onProjectSelect={(id) => handleNavigation('project-detail', id)} />;
      case 'project-detail':
        return <ProjectDetailPage projectId={appState.selectedProjectId} onBack={() => handleNavigation('projects')} />;
      case 'jobs':
        return <JobBoardPage onJobSelect={(id) => handleNavigation('job-detail', id)} />;
      case 'job-detail':
        return <JobDetailPage jobId={appState.selectedProjectId} onBack={() => handleNavigation('jobs')} />;
      case 'company-dashboard':
        return <CompanyDashboardPage
          onNavigateToPostJob={() => handleNavigation('post-job')}
          onNavigateToTalentSearch={() => handleNavigation('candidate-search')}
        />;
      case 'post-job':
        return <PostJobPage
          onNavigateToCompanyDashboard={() => handleNavigation('company-dashboard')}
        />;
      case 'candidate-search':
        return <CandidateSearchPage
          onNavigateToCompanyDashboard={() => handleNavigation('company-dashboard')}
        />;
      default:
        return <HomePage onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Header currentPage={appState.currentPage} onNavigate={handleNavigation} />
      <main>
        {renderPage()}
      </main>
      <Footer />

      <AuthModal
        isOpen={showAuthModal}
        onClose={handleAuthModalClose}
        onSuccess={handleAuthSuccess}
      />
      <Toaster />
    </div>
  );
}

export function Router() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}