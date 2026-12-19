import {FiMail, FiPhone} from "react-icons/fi";
import {FaLocationArrow} from "react-icons/fa";
import {LocationEdit ,ArrowRightCircle, Mail,Phone} from "lucide-react";

const contact_info = [
    {
        icon : Mail,
        label: "Email",
        value: "zinkooo.master5@gmail.com",
        href:"mailto:zinko.master5@gmail.com"
    },
    {
        icon : Phone,
        label: "Phone",
        value: "+60174810079",
        href:"mailto:zinko.master5@gmail.com"
    },
    {
        icon : FaLocationArrow,
        label: "Phone",
        value: "+60174810079",
        href:"mailto:zinko.master5@gmail.com"
    },
]

export const Contact = () => {
    return (
    <section id="contact" className="py-11 overflow-hidden relative">
        <div className="container mx-auto relative overflow-x-hidden px-6 z-10">
            {/* Header Section */}
            <div className="mx-auto my-1 flex w-full max-w-md items-center gap-1">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-teal-500" />
                <h5 className="border-1 rounded-full px-2 border-primary text-primary hover:font-bold mx-auto shadow-[0_0_3px_1px_#14b8a6,0_0_7px_6px_rgba(20,184,166,0.4)]">Get in Touch</h5>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-teal-500" />
            </div>
            <h1 className="text-2xl font-bold mx-auto justify-center text-center">Contact <span className="text-primary text-2xl">Me</span></h1>
            <p className="text-muted-foreground w-90 justify-center text-center mx-auto mb-3">Have a project in mind or want to work together? Feel free to reach <span className="underline decoration-cyan-500 decoration-2 underline-offset-4">out. I'd love</span> to hear from you!</p>
            <div className="grid lg:grid-cols-2">

                {/* Contact Form */}
                <div className="mx-auto">
                    <div className="glass p-8 rounded-3xl border border-primary/30 animate-fade-in animation-delay-300">
                        <form action="" className="space-y-2"></form>
                    </div>
                </div>
                {/* contact Info */}
                <div className="mx-auto glass">
                    {
                        contact_info.map((Contact,Idx)=>(
                            <div className="">
                                <div className="flex mx-auto my-2">
                                    <Contact.icon/>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    </section>
)}