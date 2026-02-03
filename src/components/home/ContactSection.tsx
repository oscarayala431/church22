
import { IoCallOutline, IoLocationSharp, IoLogoFacebook, IoLogoYoutube, IoMailOutline } from 'react-icons/io5'

interface LinksContact {
    title: string;
    link: string;
    icon: React.ReactNode;
}

const LinksContactSection: LinksContact[] = [
    {
        title: "Correo",
        link: "mailto:info@parroquia22abril.com",
        icon: <IoMailOutline size={65}/>
    },
    {
        title: "Telefono",
        link: "tel:+50322736000",
        icon: <IoCallOutline size={65}/>
    },
    {
        title: "Mapa",
        link: "https://maps.app.goo.gl/uWhuLG6Xsy5m1Lde6",
        icon: <IoLocationSharp size={65}/>
    },
    {
        title: "Facebook",
        link: "https://www.facebook.com/PICM22deabril",
        icon: <IoLogoFacebook size={65}/>
    },
    {
        title: "YouTube",
        link: "https://www.youtube.com/@inmaculadaconcepcionsede2289/videos",
        icon: <IoLogoYoutube size={65}/>
    }
];

export const ContactSection = () => {
  return (
    <div className="bg-[#18181b]" id="sec-contact">
        <div className="w-full max-w-300 mx-auto pb-[8rem] px-[1.2rem]">
            <div className="text-white text-center mb-[4rem]">
                <h2 className="mb-5">Contacta con nosotros</h2>
                <p>Comuniquese con nosotros a traves de cualquiera de estos canales</p>
            </div>

            <div className="flex gap-5 justify-center flex-wrap">
                {
                    LinksContactSection.map( (item, i) => (
                        <div key={`${item.title}-${i}`} className="group flex justify-center max-w-max relative">
                            <span className="group-hover:opacity-100 transition-opacity bg-white p-1 text-sm text-black absolute left-1/2 
                            -translate-x-1/2 -translate-y-[3rem] opacity-0 m-4 mx-auto after:absolute after:content-[''] after:block after:h-[10px] after:w-[10px]
                            after:border-b-[10px] after:border-l-[10px] after:border-r-[10px] after:border-t-[10px] after:right-[calc(50%-10px)] after:border-l-transparent
                            after:border-r-transparent after:border-b-transparent after:text-white">{item.title}</span>
                            <a href={item.link} className="text-white transform duration-300 hover:rotate-12 transition-transform">
                                {item.icon}
                            </a>
                        </div>
                    ))
                }
            </div>
        </div>
    </div>
  )
}