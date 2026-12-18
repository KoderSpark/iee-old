import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContentBox from "@/components/ContentBox";
import PageBanner from "@/components/PageBanner";
import { Mail } from "lucide-react";

// Import speaker images
import speaker3 from "@/assets/speaker3.jpeg";
import speakerCcReddy from "@/assets/speaker_cc_reddy.jpg";
import speakerSaadMekhilef from "@/assets/speaker_saad_mekhilef.jpg";

const Speakers = () => {
  const otherSpeakers = [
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

  const ccReddy = {
      name: "Dr. C. C. Reddy",
      title: "Professor and Head, Department of Electrical Engineering",
      affiliation: "Indian Institute of Technology Ropar, India",
      email: "",
      talkTitle: "",
      bio: "Prof. Reddy is a Professor and Head of the Department of Electrical Engineering at IIT Ropar, India. He obtained his M.E. and Ph.D. from the Indian Institute of Science (IISc), Bengaluru. Prior to joining IIT Ropar in 2011, he worked as a Senior R&D Engineer at J-Power Systems Corporation, Japan, contributing to the development of the world's first nanocomposite HVDC power cable.\n\nHis research interests include high-voltage engineering, nanodielectrics, power cables, electrical insulation and power equipment reliability. He is an Associate Editor of IEEE Transactions on Dielectrics and Electrical Insulation and a member of IEC and BIS technical committees. He has guided 14 Ph.D. scholars to their defense, published extensively in reputed journals, authored a book and undertaken several industry-sponsored research projects. He has also held key administrative positions at IIT Ropar, including Dean of Student Affairs and Dean of International Relations and Alumni Affairs.",
      image: speakerCcReddy,
  };

  const saadMekhilef = {
    name: "Prof. Dr. Saad Mekhilef",
    title: "Professor and Dean, Faculty of Engineering",
    affiliation: "University of Malaya, Malaysia",
    email: "",
    talkTitle: "",
    bio: "Professor Dr. Saad Mekhilef is a Chartered Engineer (CEng) and Fellow of The Institution of Engineering and Technology (IET), and Fellow of The Institute of Electrical and Electronics Engineers (IEEE). He is an Associate Editor of various top journals such as IEEE Transactions on Power Electronics and the Journal of Power Electronics. He is a Professor at the Department of Electrical, Faculty of Engineering, University of Malaya, since June 1999. He is currently the Dean of the Faculty of Engineering, and the Director of Power Electronics and Renewable Energy Research Laboratory (PEARL). He authored and co-authored for more than 400 publications in academic journals and proceedings including 253 International Scientific Indexing, ISI publications, and five books with more than 34,500 citations and 90 H-index. A total of 116 Philosophy Doctorate (Ph.D.) and Master Degree candidates have successfully graduated under his supervision. He has filed six Intellectual Property (IP) in his expertise. He is frequently invited as honorary keynote lectures at international conferences, congress, meetings, and symposiums.\n\nSaad Mekhilef has been listed by the Thomson Reuters (Clarivate Analytics) as one of the Highly Cited (Hi.Ci) engineering researchers in the world, and included in the “Thomson Reuters’ The World’s Most Influential Scientific Minds: 2018 - 2021”. He is actively involved in industrial consultancy for major corporations in the Power Electronics and Renewable Energy projects. His research interests include Power Conversion Techniques, Control of Power Converters, Maximum Power Point Tracking (MPPT), Renewable Energy, Energy Efficiency, Smart Grid, Microwave and Wireless Technologies.",
    image: speakerSaadMekhilef,
  };

  // Display order: 1) Prof. Saad Mekhilef, 2) Dr. C. C. Reddy (IIT Ropar), 3) Dr. Nalin Behari Dev Choudhury
  const speakers = [saadMekhilef, ccReddy, ...otherSpeakers];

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
                        <div className="space-y-4">
                          {speaker.bio.split("\n\n").map((para, i) => (
                            <p
                              key={i}
                              className="text-gray-600 text-base sm:text-lg leading-relaxed text-left sm:text-justify"
                            >
                              {para}
                            </p>
                          ))}
                        </div>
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
