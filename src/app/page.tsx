import { Hero } from "@/components/Hero";
import { InteractiveImage } from "@/components/InteractiveImage";
import { Footer } from "@/components/Footer";
import { BookOpen, Cog } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col selection:bg-primary/30">
      <Hero />
      <InteractiveImage />

      {/* Philosophy Section */}
      <section className="py-16 md:py-24 bg-card px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <BookOpen className="w-8 h-8" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
              Ý Nghĩa Triết Học
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-start mt-12">
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground font-semibold">Bàn tay vô hình (Invisible Hand)</strong> là phép ẩn dụ do nhà kinh tế học Adam Smith đưa ra lần đầu tiên trong cuốn sách &quot;Tài sản của các quốc gia&quot; (1776).
              </p>
              <p>
                Khái niệm này giải thích rằng: Trong một nền kinh tế thị trường tự do, mỗi cá nhân theo đuổi tư lợi cá nhân một cách vô ý thức lại góp phần thúc đẩy lợi ích chung của toàn xã hội, hiệu quả hơn nhiều so với việc họ chủ động cố gắng làm điều đó.
              </p>
              <p>
                <strong className="text-foreground font-semibold">Góc nhìn Triết học Mác - Lênin:</strong> Mặc dù &quot;Bàn tay vô hình&quot; có vai trò to lớn trong việc tạo động lực phát triển và kích thích lưu thông hàng hóa, triết học Mác cũng chỉ ra những hạn chế của nó như sự phân hóa giàu nghèo, khủng hoảng thừa, và sự cần thiết phải có sự can thiệp, điều tiết hợp lý từ nhà nước để đảm bảo sự phát triển bền vững và công bằng xã hội.
              </p>
            </div>
            
            <div className="bg-background rounded-2xl p-8 border border-border/50 shadow-inner relative group hover:border-primary/50 transition-colors">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <blockquote className="relative z-10 text-xl font-medium text-foreground italic leading-relaxed">
                &quot;Không phải nhờ vào lòng nhân từ của người hàng thịt, người ủ bia hay người thợ làm bánh mà chúng ta có được bữa ăn của mình, mà là do sự quan tâm của họ đối với lợi ích của chính họ.&quot;
              </blockquote>
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold font-serif text-xl border-2 border-primary/20">
                    A
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Adam Smith</p>
                    <p className="text-sm text-muted-foreground">Nhà Kinh tế học / Triết học</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech / Making of Section */}
      <section className="py-16 md:py-24 bg-background px-4 md:px-8 border-t border-border/40">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="p-3 bg-accent/10 rounded-xl text-accent mb-6 inline-flex">
              <Cog className="w-8 h-8" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              Vạch Trần Bàn Tay Vô Hình
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Qúa trình xây dựng mô hình vật lý kết hợp giữa tính toán cân bằng học, kỹ thuật in 3D và nghệ thuật thủ công.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-6 rounded-2xl border border-border/40 hover:shadow-xl hover:shadow-accent/5 transition-all outline outline-1 outline-transparent hover:outline-accent/20">
              <div className="text-4xl mb-4">⚒️</div>
              <h3 className="text-xl font-semibold mb-3">Vật Liệu Cốt Lõi</h3>
              <p className="text-muted-foreground">Mô hình cân được thiết kế đặc biệt với điểm tựa linh hoạt, phản hồi nhạy bén với sự thay đổi trọng lượng của hai bên Cung - Cầu.</p>
            </div>
            <div className="bg-card p-6 rounded-2xl border border-border/40 hover:shadow-xl hover:shadow-accent/5 transition-all outline outline-1 outline-transparent hover:outline-accent/20">
              <div className="text-4xl mb-4">🖐️</div>
              <h3 className="text-xl font-semibold mb-3">Bàn Tay Điều Phối</h3>
              <p className="text-muted-foreground">Được điêu khắc và cố định phía trên, kết nối tĩnh với hệ thống cân bằng để tượng trưng cho lực lượng vô hình luôn hiện hữu.</p>
            </div>
            <div className="bg-card p-6 rounded-2xl border border-border/40 hover:shadow-xl hover:shadow-accent/5 transition-all outline outline-1 outline-transparent hover:outline-accent/20">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-3">Tín Hiệu Thị Trường</h3>
              <p className="text-muted-foreground">Phông nền phía sau sử dụng biểu đồ nến (Candlestick chart) thực tế, đại diện cho những biến động giá cả do Cung và Cầu quyết định.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
