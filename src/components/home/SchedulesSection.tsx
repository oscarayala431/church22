import { ListSchedules } from "@/mock-data/schedules.mock"
import { IoLocationSharp } from "react-icons/io5"


export const SchedulesSection = () => {
  return (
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
            {
                ListSchedules.map( (item, i) => (
                    <div key={`${item.title}-${i}`} className="py-[2rem] border-b-4 w-full sm:flex sm:items-center sm:gap-[2rem] sm:justify-between sm:max-w-[740px] sm:mx-auto group lg:hover:border-b-[#009bdb] transition-all duration-300 ease-in-out">
                        <div>
                            {
                                item.hours.map( (h, i) => (
                                    <p key={`hour${i}`} className="text-[4em]! font-bold sm:text-[4em]! flex lg:group-hover:text-[#009bdb] transition-all duration-300 ease-in-out">
                                        {h.hour} 
                                        <span className="text-[1.2rem] text-[#6b7280]">{h.time}</span>
                                    </p>
                                ))
                            }
                            
                            <p className="info-circle text-[#6b7280] font-bold text-2xl">{item.title}</p>
                        </div>

                        <div className="max-w-max mt-[2rem] bg-[#009bdb] rounded-full px-4 py-2 text-center sm:mt-0">
                            <p className="text-[16px]! text-white font-bold">{item.type}</p>
                        </div>
                    </div>
                ))
            }
        </div>
    </div>
  )
}
