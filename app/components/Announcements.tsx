import Link from "next/link";

export default function Announcements() {
  const announcements = [
    {
      date: 'Apr 25, 2025',
      tag: 'Admission',
      title: 'B.Tech Admissions 2025–26 Open Now',
      desc: 'Applications are invited for B.Tech programs through JEE/DASA/Management quota.',
    },
    {
      date: 'Apr 20, 2025',
      tag: 'Placement',
      title: 'Campus Drive: TCS & Infosys',
      desc: 'TCS and Infosys campus recruitment drive scheduled for final year students on May 10.',
    },
    {
      date: 'Apr 15, 2025',
      tag: 'Event',
      title: 'TechFest JIET 2025 – Register Now',
      desc: 'Annual technical festival with hackathons, project expos, and keynote sessions.',
    },
    {
      date: 'Apr 10, 2025',
      tag: 'Notice',
      title: 'End Semester Exam Schedule Released',
      desc: 'Even semester 2024–25 exam timetable is now available on the student portal.',
    },
  ];

  return (
    <div>
         <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
         <div className="grid lg:grid-cols-12 gap-12 items-start">
             {/* Left Side */}
             <div className="lg:col-span-5">
               <span className="inline-block px-4 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">Updates</span>
               <h2 className="text-4xl font-bold mt-4 leading-tight">
              Latest News &<br />Announcements               </h2>
               <p className="text-gray-600 mt-6 text-lg">
                 Stay updated with the latest happenings at JIET Jind — admissions, placements, events, and more.
               </p>
               <Link href="/events" className="mt-8 inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:bg-gray-800 transition-all">
                 View All News →
              </Link>
          </div>

           {/* Announcements List */}             <div className="lg:col-span-7 space-y-6">              {announcements.map((ann, i) => (
                <div key={i} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                      ann.tag === 'Admission' ? 'bg-green-100 text-green-700' :
                      ann.tag === 'Placement' ? 'bg-blue-100 text-blue-700' :
                      ann.tag === 'Event' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {ann.tag}
                    </span>
                    <span className="text-sm text-gray-500">{ann.date}</span>
                  </div>
                  <h4 className="font-semibold text-xl text-gray-900 mb-2">{ann.title}</h4>
                  <p className="text-gray-600">{ann.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
}