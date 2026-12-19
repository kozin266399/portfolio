import {Code2} from "lucide-react";
import {FaBootstrap,FaReact,FaHtml5,FaNodeJs,FaRocket, FaCheckCircle,FaBriefcase, FaLaptop,FaQuoteLeft,FaArrowRight} from "react-icons/fa";

import {TbTargetArrow} from "react-icons/tb";
import {} from "react-icons/fi"
import {SiMongodb, SiExpress,SiJavascript,SiGit} from "react-icons/si";

export const About = () => {
    
    return (
        <section id="about" className="py-20 relative overflow-hidden">
            <div className="container relative overflow-x-hidden mx-auto px-6 z-10">
                <h2 className="text-primary font-bold px-3 text-center">About Me</h2>
                <div className="grid lg:grid-cols-2 gap-3 items-center">
                    {/* About Section Left Side */}
                    <div className="space-y-3">
                        
                        <h4 className="font-medium px-3 italic">What I Do?</h4>
                        <p className="text-muted-foreground px-3 justify-center">
                            Junior Full-Stack Developer who has experience in Operations, Team
                            Management 3+ years and Administration 2+ years. Familiar with
                            JavaScript, Node, Express, REST API, databases, CRUD, and self-study and
                            personal projects using Git/GitHub. Looking to advance in software
                            development and work on real-world projects.
                        </p>
                    </div>
                    {/* About Section Right Side */}
                    {/* My Focus */}
                    <div class="glass rounded-xl py-3 my-3">
                        <div className="flex px-3 gap-2">
                            <FaRocket className="text-primary"/> <h1>My Focus</h1>
                            
                        </div>
                        
                        {[
                            {focus:"Build scalable and user-friendly web apps"},
                            {focus:"Keep learning new technologies"},
                            {focus:"Grow as a Professional Developer"}
                        ].map((Focus,idx) =>(
                            <div className="flex px-3 my-3 gap-2">
                            <FaCheckCircle className="text-primary mt-1"/>
                            <a key={idx}>{Focus.focus}</a>
                            </div>
                        ))}
                        
                    </div>
                </div>
                {/* Experience */}
                <div className="grid min-[550px]:grid-cols-3 my-2">
                    {[
                        
                        {Icon:FaBriefcase,Year:"2+",Title:"Years Learning"},
                        {Icon:FaLaptop,Year:"3+",Title:"Projects Completed"},
                        {Icon:TbTargetArrow,Year:"100%",Title:"Passion"}
                    ].map((Option,idx) =>(
                        
                            <div key={idx} className={`${idx !==0? "min-[550px]:border-s-3 min-[550px]:border-gray-300" : ""} flex max-[550px]:bg-secondary max-[550px]:my-2 max-[550px]:rounded-xl gap-1`}>
                                <Option.Icon className="text-primary m-3" size={30}/> 
                                <div>
                                    <h1>{Option.Year}</h1>
                                    <p className="text-muted-foreground">{Option.Title}</p>
                                </div>
                            </div>
                        
                    ))}
                </div>
                {/* End Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 overflow-x-hidden">
                    {/* Left Section */}
                    
                    {/* Technical Skill Section */}
                    <div className="mt-4 w-full animate-fade-in animation-delay-600 mb-5">
                        <div className="w-full mx-auto flex items-center justify-center gap-2">
                            {/* <div className="w-3 ms-3 h-3 bg-green-500 rounded-full animate-pulse me-3" /> */}
                            <span className="h-2.5 w-2.5 rounded-full bg-teal-500 shadow-[0_0_10px_2px_#14b8a6,0_0_20px_6px_rgba(20,184,166,0.4)] animate-pulse" />
                                <Code2 size={33} className="text-primary"/>
                            <h1 className="text-foreground/80 font-bold text-xl justify-center text-center"> Technical Skills</h1>
                            
                            <span className="h-2.5 w-2.5 rounded-full bg-teal-500 shadow-[0_0_10px_2px_#14b8a6,0_0_20px_6px_rgba(20,184,166,0.4)] animate-pulse" />
                        </div>
                        <div className="relative overflow-hidden glass rounded-xl text-center items-center justify-center">
                            <div
                            className="absolute left-0 top-0 bottom-0 sm:w-30
                            bg-gradient-to-r from-background to-transparent z-10"
                            />
                            <div
                            className="absolute right-0 top-0 bottom-0 sm:w-30
                            bg-gradient-to-l from-background to-transparent z-10"
                            />
                            {/* animate-marquee */}
                            <div className="flex gap-5 animate-marquee"> 
                                {[
                                    {Icon:FaHtml5 , Label:"HTML5", color:"#00FF00"},
                                    {Icon:FaBootstrap, Label:"BootStrap", color:"#00FFFF"},
                                    {Icon:SiJavascript,Label:"JavaScript", color:"#808000"},
                                    {Icon:FaReact,Label:"React",color:"#00FFFF"},
                                    {Icon:SiExpress,Label:"Express Js",color:"#FFFFFF"},
                                    {Icon:FaNodeJs,Label:"Node.js",color:"#339933"},
                                    {Icon:SiMongodb,Label:"MongoDb",color:"#008000"},
                                    {Icon:SiGit,Label:"Git",color:"#FF0000"},
                                ].map((skill,idx) => (
                                    <a key={idx} className="flex-shrink-0 py-4">
                                        <div className="text-xl font-semibold text-muted-foreground hover:text-foreground/80 transition-colors">
                                            <skill.Icon size={55} className="mx-auto" 
                                            style={{
                                                color: skill.color
                                                }}/> 
                                            <h6 className="text-center">{skill.Label}</h6>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* Right Side */}
                    <div className="px-6 my-3">
                        <div className="glass rounded-xl">
                            <FaQuoteLeft className="text-primary ms-9 mt-3"/>
                            <h5 className=" px-15 text-foreground/90">"Building better solutions one line of code at a time."</h5>
                            <div className="w-32 h-6 border-t-[4px] border-[#1ef3e1] rounded-[100%] mt-1 -rotate-2 [mask-image:linear-gradient(to_right,black_45%,transparent)] ms-auto me-5" 
                            />
                            
                        </div>
                        <div className="glass rounded-xl my-1 px-3 flex gap-1 items-center w-47 justify-center mx-auto border-2 border-primary hover:border-1">
                            <a className="">
                                Let's Work Together
                                
                            </a>
                            <FaArrowRight className="text-primary"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}