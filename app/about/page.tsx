import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-secondary/50 py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-5xl font-bold text-primary mb-4">Về VIETEX</h1>
          <p className="text-lg text-muted-foreground">Câu chuyện của một công ty dệt may đầy tham vọng</p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">Câu chuyện của chúng tôi</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Được thành lập vào năm 2000, VIETEX bắt đầu như một nhà máy dệt may nhỏ với giấc mơ cung cấp vải chất
                lượng cao cho thị trường. Qua 25 năm phát triển, chúng tôi đã trở thành một trong những công ty dệt may
                hàng đầu ở Việt Nam.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Chúng tôi tin rằng chất lượng không bao giờ được thỏa hiệp. Mỗi sản phẩm được sản xuất với sự chăm sóc
                kỹ lưỡng, từ lựa chọn nguyên liệu thô đến kiểm tra chất lượng cuối cùng. Đội ngũ nhân viên có kinh
                nghiệm của chúng tôi cam kết sản xuất các sản phẩm tốt nhất.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Với công nghệ hiện đại và quy trình sản xuất tiên tiến, chúng tôi có thể đáp ứng các nhu cầu đa dạng của
                khách hàng, từ những đơn đặt hàng nhỏ lẻ đến các dự án sản xuất lớn.
              </p>
            </div>
            <div className="relative h-96">
              <Image
                src="/textile-factory-manufacturing.jpg"
                alt="VIETEX Factory"
                width={500}
                height={500}
                className="w-full h-full object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "Sứ mệnh",
                description:
                  "Cung cấp các sản phẩm vải chất lượng cao với giá cạnh tranh, đáp ứng nhu cầu của khách hàng trên thế giới.",
              },
              {
                icon: "🌟",
                title: "Tầm nhìn",
                description:
                  "Trở thành công ty dệt may hàng đầu ở Châu Á, nổi tiếng với chất lượng, sự đổi mới và trách nhiệm xã hội.",
              },
              {
                icon: "💡",
                title: "Giá trị",
                description:
                  "Chúng tôi quý trọng sự trung thực, chất lượng, sự đổi mới, tôn trọng môi trường và chăm sóc khách hàng.",
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-card p-8 rounded-lg shadow-md">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-serif text-2xl font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-primary mb-4">Đội ngũ của chúng tôi</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Các chuyên gia dệt may có kinh nghiệm hơn 20 năm trong ngành
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Nguyễn Văn A",
                role: "Giám đốc Điều hành",
                image: "/professional-executive-man.png",
              },
              {
                name: "Trần Thị B",
                role: "Giám đốc Sản xuất",
                image: "/professional-woman-manager.png",
              },
              {
                name: "Lê Văn C",
                role: "Giám đốc Kinh doanh",
                image: "/professional-man-business.png",
              },
            ].map((member, idx) => (
              <div key={idx} className="text-center">
                <div className="relative h-64 mb-6 overflow-hidden rounded-lg">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary mb-2">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold mb-16 text-center">Thành tựu và chứng chỉ</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                year: "2005",
                achievement: "Đạt chứng chỉ ISO 9001 cho quản lý chất lượng",
              },
              {
                year: "2010",
                achievement: "Mở rộng nhà máy và tăng công suất sản xuất gấp đôi",
              },
              {
                year: "2015",
                achievement: "Xuất khẩu sản phẩm đến 30 quốc gia trên thế giới",
              },
              {
                year: "2020",
                achievement: "Đạt chứng chỉ bền vững môi trường (ISO 14001)",
              },
              {
                year: "2022",
                achievement: "Công ty Dệt may xuất sắc nhất năm do Hiệp hội công nghiệp",
              },
              {
                year: "2024",
                achievement: "Đầu tư công nghệ in kỹ thuật số tiên tiến nhất",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 pb-6 border-b border-primary-foreground/20">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent">
                    <span className="text-primary font-bold">{item.year.slice(2)}</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{item.year}</h4>
                  <p className="text-primary-foreground/80">{item.achievement}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl font-bold text-primary mb-6">Muốn biết thêm về VIETEX?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Hãy liên hệ với chúng tôi để tìm hiểu thêm về công ty, sản phẩm và dịch vụ của chúng tôi.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
          >
            Liên hệ ngay
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}
