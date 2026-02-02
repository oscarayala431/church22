"use client";

export const ButtonMass = () => {
    const handleScrollForm = () => {
        const $secFormMass = document.getElementById("sec-form-mass");
        $secFormMass?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    return (
        <>
            <button
                onClick={handleScrollForm}
                className="w-full py-4 px-8 cursor-pointer flex justify-center bg-[#009BDB] text-white hover:bg-[#1885b2] transition-all duration-200 rounded-sm font-semibold md:w-auto"
            >
                Intenciones de misa
            </button>
        </>
    )
}
