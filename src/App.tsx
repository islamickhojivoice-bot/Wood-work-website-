import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServicePage } from './pages/ServicePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

function NotFoundPage() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-[720px] mx-auto px-4 text-center space-y-5">
        <p className="text-xs font-semibold tracking-wide text-[#9B7132]">Page Not Found</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E140F]">
          This Page Could Not Be Located
        </h1>
        <p className="text-base text-[#5C4438]">
          Please return to the Prime Woodworks homepage or explore our woodworking services.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="px-6 py-3 bg-[#2A1C15] text-[#FAF7F2] text-sm font-medium rounded-md hover:bg-[#3D291F]"
          >
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 border border-[#D8CBB8] text-[#2A1C15] text-sm font-medium rounded-md hover:bg-[#F3EDE3]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/kitchen-cabinets" element={<ServicePage slug="/kitchen-cabinets" />} />
          <Route path="/wardrobes-almari" element={<ServicePage slug="/wardrobes-almari" />} />
          <Route path="/wooden-doors" element={<ServicePage slug="/wooden-doors" />} />
          <Route path="/custom-furniture" element={<ServicePage slug="/custom-furniture" />} />
          <Route path="/wallpaper-pvc" element={<ServicePage slug="/wallpaper-pvc" />} />
          <Route
            path="/ceiling-wall-panels"
            element={<ServicePage slug="/ceiling-wall-panels" />}
          />
          <Route
            path="/wood-polish-painting"
            element={<ServicePage slug="/wood-polish-painting" />}
          />
          <Route path="/home-interiors" element={<ServicePage slug="/home-interiors" />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
