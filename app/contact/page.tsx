"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-secondary/50 py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-5xl font-bold text-primary mb-4">Liên hệ với chúng tôi</h1>
          <p className="text-lg text-muted-foreground">Chúng tôi rất vui lòng nghe từ bạn</p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            {[
              {
                icon: Phone,
                title: "Điện thoại",
                details: ["+84 (0) 123 456 789", "+84 (0) 987 654 321"],
              },
              {
                icon: Mail,
                title: "Email",
                details: ["info@vietex.vn", "sales@vietex.vn"],
              },
              {
                icon: MapPin,
                title: "Địa chỉ",
                details: ["123 Đường Lạc Long Quân", "Hà Nội, Việt Nam"],
              },
              {
                icon: Clock,
                title: "Giờ làm việc",
                details: ["Thứ 2 - 6: 8:00 - 17:00", "Thứ 7: 8:00 - 12:00"],
              },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="bg-accent/20 p-4 rounded-full">
                      <Icon className="text-accent" size={28} />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg text-primary mb-3">{item.title}</h3>
                  {item.details.map((detail, detailIdx) => (
                    <p key={detailIdx} className="text-muted-foreground mb-1">
                      {detail}
                    </p>
                  ))}
                </div>
              )
            })}
          </div>

          {/* Contact Form and Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-primary mb-8">Gửi tin nhắn cho chúng tôi</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Họ và tên</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder-muted-foreground"
                    placeholder="Nhập họ và tên của bạn"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder-muted-foreground"
                      placeholder="example@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Số điện thoại</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder-muted-foreground"
                      placeholder="+84 (0) 123 456 789"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Chủ đề</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                  >
                    <option value="">Chọn chủ đề</option>
                    <option value="general">Tổng quát</option>
                    <option value="product">Về sản phẩm</option>
                    <option value="order">Về đơn hàng</option>
                    <option value="partnership">Hợp tác</option>
                    <option value="other">Khác</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Tin nhắn</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder-muted-foreground resize-none"
                    placeholder="Nhập tin nhắn của bạn ở đây..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                >
                  Gửi tin nhắn
                </Button>

                {submitted && (
                  <div className="p-4 bg-green-100 text-green-800 rounded-lg text-center font-semibold">
                    Cảm ơn! Chúng tôi sẽ liên hệ với bạn sớm.
                  </div>
                )}
              </form>
            </div>

            {/* Map and Additional Info */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-primary mb-8">Vị trí của chúng tôi</h2>

              <div className="bg-secondary/30 rounded-lg h-96 mb-8 flex items-center justify-center border border-border">
                <div className="text-center">
                  <MapPin size={48} className="mx-auto text-accent mb-4" />
                  <p className="text-muted-foreground font-semibold">Google Maps sẽ được hiển thị tại đây</p>
                  <p className="text-sm text-muted-foreground mt-2">123 Đường Lạc Long Quân, Hà Nội</p>
                </div>
              </div>

              {/* FAQ Section */}
              <div>
                <h3 className="font-serif text-2xl font-bold text-primary mb-6">Câu hỏi thường gặp</h3>
                <div className="space-y-4">
                  {[
                    {
                      q: "Bạn có giao hàng quốc tế không?",
                      a: "Vâng, chúng tôi giao hàng đến hơn 30 quốc gia trên thế giới. Hãy liên hệ để biết chi tiết vận chuyển.",
                    },
                    {
                      q: "Thời gian giao hàng là bao lâu?",
                      a: "Thời gian giao hàng thường từ 5-10 ngày làm việc tùy vào địa chỉ giao hàng.",
                    },
                    {
                      q: "Bạn có chấp nhận đơn hàng nhỏ không?",
                      a: "Chúng tôi chấp nhận đơn hàng từ 10m trở lên. Liên hệ chúng tôi để thảo luận.",
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="bg-secondary/50 p-4 rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2">{item.q}</h4>
                      <p className="text-muted-foreground text-sm">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
