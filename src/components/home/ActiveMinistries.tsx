import { ListGroupsActives } from "@/mock-data/groups.mock"
import clsx from "clsx"
import Image from "next/image"

export const ActiveMinistries = () => {
  return (
    <div className="w-full flex flex-col items-center gap-[4rem] bg-black px-[1.2rem] py-[10rem] lg:py-[14rem]">
        <div className="w-full max-w-300">
            <h2 className="text-white">Ministerios <span>activos</span></h2>
            <p className="text-white">Encuentra tu lugar, usa tus dones y cambia el mundo.</p>
        </div>

        <div className="w-full max-w-300 mx-auto cards grid gap-5 grid-flow-row-dense lg:grid-cols-3 lg:grid-rows-3">
            {
                ListGroupsActives.map( (item, i) => (
                    <div 
                        key={`${item.titleGroup}-${i}`} 
                        className={
                            clsx(
                                "flex items-end relative overflow-hidden group p-[1.5rem] before:absolute before:left-0 before:right-0 before:top-0 before:bottom-0 before:z-3 before:bg-black before:opacity-40 h-[400px]",
                                {
                                    'lg:col-span-2': i % 4 === 0 || i % 4 === 3,
                                    'lg:col-span-1': i % 4 === 1 || i % 4 === 2,
                                }
                            )
                        }
                    >
                        <Image className="group-hover:scale-[1.1] transition-all duration-300 ease-in-out" src={`${item.imgSrc}`} fill={true} objectFit="cover" alt={item.alt}/>
                        <div className="relative z-4 text-white w-full flex gap-5 items-center justify-between">
                            <div>
                                <h3 className="text-[26px]!">{item.titleGroup}</h3>
                                <p className="font-bold">Unete al: <a href="tel:22166509">22736000</a></p>
                            </div>
                    
                            <span className="font-bold flex items-center justify-center rounded-full text-black bg-white w-[40px] h-[40px]">{(i+1)}</span>
                        </div>
                    </div>
                ))
            }
        </div>
    </div>
  )
}
