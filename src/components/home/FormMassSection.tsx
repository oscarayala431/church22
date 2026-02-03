import { IoIosBookmarks, IoMdPeople } from "react-icons/io"
import { MassIntentionForm } from "../forms/mass-intention/MassIntentionForm"


export const FormMassSection = () => {
  return (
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
  )
}
