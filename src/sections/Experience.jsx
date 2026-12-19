import {FaBriefcase, FaLaptopCode, FaUsers, FaCheckCircle} from "react-icons/fa";

const experiences = [
    {
        Icon:FaLaptopCode,
        Position:"Junior Full Stack Developer",
        Title:"Self-Employed/Freelance",
        Description:"Developing web applications using modern technologies like React,Node.js, Express.js and MongoDB. Focus on building responsive, user-friendly and scalable solutions.",
        Period:"2025-Present",
        Skills:["Full Stack Development","API Integration","Database Management","Problem Solving"]
    },
    {
        Icon:FaBriefcase,
        Position:"Admin & Data Entry Assistant",
        Title:"OGN Group Sdn Bhd / Malaysia",
        Description:"Manage invoice data entry and maintain accurate records.Support administrative and reporting activities to ensure smooth daily operations.",
        Period:"2024-Present",
        Skills:["Data Entry & Management","Invoice & Document Processing","Collaboration","Communication"]
    },
    {
        Icon:FaUsers,
        Position:"Operation & Team Management",
        Title:"Mahar NET ISP Co. Ltd / Myanmar",
        Description:"Organized day-to-day activities and assisted in team management.Set up jobs and tracked teamwork for operational needs.Communicated with fellow team members.Kept records and helped administrative processes.",
        Period:"2021-2024",
        Skills:["Team Coordination & Management","Task Scheduling & Tracking","Team Communication","Record Keeping & Administrative Support"]
    }
];

export const Experience = () => {
    return ( 
    <section id="experience" className="py-20 relative overflow-hidden">
        <div className="z-10 relative items-center mx-auto px-6 container">
            <div className="mx-auto my-2 flex w-full max-w-md items-center gap-1">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-teal-500" />
                <h5 className="border-1 rounded-full px-2 border-primary text-primary hover:font-bold mx-auto shadow-[0_0_3px_1px_#14b8a6,0_0_7px_6px_rgba(20,184,166,0.4)]">Professional Journey</h5>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-teal-500" />
            </div>
            <h2 className="font-bold text-3xl text-center">My <span className="text-primary">Experience</span></h2>
            <p className="text-center text-muted-foreground">A journey of continuous learning, buliding projects, and growing as a developer.</p>
            <div>
                {experiences.map((exp,Idx) =>(
                    <div key={Idx} className="grid min-sm:grid-cols-[1fr_4fr]">
                        
                        {/* Left Side */}
                        <div className="relative max-sm:hidden flex flex-col gap-15 justify-center">
                            
                            <div className="relative flex items-center">
                                {/* Thin vertical line */}
                                <div className={`${Idx == 2?"w-[2px] absolute left-2 h-0 bg-gradient-to-b from-transparent to-teal-500":"w-[2px] absolute left-2 h-15 bg-gradient-to-b from-transparent mt-11 to-teal-500"}`}/>
                                 {/* Glowing Circular Node */}
                                <div className="relative z-10 w-4 h-4 rounded-full bg-[#38f8e4] border-2 border-[#a8fff5] shadow-[0_0_15px_rgba(56,248,228,0.85)] shrink-0" />
                                {/* Horizontal Line */}
                                <span className="h-px w-[1px] flex-1 bg-gradient-to-l from-transparent to-teal-500" />
                                
                                <div
                                className="px-2 py-1 my-7 w-[70%] mx-auto rounded-full bg-gradient-to-r from-[#26f3de] to-[#0e7a7d] border border-[#5efce8]/40 shadow-[0_0_18px_rgba(38,243,222,0.2)] font-semibold tracking-wide text-md"> 
                                <h6 className="text-center text-[10px]">{exp.Period}</h6>
                                </div>
                                {/* Thin vertical line */}
                                <div className={ `${Idx == 0?"w-[2px] absolute left-2 h-0 bg-gradient-to-t from-transparent to-teal-500" : "w-[2px] absolute left-2 mt-1 h-15 mb-11 bg-gradient-to-t from-transparent to-teal-500" }`}/>  
                            </div>
                        </div>
                        {/* Mobile Left Side */}
                        <div className="min-sm:hidden">
                            <div className=""> 
                                <h6 className={`${Idx !== 2?"text-primary border-foreground":"border-primary text-muted-foreground"} border-[1.2px] rounded-full w-27 mt-3 text-center glass text-sm`}>
                                    {exp.Period}
                                </h6>
                            </div>
                        </div>
                        {/* Right Side */}
                        <div className="glass my-1 rounded-lg grid sm:grid-cols-[1fr_4fr_2fr] max-sm:grid max-sm:grid-cols-[3fr_1fr]">
                            {/* Icon Side */}
                            <div className="max-sm:hidden">
                                <exp.Icon size={59} className="bg-primary/10 rounded-xl mx-auto py-2 mt-3 text-[#38f8e4] hover:shadow-[0_0_15px_rgba(56,248,228,0.85)] shrink-0"/>
                                
                            </div>
                            {/* Main Side */}
                            <div className="">
                                
                                    <h3 className="font-bold text-[12px]">{exp.Position}</h3>
                                    <span className="text-[10px] text-muted-foreground">{exp.Title}</span>
                                
                                <p className="text-[10px] text-foreground/80 justify-center items-center">{exp.Description}</p>
                            </div>
                            {/* Skill Side */}
                            <div className="">
                                <div className="border-s-2 border-primary/20 mt-1 items-center py-1 px-1">
                                    {
                                        exp.Skills.map((skill,SkIdx) =>(
                                            <div key={SkIdx} className="flex items-center gap-1">
                                                <FaCheckCircle className="text-primary" size={10}/>
                                                <h6 className="text-[10px] text-foreground/80">{skill}</h6>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
)}