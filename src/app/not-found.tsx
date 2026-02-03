import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-[600px] flex flex-col text-center items-center justify-center p-[2rem]">
        <h1 className="text-5xl! mb-5">Lo sentimos, Pagina no encontrada!</h1>
        <Link href={"/"} className="w-full py-4 px-8 cursor-pointer flex justify-center bg-[#009BDB] text-white hover:bg-[#1885b2] transition-all duration-200 rounded-sm font-semibold md:w-auto">Regresar al inicio</Link>
    </div>
  )
}
