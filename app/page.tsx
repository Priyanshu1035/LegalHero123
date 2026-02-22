export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#F3F4F8] overflow-hidden">
      
      {/* Background Bars LEFT */}
      <div className="absolute top-28 left-[-100px] w-[280px] h-14 bg-[#E6E9F3] rounded-full"></div>
      <div className="absolute top-48 left-[-40px] w-[220px] h-14 bg-[#E6E9F3] rounded-full"></div>
      <div className="absolute top-68 left-[-100px] w-[280px] h-14 bg-[#E6E9F3] rounded-full"></div>

      {/* Background Bars RIGHT */}
      <div className="absolute top-36 right-[-100px] w-[280px] h-14 bg-[#E6E9F3] rounded-full"></div>
      <div className="absolute top-56 right-[-40px] w-[220px] h-14 bg-[#E6E9F3] rounded-full"></div>
      <div className="absolute top-76 right-[-100px] w-[280px] h-14 bg-[#E6E9F3] rounded-full"></div>

      <div className="max-w-[1200px] mx-auto px-10 pt-24 relative z-10">
        
        <div className="grid grid-cols-2 gap-8 items-start">

          {/* LEFT TEXT */}
          <div>
            <h1 className="text-[56px] leading-[1.1] font-medium text-[#8C90B2] tracking-tight">
              A single platform to
              <br />
              <span className="text-[#5F648F] font-semibold">
                manage
              </span>{" "}
              every part of
              <br />
              your{" "}
              <span className="text-[#5F648F] font-semibold">
                legal work
              </span>
            </h1>

            <p className="mt-6 text-[#4A63F6] text-[17px] leading-relaxed max-w-lg">
              Track matters, coordinate schedules, manage clients,
              centralize documents, and handle communication – all in one system.
            </p>
          </div>

          {/* RIGHT VISUAL SECTION */}
          <div className="relative h-[420px]">

            {/* Billing */}
            <div className="absolute right-8 top-0 rotate-[10deg] bg-gradient-to-r from-[#3E57F7] to-[#2F46E5] text-white px-12 py-5 rounded-full shadow-lg text-lg font-medium">
              Billing
            </div>

            {/* Matters */}
            <div className="absolute left-0 top-40 -rotate-[10deg] bg-[#E57A2B] text-white px-12 py-5 rounded-full shadow-lg text-lg font-medium">
              Matters
            </div>

            {/* Tasks */}
            <div className="absolute left-[30%] bottom-16 bg-[#382E55] text-[#F7A54B] px-12 py-5 rounded-full shadow-lg text-lg font-medium">
              Tasks
            </div>

            {/* Documents */}
            <div className="absolute right-0 bottom-6 rotate-[6deg] bg-[#2C2343] text-[#F7A54B] px-12 py-5 rounded-full shadow-lg text-lg font-medium">
              Documents
            </div>

            {/* Notification */}
            <div className="absolute left-[28%] top-28 bg-[#C9CDF2] rounded-full px-7 py-4 w-[320px] shadow-md flex items-center gap-3">
              
              <div className="w-1 h-10 bg-[#E57A2B] rounded-full"></div>

              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-sm font-semibold">
                JD
              </div>

              <div>
                <p className="text-sm font-semibold text-[#2F2F45]">
                  John Doe - Portal
                </p>
                <p className="text-xs text-[#4C4C6D]">
                  Hey! Could you please review a document for me?
                </p>
                <p className="text-[11px] text-[#6A6A8F] mt-1">
                  MAT-233 · 2h ago
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </main>
  );
}