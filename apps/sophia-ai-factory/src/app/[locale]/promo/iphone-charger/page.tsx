import { Metadata } from "next";
import Image from "next/image";
import { GlassCard } from "@/app/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { FadeInView } from "@/components/ui/fade-in-view";
import { SectionHeading } from "@/components/ui/section-heading";
import { Zap, ShieldCheck, Cpu, Smartphone } from "lucide-react";

export const metadata: Metadata = {
  title: "Sophia AI Promo | Bộ Sạc iPhone Siêu Tốc",
  description: "Chiến dịch quảng cáo bộ sạc iPhone GaN 35W dành cho thị trường Việt Nam.",
};

const storyboard = [
  {
    scene: 1,
    title: "The Hook",
    description: "Khởi đầu kịch tính với hình ảnh bộ sạc trong không gian sâu thẳm, tượng trưng cho sức mạnh vô hạn.",
    image: "/promo/iphone-charger/iphone_charger_hero.png",
    narration: "Bạn đã bao giờ lỡ mất khoảnh khắc quan trọng chỉ vì hết pin? Đừng để điều đó xảy ra nữa.",
  },
  {
    scene: 2,
    title: "Tốc Độ Vượt Trội",
    description: "Minh họa tốc độ sạc nhanh 35W vượt qua mọi giới hạn truyền thống.",
    image: "/promo/iphone-charger/fast_charging_demo.png",
    narration: "Với công nghệ GaN 35W, Sophia sạc đầy 50% pin chỉ trong 25 phút. Nhanh hơn, mát hơn.",
  },
  {
    scene: 3,
    title: "An Toàn Tuyệt Đối",
    description: "Cận cảnh chip AI thông minh bảo vệ thiết bị khỏi quá nhiệt và quá dòng.",
    image: "/promo/iphone-charger/smart_chip_safety.png",
    narration: "Chip AI thông minh tự động điều chỉnh dòng điện, bảo vệ tuổi thọ pin iPhone của bạn 100%.",
  },
  {
    scene: 4,
    title: "Ưu Đãi Đặc Biệt",
    description: "Gói combo hoàn hảo cho người dùng Việt Nam với chế độ bảo hành 1 đổi 1.",
    image: "/promo/iphone-charger/vietnam_market_bundle.png",
    narration: "Bộ sạc Sophia - Thiết kế tinh tế, độ bền không tưởng. Đặt hàng ngay hôm nay để nhận ưu đãi 50%!",
  },
];

export default function PromoIphoneCharger() {
  return (
    <div className="min-h-screen bg-deep-space text-foreground selection:bg-primary/30">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-primary/10 to-transparent blur-3xl opacity-50" />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center">
          <FadeInView>
            <Badge variant="outline" className="mb-6 border-primary/20 text-primary bg-primary/5 px-4 py-1">
              Chiến Dịch TikTok/Reels Việt Nam
            </Badge>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 tracking-tight">
              Kịch Bản Video <span className="text-gradient">Sạc iPhone Siêu Tốc</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
              Kế hoạch truyền thông 5 phân cảnh được tối ưu hóa riêng cho tâm lý người mua hàng Việt Nam, 
              tập trung vào Tốc độ - An toàn - Đẳng cấp.
            </p>
          </FadeInView>
        </div>
      </section>

      {/* Storyboard Grid */}
      <section className="pb-32 px-4">
        <div className="container mx-auto">
          <SectionHeading 
            title="Storyboard & Kịch Bản" 
            subtitle="Từng khung hình được thiết kế để tối đa hóa tỷ lệ chuyển đổi"
            align="center"
          />

          <div className="grid gap-12 mt-16 max-w-5xl mx-auto">
            {storyboard.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <GlassCard className="overflow-hidden border-white/5 hover:border-primary/20 transition-all duration-500 group">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="relative aspect-square md:aspect-video overflow-hidden rounded-xl border border-white/10">
                      <Image 
                        src={item.image} 
                        alt={item.title} 
                        fill 
                        className="object-cover group-hover:scale-105 transition-transform duration-700" 
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-black/60 backdrop-blur-md border-white/10 py-1.5 px-3">
                          Phân cảnh {item.scene}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex flex-col justify-center p-4">
                      <h3 className="text-2xl font-heading font-bold text-primary mb-4 flex items-center gap-3">
                        {idx === 0 && <Zap className="w-6 h-6" />}
                        {idx === 1 && <Smartphone className="w-6 h-6" />}
                        {idx === 2 && <ShieldCheck className="w-6 h-6" />}
                        {idx === 3 && <Cpu className="w-6 h-6" />}
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {item.description}
                      </p>
                      <div className="p-4 rounded-lg bg-white/5 border border-white/10 italic text-sm">
                        <span className="text-primary font-bold not-italic mr-2">Lời dẫn:</span>
                        "{item.narration}"
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Specifications */}
      <section className="py-20 bg-white/5 border-y border-white/10 overflow-hidden relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <ScrollReveal direction="up" delay={0}>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto border border-primary/20">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-bold">GaN 35W Turbo</h4>
                <p className="text-sm text-muted-foreground">Sạc nhanh nhất cho iPhone 14/15 Pro Max, không gây nóng máy.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={100}>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto border border-secondary/20">
                  <ShieldCheck className="w-8 h-8 text-secondary" />
                </div>
                <h4 className="text-xl font-bold">Chứng chỉ MFi</h4>
                <p className="text-sm text-muted-foreground">Tương thích hoàn hảo với iOS, không báo lỗi "phụ kiện không hỗ trợ".</p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={200}>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto border border-accent/20">
                  <Cpu className="w-8 h-8 text-accent" />
                </div>
                <h4 className="text-xl font-bold">Bảo hành 18 Tháng</h4>
                <p className="text-sm text-muted-foreground">Cam kết lỗi là đổi mới ngay lập tức cho khách hàng Việt Nam.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 overflow-hidden relative">
        <div className="container mx-auto px-4 text-center">
          <FadeInView>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">
              Bắt Đầu Chiến Dịch <span className="text-gradient">Ngay Bây Giờ</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary text-black hover:bg-primary/90 rounded-full px-10 h-14 text-lg font-bold">
                Tạo Video chính thức với Sophia
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg border-white/20 hover:bg-white/5">
                Chỉnh sửa kịch bản
              </Button>
            </div>
            <p className="mt-8 text-muted-foreground text-sm">
              * Hệ thống AI sẽ tự động lồng tiếng tiếng Việt và render video trong 5 phút.
            </p>
          </FadeInView>
        </div>
      </section>
    </div>
  );
}
