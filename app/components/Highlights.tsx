// import Link from "next/link";

// export default function CTAbanner() {
//   return(
//     <>
//     {/* Highlights */}
// <section className="py-20 bg-white">
//   <div className="container mx-auto px-6">
    
//     {/* Section Head */}
//     <div className="text-center mb-14">
//       <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
//         Why JIET Jind
//       </span>

//       <h2 className="text-4xl font-bold text-gray-900 mt-3">
//         Excellence in Every Dimension
//       </h2>

//       <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
//         We deliver a transformative education experience that goes beyond classrooms.
//       </p>
//     </div>

//     {/* Grid */}
//     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//       {highlights.map((h) => (
//         <div
//           key={h.title}
//           className="group bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
//         >
          
//           {/* Icon */}
//           <div
//             className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform"
//             style={{ background: h.color }}
//           >
//             {h.icon}
//           </div>

//           {/* Title */}
//           <h3 className="text-2xl font-semibold text-gray-900 mb-3">
//             {h.title}
//           </h3>

//           {/* Description */}
//           <p className="text-gray-600 leading-relaxed">
//             {h.desc}
//           </p>

//         </div>
//       ))}
//     </div>

//   </div>
// </section>
//     </>
//   )
//   }