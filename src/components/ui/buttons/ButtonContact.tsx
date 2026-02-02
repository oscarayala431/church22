"use client";

export const ButtonContact = () => {

    const handleScrollSection = () => {
        //Get target element to scroll into view
        const $contactsec = document.getElementById("sec-contact");
        $contactsec?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    return (
        <>
            <button
                onClick={handleScrollSection}
                className="w-full py-4 px-8 flex justify-center cursor-pointer hover:bg-white hover:text-black transition-all duration-300 text-white rounded-sm font-semibold border border-white md:w-auto"
            >
                Contacta con nosotros
            </button>
        </>
    )
}
