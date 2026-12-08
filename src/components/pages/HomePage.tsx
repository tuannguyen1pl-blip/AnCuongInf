
import HeroSection from "../home/HeroSection"
import PaymentPreviewSection from "../home/PaymentPreviewSection"
import QuickAccessCard from "../home/QuickAccessCard"
import ContactSection from "../home/ContactSection"
import AnnoucementSection from "../home/AnnouncementSection"
import CompanyOverviewSection from "../home/CompanyOverviewSection"

// import dữ liệu
import {companyOverviewData, contactSectionData,
    paymentPreviewData
} from "../data/homeData";
function HomePage() {
    return (
        <div>
            <HeroSection />
            <QuickAccessCard />
            <CompanyOverviewSection data={companyOverviewData}/>
            <PaymentPreviewSection data={paymentPreviewData}  />
            
            <AnnoucementSection />
            <ContactSection data={contactSectionData} />
        </div>
    )
}

export default HomePage;
