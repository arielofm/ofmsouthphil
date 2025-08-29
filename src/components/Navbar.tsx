import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Search, Menu, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-brown-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">OFM</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-gray-800">Province of San Antonio de Padua</h1>
                <p className="text-xs text-gray-600">Philippines</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-brown-600 font-medium">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-brown-600 font-medium">
              About Us
            </Link>
            <Link to="/formation" className="text-gray-700 hover:text-brown-600 font-medium">
              Formation
            </Link>
            <Link to="/evangelization" className="text-gray-700 hover:text-brown-600 font-medium">
              Evangelization
            </Link>
            
            {/* News Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="text-gray-700 hover:text-brown-600 font-medium flex items-center">
                News
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Link to="/news" className="w-full">All News</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link to="/news/latest" className="w-full">Latest News</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link to="/events" className="w-full">Latest Events</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/documents" className="text-gray-700 hover:text-brown-600 font-medium">
              Documents
            </Link>
            <Link to="/donation" className="text-gray-700 hover:text-brown-600 font-medium">
              Donation
            </Link>

            {/* Search */}
            <div className="relative">
              {isSearchOpen ? (
                <div className="flex items-center">
                  <Input
                    type="text"
                    placeholder="Search..."
                    className="w-48"
                    autoFocus
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsSearchOpen(false)}
                    className="ml-2"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsSearchOpen(true)}
                >
                  <Search className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <div className="flex flex-col space-y-4 mt-8">
                  <Link to="/" className="text-gray-700 hover:text-brown-600 font-medium py-2">
                    Home
                  </Link>
                  <Link to="/about" className="text-gray-700 hover:text-brown-600 font-medium py-2">
                    About Us
                  </Link>
                  <Link to="/formation" className="text-gray-700 hover:text-brown-600 font-medium py-2">
                    Formation
                  </Link>
                  <Link to="/evangelization" className="text-gray-700 hover:text-brown-600 font-medium py-2">
                    Evangelization
                  </Link>
                  <div className="py-2">
                    <p className="text-gray-700 font-medium mb-2">News</p>
                    <div className="pl-4 space-y-2">
                      <Link to="/news" className="block text-gray-600 hover:text-brown-600">All News</Link>
                      <Link to="/news/latest" className="block text-gray-600 hover:text-brown-600">Latest News</Link>
                      <Link to="/events" className="block text-gray-600 hover:text-brown-600">Latest Events</Link>
                    </div>
                  </div>
                  <Link to="/documents" className="text-gray-700 hover:text-brown-600 font-medium py-2">
                    Documents
                  </Link>
                  <Link to="/donation" className="text-gray-700 hover:text-brown-600 font-medium py-2">
                    Donation
                  </Link>
                  <div className="pt-4">
                    <Input type="text" placeholder="Search..." />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}