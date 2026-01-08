import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"
import Image from "next/image"
import { Calendar, User, Clock } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "Các xu hướng vải thời trang cho mùa hè 2024",
    excerpt: "Khám phá những xu hướng vải tiên tiến nhất cho mùa hè năm nay, từ vải linen nhẹ đến cotton có họa tiết.",
    image: "/summer-fabric-trends-2024.jpg",
    author: "Nguyễn Minh Hương",
    date: "15 Tháng 6, 2024",
    readTime: "5 phút",
    category: "Xu hướng",
  },
  {
    id: 2,
    title: "Quy trình sản xuất vải bền vững",
    excerpt: "Chúng tôi giải thích cách sản xuất vải bền vững có thể giảm tác động tiêu cực đến môi trường.",
    image: "/sustainable-textile-production.jpg",
    author: "Trần Thị Lan",
    date: "10 Tháng 6, 2024",
    readTime: "7 phút",
    category: "Bền vững",
  },
  {
    id: 3,
    title: "Hướng dẫn chăm sóc vải silk đúng cách",
    excerpt: "Tìm hiểu cách giặt, nhuộm và bảo quản vải silk để kéo dài tuổi thọ của các sản phẩm yêu thích.",
    image: "/silk-fabric-care-guide.jpg",
    author: "Lê Văn Tuấn",
    date: "5 Tháng 6, 2024",
    readTime: "6 phút",
    category: "Hướng dẫn",
  },
  {
    id: 4,
    title: "Công nghệ in vải số tiên tiến nhất",
    excerpt: "Tìm hiểu về công nghệ in vải số mới nhất cho phép tạo ra các thiết kế phức tạp và chi tiết.",
    image: "/digital-fabric-printing-technology.jpg",
    author: "Phạm Minh Huy",
    date: "1 Tháng 6, 2024",
    readTime: "8 phút",
    category: "Công nghệ",
  },
  {
    id: 5,
    title: "Vải dệt thủ công - một nghệ thuật cổ xưa",
    excerpt: "Khám phá vẻ đẹp và giá trị của các sản phẩm dệt thủ công truyền thống được sản xuất thủ công.",
    image: "/handwoven-fabric-traditional.jpg",
    author: "Nguyễn Thị Hà",
    date: "28 Tháng 5, 2024",
    readTime: "6 phút",
    category: "Truyền thống",
  },
  {
    id: 6,
    title: "Xu hướng màu sắc vải năm 2024",
    excerpt: "Chuẩn mực xu hướng màu sắc cho năm 2024 từ các nhà thiết kế hàng đầu và lĩnh vực thời trang.",
    image: "/color-trends-fabric-design.jpg",
    author: "Trần Anh Minh",
    date: "20 Tháng 5, 2024",
    readTime: "5 phút",
    category: "Thiết kế",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-secondary/50 py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-5xl font-bold text-primary mb-4">Tin tức & Blog</h1>
          <p className="text-lg text-muted-foreground">Cập nhật mới nhất về dệt may, vải và thời trang</p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 pb-16 border-b border-border">
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src={blogPosts[0].image || "/placeholder.svg"}
                alt={blogPosts[0].title}
                width={500}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-sm text-accent font-semibold uppercase mb-4 inline-block">
                {blogPosts[0].category}
              </span>
              <h2 className="font-serif text-4xl font-bold text-primary mb-4">{blogPosts[0].title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">{blogPosts[0].excerpt}</p>
              <div className="flex gap-6 text-sm text-muted-foreground mb-6">
                <div className="flex gap-2 items-center">
                  <User size={16} />
                  <span>{blogPosts[0].author}</span>
                </div>
                <div className="flex gap-2 items-center">
                  <Calendar size={16} />
                  <span>{blogPosts[0].date}</span>
                </div>
                <div className="flex gap-2 items-center">
                  <Clock size={16} />
                  <span>{blogPosts[0].readTime}</span>
                </div>
              </div>
              <Link
                href={`/blog/${blogPosts[0].id}`}
                className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
              >
                Đọc tiếp
              </Link>
            </div>
          </div>

          {/* Blog Grid */}
          <h3 className="font-serif text-3xl font-bold text-primary mb-12">Bài viết gần đây</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`}>
                <article className="group cursor-pointer bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all">
                  <div className="relative h-48 overflow-hidden bg-secondary/20">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs text-accent font-semibold uppercase">{post.category}</span>
                    <h3 className="font-serif text-lg font-bold text-primary mt-3 mb-2 group-hover:text-accent transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex justify-between items-center text-xs text-muted-foreground">
                      <span>{post.date}</span>
                      <span className="text-accent group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-secondary/50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4">Đăng ký nhận tin tức</h2>
          <p className="text-muted-foreground mb-8">
            Nhận những cập nhật mới nhất về vải, xu hướng và sản phẩm mới trực tiếp vào hộp thư của bạn.
          </p>
          <form className="flex gap-4">
            <input
              type="email"
              placeholder="Nhập email của bạn..."
              className="flex-1 px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder-muted-foreground"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold whitespace-nowrap"
            >
              Đăng ký
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  )
}
