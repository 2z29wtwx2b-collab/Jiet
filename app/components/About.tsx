import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about JIET Jind – our history, vision, mission, and leadership.',
};

const leadership = [
  { name: 'Dr. Ramesh Kumar Sharma', designation: 'Chairman', dept: 'Board of Governors', initials: 'RK', color: '#1a4fa0' },
  { name: 'Prof. Sunita Yadav', designation: 'Principal', dept: 'Administration', initials: 'SY', color: '#059669' },
  { name: 'Dr. Anil Mehta', designation: 'Dean Academics', dept: 'Academic Affairs', initials: 'AM', color: '#7c3aed' },
  { name: 'Dr. Kavita Singh', designation: 'Dean Research', dept: 'Research & Development', initials: 'KS', color: '#db2777' },
  { name: 'Mr. Harjit Bhatia', designation: 'Registrar', dept: 'Administration', initials: 'HB', color: '#d97706' },
  { name: 'Prof. Vijay Nandan', designation: 'Dean Student Welfare', dept: 'Student Affairs', initials: 'VN', color: '#dc2626' },
];

const milestones = [
  { year: '2003', event: 'JIET Jind established under KUK affiliation' },
  { year: '2006', event: 'CSE and ECE departments expanded' },
  { year: '2010', event: '100% placement record' },
  { year: '2014', event: 'Research Center inaugurated' },
  { year: '2018', event: 'NBA accreditation' },
  { year: '2022', event: 'AI/ML Center launched' },
  { year: '2024', event: '500+ placements' },
];

export default function AboutPage() {
  return (
    <div className="text-gray-800">

      {/* Header */}
      <div className="bg-gray-100 py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-sm mb-2">
            <Link href="/" className="text-blue-600">Home</Link> › About
          </div>
          <h1 className="text-3xl font-bold">About JIET Jind</h1>
          <p className="text-gray-600 mt-2">Two decades of engineering excellence</p>
        </div>
      </div>

      {/* Intro */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10">
          
          <div>
            <h2 className="text-2xl font-semibold mb-4">A Legacy of Excellence</h2>
            <p className="mb-3">
              JIET Jind was established in 2003 to provide quality engineering education.
            </p>
            <p className="mb-3">
              Affiliated to KUK and approved by AICTE, it has grown into a top institution.
            </p>
            <p className="mb-6">
              5000+ alumni working globally across industries.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                ['2003', 'Established'],
                ['5000+', 'Alumni'],
                ['AICTE', 'Approved'],
                ['KUK', 'Affiliated'],
              ].map(([val, label]) => (
                <div key={label} className="bg-gray-100 p-4 rounded-lg text-center">
                  <div className="font-bold text-lg">{val}</div>
                  <div className="text-sm text-gray-600">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="font-semibold mb-4">Campus Stats</h3>
            <div className="space-y-3">
              {[
                ['🏛️', '15 Acres'],
                ['📚', '30,000+ Books'],
                ['🔬', '25+ Labs'],
                ['💻', '500+ Computers'],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-center gap-3">
                  <span>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Vision Mission */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold mb-2">Vision</h3>
            <p>To be a globally recognized engineering institution.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold mb-2">Mission</h3>
            <ul className="list-disc ml-5 text-sm">
              <li>Quality education</li>
              <li>Innovation</li>
              <li>Industry readiness</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold mb-2">Values</h3>
            <ul className="list-disc ml-5 text-sm">
              <li>Integrity</li>
              <li>Excellence</li>
              <li>Responsibility</li>
            </ul>
          </div>

        </div>
      </section>

      {/* Timeline */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-center mb-8">Our Journey</h2>
          <div className="space-y-4">
            {milestones.map((m) => (
              <div key={m.year} className="border-l-4 border-blue-500 pl-4">
                <div className="font-bold">{m.year}</div>
                <div className="text-gray-600">{m.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-center mb-8">Leadership</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {leadership.map((l) => (
              <div key={l.name} className="bg-white p-6 rounded-xl shadow text-center">
                <div
                  className="w-12 h-12 mx-auto rounded-full text-white flex items-center justify-center mb-3"
                  style={{ backgroundColor: l.color }}
                >
                  {l.initials}
                </div>
                <div className="font-semibold">{l.name}</div>
                <div className="text-sm text-gray-500">{l.designation}</div>
                <div className="text-xs text-gray-400">{l.dept}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}