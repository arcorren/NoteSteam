import {
  Header,
  Hero,
  SocialProof,
  HowItWorks,
  Calculator,
  WhyNoteStream,
  Comparison,
  Security,
  FinalCTA,
  Footer,
} from '../components/landing';

const Landing = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <HowItWorks />
        <Calculator />
        <WhyNoteStream />
        <Comparison />
        <Security />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Landing;


