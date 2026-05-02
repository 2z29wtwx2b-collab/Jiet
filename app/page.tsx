// import Link from 'next/link';
// import AboutPage from './components/About'; 

// const stats = [
//   { value: '20+', label: 'Years of Excellence' },
//   { value: '5000+', label: 'Alumni Worldwide' },
//   { value: '95%', label: 'Placement Rate' },
//   { value: '120+', label: 'Expert Faculty' },
// ];

// const highlights = [
//   {
//     icon: '🏆',
//     title: 'Excellence in Placements',
//     desc: 'Our students are placed in top MNCs and startups with competitive packages. Dedicated placement cell with 200+ recruiting companies.',
//     color: 'bg-blue-100',
//     accent: 'text-blue-600',
//   },
//   {
//     icon: '🔬',
//     title: 'State-of-the-Art Labs',
//     desc: 'Well-equipped laboratories with the latest technologies — from AI/ML clusters to advanced robotics and material testing setups.',
//     color: 'bg-emerald-100',
//     accent: 'text-emerald-600',
//   },
//   {
//     icon: '👨‍🏫',
//     title: 'Distinguished Faculty',
//     desc: 'Learn from experienced professors and industry veterans holding PhDs from premier institutions.',
//     color: 'bg-amber-100',
//     accent: 'text-amber-600',
//   },
//   {
//     icon: '🎓',
//     title: 'KUK Affiliated',
//     desc: 'Proud affiliation to Kurukshetra University — one of the most respected universities in North India.',
//     color: 'bg-pink-100',
//     accent: 'text-pink-600',
//   },
//   {
//     icon: '🌐',
//     title: 'Industry Connect',
//     desc: 'Regular industry visits, guest lectures, internships, and MoUs with leading tech companies.',
//     color: 'bg-violet-100',
//     accent: 'text-violet-600',
//   },
//   {
//     icon: '⚽',
//     title: 'Campus Life',
//     desc: 'Vibrant campus with sports facilities, cultural clubs, technical fests, hackathons, and more.',
//     color: 'bg-red-100',
//     accent: 'text-red-600',
//   },
// ];

// const departments = [
//   { code: 'CSE', name: 'Computer Science & Engineering', intake: 120, icon: '💻' },
//   { code: 'ECE', name: 'Electronics & Communication', intake: 60, icon: '📡' },
//   { code: 'ME', name: 'Mechanical Engineering', intake: 60, icon: '⚙️' },
//   { code: 'CE', name: 'Civil Engineering', intake: 60, icon: '🏗️' },
//   { code: 'EE', name: 'Electrical Engineering', intake: 60, icon: '⚡' },
// ];

// const announcements = [
//   {
//     date: 'Apr 25, 2025',
//     tag: 'Admission',
//     title: 'B.Tech Admissions 2025–26 Open Now',
//     desc: 'Applications are invited for B.Tech programs through JEE/DASA/Management quota.',
//   },
//   {
//     date: 'Apr 20, 2025',
//     tag: 'Placement',
//     title: 'Campus Drive: TCS & Infosys',
//     desc: 'TCS and Infosys campus recruitment drive scheduled for final year students on May 10.',
//   },
//   {
//     date: 'Apr 15, 2025',
//     tag: 'Event',
//     title: 'TechFest JIET 2025 – Register Now',
//     desc: 'Annual technical festival with hackathons, project expos, and keynote sessions.',
//   },
//   {
//     date: 'Apr 10, 2025',
//     tag: 'Notice',
//     title: 'End Semester Exam Schedule Released',
//     desc: 'Even semester 2024–25 exam timetable is now available on the student portal.',
//   },
// ];

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Hero Section */}
//       <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white">
//         {/* Background Elements */}
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent)]" />
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(167,139,250,0.15),transparent)]" />

//         <div className="container mx-auto px-6 pt-24 pb-16 relative">
//           <div className="grid lg:grid-cols-2 gap-12 items-center">
//             {/* Left Content */}
//             <div className="space-y-8">
//               <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium border border-white/20">
//                 <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
//                 Admissions Open 2025–26
//               </div>

//               <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
//                 Shaping <span className="text-yellow-400">Engineers</span>,<br />
//                 Building <span className="text-amber-300">Futures</span>
//               </h1>

//               <p className="text-xl text-gray-300 max-w-lg">
//                 JIET Jind — A premier engineering institution affiliated to Kurukshetra University,
//                 committed to academic excellence, innovation, and holistic development.
//               </p>

//               <div className="flex flex-wrap gap-4">
//                 <Link href="/admissions" className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-8 py-4 rounded-xl transition-all duration-300 flex items-center gap-2 text-lg">
//                   Apply for Admission →
//                 </Link>
//                 <Link href="/about" className="border border-white/50 hover:bg-white/10 font-semibold px-8 py-4 rounded-xl transition-all duration-300">
//                   Explore JIET
//                 </Link>
//               </div>

//               <div className="flex items-center gap-4 text-sm text-gray-400 pt-4">
//                 <span>Affiliated to</span>
//                 <strong className="text-white">Kurukshetra University (KUK)</strong>
//                 <span className="text-gray-500">•</span>
//                 <span>AICTE Approved</span>
//               </div>
//             </div>

//             {/* Right Stats */}
//             <div className="grid grid-cols-2 gap-4 lg:gap-6">
//               {stats.map((stat, i) => (
//                 <div
//                   key={i}
//                   className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-all"
//                 >
//                   <div className="text-4xl lg:text-5xl font-bold text-yellow-300 mb-2">
//                     {stat.value}
//                   </div>
//                   <div className="text-gray-300 text-sm font-medium">{stat.label}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Departments Strip */}
//         <div className="bg-black/30 border-t border-white/10 py-4">
//           <div className="container mx-auto px-6">
//             <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
//               <span className="font-semibold text-yellow-400 whitespace-nowrap">Our Programs:</span>
//               {departments.map((dept) => (
//                 <Link
//                   key={dept.code}
//                   href="/academics"
//                   className="flex items-center gap-2 hover:text-yellow-400 transition-colors px-4 py-2 rounded-lg hover:bg-white/10"
//                 >
//                   <span className="text-xl">{dept.icon}</span>
//                   <span className="font-medium">{dept.code}</span>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Highlights Section */}
//       <section className="py-20 bg-white">
//         <div className="container mx-auto px-6">
//           <div className="text-center mb-14">
//             <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-3">
//               Why JIET Jind
//             </span>
//             <h2 className="text-4xl font-bold text-gray-900">Excellence in Every Dimension</h2>
//             <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
//               We deliver a transformative education experience that goes beyond classrooms.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {highlights.map((item, i) => (
//               <div
//                 key={i}
//                 className="group bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
//               >
//                 <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform`}>
//                   {item.icon}
//                 </div>
//                 <h3 className="text-2xl font-semibold text-gray-900 mb-3">{item.title}</h3>
//                 <p className="text-gray-600 leading-relaxed">{item.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Departments Section */}
//       <section className="py-20 bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
//         <div className="container mx-auto px-6 relative z-10">
//           <div className="text-center mb-12">
//             <span className="text-blue-400 font-medium">Academics</span>
//             <h2 className="text-4xl font-bold mt-3">Departments & Programs</h2>
//             <p className="text-gray-400 mt-3 max-w-md mx-auto">
//               Choose your path from our diverse engineering disciplines.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {departments.map((dept, i) => (
//               <Link
//                 key={dept.code}
//                 href="/academics"
//                 className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-8 transition-all duration-300 hover:border-yellow-400/30"
//               >
//                 <div className="text-5xl mb-6">{dept.icon}</div>
//                 <div className="text-2xl font-bold text-yellow-400 mb-1">{dept.code}</div>
//                 <div className="font-semibold text-xl text-white mb-2 group-hover:text-yellow-300 transition-colors">
//                   {dept.name}
//                 </div>
//                 <div className="text-gray-400">Intake: {dept.intake} seats</div>
//                 <div className="mt-6 text-yellow-400 group-hover:translate-x-2 inline-block transition-transform">
//                   Learn More →
//                 </div>
//               </Link>
//             ))}
//           </div>

//           <div className="text-center mt-12">
//             <Link href="/academics" className="inline-flex items-center gap-3 bg-yellow-400 text-black font-semibold px-10 py-4 rounded-2xl hover:bg-yellow-300 transition-all">
//               View All Departments →
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Announcements Section */}
//       <section className="py-20 bg-gray-50">
//         <div className="container mx-auto px-6">
//           <div className="grid lg:grid-cols-12 gap-12 items-start">
//             {/* Left Side */}
//             <div className="lg:col-span-5">
//               <span className="inline-block px-4 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">Updates</span>
//               <h2 className="text-4xl font-bold mt-4 leading-tight">
//                 Latest News &<br />Announcements
//               </h2>
//               <p className="text-gray-600 mt-6 text-lg">
//                 Stay updated with the latest happenings at JIET Jind — admissions, placements, events, and more.
//               </p>
//               <Link href="/events" className="mt-8 inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:bg-gray-800 transition-all">
//                 View All News →
//               </Link>
//             </div>

//             

//        <AboutPage></AboutPage>
//     </div>

   
//   );
// }

import Announcements from "./components/Announcements";
import CTAbanner from "./components/CTAbanners";
import Departments from "./components/Departments";
import AboutPage from "./components/About";

export default function Home() {
  return (
    <>
   <CTAbanner></CTAbanner>
    <Announcements></Announcements>
    <Departments></Departments>
    <AboutPage></AboutPage>
    </>
  );
}