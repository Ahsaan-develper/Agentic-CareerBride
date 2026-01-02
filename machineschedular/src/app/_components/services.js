export default function Services() {
    const PRIMARY_COLOR = "#1B3C53"; // Dark Blue
    const SECONDARY_COLOR = "#D2C1B6"; // Beige
    const HOVER_BG_COLOR = "#234C6A"; // Slightly lighter Dark Blue for hover

    const serviceCards = [
        { 
            // Upload Icon SVG
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>, 
            title: "CV Parsing & Analysis", 
            description: "Upload your resume (PDF) and our AI instantly extracts skills, experience, and educational background for precise matching." 
        },
        { 
            // Zap Icon SVG (Lightning)
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>, 
            title: "Instant Job Matching", 
            description: "Benefit from real-time matching of your profile to live job listings, prioritizing relevance and career growth potential." 
        },
        { 
            // Globe Icon SVG
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>, 
            title: "Global Opportunity Finder", 
            description: "Access a curated database of jobs across continents, supporting remote, hybrid, and relocation opportunities." 
        },
        { 
            // Check Icon SVG
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>, 
            title: "Guaranteed Feedback", 
            description: "Get personalized advice, common interview questions, and feedback tailored to the specific roles you apply for." 
        },
    ];

    return (
        <div id="services" className="py-20 bg-gray-50 hover:bg-gray-300">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h1 className={`text-4xl md:text-5xl font-extrabold move_text ml-100 text-[${PRIMARY_COLOR}] mb-4`}>
                    Our Core Services
                </h1>
                <p className="text-gray-600 text-xl mb-12">
                    Intelligent matching designed to streamline your path to success.
                </p>

                {/* Service Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {serviceCards.map((card, index) => (
                        <div 
                            key={index} 
                           
                            className={`group bg-white p-8 rounded-2xl shadow-xl border-t-4 border-t-[${PRIMARY_COLOR}] 
                                hover:-translate-y-3 hover:bg-[${HOVER_BG_COLOR}] transition-transform duration-300 text-left 
                                hover:border-t-white`} 
                        >
                            <div className={`p-3 inline-block rounded-full bg-[${SECONDARY_COLOR}] mb-4`}>
                              
                                <span className={`text-[${PRIMARY_COLOR}] group-hover:text-white block transition-colors duration-300`}>
                                    {card.icon}
                                </span>
                            </div>
                            
                          
                            <h3 className={`text-xl font-bold text-[${PRIMARY_COLOR}] mb-3 group-hover:text-white transition-colors duration-300`}>
                                {card.title}
                            </h3>
                            
                           
                            <p className="text-gray-600 text-md group-hover:text-white transition-colors duration-300">
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}