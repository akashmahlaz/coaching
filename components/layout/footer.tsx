import Link from "next/link"
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Footer() {
  return (
    <footer className="bg-background dark:bg-background border-t border-border dark:border-border/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-primary">CoachConnect</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Empowering learners worldwide by connecting them with expert coaches across various disciplines. 
              Your journey to excellence starts here.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/about" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                About Us
              </Link>
              <Link href="/coaches" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Find Coaches
              </Link>
              <Link href="/become-coach" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Become a Coach
              </Link>
              <Link href="/how-it-works" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                How It Works
              </Link>
              <Link href="/pricing" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Pricing
              </Link>
            </nav>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Categories</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/categories/academic" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Academic Tutoring
              </Link>
              <Link href="/categories/fitness" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Fitness & Health
              </Link>
              <Link href="/categories/career" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Career Development
              </Link>
              <Link href="/categories/music" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Music & Arts
              </Link>
              <Link href="/categories/language" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Language Learning
              </Link>
            </nav>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Support</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/help" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Help Center
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Contact Us
              </Link>
              <Link href="/privacy" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Terms of Service
              </Link>
              <Link href="/safety" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Safety Guidelines
              </Link>
            </nav>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="border-t mt-12 pt-8">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Get the latest updates on new coaches, features, and special offers.
            </p>
            <div className="flex space-x-2">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1"
              />
              <Button type="submit">Subscribe</Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © 2025 CoachConnect. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Terms
            </Link>
            <Link href="/cookies" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
