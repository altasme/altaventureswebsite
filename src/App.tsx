import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { ModalProvider } from "./lib/modalContext";
import { useScrollDepth } from "./lib/useScrollDepth";

import Nav from "./components/layout/Nav";
import Footer from "./components/layout/Footer";
import StickyMobileCTA from "./components/layout/StickyMobileCTA";

import Hero from "./components/sections/Hero";
import TrustSignals from "./components/sections/TrustSignals";
import LogoStrip from "./components/sections/LogoStrip";
import ProblemSection from "./components/sections/ProblemSection";
import ServicesSection from "./components/sections/ServicesSection";
import SelectedWork from "./components/sections/SelectedWork";
import WhyAltaventures from "./components/sections/WhyAltaventures";
import HowItWorks from "./components/sections/HowItWorks";
import Testimonials from "./components/sections/Testimonials";
import WhoWeBuildFor from "./components/sections/WhoWeBuildFor";
import FAQ from "./components/sections/FAQ";
import FinalCTA from "./components/sections/FinalCTA";
import About from "./components/sections/About";

import ContactModal from "./components/modals/ContactModal";
import CaseStudyModal from "./components/modals/CaseStudyModal";
import LegalModal from "./components/modals/LegalModal";

const WsaFreePage = lazy(() => import("./pages/WsaFreePage"));
const WsaProPage = lazy(() => import("./pages/WsaProPage"));
const PostProjectServiceAgreementPage = lazy(() => import("./pages/PostProjectServiceAgreementPage"));
const ProposalPage = lazy(() => import("./pages/ProposalPage"));
const AgreementPage = lazy(() => import("./pages/AgreementPage"));
const QuestionsPage = lazy(() => import("./pages/QuestionsPage"));
const MailboxRequestPage = lazy(() => import("./pages/MailboxRequestPage"));
const LimitedOfferPage = lazy(() => import("./pages/LimitedOfferPage"));
const ForYourBusinessPage = lazy(() => import("./pages/ForYourBusinessPage"));
const ForYourBusinessCheckoutPage = lazy(() => import("./pages/ForYourBusinessCheckoutPage"));
const ForYourBusinessThankYouPage = lazy(() => import("./pages/ForYourBusinessThankYouPage"));
const B2BPage = lazy(() => import("./pages/B2BPage"));
const B2BCheckoutPage = lazy(() => import("./pages/B2BCheckoutPage"));
const B2BThankYouPage = lazy(() => import("./pages/B2BThankYouPage"));
const MyCafePosPage = lazy(() => import("./pages/MyCafePosPage"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function PageContent() {
  useScrollDepth();

  return (
    <>
      <Nav />
      <main className="pb-16 md:pb-0">
        <Hero />
        <TrustSignals />
        <LogoStrip />
        <ProblemSection />
        <ServicesSection />
        <SelectedWork />
        <WhyAltaventures />
        <HowItWorks />
        <Testimonials />
        <WhoWeBuildFor />
        <FAQ />
        <FinalCTA />
        <About />
      </main>
      <Footer />
      <StickyMobileCTA />

      <ContactModal />
      <CaseStudyModal />
      <LegalModal />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <ModalProvider>
            <PageContent />
          </ModalProvider>
        }
      />
      <Route
        path="/WSA-free"
        element={
          <Suspense fallback={null}>
            <WsaFreePage />
          </Suspense>
        }
      />
      <Route
        path="/WSA-pro"
        element={
          <Suspense fallback={null}>
            <WsaProPage />
          </Suspense>
        }
      />
      <Route
        path="/service-agreement"
        element={
          <Suspense fallback={null}>
            <PostProjectServiceAgreementPage />
          </Suspense>
        }
      />
      <Route
        path="/proposal/:slug"
        element={
          <Suspense fallback={null}>
            <ProposalPage />
          </Suspense>
        }
      />
      <Route
        path="/agreement/:slug"
        element={
          <Suspense fallback={null}>
            <AgreementPage />
          </Suspense>
        }
      />
      <Route
        path="/questions/:slug"
        element={
          <Suspense fallback={null}>
            <QuestionsPage />
          </Suspense>
        }
      />
      <Route
        path="/mailbox-request/:slug"
        element={
          <Suspense fallback={null}>
            <MailboxRequestPage />
          </Suspense>
        }
      />
      <Route
        path="/limitedoffer"
        element={
          <Suspense fallback={null}>
            <LimitedOfferPage />
          </Suspense>
        }
      />
      <Route
        path="/foryourbusiness"
        element={
          <Suspense fallback={null}>
            <ForYourBusinessPage />
          </Suspense>
        }
      />
      <Route
        path="/foryourbusiness/checkout"
        element={
          <Suspense fallback={null}>
            <ForYourBusinessCheckoutPage />
          </Suspense>
        }
      />
      <Route
        path="/foryourbusiness/thank-you"
        element={
          <Suspense fallback={null}>
            <ForYourBusinessThankYouPage />
          </Suspense>
        }
      />
      <Route
        path="/b2b"
        element={
          <Suspense fallback={null}>
            <B2BPage />
          </Suspense>
        }
      />
      <Route
        path="/b2b/checkout"
        element={
          <Suspense fallback={null}>
            <B2BCheckoutPage />
          </Suspense>
        }
      />
      <Route
        path="/b2b/thank-you"
        element={
          <Suspense fallback={null}>
            <B2BThankYouPage />
          </Suspense>
        }
      />
      <Route
        path="/mycafepos"
        element={
          <Suspense fallback={null}>
            <MyCafePosPage />
          </Suspense>
        }
      />
      <Route
        path="/pricing"
        element={
          <Suspense fallback={null}>
            <PricingPage />
          </Suspense>
        }
      />
      <Route
        path="*"
        element={
          <Suspense fallback={null}>
            <NotFoundPage />
          </Suspense>
        }
      />
    </Routes>
  );
}
