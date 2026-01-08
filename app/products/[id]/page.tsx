import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

const productDetails: Record<
  number,
  {
    name: string
    category: string
    price: string
    image: string
    description: string
    specifications: { label: string; value: string }[]
    features: string[]
    inStock: boolean
  }
> = {
  1: {
    name: "Vải Cotton Nguyên Chất 100%",
    category: "Vải thời trang",
    price: "50.000 VND/m",
    image: "/cotton-fabric-white-professional.jpg",
    description:
      "Vải cotton cao cấp 100% nguyên chất, được dệt bằng công nghệ tiên tiến. Mềm mại, thoáng khí và dễ chăm sóc, phù hợp cho quần áo mùa hè, áo sơ mi và đồ lót.",
    specifications: [
      { label: "Thành phần", value: "100% Cotton" },
      { label: "Trọng lượng", value: "150 gsm" },
      { label: "Độ rộng", value: "150 cm" },
      { label: "Độ bền", value: "Rất cao" },
      { label: "Độ co", value: "Ít hơn 5%" },
      { label: "Xuất xứ", value: "Việt Nam" },
    ],
    features: [
      "Mềm mại và thoáng khí",
      "Dễ nhuộm màu",
      "Bền với thời gian",
      "Dễ giặt và bảo quản",
      "An toàn với da nhạy cảm",
      "Đạt chuẩn quốc tế",
    ],
    inStock: true,
  },
  2: {
    name: "Vải Linen Chất lượng cao",
    category: "Vải thời trang",
    price: "65.000 VND/m",
    image: "/linen-textile-beige-professional.jpg",
    description:
      "Vải linen tự nhiên từ sợi lanh, bền mạnh và thoáng khí. Lý tưởng cho áo linen, quần và các sản phẩm mùa hè khác. Có tính năng khô nhanh và chống thấm.",
    specifications: [
      { label: "Thành phần", value: "100% Linen" },
      { label: "Trọng lượng", value: "170 gsm" },
      { label: "Độ rộng", value: "140 cm" },
      { label: "Độ bền", value: "Rất cao" },
      { label: "Độ co", value: "Ít hơn 3%" },
      { label: "Xuất xứ", value: "Việt Nam" },
    ],
    features: [
      "Bền và chắc chắn",
      "Thoáng khí tuyệt vời",
      "Khô nhanh",
      "Chất liệu tự nhiên",
      "Chống khuẩn tự nhiên",
      "Phù hợp với khí hậu ấm",
    ],
    inStock: true,
  },
  3: {
    name: "Vải Silk Cao cấp",
    category: "Vải thời trang",
    price: "150.000 VND/m",
    image: "/silk-fabric-luxury-professional.jpg",
    description:
      "Vải silk nguyên chất với bề mặt mịn màng và lấp lánh. Hoàn hảo cho váy đầm sang trọng, áo dạ hội và các sản phẩm cao cấp. Cảm giác mềm mượt tuyệt vời.",
    specifications: [
      { label: "Thành phần", value: "100% Silk" },
      { label: "Trọng lượng", value: "120 gsm" },
      { label: "Độ rộng", value: "140 cm" },
      { label: "Độ bền", value: "Cao" },
      { label: "Lấp lánh", value: "Cao" },
      { label: "Xuất xứ", value: "Việt Nam" },
    ],
    features: [
      "Mịn màng và sang trọng",
      "Lấp lánh tự nhiên",
      "Cảm giác mềm mượt",
      "Thoáng khí",
      "Độc quyền cao",
      "Giữ nhiệt độ cơ thể",
    ],
    inStock: true,
  },
  4: {
    name: "Vải Jacquard Hoa văn",
    category: "Vải nội thất",
    price: "85.000 VND/m",
    image: "/jacquard-decorative-fabric-professional.jpg",
    description:
      "Vải jacquard với các hoa văn tinh xảo được dệt sẵn vào chất liệu. Phù hợp cho sofa, rèm cửa và trang trí nội thất. Bền, chống bụi bẩn tốt.",
    specifications: [
      { label: "Thành phần", value: "60% Cotton, 40% Polyester" },
      { label: "Trọng lượng", value: "280 gsm" },
      { label: "Độ rộng", value: "150 cm" },
      { label: "Độ bền", value: "Rất cao" },
      { label: "Chống bụi", value: "Tốt" },
      { label: "Xuất xứ", value: "Việt Nam" },
    ],
    features: ["Hoa văn tinh xảo", "Bền chắc", "Dễ vệ sinh", "Nhiều màu sắc", "Chống lỗi mạn", "Phù hợp với nội thất"],
    inStock: true,
  },
  5: {
    name: "Vải Canvas Bền bỉ",
    category: "Vải công nghiệp",
    price: "40.000 VND/m",
    image: "/canvas-fabric-durable-professional.jpg",
    description:
      "Vải canvas chắc chắn và bền bỉ, thường dùng cho túi xách, giày và trang phục lao động. Khả năng chịu tải tốt, chống thủng, chống xước.",
    specifications: [
      { label: "Thành phần", value: "100% Cotton" },
      { label: "Trọng lượng", value: "400 gsm" },
      { label: "Độ rộng", value: "160 cm" },
      { label: "Độ bền", value: "Siêu cao" },
      { label: "Chống thủng", value: "Tuyệt vời" },
      { label: "Xuất xứ", value: "Việt Nam" },
    ],
    features: ["Rất bền chắc", "Chịu tải cao", "Chống thủng", "Chống xước", "Dễ vệ sinh", "Giá thành hợp lý"],
    inStock: true,
  },
  6: {
    name: "Vải Denim Truyền thống",
    category: "Vải thời trang",
    price: "55.000 VND/m",
    image: "/denim-blue-fabric-professional.jpg",
    description:
      "Vải denim cổ điển dệt đặc với sợi indigo chất lượng cao. Bền chắc, tạo kiểu tốt và có độ cứng vừa phải. Hoàn hảo cho quần jeans và áo denim.",
    specifications: [
      { label: "Thành phần", value: "100% Cotton" },
      { label: "Trọng lượng", value: "340 gsm" },
      { label: "Độ rộng", value: "150 cm" },
      { label: "Độ bền", value: "Rất cao" },
      { label: "Độ mềm", value: "Vừa phải" },
      { label: "Xuất xứ", value: "Việt Nam" },
    ],
    features: [
      "Bền mạnh",
      "Tạo kiểu tốt",
      "Giữ màu xanh lâu",
      "Độ cứng vừa phải",
      "Phù hợp cho jeans",
      "Giá thành tốt",
    ],
    inStock: true,
  },
  7: {
    name: "Vải Fleece Ấm áp",
    category: "Vải thời trang",
    price: "35.000 VND/m",
    image: "/fleece-fabric-warm-professional.jpg",
    description:
      "Vải fleece mềm mại, nhẹ và ấm áp. Phù hợp cho áo khoác, áo nỉ và quần thể thao. Thấm hút mồ hôi tốt, khô nhanh chóng.",
    specifications: [
      { label: "Thành phần", value: "100% Polyester" },
      { label: "Trọng lượng", value: "180 gsm" },
      { label: "Độ rộng", value: "155 cm" },
      { label: "Ấm áp", value: "Tuyệt vời" },
      { label: "Khô nhanh", value: "Rất nhanh" },
      { label: "Xuất xứ", value: "Việt Nam" },
    ],
    features: ["Mềm mại và thoải mái", "Ấm áp tuyệt vời", "Nhẹ cân", "Khô nhanh", "Không làm xù", "Giá thành hợp lý"],
    inStock: true,
  },
  8: {
    name: "Vải Nylon Chống thấm",
    category: "Vải công nghiệp",
    price: "45.000 VND/m",
    image: "/nylon-waterproof-fabric-professional.jpg",
    description:
      "Vải nylon với lớp phủ chống thấm nước chất lượng cao. Được sử dụng cho áo khoác mưa, ba lô, lều trại và các sản phẩm ngoài trời.",
    specifications: [
      { label: "Thành phần", value: "100% Nylon" },
      { label: "Trọng lượng", value: "150 gsm" },
      { label: "Độ rộng", value: "150 cm" },
      { label: "Chống thấm", value: "Rất cao" },
      { label: "Độ bền", value: "Cao" },
      { label: "Xuất xứ", value: "Việt Nam" },
    ],
    features: ["Chống thấm nước", "Nhẹ cân", "Bền mạnh", "Dễ làm sạch", "Phù hợp ngoài trời", "Giá thành cạnh tranh"],
    inStock: true,
  },
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const productId = Number.parseInt(params.id)
  const product = productDetails[productId]

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-primary">Sản phẩm không tìm thấy</h1>
          <Link href="/products" className="text-accent mt-4 inline-block">
            Quay lại danh sách sản phẩm
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-secondary/30 py-4 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Trang chủ
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary transition-colors">
              Sản phẩm
            </Link>
            <span>/</span>
            <span className="text-foreground font-semibold">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="flex items-center justify-center">
              <div className="w-full h-auto bg-secondary/20 rounded-lg overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div>
              <p className="text-sm text-accent font-semibold mb-2">{product.category}</p>
              <h1 className="font-serif text-4xl font-bold text-primary mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-primary">{product.price}</span>
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${product.inStock ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                >
                  {product.inStock ? "Còn hàng" : "Hết hàng"}
                </span>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed mb-8">{product.description}</p>

              <div className="flex gap-4 mb-12">
                <Button size="lg" className="bg-primary hover:bg-primary/90 flex-1">
                  Thêm vào giỏ hàng
                </Button>
                <Button size="lg" variant="outline">
                  Yêu thích
                </Button>
              </div>

              {/* Specifications */}
              <div className="border-t border-border pt-8">
                <h3 className="font-serif text-xl font-bold text-primary mb-4">Thông số kỹ thuật</h3>
                <div className="grid grid-cols-1 gap-3">
                  {product.specifications.map((spec, idx) => (
                    <div key={idx} className="flex justify-between py-2 border-b border-border/30">
                      <span className="text-muted-foreground">{spec.label}</span>
                      <span className="font-semibold text-foreground">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="mt-20 pt-12 border-t border-border">
            <h3 className="font-serif text-2xl font-bold text-primary mb-8">Đặc điểm nổi bật</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.features.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-accent rounded-full flex items-center justify-center mt-1">
                    <span className="text-accent-foreground text-sm font-bold">✓</span>
                  </div>
                  <p className="text-foreground">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-20 pt-12 border-t border-border">
            <h3 className="font-serif text-2xl font-bold text-primary mb-8">Sản phẩm tương tự</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[2, 3, 6, 7]
                .filter((id) => id !== productId)
                .map((id) => (
                  <Link key={id} href={`/products/${id}`}>
                    <div className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all">
                      <div className="relative h-48 bg-secondary/20">
                        <Image
                          src={`/textile-product-.jpg?height=300&width=300&query=textile product ${id}`}
                          alt="Related product"
                          width={300}
                          height={300}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-semibold text-primary group-hover:text-accent transition-colors line-clamp-2">
                          Sản phẩm liên quan {id}
                        </h4>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
