import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContentBox from "@/components/ContentBox";
import PageBanner from "@/components/PageBanner";
import { Mail } from "lucide-react";

// Import speaker images
import speaker3 from "@/assets/speaker3.jpeg";

const Speakers = () => {
  const speakers = [
    {
      name: "Dr. Nalin Behari Dev Choudhury",
      title: "Professor, Department of Electrical Engineering",
      affiliation: "National Institute of Technology Silchar, Assam",
      email: "nalin@ee.nits.ac.in",
      talkTitle: "Smart Grid and Energy Management in Modern Power Systems",
      bio: "Dr. N. B. Dev Choudhury is a distinguished Professor in the Department of Electrical Engineering at the National Institute of Technology Silchar, Assam, with extensive research expertise in modern power systems and energy management. His primary research focuses on deregulated power systems, power system economics, and power trading, addressing the challenges of efficient operation, planning, and market participation in competitive electricity environments. He has made significant contributions to the analysis and optimization of distributed generation and smart grid technologies, enabling reliable, efficient, and sustainable power delivery. His work also emphasizes the integration of renewable energy sources into conventional grids while maintaining system stability and reliability. Dr. Dev Choudhury’s research includes energy management systems in microgrids, power system reliability assessment, and the application of soft computing techniques for solving complex engineering problems. His contributions support the development of intelligent and adaptive power systems capable of handling variability in renewable energy sources and evolving energy demands. His research plays a vital role in advancing smart grid infrastructure, improving energy efficiency, and supporting sustainable power system operation. Through his academic and research activities, he continues to contribute to innovation and capacity building in the field of electrical power and energy systems.",
      image: speaker3,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <PageBanner />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <ContentBox>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-center">
              Keynote Speakers
            </h2>
            <p className="text-muted-foreground mb-6 sm:mb-8 text-center text-sm sm:text-base lg:text-lg">
              We are honored to have distinguished speakers from academia and
              industry sharing their expertise.
            </p>

            <div className="flex flex-col gap-8 max-w-5xl mx-auto">
              {speakers.map((speaker, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md border border-gray-100 p-6 sm:p-8 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
                    <div className="w-32 h-32 sm:w-40 sm:h-40 shrink-0 rounded-full overflow-hidden border-4 border-teal-500 shadow-md">
                      <img
                        src={speaker.image}
                        alt={speaker.name}
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            speaker.name
                          )}&background=random&size=160`;
                        }}
                      />
                    </div>
                    
                    <div className="flex-1 mt-2 sm:mt-4">
                      <h3 className="text-2xl sm:text-3xl font-bold mb-2" style={{ color: '#2d2a6e' }}>
                        {speaker.name}
                      </h3>
                      <p className="text-lg sm:text-xl font-bold text-teal-600 mb-1">
                        {speaker.title}
                      </p>
                      <p className="text-gray-700 font-bold text-base sm:text-lg mb-2">
                        {speaker.affiliation}
                      </p>
                      {speaker.email && (
                        <div className="flex items-center text-gray-500 text-sm sm:text-base mt-2">
                          <Mail className="w-4 h-4 mr-2" />
                          <span>{speaker.email}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {(speaker.talkTitle || speaker.bio) && (
                    <>
                      <hr className="my-6 border-t border-gray-200" />
                      
                      {speaker.talkTitle && (
                        <h4 className="text-lg sm:text-xl font-bold mb-4">
                          <span style={{ color: '#2d2a6e' }}>Title: </span>
                          <span className="text-teal-600">{speaker.talkTitle}</span>
                        </h4>
                      )}
                      
                      {speaker.bio && (
                        <p className="text-gray-600 text-base sm:text-lg leading-relaxed text-justify">
                          {speaker.bio}
                        </p>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </ContentBox>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Speakers;
