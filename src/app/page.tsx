import { MassIntentionForm, ButtonContact, ButtonMass } from "@/components";
import Image from "next/image";
import { IoLocationSharp, IoMailOutline, IoCallOutline, IoLogoFacebook, IoLogoYoutube } from "react-icons/io5";
import { IoIosBookmarks, IoMdPeople } from "react-icons/io";

export default function Home() {
  return (
    <div>
      {/* SECCION HERO */}
      <div className="relative h-[750px] mt-[-158.95px] z-1 flex items-center">
        <Image className="z-1" src={"/heroChurch.webp"} fill={true} objectFit="cover" objectPosition="right" alt="heroChurch"/>
        
        <div className="relative z-2 w-full max-w-300 mx-auto p-[1.2rem] flex flex-col gap-12">
          <h1 className="text-white max-w-[400px] text-6xl">Concepción de Maria.</h1>
          <p className="text-white max-w-[500px]">Una comunidad de creyentes que busca una transformación radical en el corazón de soyapango.</p>

          <div className="flex flex-col gap-6 md:flex-row">
            <ButtonContact />
            <ButtonMass />
          </div>
        </div>
      </div>

      {/* SECCION HORARIOS */}
      <div className="w-full flex flex-col gap-[4rem] lg:gap-[6rem] max-w-300 mx-auto px-[1.2rem] py-[10rem] lg:flex-row lg:py-[14rem]">
        <div className="lg:w-[45%] flex flex-col justify-center">
          <h2 className="mb-8">Horarios <span>parroquia</span></h2>
          <p className="mb-8">Nos reunimos semanalmente para desconectarnos del ruido y reconectarnos con nuestro propósito. Adoración de alta energía, enseñanza práctica y comunidad real.</p>

          <div className="flex gap-3">
            <IoLocationSharp color="#FF0000" size={35}/>
            <div>
              <p className="mb-1 font-bold">PARROQUIA</p>
              <p className="mb-5">Col. 22 de abril, Calle Dr. Principal Herrera</p>
              <a className="underline underline-offset-8 text-[#000000] hover:text-[#009BDB] transition-all duration-200 ease-in font-bold" href="https://maps.app.goo.gl/uWhuLG6Xsy5m1Lde6" target="_blank">Como llegar</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[2rem] lg:w-[55%]">

          <div className="py-[2rem] border-b-4 w-full sm:flex sm:items-center sm:gap-[2rem] sm:justify-between sm:max-w-[740px] sm:mx-auto group lg:hover:border-b-[#009bdb] transition-all duration-300 ease-in-out">
            <div>
              <p className="text-[4em]! font-bold sm:text-[4em]! flex lg:group-hover:text-[#009bdb] transition-all duration-300 ease-in-out">05:00 <span className="text-[1.2rem] text-[#6b7280]">PM</span></p>
              <p className="info-circle text-[#6b7280] font-bold text-2xl">Martes - Sabado</p>
            </div>

            <div className="max-w-max mt-[2rem] bg-[#009bdb] rounded-full px-4 py-2 text-center sm:mt-0">
              <p className="text-[16px]! text-white font-bold">Misa Vespertina</p>
            </div>
          </div>

          <div className="py-[2rem] border-b-4 w-full sm:flex sm:items-center sm:gap-[2rem] sm:justify-between sm:max-w-[740px] sm:mx-auto group lg:hover:border-b-[#009bdb] transition-all duration-300 ease-in-out">
            <div>
              <p className="text-[4em]! font-bold sm:text-[4em]! flex lg:group-hover:text-[#009bdb] transition-all duration-300 ease-in-out">06:00 <span className="text-[1.2rem] text-[#6b7280]">AM</span></p>
              <p className="text-[4em]! font-bold sm:text-[4em]! flex lg:group-hover:text-[#009bdb] transition-all duration-300 ease-in-out">04:00 <span className="text-[1.2rem] text-[#6b7280]">PM</span></p>
              <p className="info-circle text-[#6b7280] font-bold text-2xl">Domingo</p>
            </div>

            <div className="max-w-max mt-[2rem] bg-[#009bdb] rounded-full px-4 py-2 text-center sm:mt-0">
              <p className="text-[16px]! font-bold text-white">Misa Matutina - Vespertina</p>
            </div>
          </div>

          <div className="py-[2rem] border-b-4 w-full sm:flex sm:items-center sm:gap-[2rem] sm:justify-between sm:max-w-[740px] sm:mx-auto group lg:hover:border-b-[#009bdb] transition-all duration-300 ease-in-out">
            <div>
              <p className="text-[4em]! font-bold sm:text-[4em]! flex lg:group-hover:text-[#009bdb] transition-all duration-300 ease-in-out">04:00 <span className="text-[1.2rem] text-[#6b7280]">PM</span></p>
              <p className="info-circle text-[#6b7280] font-bold text-2xl">1er Viernes de cada mes</p>
            </div>

            <div className="max-w-max mt-[2rem] bg-[#009bdb] rounded-full px-4 py-2 text-center sm:mt-0">
              <p className="text-[16px]! font-bold text-white">Confesiones</p>
            </div>
          </div>

        </div>
      </div>

      {/* MINISTERIOS ACTIVOS */}
      <div className="w-full flex flex-col items-center gap-[4rem] bg-black px-[1.2rem] py-[10rem] lg:py-[14rem]">
        <div className="w-full max-w-300">
          <h2 className="text-white">Ministerios <span>activos</span></h2>
          <p className="text-white">Encuentra tu lugar, usa tus dones y cambia el mundo.</p>
        </div>

        <div className="w-full max-w-300 mx-auto cards grid gap-5 grid-flow-row-dense lg:grid-cols-3 lg:grid-rows-3">

          <div className="flex items-end relative overflow-hidden group p-[1.5rem] before:absolute before:left-0 before:right-0 before:top-0 before:bottom-0 before:z-3 before:bg-black before:opacity-40 h-[400px] lg:col-span-2">
            <Image className="group-hover:scale-[1.1] transition-all duration-300 ease-in-out" src={"/hermandad_cristo_rey.webp"} fill={true} objectFit="cover" alt="hermandad"/>
            <div className="relative z-4 text-white w-full flex gap-5 items-center justify-between">
              <div>
                <h3 className="text-[26px]!">Hermandad</h3>
                <p className="font-bold">Unete al: <a href="tel:22166509">22736000</a></p>
              </div>
        
              <span className="font-bold flex items-center justify-center rounded-full text-black bg-white w-[40px] h-[40px]">1</span>
            </div>
          </div>

          <div className="flex items-end relative overflow-hidden group p-[1.5rem] before:absolute before:left-0 before:right-0 before:top-0 before:bottom-0 before:z-3 before:bg-black before:opacity-40 h-[400px]">
            <Image className="group-hover:scale-[1.1] transition-all duration-300 ease-in-out" src={"/pastoral_eucaristia.webp"} fill={true} objectFit="cover" alt="hermandad"/>
            <div className="relative z-4 text-white w-full flex gap-2 items-center justify-between">
              <div>
                <h3 className="text-[26px]!">Eucaristia</h3>
                <p className="font-bold">Unete al: <a href="tel:22166509">22736000</a></p>
              </div>

              <span className="font-bold flex items-center justify-center rounded-full text-black bg-white w-[40px] h-[40px]">2</span>
            </div>
          </div>

          <div className="flex items-end relative overflow-hidden group p-[1.5rem] before:absolute before:left-0 before:right-0 before:top-0 before:bottom-0 before:z-3 before:bg-black before:opacity-40 h-[400px]">
            <Image className="group-hover:scale-[1.1] transition-all duration-300 ease-in-out" src={"/acolitos.webp"} fill={true} objectFit="cover" alt="hermandad"/>
            <div className="relative z-4 text-white w-full flex gap-5 items-center justify-between">
              <div>
                <h3 className="text-[26px]!">Acolitos</h3>
                <p className="font-bold">Unete al: <a href="tel:22166509">22736000</a></p>
              </div>

              <span className="font-bold flex items-center justify-center rounded-full text-black bg-white w-[40px] h-[40px]">3</span>
            </div>
          </div>

          <div className="flex items-end relative overflow-hidden group p-[1.5rem] before:absolute before:left-0 before:right-0 before:top-0 before:bottom-0 before:z-3 before:bg-black before:opacity-40 h-[400px] lg:col-span-2">
            <Image className="group-hover:scale-[1.1] transition-all duration-300 ease-in-out" src={"/liturgia.webp"} fill={true} objectFit="cover" alt="hermandad"/>
            <div className="relative z-4 text-white w-full flex gap-2 items-center justify-between">
              <div>
                <h3 className="text-[26px]!">Liturgia</h3>
                <p className="font-bold">Unete al: <a href="tel:22166509">22736000</a></p>
              </div>

              <span className="font-bold flex items-center justify-center rounded-full text-black bg-white w-[40px] h-[40px]">4</span>
            </div>
          </div>

          <div className="flex items-end relative overflow-hidden group p-[1.5rem] before:absolute before:left-0 before:right-0 before:top-0 before:bottom-0 before:z-3 before:bg-black before:opacity-40 h-[400px] lg:col-span-2">
            <Image className="group-hover:scale-[1.1] transition-all duration-300 ease-in-out" src={"/catequesis.webp"} fill={true} objectFit="cover" alt="hermandad"/>
            <div className="relative z-4 text-white w-full flex gap-5 items-center justify-between">
              <div>
                <h3 className="text-[26px]!">Catequesis</h3>
                <p className="font-bold">Unete al: <a href="tel:22166509">22736000</a></p>
              </div>

              <span className="font-bold flex items-center justify-center rounded-full text-black bg-white w-[40px] h-[40px]">5</span>
            </div>
          </div>

          <div className="flex items-end relative overflow-hidden group p-[1.5rem] before:absolute before:left-0 before:right-0 before:top-0 before:bottom-0 before:z-3 before:bg-black before:opacity-40 h-[400px]">
            <Image className="group-hover:scale-[1.1] transition-all duration-300 ease-in-out" src={"/comunicaciones.webp"} fill={true} objectFit="cover" alt="hermandad"/>
            <div className="relative z-4 text-white w-full flex gap-2 items-center justify-between">
              <div>
                <h3 className="text-[26px]!">Comunicaciones</h3>
                <p className="font-bold">Unete al: <a href="tel:22166509">22736000</a></p>
              </div>

              <span className="font-bold flex items-center justify-center rounded-full text-black bg-white w-[40px] h-[40px]">6</span>
            </div>
          </div>
        </div>
      </div>

      {/* FORMULARIO INTENCIONES MISA */}
      <div id="sec-form-mass" className="bg-[#18181b] px-[1.2rem] py-[10rem] lg:py-[14rem] flex flex-col lg:flex-row gap-5">
        <div className="max-w-300 mx-auto w-full lg:flex lg:gap-[6rem]">
          <div className="text-white lg:flex-1 lg:w-1/2">
            <h2><span>Intenciones</span> de misa</h2>
            <p className="mb-16">Ofrecer una intencion de misa por sus seres queridos, por la salud y recuperacion o para propositos especiales.</p>

            <div className="flex gap-3">
              <IoIosBookmarks size={35}/>
              <div className="w-full">
                <p className="mb-1 font-bold">Oraciones significativas</p>
                <p className="mb-5">Une tus intenciones personales con la adoracion de la comunidad.</p>
              </div>
            </div>

            <div className="flex gap-3">
              <IoMdPeople size={35}/>
              <div className="w-full">
                <p className="mb-1 font-bold">Comunidad en oracion</p>
                <p className="mb-5">Unase a nuestra comunidad en oracion.</p>
              </div>
            </div>
          </div>

          <div className="lg:flex-1 lg:w-1/2">
            <MassIntentionForm />
          </div>
        </div>
      </div>

      {/* INFORMACION DE CONTACTO */}
      <div className="bg-[#18181b]" id="sec-contact">
        <div className="w-full max-w-300 mx-auto pb-[8rem] px-[1.2rem]">
          <div className="text-white text-center mb-[4rem]">
            <h2 className="mb-5">Contacta con nosotros</h2>
            <p>Comuniquese con nosotros a traves de cualquiera de estos canales</p>
          </div>

          <div className="flex gap-5 justify-center flex-wrap">
            <div className="group flex justify-center max-w-max relative">
              <span className="group-hover:opacity-100 transition-opacity bg-white p-1 text-sm text-black absolute left-1/2 
              -translate-x-1/2 -translate-y-[3rem] opacity-0 m-4 mx-auto after:absolute after:content-[''] after:block after:h-[10px] after:w-[10px]
              after:border-b-[10px] after:border-l-[10px] after:border-r-[10px] after:border-t-[10px] after:right-[calc(50%-10px)] after:border-l-transparent
              after:border-r-transparent after:border-b-transparent after:text-white">Correo</span>
              <a href="mailto:info@parroquia22abril.com" className="text-white transform duration-300 hover:rotate-12 transition-transform">
                <IoMailOutline size={65}/>
              </a>
            </div>

            <div className="group flex justify-center max-w-max relative">
              <span className="group-hover:opacity-100 transition-opacity bg-white p-1 text-sm text-black absolute left-1/2 
              -translate-x-1/2 -translate-y-[3.5rem] opacity-0 m-4 mx-auto after:absolute after:content-[''] after:block after:h-[10px] after:w-[10px] 
              after:border-b-[10px] after:border-l-[10px] after:border-r-[10px] after:border-t-[10px] after:right-[calc(50%-10px)] after:border-l-transparent
              after:border-r-transparent after:border-b-transparent after:text-white">Telefono</span>
              <a href="tel:+50322736000">
                <IoCallOutline className="text-white transform duration-300 hover:rotate-12 transition-transform" size={65}/>
              </a>
            </div>

            <div className="group flex justify-center max-w-max relative">
              <span className="group-hover:opacity-100 transition-opacity bg-white p-1 text-sm text-black absolute left-1/2 
              -translate-x-1/2 -translate-y-[3.2rem] opacity-0 m-4 mx-auto after:absolute after:content-[''] after:block after:h-[10px] after:w-[10px] 
              after:border-b-[10px] after:border-l-[10px] after:border-r-[10px] after:border-t-[10px] after:right-[calc(50%-10px)] after:border-l-transparent
              after:border-r-transparent after:border-b-transparent after:text-white">Mapa</span>
              <a href="https://maps.app.goo.gl/uWhuLG6Xsy5m1Lde6">
                <IoLocationSharp className="text-white transform duration-300 hover:rotate-12 transition-transform" size={65}/>
              </a>
            </div>

            <div className="group flex justify-center max-w-max relative">
              <span className="group-hover:opacity-100 transition-opacity bg-white p-1 text-sm text-black absolute left-1/2 
              -translate-x-1/2 -translate-y-[3.2rem] opacity-0 m-4 mx-auto after:absolute after:content-[''] after:block after:h-[10px] after:w-[10px] 
              after:border-b-[10px] after:border-l-[10px] after:border-r-[10px] after:border-t-[10px] after:right-[calc(50%-10px)] after:border-l-transparent
              after:border-r-transparent after:border-b-transparent after:text-white">Facebook</span>
              <a href="https://www.facebook.com/PICM22deabril">
                <IoLogoFacebook className="text-white transform duration-300 hover:rotate-12 transition-transform" size={65}/>
              </a>
            </div>

            <div className="group flex justify-center max-w-max relative">
              <span className="group-hover:opacity-100 transition-opacity bg-white p-1 text-sm text-black absolute left-1/2 
              -translate-x-1/2 -translate-y-[3.2rem] opacity-0 m-4 mx-auto after:absolute after:content-[''] after:block after:h-[10px] after:w-[10px] 
              after:border-b-[10px] after:border-l-[10px] after:border-r-[10px] after:border-t-[10px] after:right-[calc(50%-10px)] after:border-l-transparent
              after:border-r-transparent after:border-b-transparent after:text-white">YouTube</span>
              <a href="https://www.youtube.com/@inmaculadaconcepcionsede2289/videos">
                <IoLogoYoutube className="text-white transform duration-300 hover:rotate-12 transition-transform" size={65}/>
              </a>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
