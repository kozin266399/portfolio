import {Button} from "@/components/Button"
import {AnimatedBorderButton} from "@/components/AnimatedBorderButton";
import {Download , ChevronDown} from "lucide-react";
import {FaGithub,  FaWhatsapp} from "react-icons/fa";
import {FiMail} from "react-icons/fi";
import { useState, useEffect } from "react";

const skills = [
    "HTML5",
  "Bootstrap",
  "JavaScript",
  "Express Js",
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "AWS",
  "Vercel",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "Postman"
];

export const Hero = () => {
    const [isHovered, setHovered] = useState(false);
    return (
    <section className="relative overflow-hidden">
        {/* Big */}
        <div className="absolute inset-0">
            <img src="/hero-bg.jpg" alt="Hero image" className="w-full h-full object-cover opacity-40"/>
            <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background"/>
        </div>
        {/* Green Dot */}
        <div className="absloute inset-0 overflow-hidden pointer-events-none">
            {[...Array(50)].map((_, i) => (
                <div 
                    className="absolute w-1.5 h-1.5 rounded-full opacity-60"
                    style={{
                        backgroundColor: "#20B2A6",
                        left: `${Math.random()*100}%`,
                        top: `${Math.random()*100}%`,
                        animation: `slow-drift ${15 + Math.random()*20}s ease-in-out infinite`,
                        animationDelay: `${Math.random()*5}s`,
                    }}
                />
            ))}
        </div>
        
        {/* Content */}
        <div className="container px-6 items-center my-25 mx-auto">
            
            <div className="grid lg:grid-cols-2">
                {/* Left Side */}
                <div className="max-w-md mx-auto">
                    {/* Profile Image */}
                    {/* <div className="flex py-2 max-w-md mx-auto"> */}
                    {/* <div
                        className="absolute inset-0 
                    rounded-3xl bg-gradient-to-br 
                    from-primary/30 via-transparent 
                    to-primary/10 blur-2xl animate-pulse"
                    /> */}
                    <div className="relative glass rounded-full glow-border overflow-hidden">
                        <img src="/profile.jfif" alt="Zin Ko Oo"
                        className="w-full aspect-[4.5/5] object-cover rounded-full"
                        />
                        
                    </div>
                    
                    {/* </div> */}
                </div>
                {/* Ride Side */}
                <div className="space-y-7">
                    <div className="animate-fade-in">
                        <span className="inline-flex hover:text-foreground items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary mt-5">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse hover:bg-foreground" />
                            Junior Full Stack Developer
                        </span>
                    
                    </div>
                    <div className="animate-fade-in px-3 animation-delay-200 mx-auto items-center">
                        <span className="text-muted-foreground">I'm</span>
                        <h4 className="text-md my-2">Zin Ko Oo</h4>
                        <p className="text-md text-muted-foreground justify-center">
                            Full Stack / Backend Developer. Passionate Node.js Developer with strong experience in developing scalable and RESTful web applications with Express.js and MongoDB. Experienced with implementing secure OAuth authentication (Passport.js), user session management and effective database architectures. Enjoy coding, coding well, and optimizing backend performance to create smooth user experiences.
                        </p>
                        <div className="my-7 items-center">
                            
                            {/* Floating Bade */}
                            <div className="absloute glass w-50 px-2 py-3 rounded-xl ms-auto animate-float">
                                <div className="flex items-center mx-auto text-center">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                    <span className="tex-sm ms-2 font-md">
                                        Available For Work
                                    </span>
                                </div>

                            </div>
                        </div>
                        {/* Social Link */}
                        <div className="grid min-[550px]:grid-cols-2 items-center gap-5 mt-5">
                            <div className="flex gap-11 mx-auto">
                                {[
                                    { icon: FaGithub , href: "https://github.com/kozin266399",hover:"#ffffff",label:"GitHub"},
                                    {icon: FiMail, href: "mailto:zinkooo.master5@gmail.com",hover:"#EA4335",label: "Gmail"},
                                    { icon: FaWhatsapp, href: "https://wa.me/174810079",hover:"#25D366",label:"WhatsApp"}
                                ].map((social, idx) => (
                                <a key={idx}
                                href={social.href} 
                                target="_blank" rel="noreferrer" 
                                className="transition-all duration-300 hover:bg-primary/30 rounded-md hover:text-primary-500">
                                    <social.icon size={50} 
                                    style={{
                                        color:social.hover
                                    }}/>
                                </a>
                                ))}
                            </div>
                            <div className="glass mx-auto rounded-full">
                                <a href="/Zin Ko Oo Resuming.pdf">
                                    <AnimatedBorderButton>
                                    <Download className="w-5 h-5"/> Download Resume
                                    </AnimatedBorderButton>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Next Section Link */}
            <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 
            animate-fade-in animation-delay-800"
            >
                <a
                href="#about"
                className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
                >
                <span className="text-xs uppercase tracking-wider">Scroll</span>
                <ChevronDown className="w-6 h-6 animate-bounce" />
                </a>
            </div>
        </div>
        
        
    </section>
    );
}