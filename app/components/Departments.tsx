import Link from "next/link";

export default function Departments() {
    const departments = [
  { code: 'CSE', name: 'Computer Science & Engineering', intake: 120, icon: '💻' },
  { code: 'ECE', name: 'Electronics & Communication', intake: 60, icon: '📡' },
  { code: 'ME', name: 'Mechanical Engineering', intake: 60, icon: '⚙️' },
  { code: 'CE', name: 'Civil Engineering', intake: 60, icon: '🏗️' },
  { code: 'EE', name: 'Electrical Engineering', intake: 60, icon: '⚡' },
];
  return(
    <>
{/* Departments */}
<section className="py-20 bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
  
  {/* Background effect */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.05),transparent)]" />

  <div className="container mx-auto px-6 relative z-10">
    
    {/* Section Head */}
    <div className="text-center mb-12">
      <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
        Academics
      </span>
      
      <h2 className="text-4xl font-bold mt-3 text-white">
        Departments & Programs
      </h2>
      
      <p className="text-gray-400 mt-3 max-w-md mx-auto">
        Choose your path from our diverse engineering disciplines.
      </p>
    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {departments.map((d, i) => (
        <Link
          href="/academics"
          key={d.code}
          className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-8 transition-all duration-300 hover:border-yellow-400/30"
        >
          <div className="text-5xl mb-6">{d.icon}</div>
          
          <div className="text-2xl font-bold text-yellow-400 mb-1">
            {d.code}
          </div>
          
          <div className="font-semibold text-xl text-white mb-2 group-hover:text-yellow-300 transition-colors">
            {d.name}
          </div>
          
          <div className="text-gray-400">
            Intake: {d.intake} seats
          </div>

          <div className="mt-6 text-yellow-400 group-hover:translate-x-2 inline-block transition-transform">
            →
          </div>
        </Link>
      ))}
    </div>

    {/* CTA */}
    <div className="text-center mt-12">
      <Link
        href="/academics"
        className="inline-flex items-center gap-3 bg-yellow-400 text-black font-semibold px-10 py-4 rounded-2xl hover:bg-yellow-300 transition"
      >
        View All Departments →
      </Link>
    </div>

  </div>
</section>
</>
  )
}