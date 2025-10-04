import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingCart,
  User,
  Heart,
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Shield,
  Truck,
  ArrowRight,
  Star,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Breadcrumb, LayoutContextType } from "../types";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { getUser, logout } from "@/store/authSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

const Layout = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartItems] = useState(3);
  const [wishlistItems] = useState(5);
  const [breadcrumb, setBreadcrumb] = useState<Breadcrumb | null>(null);
  const context: LayoutContextType = { setBreadcrumb }
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const user = useAppSelector(getUser)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = [
    { name: "Electronics", subcategories: ["Phones", "Laptops", "Cameras", "Accessories"] },
    { name: "Fashion", subcategories: ["Men", "Women", "Kids", "Accessories"] },
    { name: "Home & Kitchen", subcategories: ["Furniture", "Appliances", "Decor", "Cookware"] },
    { name: "Beauty", subcategories: ["Skincare", "Makeup", "Haircare", "Fragrance"] },
    { name: "Sports", subcategories: ["Exercise", "Outdoor", "Team Sports", "Swimwear"] },
  ];


  const handleLogout = () => {
    dispatch(logout());
    navigate("/login")
  }
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Announcement Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-sm text-center">
        Free shipping on all orders over $50! 🚚
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm' : 'bg-background'}`}>
        <div className="container mx-auto px-4">
          {/* Top Header */}
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">E</span>
              </div>
              <span className="font-bold text-xl">EleganceShop</span>
            </motion.div>

            {/* Desktop Search */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-6">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="search"
                  placeholder="Search for products..."
                  className="pl-10 pr-4 py-2 w-full rounded-full"
                />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-4">
              {/* Search Icon (Mobile) */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <Search className="h-5 w-5" />
              </Button>

              {/* User Account */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">

                  {user ? (<>
                    <DropdownMenuItem>My Account</DropdownMenuItem>
                    <DropdownMenuItem>Orders</DropdownMenuItem>
                    <DropdownMenuItem>Wishlist</DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
                  </>) : (<>
                    <DropdownMenuItem asChild>
                      <Link to={"/login"}>Login</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to={"/register"}>Login</Link>
                      
                    </DropdownMenuItem>
                  </>)}

                </DropdownMenuContent>
              </DropdownMenu>

              {/* Wishlist */}
              {user && (
                <Button variant="ghost" size="icon" className="relative">
                  <Heart className="h-5 w-5" />
                  {wishlistItems > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0">
                      {wishlistItems}
                    </Badge>
                  )}
                </Button>
              )}

              {/* Shopping Cart */}
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0">
                    {cartItems}
                  </Badge>
                )}
              </Button>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Search */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden pb-4"
              >
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    type="search"
                    placeholder="Search for products..."
                    className="pl-10 pr-4 py-2 w-full rounded-full"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <nav className="hidden md:flex items-center justify-between py-3 border-t">
            {/* Categories */}
            <div className="flex space-x-6">
              {categories.map((category) => (
                <DropdownMenu key={category.name}>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center">
                      {category.name}
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {category.subcategories.map((subcategory) => (
                      <DropdownMenuItem key={subcategory}>
                        {subcategory}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ))}
            </div>

            {/* Additional Links */}
            <div className="flex space-x-6">
              <Button variant="ghost">Deals</Button>
              <Button variant="ghost">New Arrivals</Button>
              <Button variant="ghost">Brands</Button>
            </div>
          </nav>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-muted/50 overflow-hidden"
            >
              <div className="container mx-auto px-4 py-4">
                {categories.map((category) => (
                  <div key={category.name} className="py-2 border-b">
                    <Button variant="ghost" className="w-full justify-between">
                      {category.name}
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <div className="py-2 border-b">
                  <Button variant="ghost" className="w-full justify-start">
                    Deals
                  </Button>
                </div>
                <div className="py-2 border-b">
                  <Button variant="ghost" className="w-full justify-start">
                    New Arrivals
                  </Button>
                </div>
                <div className="py-2">
                  <Button variant="ghost" className="w-full justify-start">
                    Brands
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet context={context} />
      </main>

      {/* Footer */}
      <footer className="bg-muted pt-12 pb-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">E</span>
                </div>
                <span className="font-bold text-xl">EleganceShop</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Your one-stop destination for all your shopping needs. Quality products at affordable prices.
              </p>
              <div className="flex space-x-4">
                <Button variant="outline" size="icon" className="rounded-full">
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Instagram className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Youtube className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Shop</h3>
              <ul className="space-y-2">
                {categories.slice(0, 4).map((category) => (
                  <li key={category.name}>
                    <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      {category.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">About Us</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Careers</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Contact</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <MapPin className="h-5 w-5 text-muted-foreground mr-3 mt-0.5" />
                  <span className="text-muted-foreground">123 Commerce St, City, Country</span>
                </li>
                <li className="flex items-center">
                  <Phone className="h-5 w-5 text-muted-foreground mr-3" />
                  <span className="text-muted-foreground">+1 234 567 8900</span>
                </li>
                <li className="flex items-center">
                  <Mail className="h-5 w-5 text-muted-foreground mr-3" />
                  <span className="text-muted-foreground">info@eleganceshop.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border">
            <p className="text-center text-muted-foreground text-sm">
              © {new Date().getFullYear()} EleganceShop. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;