import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContentBox from "@/components/ContentBox";
import PageBanner from "@/components/PageBanner";

// Committee members are listed in display order.
const chiefPatrons = [
  "Dr. C. Gangi Reddy, Chancellor, Annamacharya University, Rajampet",
  "Sri. C. Abhishek Reddy, Pro-chancellor, Annamacharya University, Rajampet",
];

const patrons = [
  "Dr. E. Sai Baba Reddy, Vice-Chancellor, Annamacharya University, Rajampet",
  "Dr. N. Mallikharjuna Rao, Registrar, Annamacharya University, Rajampet",
];

const generalChairs = [
  "Dr. S. M.V. Narayana, Dean, School of Engineering, AU, Rajampet",
  "Dr. P. Balachennaiah, Associate Dean-Academics, AU, Rajampet",
  "Dr. Bhuvan Unhelkar, Professor, University of South Florida, USA",
  "Dr. Murali Mohan Bosukonda, Professor, IIT, Kharagpur",
  "Dr. Nalin Behari Dev Choudhury, Professor, NIT, Silchar",
];

const programChairs = [
  "Dr. S. Sarada, HOD, EEE, SoE, AU, Rajampet",
  "Dr. M. Padma Lalitha, Professor, EEE, SoE, AU, Rajampet",
  "Dr. P. Bhaskara Prasad, Asst.Professor, EEE, SoE, AU, Rajampet",
  "Dr. S. Albert Alexander, Professor, EEE, VIT, Vellore",
  "Dr.K. Vaisakh, Professor, EE, Andhra University, Vizag",
  "Dr. Sebastian Lehnhoff, Professor, University of Oldenburg, Germany",
];

const conferenceConvenors = [
  "Dr. O. Hemakesavulu, Professor, EEE, SoE, AU, Rajampet",
  "Dr. S. Muqthiar Ali, Asst. Professor, EEE, SoE, AU, Rajampet",
];

const internationalAdvisory = [
  "Dr. Apel Mahmud, Professor, Flinders University, Australia",
  "Dr. Yanxia Sun, Professor, University of Johannesburg, South Africa",
  "Dr. Meisam Mahdavi, Professor, University of Jaen, Spain",
  "Dr. Cristina Efremov, Associate Professor, Technical University of Moldova, Moldova.",
  "Dr. Sanjeevikumar Padmanaban, Professor, University of South-Eastern Norway, Norway",
  "Dr. Geno Peter, Professor, University of Technology Sarawak, Malaysia",
  "Dr. Atif Iqbal, Professor, Qatar University.",
  "Dr. Kassian T.T. Amesho, University of Namibia, Namibia.",
  "Dr. Akhtar kalam, Professor, Victoria University, Australia.",
  "Dr. Amjad Anvari-Moghaddam, Aalborg University, Denmark",
];

const nationalAdvisory = [
  "Dr. C. C. Reddy, Professor, IIT Ropar",
  "Dr. Chandrashekhar N. Bhende, Professor, IIT Bhubaneswar",
  "Dr. Abdul Gafoor Shaik, Professor, IIT Jodhpur",
  "Dr. K. Srinivas Reddy, Professor, IIT Madras",
  "Dr. S.T.G. Raghukanth, Professor, IIT Madras",
  "Dr. D. Thukaram, Rtd, Professor, IISc Bangalore",
  "Dr. K. R. Murali Mohan, Rtd, Scientist-G, DST",
  "Dr. N.V Srikanth Professor, NIT Warangal",
  "Dr. M. Suryakalavathi, Professor, JNTUH",
  "Dr. P. Sujatha, Professor, JNTUA",
  "Dr. C. Shoba Bindu, Professor, JNTUA",
  "Dr. V.C. Usha Reddy, Associate Professor, SVU",
];

const technicalProgram = [
  "Dr. Pasala Gopi, Associate Professor, EEE, SoE, AU, Rajampet",
  "Dr. K. Vijaya Bhaskar, Asst.Professor, EEE, SoE, AU, Rajampet",
  "Dr. Andriy Lotnyk, Leibniz Institute of Surface Engineering, Germany",
  "Dr. Karthikeyan.T, University of Technology & Applied Sciences, Muscat.",
  "Dr. Mahajan Sagar Bhaskar, Prince Sultan University, Saudi Arabia",
  "Mr. Subhas Chandra Bose, Technical Lead, Meta, USA",
  "Mr. Shree Ramalingam.B, ASM America Inc., USA",
  "Dr. R. Gnanadass, Professor, PTU, Puducherry",
  "Dr. V. Sandeep, Asst.Professor, NIT, Andhra Pradesh",
  "Dr.P.Saravana Prakash, Asst.Professor, NIT, Puducherry",
  "Mr. L. Baya Reddy, Asst.Professor, EEE, SoE, AU, Rajampet",
  "Mr. N. Sreeramula Reddy, EEE, SoE, AU, Rajampet",
];

const publication = [
  "Dr. S. Venkateswarlu Reddy, Asst.Professor, EEE, SoE, AU, Rajampet",
  "Dr.C.Ganesh, Asst.Professor, EEE, SoE, AU, Rajampet",
  "Dr.K.Dhanunjaya Babu, Asst.Professor, EEE, SoE, AU, Rajampet",
  "Dr.J.Sreeranganayakulu, Asst.Professor, EEE, SoE, AU, Rajampet",
  "Dr. G.Vijayakumar, University of Hertfordshire, UK",
  "Dr. N. Chinna Alluraiah, Asst.Professor, EEE, SoE, AU, Rajampet",
  "Dr. S. Ravi Prakash Reddy, Asst.Professor, IIT, Mumbai",
  "Dr.Hemachander Allamsetty, Asst.Professor, NIT, Puducherry",
  "Dr. S. Jeevananthan, Professor, PTU, Puducherry",
];

const finance = [
  "Dr.K.Harinath Reddy, Asst.Professor, EEE, SoE, AU, Rajampet",
  "Dr.P.Suresh Babu, Asst.Professor, EEE, SoE, AU, Rajampet",
  "Mrs.M.Swathi, Asst.Professor, EEE, SoE, AU, Rajampet",
];

/** Centred section with a heading and one name per line. */
const CentredGroup = ({ title, members }: { title: string; members: string[] }) => (
  <div className="text-center">
    <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">{title}</h2>
    <div className="space-y-2 text-lg sm:text-xl">
      {members.map((m) => (
        <p key={m}>{m}</p>
      ))}
    </div>
  </div>
);

/** Left-aligned column used side by side for the chairs. */
const ColumnGroup = ({ title, members }: { title: string; members: string[] }) => (
  <div>
    <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">{title}</h2>
    <div className="space-y-3 text-lg sm:text-xl">
      {members.map((m) => (
        <p key={m}>{m}</p>
      ))}
    </div>
  </div>
);

/** Large committee laid out in two balanced columns on wider screens. */
const CommitteeList = ({ title, members }: { title: string; members: string[] }) => (
  <div className="pt-8">
    <h2 className="text-3xl sm:text-4xl font-bold text-primary text-center mb-8">{title}</h2>
    <div className="columns-1 md:columns-2 gap-8 text-lg sm:text-xl space-y-3 text-left">
      {members.map((m) => (
        <p key={m} className="break-inside-avoid">
          {m}
        </p>
      ))}
    </div>
  </div>
);

const OrganisingCommittee = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-lg sm:text-xl leading-relaxed">
      <Navbar />

      <main className="flex-1">
        <PageBanner />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <ContentBox>
            <div className="space-y-12 sm:space-y-16 p-4 sm:p-8">
              <div className="text-center">
                <h1 className="text-4xl sm:text-5xl font-bold text-primary">Organizing Committee</h1>
              </div>

              <CentredGroup title="Chief Patron(s)" members={chiefPatrons} />
              <CentredGroup title="Patron(s)" members={patrons} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                <ColumnGroup title="General Chair(s)" members={generalChairs} />
                <ColumnGroup title="Program Chair(s)" members={programChairs} />
              </div>

              <CentredGroup title="Conference Convenor(s)" members={conferenceConvenors} />

              <CommitteeList title="International Advisory Committee" members={internationalAdvisory} />
              <CommitteeList title="National Advisory Committee" members={nationalAdvisory} />
              <CommitteeList title="Technical Program Committee" members={technicalProgram} />
              <CommitteeList title="Publication Committee" members={publication} />
              <CommitteeList title="Finance Committee" members={finance} />
            </div>
          </ContentBox>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrganisingCommittee;
