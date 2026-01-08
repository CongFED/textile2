import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"
import Image from "next/image"

const products = [
  {
    id: 1,
    name: "Vải Cotton Nguyên Chất 100%",
    category: "Vải thời trang",
    price: "50.000 VND/m",
    image: "/placeholder.svg?key=hr0nh",
    description: "Vải cotton cao cấp, mềm mại và thoáng khí, phù hợp cho quần áo mùa hè.",
  },
  {
    id: 2,
    name: "Vải Linen Chất lượng cao",
    category: "Vải thời trang",
    price: "65.000 VND/m",
    image: "/placeholder.svg?key=2qy2r",
    description: "Vải linen tự nhiên, bền và thoáng khí, ideal cho áo linen và quần.",
  },
  {
    id: 3,
    name: "Vải Silk Cao cấp",
    category: "Vải thời trang",
    price: "150.000 VND/m",
    image: "/placeholder.svg?key=162yc",
    description: "Vải silk nguyên chất với bề mặt mịn màng, hoàn hảo cho váy đầm sang trọng.",
  },
  {
    id: 4,
    name: "Vải Jacquard Hoa văn",
    category: "Vải nội thất",
    price: "85.000 VND/m",
    image: "/placeholder.svg?key=84gio",
    description: "Vải jacquard với các hoa văn tinh xảo, phù hợp cho sofa và rèm cửa.",
  },
  {
    id: 5,
    name: "Vải Canvas Bền bỉ",
    category: "Vải công nghiệp",
    price: "40.000 VND/m",
    image: "/placeholder.svg?key=5eqe4",
    description: "Vải canvas chắc chắn, thường dùng cho túi xách, giày và trang phục lao động.",
  },
  {
    id: 6,
    name: "Vải Denim Truyền thống",
    category: "Vải thời trang",
    price: "55.000 VND/m",
    image: "/placeholder.svg?key=bhh1k",
    description: "Vải denim cổ điển, bền chắc và tạo kiểu tốt cho quần jeans và áo.",
  },
  {
    id: 7,
    name: "Vải Fleece Ấm áp",
    category: "Vải thời trang",
    price: "35.000 VND/m",
    image: "/placeholder.svg?key=qy17f",
    description: "Vải fleece mềm mại và ấm áp, phù hợp cho áo khoác và quần thể thao.",
  },
  {
    id: 8,
    name: "Vải Nylon Chống thấm",
    category: "Vải công nghiệp",
    price: "45.000 VND/m",
    image: "/placeholder.svg?key=h41vy",
    description: "Vải nylon chống thấm nước, được sử dụng cho áo khoác mưa và ba lô.",
  },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-secondary/50 py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-primary mb-2">Danh mục sản phẩm</h1>
          <p className="text-muted-foreground">Khám phá các loại vải đa dạng cho mọi nhu cầu</p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <div className="group cursor-pointer bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                  <div className="relative h-64 overflow-hidden bg-secondary/20">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-accent font-semibold mb-2">{product.category}</p>
                    <h3 className="font-serif text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-lg text-primary">{product.price}</span>
                      <span className="text-accent group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
