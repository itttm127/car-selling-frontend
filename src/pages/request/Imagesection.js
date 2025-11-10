

const ImageSection = () => {
    const SpecsList = [
        {
            icon: "/images/request/request1.svg",
            num: "800 KM",
            unit: "GAS"
        },
        {
            icon: "/images/request/request2.svg",
            num: "4",
            unit: "SEATS"
        },
        {
            icon: "/images/request/request3.svg",
            num: "335",
            unit: "HORSE POWER"
        }
    ]

    return (
        <>
            <div className="w-full flex justify-center items-center">
                <div className="w-auto flex md:flex-row flex-col md:gap-5 gap-4 md:mt-[60px]">
                    <div>
                        <img className="w-full md:rounded-[18.35px] rounded-[4px] md:max-w-[583.15px] max-w-[348px]" src="/images/car1.png" alt="main_car" />
                    </div>
                    <div className="flex md:flex-col flex-row md:gap-[17px] gap-[11px]">
                        <img className="md:rounded-[4.02px] rounded-sm md:max-w-[128px] max-w-[78px]" src="/images/car1.png" alt="car" />
                        <img className="md:rounded-[4.02px] rounded-sm md:max-w-[128px] max-w-[78px]" src="/images/car1.png" alt="car" />
                        <img className="md:rounded-[4.02px] rounded-sm md:max-w-[128px] max-w-[78px]" src="/images/car1.png" alt="car" />
                        <img className="md:rounded-[4.02px] rounded-sm md:max-w-[128px] max-w-[78px]" src="/images/car1.png" alt="car" />
                    </div>
                    <div>
                        <span className="text-[#A1A1A1] font-semibold text-[17.29px] leading-[20.74px] font-syne md:block hidden">
                            SPECS
                        </span>
                        <div className="md:hidden flex justify-between items-center gap-4 ">
                            <div
                                style={{ borderImage: "linear-gradient(90deg, #A5FF2B 0%, rgba(165, 255, 43, 0)) 1" }}
                                className="border-[1px] w-[123px] -rotate-180 opacity-35 border-[linear-gradient(90deg,_#A5FF2B_0%,_rgba(165,_255,_43,_0)_100%)]" />
                            <span className="font-syne font-bold text-base leading-[19.2px] tracking-[-0.26px] text-white">SPECS</span>
                            <div
                                style={{ borderImage: "linear-gradient(90deg, #A5FF2B 0%, rgba(165, 255, 43, 0)) 1" }}
                                className="border-[1px] w-[123px] opacity-35 border-[linear-gradient(90deg,_#A5FF2B_0%,_rgba(165,_255,_43,_0)_100%)]" />
                        </div>
                        <div className="flex md:flex-col flex-row md:gap-[17px] gap-[11px] md:mt-[34.57px] mt-[28px]">
                            {SpecsList.map((item,ind) =>
                                <div key={`spec-${ind}`} className="flex flex-col gap-1 rounded-[4.32px] md:w-[126.4px] w-[107px] border-[1.08px] border-[#424448] md:bg-transparent bg-[#FFFFFF12] shadow-[0px_4px_18.5px_0px_#00000021] py-[8.59px] md:py-[10.83px]">
                                    <div className="w-full flex justify-center">
                                        <img className="w-[25.93px] h-[25.93px]" src={item.icon} alt="icon" />
                                    </div>
                                    <span className="text-center font-syne font-bold text-white md:text-[21.61px] text-[10px] md:leading-[25.93px] leading-[12px] tracking-[-0.259px]">{item.num}</span>
                                    <span className="text-center font-syne font-normal text-[#A1A1A1] text-[10.8px] leading-[12.96px]">{item.unit}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ImageSection;