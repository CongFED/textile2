import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary to-background pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col justify-center">
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6 text-balance leading-tight">
                Vải chất lượng cao cho từng dự án
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Công ty dệt may VIETEX cung cấp các sản phẩm vải đa dạng, từ thời trang đến nội thất, với công nghệ hiện
                đại và tiêu chuẩn quốc tế.
              </p>
              <div className="flex gap-4">
                <Link href="/products">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Khám phá sản phẩm
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-secondary bg-transparent"
                  >
                    Liên hệ ngay
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative h-96 md:h-full">
              <Image
                src="/textile-fabric-textile-products.jpg"
                alt="Textile products showcase"
                width={500}
                height={500}
                className="w-full h-full object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-primary mb-4">Tại sao chọn VIETEX?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Chúng tôi cam kết cung cấp các sản phẩm tốt nhất với dịch vụ khách hàng xuất sắc
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Chất lượng hàng đầu",
                description:
                  "Các sản phẩm được kiểm tra kỹ lưỡng với tiêu chuẩn quốc tế để đảm bảo chất lượng tốt nhất.",
                image: "/quality-textile-inspection.jpg",
              },
              {
                title: "Công nghệ hiện đại",
                description: "Sử dụng máy móc tiên tiến và quy trình sản xuất hiệu quả để tạo ra các sản phẩm đẹp.",
                image: "/textile-manufacturing-machinery.jpg",
              },
              {
                title: "Dịch vụ tuyệt vời",
                description:
                  "Đội ngũ chuyên gia sẵn sàng hỗ trợ bạn từ lựa chọn sản phẩm đến giao hàng và after-sales.",
                image: "/customer-service-team.jpg",
              },
            ].map((feature, idx) => (
              <div key={idx} className="group">
                <div className="relative h-64 mb-6 overflow-hidden rounded-lg">
                  <Image
                    src={feature.image || "/placeholder.svg"}
                    alt={feature.title}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-serif text-2xl font-bold text-primary mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-primary mb-4">Danh mục sản phẩm</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Một loạt các loại vải cho mọi nhu cầu của bạn
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Vải thời trang", color: "from-amber-100 to-amber-50" },
              { name: "Vải nội thất", color: "from-slate-100 to-slate-50" },
              { name: "Vải công nghiệp", color: "from-gray-100 to-gray-50" },
              { name: "Vải đặc biệt", color: "from-orange-100 to-orange-50" },
            ].map((category, idx) => (
              <Link key={idx} href={`/products?category=${category.name}`}>
                <div
                  className={`group relative h-64 rounded-lg overflow-hidden cursor-pointer bg-gradient-to-br ${category.color} shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
                >
                  <Image
                    src={`/.jpg?height=300&width=300&query=${category.name} textile sample`}
                    alt={category.name}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-end">
                    <div className="p-6 w-full">
                      <h3 className="font-serif text-2xl font-bold text-white">{category.name}</h3>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "25+", label: "Năm kinh nghiệm" },
              { number: "500+", label: "Sản phẩm" },
              { number: "1000+", label: "Khách hàng hài lòng" },
              { number: "50+", label: "Đối tác quốc tế" },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="font-serif text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <p className="text-primary-foreground/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl font-bold text-primary mb-6">Sẵn sàng tìm vải hoàn hảo?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Liên hệ với chúng tôi hôm nay để tư vấn miễn phí về các sản phẩm vải phù hợp nhất cho dự án của bạn.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Bắt đầu tư vấn
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
