import FormSection from "./FormSection";
import HeaderSection from "./HeaderSection";
import ImageSection from "./Imagesection";

const RequestDetail = () => {
    return (
        <>
            <div className="h-full w-full pb-[160px]">
               <HeaderSection />
               
               <div className="md:px-[100px] px-22px">
                    <ImageSection />
                    <FormSection />
               </div>
            </div>
        </>
    );
}

export default RequestDetail;