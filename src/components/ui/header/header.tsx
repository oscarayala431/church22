import Image from "next/image";

export const Header = () => {
  return (
    <div className="max-w-300 w-full mx-auto p-4 z-99 flex justify-end">
        <Image src={"/logochurch.webp"} width={"90"} height={"90"} alt="logochurch"/>
    </div>
  )
}