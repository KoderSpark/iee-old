import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContentBox from "@/components/ContentBox";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/homepage_image.jpg";
import clgLogo from "@/assets/clg_logo.jpeg";
import eeeLogo from "@/assets/eee_logo.jpg";
import { useEffect, useState } from "react";
import campus1 from "@/assets/hero/campus-1.jpg";
import campus2 from "@/assets/hero/campus-2.jpg";
import campus3 from "@/assets/hero/campus-3.jpg";
import campus4 from "@/assets/hero/campus-4.jpg";
import campus5 from "@/assets/hero/campus-5.jpg";
import campus6 from "@/assets/hero/campus-6.jpg";

const heroImages = [campus1, campus2, campus3, campus4, campus5, campus6];
const SLIDE_INTERVAL_MS = 6000;

const Index = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setActiveSlide((i) => (i + 1) % heroImages.length),
      SLIDE_INTERVAL_MS,
    );
    return () => window.clearTimeout(timer);
  }, [activeSlide]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        {/* Fills exactly one screen below the sticky navbar (65px mobile / 81px md+) */}
        <section className="relative isolate text-white min-h-[calc(100svh-65px)] md:min-h-[calc(100svh-81px)] px-4 sm:px-6 lg:px-8 py-8 short:py-5 overflow-hidden flex flex-col justify-center">
          {/* Campus photo slideshow */}
          <div className="absolute inset-0 -z-10" aria-hidden="true">
            {heroImages.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ease-in-out animate-ken-burns motion-reduce:animate-none ${
                  i === activeSlide ? "opacity-100" : "opacity-0"
                }`}
                style={{ animationDelay: `${-i * 4}s` }}
              />
            ))}
            {/* Overlays for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-b from-[hsl(220_85%_10%/0.72)] via-[hsl(220_85%_18%/0.55)] to-[hsl(220_85%_8%/0.85)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(2,6,23,0.55)_0%,rgba(2,6,23,0.25)_55%,rgba(0,0,0,0.35)_100%)]" />
          </div>

          <div className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center animate-fade-in [text-shadow:0_2px_10px_rgba(0,0,0,0.6)]">
            <p className="text-xs sm:text-base font-bold uppercase tracking-[0.25em] text-amber-300 mb-2 sm:mb-3 short:mb-1.5">
              International Conference on
            </p>
            <h1 className="[&>span]:[text-wrap:balance] text-[2rem] sm:text-5xl lg:text-6xl xl:text-[4rem] short:md:text-[3.25rem] font-extrabold leading-[1.12] mb-3 sm:mb-5 short:mb-2.5 [text-shadow:none] [filter:drop-shadow(0_2px_8px_rgba(0,0,0,0.7))]">
              <span className="block pb-1 bg-gradient-to-r from-sky-300 via-cyan-200 to-sky-300 bg-clip-text text-transparent">
                Computational and Emerging
              </span>
              <span className="block pb-1 bg-gradient-to-r from-sky-300 via-cyan-200 to-sky-300 bg-clip-text text-transparent">
                Technologies
              </span>
              <span className="block pb-1 text-white">
                for{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-lime-200 to-emerald-300 bg-clip-text text-transparent">
                  Sustainable Energy
                </span>
              </span>
              <span className="block mt-1 sm:mt-2 text-[1.6rem] sm:text-4xl lg:text-[2.75rem] short:md:text-4xl bg-gradient-to-r from-amber-300 via-orange-400 to-amber-300 bg-clip-text text-transparent">
                (ICCETSE 2027)
              </span>
            </h1>
            <p className="inline-flex items-center rounded-full bg-amber-400 text-slate-900 [text-shadow:none] shadow-lg shadow-amber-500/30 px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-lg font-bold mb-5 sm:mb-7 short:mb-3">
              February 12th &amp; 13th 2027 (Hybrid Mode)
            </p>
            <div className="text-sm sm:text-lg max-w-4xl flex flex-col items-center gap-0.5 sm:gap-1 mb-6 sm:mb-8 short:mb-4 [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-sky-300">Organized by</span>
              <span className="font-semibold text-white">
                Department of Electrical &amp; Electronics Engineering,{" "}
                <span className="text-amber-200">Annamacharya University,</span>
              </span>
              <span className="font-medium text-slate-200">Rajampet, Andhra Pradesh, India</span>
            </div>
            <div
              className="animate-slide-up flex justify-center w-full"
              style={{ animationDelay: "0.9s" }}
            >
              <Button
                variant="secondary"
                size="lg"
                onClick={() => window.open("https://cmt3.research.microsoft.com/ICCETSE2027", "_blank", "noopener,noreferrer")}
                className="bg-white text-primary hover:bg-white/90 hover:-translate-y-0.5 shadow-lg shadow-black/30 hover:shadow-xl transition-all duration-300 w-full sm:w-auto text-base sm:text-lg font-bold px-8 py-5 sm:py-6 short:py-4 rounded-full [text-shadow:none]"
              >
                <span>
                  Submit (Microsoft CMT)
                </span>
              </Button>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
          <ContentBox className="animate-fade-in">
            <div className="text-foreground leading-relaxed animate-slide-up text-left sm:text-justify sm:hyphens-auto">
              <h3 className="text-2xl sm:text-4xl font-bold text-primary mb-3 text-left [text-wrap:balance]">
                About the ICCETSE - 2027
              </h3>
              <h4 className="text-lg sm:text-2xl font-bold text-foreground/90 mb-5 sm:mb-8 text-left [text-wrap:balance]">
                International Conference on Computational and Emerging Technologies for Sustainable Energy (ICCETSE 2027)
              </h4>
              <div className="space-y-4 sm:space-y-6 text-lg sm:text-2xl">
                <p>
                  The rapid rise of disruptive technologies across various
                  branches of engineering is poised to reshape industries in the
                  coming years. Increasing emphasis is being placed on exploring
                  the latest advancements in cutting-edge technologies that have
                  vast applications in Electrical and Electronics Engineering,
                  Electronics and Communication Engineering and Computer Science
                  and Engineering. Bridging the gap between academia and
                  industry has become essential to foster innovation and drive
                  societal development.
                </p>
                <p>
                  The International Conference on Computational and Emerging
                  Technologies for Sustainable Energy (ICCETSE – 2027) is envisioned
                  as a dynamic forum for technical exchange and research
                  discussions centered on innovations in engineering and
                  technology within the broad domains of Smart Grids, Renewable
                  Energy, Power Electronics, and Intelligent Systems.
                </p>
                <p>
                  The conference aims to bring together researchers,
                  academicians, scientists, practitioners, and students to share
                  and showcase their recent research outcomes. ICCETSE – 2027
                  aspires to provide an engaging and insightful platform for
                  interaction between experts from academia and industry, and
                  young researchers working in diverse areas such as Smart Grids,
                  Renewable Energy Systems, Power Electronics, Artificial Intelligence
                  and Machine Learning, IoT and Digital Twins, Cybersecurity,
                  Quantum Computing, and Intelligent Communication Systems.
                </p>
              </div>
            </div>
          </ContentBox>

          {/* Conference Proceedings */}
          <div className="mt-8 animate-fade-in">
            <ContentBox className="hover:shadow-xl transition-all duration-500 hover:scale-[1.02]">
              <h2 className="text-2xl sm:text-4xl font-bold mb-4 sm:mb-6 pb-2 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                Conference Proceedings
              </h2>
              <div className="flex items-center justify-between flex-wrap gap-6">
                <div className="animate-slide-up">
                  <p className="text-orange-600 font-semibold text-lg sm:text-2xl leading-relaxed text-left sm:text-justify sm:hyphens-auto">
                    It is planned to publish the peer reviewed and selected papers of conference as proceedings with Springer in their prestigious{" "}
                    <strong className="text-black">“Lecture Notes in Electrical Engineering”</strong> series. For detailed instructions for author and editors of conference proceedings, kindly visit the following link:{" "}
                    <a href="https://www.springer.com/us/authors-editors/conference-proceedings" target="_blank" rel="noreferrer" className="underline break-all">https://www.springer.com/us/authors-editors/conference-proceedings</a>. Selected papers from the conference will be published by Springer as a proceedings book volume. Springer will conduct quality checks on the accepted papers and only papers that pass these checks will be published. Springer Nature does not charge any money for publication of Non-Open Access content. Abstracts/extended abstracts and short papers (less than 4 pages) are not considered for publication.
                  </p>
                </div>
              </div>
            </ContentBox>
          </div>

          {/* About Annamacharya University */}
          <div className="mt-8 animate-fade-in">
            <ContentBox className="hover:shadow-xl transition-all duration-500 hover:scale-[1.01]">
              <div className="grid lg:grid-cols-[300px,1fr] gap-8 items-start">
                <div className="flex justify-center">
                  <div className="text-center">
                    <a
                      href="https://annamacharyauniversity.edu.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block hover:scale-105 transition-transform duration-300"
                    >
                      <div className="w-48 h-48 mx-auto mb-4 flex items-center justify-center bg-white rounded-lg shadow-md overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300">
                        <img
                          src={clgLogo}
                          alt="Annamacharya University Logo"
                          className="w-full h-full object-contain p-2"
                        />
                      </div>
                    </a>
                    <h3 className="text-2xl font-bold">ANNAMACHARYA</h3>
                    <p className="text-base font-medium text-muted-foreground">UNIVERSITY</p>
                  </div>
                </div>
                <div className="text-foreground leading-relaxed space-y-4 sm:space-y-5 text-lg sm:text-2xl text-left sm:text-justify sm:hyphens-auto">
                  <h3 className="text-2xl sm:text-4xl font-bold text-primary mb-4 sm:mb-6 text-left [text-wrap:balance]">
                    About the University
                  </h3>
                  <p>
                    Annamacharya Institute of Technology and Sciences (AITS),
                    Rajampet, is the first institution established by the
                    Annamacharya Educational Trust in 1998, near Tallapaka, the
                    birthplace of the revered singing saint, Sri Annamacharya.
                    The institute is approved by AICTE, New Delhi, and
                    affiliated with Jawaharlal Nehru Technological University
                    Anantapur (JNTUA), Ananthapuramu. AITS, known for providing
                    quality technical and management education, has been
                    Autonomous since 2011 and is accredited by NAAC (A+ Grade)
                    and NBA. It is recognized under Sections 2(f) and 12(B) of
                    the UGC Act, 1956.
                  </p>
                  <p>
                    The institute has been upgraded to Annamacharya University
                    under the brownfield category, as per the Andhra Pradesh
                    Private Universities (Establishment and Regulation) Act,
                    2016 (Act No. 3 of 2016), and its amendment (Act No. 2 of
                    2024). The University establishment was officially notified
                    via G.O.Ms. No. 13 (13.03.2024) and G.O.Ms. No. 19
                    (10.07.2024). Furthermore, Annamacharya University is
                    recognized by the UGC under Section 2(f) of the UGC Act,
                    1956.
                  </p>
                  <p>
                    <strong>Academic Excellence:</strong> Annamacharya
                    University is committed to academic innovation and
                    industry-relevant education. Its dynamic curriculum supports
                    experiential learning across diverse schools—Engineering,
                    Management, Law, Sciences, Agriculture, Health Sciences,
                    Humanities, and Social Sciences.
                  </p>
                  <p>
                    <strong>School of Engineering:</strong> The School of
                    Engineering offers B.Tech, M.Tech, and Ph.D. programs
                    focusing on innovation, research, and practical learning.
                    Major disciplines include:
                  </p>
                  <ul className="list-disc list-outside pl-6 space-y-1 text-left">
                    <li>Electrical and Electronics Engineering</li>
                    <li>Civil Engineering</li>
                    <li>Electronics and Communication Engineering</li>
                    <li>Mechanical Engineering</li>
                    <li>
                      Computer Science and Engineering and allied branches
                      (AIDS, AIML, CSE(AI), CSE(AIML), CSE(DS), CSE(IoT
                      Cybersecurity with Blockchain Technology))
                    </li>
                  </ul>
                  <p>
                    Through modern pedagogy, industry partnerships, and
                    hands-on experience, the School equips students with the
                    expertise and problem-solving skills required in today’s
                    technological world.
                  </p>
                </div>
              </div>
            </ContentBox>
          </div>

          {/* About EEE Department */}
          <div className="mt-8 animate-fade-in">
            <ContentBox className="hover:shadow-xl transition-all duration-500 hover:scale-[1.01]">
              <div className="grid lg:grid-cols-[300px,1fr] gap-8 items-start">
                <div className="flex justify-center">
                  <div className="text-center">
                    <a
                      href="https://annamacharyauniversity.edu.in/courses/electrical-electronics-engineering/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block hover:scale-105 transition-transform duration-300"
                    >
                      <div className="w-48 h-48 mx-auto mb-4 flex items-center justify-center bg-white rounded-lg shadow-md overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300">
                        <img
                          src={eeeLogo}
                          alt="EEE Department Logo"
                          className="w-full h-full object-contain p-2"
                        />
                      </div>
                    </a>
                    {/* <h3 className="text-xl font-semibold">ELECTRICAL &</h3>
                    <p className="text-sm text-muted-foreground">
                      ELECTRONICS ENGINEERING
                    </p> */}
                  </div>
                </div>
                <div className="text-foreground leading-relaxed space-y-4 sm:space-y-5 text-lg sm:text-2xl text-left sm:text-justify sm:hyphens-auto">
                  <h3 className="text-2xl sm:text-4xl font-bold text-primary mb-4 sm:mb-6 text-left [text-wrap:balance]">
                    About the Department
                  </h3>
                  <p>
                    The Department of Electrical and Electronics Engineering
                    (EEE) was established in 1998–99 as one of the founding
                    departments of Annamacharya Institute of Technology and
                    Sciences (AITS), under JNTU Hyderabad, with an initial
                    intake of 40 students. Over the years, the intake has grown
                    to 240, reflecting the department’s consistent growth and
                    popularity.
                  </p>
                  <p>
                    In 2024, the EEE Department received NBA re-accreditation
                    from National Board of Accreditation (NBA), New Delhi, reaffirming its commitment to academic
                    excellence. From 2024–25 onward, the programs formerly under
                    JNTUA are now offered under Annamacharya University, marking
                    a new chapter in the department’s development.
                  </p>
                  <p>
                    The department currently offers B.Tech (EEE), M.Tech
                    (Electrical Power Systems), and Ph.D. in Electrical
                    Engineering. It is supported by 32 highly qualified faculty
                    members, including 16 Ph.D. holders, with strong academic,
                    research, and industry experience.
                  </p>
                  <p>
                    The department regularly organizes international and
                    national conferences, faculty development programs (FDPs),
                    guest lectures, seminars, industrial visits, internships,
                    and consultancy projects in collaboration with leading
                    industries and research organizations. These initiatives aim
                    to enhance student learning, foster research capabilities,
                    and promote professional readiness.
                  </p>
                </div>
              </div>
            </ContentBox>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
