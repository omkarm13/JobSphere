import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import JobsPage from "./pages/JobsPage";
import JobDetailPage from "./pages/JobDetailPage";
import RecommendationsPage from "./pages/RecommendationsPage";
import MyApplicationsPage from "./pages/MyApplicationsPage";
import SeekerProfilePage from "./pages/SeekerProfilePage";
import ResumeBuilderPage from "./pages/ResumeBuilderPage";
import RoadmapPage from "./pages/RoadmapPage";
import InterviewsListPage from "./pages/InterviewsListPage";
import InterviewRoomPage from "./pages/InterviewRoomPage";

import RecruiterDashboardPage from "./pages/recruiter/RecruiterDashboardPage";
import PostJobPage from "./pages/recruiter/PostJobPage";
import RecruiterJobsPage from "./pages/recruiter/RecruiterJobsPage";
import RecruiterApplicantsPage from "./pages/recruiter/RecruiterApplicantsPage";

import AdminDashboardPage from "./pages/admin/AdminDashboardPage";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-slate-50">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Public */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/roadmap" element={<RoadmapPage />} />

              {/* Seeker Protected */}
              <Route
                path="/jobs"
                element={
                  <ProtectedRoute allowedRoles={["seeker", "recruiter", "admin"]}>
                    <JobsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/jobs/:id"
                element={
                  <ProtectedRoute allowedRoles={["seeker", "recruiter", "admin"]}>
                    <JobDetailPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recommendations"
                element={
                  <ProtectedRoute allowedRoles={["seeker"]}>
                    <RecommendationsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/applications"
                element={
                  <ProtectedRoute allowedRoles={["seeker"]}>
                    <MyApplicationsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute allowedRoles={["seeker"]}>
                    <SeekerProfilePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/resume-builder"
                element={
                  <ProtectedRoute allowedRoles={["seeker"]}>
                    <ResumeBuilderPage />
                  </ProtectedRoute>
                }
              />

              {/* Shared Authenticated (Seeker & Recruiter) */}
              <Route
                path="/interviews"
                element={
                  <ProtectedRoute allowedRoles={["seeker", "recruiter"]}>
                    <InterviewsListPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/interview/:interviewId"
                element={
                  <ProtectedRoute allowedRoles={["seeker", "recruiter"]}>
                    <InterviewRoomPage />
                  </ProtectedRoute>
                }
              />

              {/* Recruiter Protected */}
              <Route
                path="/recruiter/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["recruiter"]}>
                    <RecruiterDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recruiter/post-job"
                element={
                  <ProtectedRoute allowedRoles={["recruiter"]}>
                    <PostJobPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recruiter/edit-job/:id"
                element={
                  <ProtectedRoute allowedRoles={["recruiter"]}>
                    <PostJobPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recruiter/jobs"
                element={
                  <ProtectedRoute allowedRoles={["recruiter"]}>
                    <RecruiterJobsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recruiter/applicants"
                element={
                  <ProtectedRoute allowedRoles={["recruiter"]}>
                    <RecruiterApplicantsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recruiter/jobs/:jobId/applicants"
                element={
                  <ProtectedRoute allowedRoles={["recruiter"]}>
                    <RecruiterApplicantsPage />
                  </ProtectedRoute>
                }
              />

              {/* Admin Protected */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <AdminDashboardPage />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster position="top-right" />
      </BrowserRouter>
    </AuthProvider>
  );
}
