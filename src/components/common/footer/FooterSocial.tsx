// import c


// Import kiểu dữ liệu mạng xã hội
import type {FooterSocialLink} from "../../types/footer.types";

// Khai báo props nhận vào
interface FooterSocialProps {
    links: FooterSocialLink[]
}

// Ánh xạ nền tảng với icon tương ứng

// const socialIcons = {
//     facebook: Facebook,
//     zalo: MessageCircle,
// }


export default function FooterSocial(
    {links,}: FooterSocialProps
) {
    // Chỉ lấy những liên kết đã được khai báo URL
    const validLinks = links.filter((item) => item.url.trim());

    // Không hiển thị nếu chưa có liên kết
    if(validLinks.length === 0) return null;

    
    return (
        <h1>FooterSocial</h1>
    )
}
