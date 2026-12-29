import { lazy } from 'react';
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom';
import { Layout, LoadError, Loader, RequireAuth } from './components/layout';
import { AuthProvider } from './context/AuthContext';
import { ContentProvider } from './context/ContentContext';
import { LangProvider } from './context/LangContext';
import { UiProvider } from './context/UiContext';
import { HASH_ROUTER } from './lib/config';
import { About } from './pages/About';
import { ForgotPassword, Login, ResetPassword, Signup } from './pages/Auth';
import { Blog } from './pages/Blog';
import { Category } from './pages/Category';
import { Contact } from './pages/Contact';
import { Course } from './pages/Course';
import { Courses } from './pages/Courses';
import { Faq } from './pages/Faq';
import { Home } from './pages/Home';
import { Legal } from './pages/Legal';
import { NotFound } from './pages/NotFound';
import { Post } from './pages/Post';
import { Profile } from './pages/Profile';

// Chargées à la demande : les visiteurs ne téléchargent pas l'espace privé.
const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })));
const Learn = lazy(() => import('./pages/Learn').then((m) => ({ default: m.Learn })));
const Admin = lazy(() => import('./pages/admin/Admin').then((m) => ({ default: m.Admin })));

const Router = HASH_ROUTER ? HashRouter : BrowserRouter;

export function App() {
  return (
    <LangProvider>
      <UiProvider>
        <AuthProvider>
          <ContentProvider loading={<Loader />} failed={(retry) => <LoadError retry={retry} />}>
            <Router>
              <Routes>
                <Route element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="about" element={<About />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="courses" element={<Courses />} />
                  <Route path="courses/:slug" element={<Course />} />
                  <Route path="categories/:slug" element={<Category />} />
                  <Route path="blog" element={<Blog />} />
                  <Route path="blog/:slug" element={<Post />} />
                  <Route path="faq" element={<Faq />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="legal/:doc" element={<Legal />} />
                  <Route path="login" element={<Login />} />
                  <Route path="signup" element={<Signup />} />
                  <Route path="forgot-password" element={<ForgotPassword />} />
                  <Route path="reset-password" element={<ResetPassword />} />
                  <Route element={<RequireAuth />}>
                    <Route path="dashboard/:tab?" element={<Dashboard />} />
                    <Route path="learn/:slug/:lessonId?" element={<Learn />} />
                  </Route>
                  <Route element={<RequireAuth admin />}>
                    <Route path="admin/:section?/:id?" element={<Admin />} />
                  </Route>
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </Router>
          </ContentProvider>
        </AuthProvider>
      </UiProvider>
    </LangProvider>
  );
}
