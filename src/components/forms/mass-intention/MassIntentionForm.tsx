"use client";

import { IoChevronDown } from "react-icons/io5";
import { IoMdSend } from "react-icons/io";
import { useForm, type SubmitHandler } from "react-hook-form";
import { type FormInputsSchemaMass, SchemaMassForm, defaultValues } from './schema/SchemaMassForm';
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { SpinLoader } from "@/components";
import { sendEmailAction } from "@/actions/email/email-mass-intention";
import { useFormsStore } from "@/store/Form/FormMassIntention";
import clsx from "clsx";

export const MassIntentionForm = () => {

    const [loading, setLoading] = useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm<FormInputsSchemaMass>({
        resolver: zodResolver(SchemaMassForm),
        defaultValues
    });

    const toggleNotifyFormMass = useFormsStore( state => state.notifyFormMass );
    const errNotifyFormMass = useFormsStore( state => state.errorFormMass );
    const isShowNotifyFormMass = useFormsStore( state => state.isShowNotification );
    const errState = useFormsStore( state => state.error );
    const alertMessage = useFormsStore( state => state.message );

    const onSubmit: SubmitHandler<FormInputsSchemaMass> = async(data) => {
        setLoading(true);
        const resp = await sendEmailAction(data);

        if(resp.success){
            toggleNotifyFormMass(resp.message);
            reset();
        }

        if(!resp.success){
            errNotifyFormMass(resp.message);
        }

        setLoading(false);
    }

    return (
        <>
            <form onSubmit={handleSubmit( onSubmit )} className="border border-white p-[2rem] bg-white rounded-lg">
                <div className="flex flex-wrap text-white">
                    <div className="flex flex-col w-full">
                        <label className="mb-3 text-black">Nombre:</label>
                        <input
                            { ...register("name") }
                            className="px-4 py-2 border text-black border-black mb-2.5 rounded-lg outline-none text-[15px]!" 
                            type="text" 
                        />

                        {/* errors */}
                        { errors.name && ( <p className="mb-4.5 text-[#ec5990] text-[15px]!">{errors.name.message}</p> ) }
                    </div>

                    <div className="flex flex-col w-full">
                        <label className="mb-3 text-black">Intencion para:</label>
                        <input
                            { ...register("intention") }
                            className="px-4 py-2 border text-black border-black mb-2.5 rounded-lg outline-none text-[15px]!" 
                            type="text" 
                        />
                        {/* errors */}
                        { errors.intention && ( <p className="mb-4.5 text-[#ec5990] text-[15px]!">{errors.intention.message}</p> ) }
                    </div>
                </div>

                <div className="text-white flex flex-col mb-4.5">
                    <label className="mb-3 text-black">Tipo de intencion:</label>
                    
                    <div className="border border-black overflow-hidden text-black mb-2.5 relative flex items-center justify-between rounded-lg">
                        <select
                            { ...register("tipointencion") }
                            className="appearance-none w-full outline-none bg-white text-black invalid:text-gray-500 text-[15px]! p-3"
                            defaultValue=""
                            style={{ colorScheme: "light" }}
                        >
                            <option value="" disabled>Seleccione una opcion</option>
                            <option value="especial">Intencion especial</option>
                            <option value="difunto">Fallecimiento</option>
                            <option value="salud">Salud y recuperacion</option>
                        </select>

                        <IoChevronDown className="absolute right-4 pointer-events-none"/>
                    </div>

                    {/* errors */}
                    { errors.tipointencion && ( <p className="text-[#ec5990] text-[15px]!">{errors.tipointencion.message}</p> ) }
                </div>

                <div className="flex flex-col text-white">
                    <label className="mb-3 text-black">Mensaje adicional:</label>
                    <textarea
                        { ...register("message") }
                        className="border border-black text-black text-[15px]! rounded-lg outline-none mb-4 resize-none p-4" 
                        cols={30} 
                        rows={10}>
                    </textarea>

                    {/* errors */}
                    { errors.message && ( <p className="mb-4.5 text-[#ec5990]">{errors.message.message}</p> ) }
                </div>

                <button 
                    type="submit"
                    disabled={loading}
                    className="cursor-pointer hover:bg-black hover:text-white transition-all duration-200 border border-black flex items-center gap-2 text-black bg-white mt-5 py-2.5 px-4 rounded-lg">
                    { !loading ? (<IoMdSend size={20}/>) : <SpinLoader /> }
                    Enviar intencion
                </button>

                { isShowNotifyFormMass && (
                        <p className={
                            clsx(
                                "text-[18px]! mt-[1rem]",
                                { "text-[#3fac67]": !errState },
                                { "text-[#ec5990]": errState }
                            )
                        }>
                            {alertMessage}
                        </p>
                    ) 
                }
            </form>
        </>
    )
}
