import { motion } from "motion/react";
import { 
  GraduationCap, 
  Briefcase, 
  TrendingUp, 
  BadgeCheck, 
  CheckCircle2, 
  ArrowRight,
  Globe,
  Users,
  Share2,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "glass-nav shadow-sm py-3" : "bg-transparent py-5"}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
        <div className={`text-xl font-bold tracking-tight font-headline transition-colors ${isScrolled ? "text-primary" : "text-white"}`}>
          IIM Nagpur COO Programme
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {["Overview", "Curriculum", "Eligibility", "Admissions"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-medium transition-colors hover:text-secondary ${isScrolled ? "text-on-surface-variant" : "text-white/80"}`}
            >
              {item}
            </a>
          ))}
          <button className="bg-primary-container text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-all active:scale-95">
            Download Brochure
          </button>
        </div>

        <button 
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? "text-primary" : "text-white"} /> : <Menu className={isScrolled ? "text-primary" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl p-6 flex flex-col gap-4"
        >
          {["Overview", "Curriculum", "Eligibility", "Admissions"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-primary font-medium py-2 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="bg-primary text-white w-full py-3 rounded-lg font-bold mt-2">
            Download Brochure
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden hero-gradient">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDq845pmydbCZv-za3HM4jF-qcK8LO9WNyflW-G2zduP_2ydjWrcvVCq3CUEwULbI950lT1Wnz4u4X7MeVIrAx20BTHXrzSnOE-NZpFkMYyMFSELeXZV3uRmUF3ALhg67hGuOoLfNAASkfZXq_Kyh00fwMqQzSOy9uvO5JSc8RTOSvTJIE7nIssyLYQIGuzyfozQRPpAW3fv0Va43WQvcdGfLu4b3E4-PCaVBFkLwtOoaS7itoeHCkSpKtM3xrskhSSjsIglCTwik8" 
          alt="Modern Architecture"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white"
        >
          <span className="inline-block py-1 px-4 rounded-full bg-white/10 text-secondary-container text-xs font-label uppercase tracking-widest mb-6 border border-white/10">
            Executive Education
          </span>
          <h1 className="font-headline text-5xl md:text-7xl mb-8 leading-[1.1] text-balance">
            For Emerging Chief Operating Officers
          </h1>
          <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl mb-12">
            Master the art of operational excellence and strategic leadership at IIM Nagpur. Designed for visionaries scaling global frontiers.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-white/10">
            {[
              { label: "Duration", value: "12 Months" },
              { label: "Learning", value: "150+ Hours" },
              { label: "Format", value: "Live Online" },
              { label: "Start Date", value: "Oct 2024" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-white/50 font-label text-[10px] uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-lg font-bold">{stat.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white p-8 md:p-10 rounded-2xl shadow-2xl relative"
        >
          <h3 className="font-headline text-2xl text-primary mb-2">Request Prospectus</h3>
          <p className="text-on-surface-variant text-sm mb-8">Begin your journey to the C-suite with personalized guidance.</p>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              placeholder="Full Name" 
              className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary transition-all outline-none"
            />
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary transition-all outline-none"
            />
            <input 
              type="tel" 
              placeholder="Phone Number" 
              className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary transition-all outline-none"
            />
            <select 
              defaultValue=""
              className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary transition-all outline-none appearance-none"
            >
              <option disabled value="">Work Experience</option>
              <option>5-10 Years</option>
              <option>10-15 Years</option>
              <option>15+ Years</option>
            </select>
            <button className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:shadow-lg transition-all active:scale-[0.98]">
              Get Brochure
            </button>
            <p className="text-[10px] text-center text-on-surface-variant uppercase tracking-widest mt-4">
              By clicking, you agree to our privacy policy
            </p>
          </form>
        </motion.div>
      </div>
    </header>
  );
};

const SelectionCriteria = () => {
  const criteria = [
    {
      icon: <GraduationCap className="text-secondary" size={24} />,
      title: "Academic Excellence",
      desc: "Minimum Graduate degree from a recognized university with strong quantitative foundations."
    },
    {
      icon: <TrendingUp className="text-secondary" size={24} />,
      title: "Target Audience",
      desc: "VPs of Operations, Directors, and aspiring C-suite professionals across diverse sectors."
    },
    {
      icon: <Briefcase className="text-secondary" size={24} />,
      title: "Professional Tenure",
      desc: "At least 10 years of professional experience, with 5 years in a management role."
    },
    {
      icon: <BadgeCheck className="text-secondary" size={24} />,
      title: "Employment Status",
      desc: "Must be currently employed in a role with operational or strategic responsibilities."
    }
  ];

  return (
    <section id="eligibility" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <h2 className="font-headline text-4xl text-primary mb-6">Selection Criteria</h2>
            <p className="text-on-surface-variant leading-relaxed text-lg">
              Admission is highly selective, focusing on professionals who demonstrate a trajectory toward senior leadership.
            </p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {criteria.map((item, i) => (
              <div key={i} className="flex gap-5">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-secondary/5 flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h5 className="font-bold text-primary mb-2 text-lg">{item.title}</h5>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Pathway = () => {
  return (
    <section id="overview" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-[4/5] bg-gray-200 overflow-hidden rounded-2xl shadow-2xl"
            >
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEfImSvbI_womolA54Dz96FKazBlHcSHmEu1N8g_OJ43jARJNy9-HX_ZYYNG9Y20oh8z6imuVLj_GpiJ8fs1QimJ6WK-Y3nuqeu5YtqjDNh-zeaopx2ik9j_149_-UYLI52YNjYqVWIOpy2VufrskzCVl7_YVcY4sqM5WKy-Lop7eV41_xGmMxX6IER2n0tFgDDSf2-jltEyVivi3LP74Kgg1RycfWK-hiz_vgWcF4FGN-fn7UjWsK5nvlozqe20rxvb6CPpKmk9M" 
                alt="Executive"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-10 -right-10 bg-secondary text-white p-12 hidden lg:block max-w-sm shadow-2xl">
              <p className="font-headline text-3xl italic leading-tight">"Operations is the heartbeat of strategy."</p>
            </div>
          </div>
          <div className="space-y-8">
            <h2 className="font-headline text-4xl md:text-5xl text-primary leading-tight">
              The Pathway to Operational Sovereignty
            </h2>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              Modern business demands more than just execution; it requires a symphony of strategy, technology, and human capital. The IIM Nagpur COO Programme is a rigorous 12-month expedition designed for the next generation of COOs.
            </p>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              We bridge the gap between mid-level management and top-tier leadership by focusing on high-impact decision-making frameworks and cross-functional mastery.
            </p>
            <div className="flex gap-16 mt-12">
              <div>
                <span className="block text-5xl font-headline text-primary mb-2">15+</span>
                <span className="text-xs font-label uppercase text-secondary font-bold tracking-widest">Global Faculty</span>
              </div>
              <div>
                <span className="block text-5xl font-headline text-primary mb-2">4.8/5</span>
                <span className="text-xs font-label uppercase text-secondary font-bold tracking-widest">Alumni Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Curriculum = () => {
  const modules = [
    {
      id: "01",
      title: "Strategic Operations",
      desc: "Aligning operational capabilities with long-term organizational goals."
    },
    {
      id: "02",
      title: "Digital Transformation",
      desc: "Leveraging AI and automation to redefine efficiency at scale."
    },
    {
      id: "03",
      title: "Financial Acumen for COOs",
      desc: "Deep dive into balance sheets, cost optimization, and capital allocation strategies for operational growth.",
      wide: true
    },
    {
      id: "04",
      title: "Supply Chain Resilience",
      desc: "Building agile networks in a volatile global economy."
    },
    {
      id: "05",
      title: "Crisis Leadership",
      desc: "Maintaining operational continuity during extreme market shifts."
    }
  ];

  return (
    <section id="curriculum" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl md:text-5xl text-primary mb-4">The Curriculum Architecture</h2>
          <div className="w-24 h-1 bg-secondary mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((mod, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className={`bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group ${mod.wide ? "lg:col-span-2" : ""}`}
            >
              <span className="text-secondary font-label text-sm font-bold block mb-4 tracking-widest">MODULE {mod.id}</span>
              <h4 className="font-headline text-2xl mb-4 text-primary group-hover:text-secondary transition-colors">{mod.title}</h4>
              <p className="text-on-surface-variant leading-relaxed">{mod.desc}</p>
            </motion.div>
          ))}
          
          <div className="bg-primary p-8 rounded-2xl md:col-span-2 flex flex-col justify-between text-white">
            <div>
              <h4 className="font-headline text-2xl mb-6">Advanced Modules</h4>
              <ul className="space-y-4">
                {[
                  "Change Management & HR Operations",
                  "Legal & Compliance Frameworks",
                  "Customer-Centric Operations",
                  "The Capstone Project"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 className="text-secondary shrink-0" size={18} />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a href="#" className="text-secondary-container font-bold flex items-center gap-2 mt-10 hover:gap-4 transition-all group">
              View Detailed Curriculum <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const users = [
    {
      name: "Operations Director",
      company: "Global Logistics Firm",
      quote: "A transformative experience that redefined my perspective on operational scale.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6BGf14GxxXF_O8H9YC3534iMn646tja00N917HBXPqj1VqIDnvLd5gbxZw0Jk8IJij0LrIVdRGH2hbevcWKu1BO78OK2fcZmKMcUpZTJWucnadNptRTJJ8TiD7VGwtTRB4IKoF_Zcv5btnCrf0ir6CWWKjQy6jGp0o7G_L2mxRfrPWydOvAIMicwB2mz3hSDIl7zbyGUZ-8PgPiNsRr1S4z8xSOTesISXYhML6h9uv5l4cpF5f9b9b3HpV_I46it4odD0dDumzX8"
    },
    {
      name: "VP of Manufacturing",
      company: "Leading Tech Conglomerate",
      quote: "The curriculum perfectly balances theoretical depth with pragmatic execution.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwV8HHJ76OKpZR1cgK1WtG0T9VwJFXPqIOY__CrbBHRi4n_Kg5pblYFZbtnpVYkZ_kXd1bxQzGf2ftyDQ6KgdyM6yT1IjfxuUA5nWUCCBoPR1_vNAzXjW92wfWekCDMckHueMkGOt_II2QxKktCZaOL1-enO6vmLoDjq008tWdpxNgZOD_E2mIWQza7juKzpdbXQ4efcjEE0GxTF_3daNlQO7ZXcY1HTURpX4VBz0_x9zoFjLqDRC4DMSWOsSvrtN-S-wlwUjrUEg"
    },
    {
      name: "Supply Chain Head",
      company: "E-commerce Giant",
      quote: "The networking opportunities with faculty and peers are truly unparalleled.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxgQsJsCHzh_v0O_yt5kqAqKcJndhpYAXMPlXibhHe_3UJqDOm51f2exWGBcJMAouiohieYcFLDtYC9PhCNWu09Q-bASy4X7a_lFUm1YXZpBwGkqZD-GM2ZYEqEX647FsnUsv_QhlYpg_nnnJ169usRhnhQ77_34e_GpmYPUegXBPkLj-X61MmkmS0VM8uJRWaO7gNNeSFusRNta_f_Z1GfXu3IiUzR0VTjlgAf-kDbuoBvXI5zr1xg-qI4lcmn7pmPZL65Bmyeyw"
    }
  ];

  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl text-primary mb-4">Built for Visionary Leaders</h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">Join a cohort of like-minded executives from the world's leading organizations.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {users.map((user, i) => (
            <div key={i} className="bg-white p-10 rounded-2xl text-center shadow-sm hover:shadow-xl transition-all">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-8 grayscale hover:grayscale-0 transition-all duration-500">
                <img src={user.img} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h5 className="font-headline text-xl text-primary mb-1">{user.name}</h5>
              <p className="text-secondary font-label text-xs uppercase mb-6 tracking-widest font-bold">{user.company}</p>
              <p className="text-on-surface-variant italic leading-relaxed">"{user.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Credential = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="font-headline text-4xl md:text-5xl text-primary mb-8">A Credential for Life</h2>
          <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
            Upon successful completion, you will be awarded the prestigious Certificate of Completion from IIM Nagpur. Join the elite network of IIM Nagpur Executive Alumni and gain lifetime access to a global ecosystem of leaders.
          </p>
          <div className="space-y-6">
            {[
              "IIM Nagpur Executive Alumni Status",
              "Globally Recognized Certification"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                  <BadgeCheck className="text-secondary" size={20} />
                </div>
                <span className="font-bold text-primary text-lg">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -inset-10 bg-secondary/5 blur-[100px] rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <motion.div 
            initial={{ rotate: 2 }}
            whileInView={{ rotate: 0 }}
            viewport={{ once: true }}
            className="relative bg-white p-4 shadow-2xl rounded-lg border border-gray-100"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBy2ubE6M8YcwQIdxr9-ZiMXfXhrNqTgMOM1HyWDFnXCEVRiq2lT7jrjS5Jm0sm9mpcKoAYekuPbd7-BYptdQeSvIw7hmkuSQgdIlXcgSsyY-KB72CGrNGWITWkhgiMpnRtUn9B2QeXH5IW6hvYQR_N6k58D8S2prmcuo0f_5rN0DCrVmR3IijCw2cj1T6MUyg2oqSwBWwSmf_LlKXSgRXWyg-hSzrTgXEMc2oETi4AelmPLzbNxqZWpqvpwV2QA5mnXYMmC9t9Xms" 
              alt="Certificate"
              className="w-full h-auto rounded-sm"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section id="admissions" className="py-32 hero-gradient relative">
      <div className="max-w-4xl mx-auto px-6 md:px-8 text-center text-white relative z-10">
        <h2 className="font-headline text-5xl md:text-7xl mb-8 leading-tight">Commence your C-suite trajectory</h2>
        <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed">
          Applications are now open for the Autumn 2024 cohort. Secure your position among the leaders of tomorrow.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <button className="bg-secondary text-white px-12 py-5 rounded-xl font-bold text-xl hover:bg-secondary/90 transition-all shadow-xl active:scale-95">
            Apply Now
          </button>
          <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-12 py-5 rounded-xl font-bold text-xl hover:bg-white/20 transition-all active:scale-95">
            Speak with an Advisor
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white py-20 px-6 md:px-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        <div className="space-y-6">
          <h4 className="font-headline text-2xl text-primary">IIM Nagpur</h4>
          <p className="text-on-surface-variant leading-relaxed">
            Pioneering leadership education in the heart of India, empowering the next generation of global operations masters.
          </p>
        </div>
        <div>
          <h5 className="font-label text-sm uppercase font-bold text-primary mb-8 tracking-widest">Quick Links</h5>
          <ul className="space-y-4">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <li key={item}><a href="#" className="text-on-surface-variant hover:text-secondary transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="font-label text-sm uppercase font-bold text-primary mb-8 tracking-widest">Support</h5>
          <ul className="space-y-4">
            {["Contact Us", "Alumni Portal", "FAQs"].map((item) => (
              <li key={item}><a href="#" className="text-on-surface-variant hover:text-secondary transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="font-label text-sm uppercase font-bold text-primary mb-8 tracking-widest">Stay Connected</h5>
          <div className="flex gap-4">
            {[Globe, Users, Share2].map((Icon, i) => (
              <button key={i} className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-all">
                <Icon size={20} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-gray-100 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs font-label uppercase font-bold text-on-surface-variant tracking-widest">
          © 2024 IIM Nagpur Executive Education. All institutional credentials reserved.
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-secondary/20 selection:text-secondary">
      <Navbar />
      <Hero />
      <SelectionCriteria />
      <Pathway />
      <Curriculum />
      <Testimonials />
      <Credential />
      <FinalCTA />
      <Footer />
    </div>
  );
}
