import Link from "next/link";

export default function CTAbanner() {
  return(
    <>
    <section className="bg-gradient-to-r from-yellow-400 to-amber-500 py-16">
  <div className="container mx-auto px-6">
    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
      
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-black">
          Ready to Begin Your Engineering Journey?
        </h2>
        <p className="text-black/80 mt-3 text-lg">
          Join thousands of successful engineers who started their career at JIET Jind.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/admissions"
          className="bg-black text-white font-semibold px-8 py-4 rounded-xl hover:bg-gray-900 transition"
        >
          Apply Now
        </Link>

        <Link
          href="/contact"
          className="border-2 border-black font-semibold px-8 py-4 rounded-xl hover:bg-black/10 transition"
        >
          Talk to Us
        </Link>
      </div>

    </div>
  </div>
</section>
    
    </>
  )

}