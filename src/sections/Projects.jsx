import {Code2, Utensils, Briefcase,NotebookPenIcon} from "lucide-react";
import {ImSpoonKnife} from "react-icons/im";
import {MdShoppingCart} from "react-icons/md";
import {FiGithub , FiArrowUpRight, FiArrowRight} from "react-icons/fi";
const projects = [
    {
        title:"Food API",
        description:"A food ordering application with REST API, including category, restaurant and order features.",
        image:"/food_app_api.png",
        tags:["NodeJs","Postman","Mongo DB"],
        link:"#",
        github:"#",
        icon:ImSpoonKnife
    },
    {
        title:"Note App",
        description:"A simple notes application with Google authentication and CRUD operations.",
        image:"/notes_project_img.png",
        tags:["NodeJs", "Express Js","Mongo DB","Passport"],
        link:"#",
        github:"#",
        icon:NotebookPenIcon
    },
    {
        title:"LiveStock Market",
        description:"A marketplace platform with RBAC, real-time listing and direct contact.",
        image:"livestock_market_one.png",
        tags:["NodeJs","Express Js","Mongo Db","React","Tailwind Css"],
        link:"#",
        github:"#",
        icon:MdShoppingCart
    }

];
export const Projects = () => {
    return ( 
    <section id="projects" className="py-20 relative overflow-hidden">
        <div className="z-10 container mx-auto px-6 relative">
            <div className="flex gap-2 border-1 w-35 rounded-full px-2 border-primary text-primary hover:font-bold mx-auto shadow-[0_0_3px_1px_#14b8a6,0_0_20px_6px_rgba(20,184,166,0.4)]">
                <Code2 className="my-auto"/><h5>My Projects</h5>
            </div>
        
            <h1 className="text-center my-2 text-2xl font-bold">Featured <span className="text-primary">Projects</span></h1>
            <p className="text-center px-3 text-muted-foreground">
                Here are some of my recent projects. Each project helped me improve my development skills and learn new technologies.
            </p>
            <div className="mx-auto my-4 flex w-full max-w-md items-center gap-3">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-teal-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-teal-500 shadow-[0_0_10px_2px_#14b8a6,0_0_20px_6px_rgba(20,184,166,0.4)]" />
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-teal-500" />
            </div>
            <div className="grid lg:grid-cols-3 gap-7 my-3">
                {projects.map((project,idx) =>(
                    <div key={idx}
                        className="group glass rounded-2xl overflow-hidden animate-fade-in lg:row-span-1"
                        style={{ animationDelay: `${(idx + 1) * 100}ms` }}
                    >
                        {/* Image */}
                        <div className="relative overflow-hidden aspect-video border-1 border-primary">
                            <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                            />
                            <div
                            className="absolute inset-0 
                            bg-gradient-to-t from-card via-card/50
                            to-transparent opacity-60"
                            />
                            {/* Overlay Links */}
                            <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <a
                                href={project.link}
                                className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                            >
                                <FiArrowUpRight className="w-5 h-5" />
                            </a>
                            <a
                                href={project.github}
                                className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                            >
                                <FiGithub className="w-5 h-5" />
                            </a>
                            </div>
                        </div>
                        {/* Content */}
                        <div className="p-6 space-y-4">
                            <div className="items-start justify-between">
                                <div className="flex gap-3">
                                    <project.icon className="text-primary text-xl"/>
                                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>
                                </div>
                                <div className="my-1 justify-content-center text-muted-foreground text-lg">
                                    <p>{project.description}</p>
                                </div>
                                <div className="flex">
                                    {project.tags.map((tag, tagIdx) =>(
                                        <div key= {tagIdx} className="">
                                            <h6 className="glass m-1 px-1 rounded-lg text-muted-foreground hover:text-foreground">{tag}</h6>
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
);
}