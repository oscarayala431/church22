import Image from "next/image"
import { ButtonContact } from "../ui/buttons/ButtonContact"
import { ButtonMass } from "../ui/buttons/ButtonMass"

export const HeroSection = () => {
  return (
    <div className="relative h-[750px] mt-[-158.95px] z-1 flex items-center">
        <Image className="z-1" src={"https://res.cloudinary.com/dcisea9no/image/upload/v1770054816/heroChurch_cxfxe0.webp"} fill={true} objectFit="cover" objectPosition="right" alt="heroChurch"/>
        
        <div className="relative z-2 w-full max-w-300 mx-auto p-[1.2rem] flex flex-col gap-12">
            <h1 className="text-white max-w-[400px] text-6xl">Concepción de Maria.</h1>
            <p className="text-white max-w-[500px]">Una comunidad de creyentes que busca una transformación radical en el corazón de soyapango.</p>

            <div className="flex flex-col gap-6 md:flex-row">
            <ButtonContact />
            <ButtonMass />
            </div>
        </div>
    </div>
  )
}
