import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, User, Clock } from 'lucide-react';

export default function News() {
  const news = [
    {
      id: 1,
      title: "New Provincial Council Elected",
      category: "Leadership",
      date: "March 10, 2024",
      author: "Communications Office",
      location: "Cebu City",
      excerpt: "The Province of San Antonio de Padua has elected a new Provincial Council during the recent Provincial Chapter. Br. Renee C. Dean, OFM continues as Minister Provincial for another term.",
      content: "During the Provincial Chapter held at the Provincial House in Labangon, Cebu City, the friars gathered to elect new leadership for the province. The assembly was marked by prayer, discernment, and fraternal dialogue as the community chose those who will guide the province in the coming years.",
      image: "/api/placeholder/400/250",
      featured: true
    },
    {
      id: 2,
      title: "Ordination of Three New Priests",
      category: "Ordination",
      date: "February 28, 2024",
      author: "Formation Office",
      location: "Ormoc City",
      excerpt: "Three friars were ordained to the priesthood in a beautiful ceremony presided over by the local bishop. The new priests will begin their ministry assignments in various locations.",
      content: "The ordination ceremony was a joyful celebration attended by families, friends, and the Franciscan community. The three newly ordained priests expressed their gratitude and commitment to serving God's people.",
      image: "/api/placeholder/400/250",
      featured: false
    },
    {
      id: 3,
      title: "Environmental Protection Initiative Launched",
      category: "Social Action",
      date: "February 15, 2024",
      author: "Social Action Committee",
      location: "Zamboanga del Sur",
      excerpt: "The province launches a comprehensive environmental protection program in partnership with local communities, focusing on reforestation and marine conservation.",
      content: "As part of our commitment to care for creation, the province has initiated several environmental projects including tree planting activities, coastal cleanup drives, and educational programs on environmental stewardship.",
      image: "/api/placeholder/400/250",
      featured: false
    },
    {
      id: 4,
      title: "Youth Franciscan Gathering 2024",
      category: "Youth Ministry",
      date: "January 20, 2024",
      author: "Youth Ministry Team",
      location: "Samar",
      excerpt: "Over 200 young people gathered for the annual Franciscan Youth Assembly, focusing on the theme 'Living the Gospel in Modern Times'.",
      content: "Young people from different parishes and schools came together for workshops, prayer sessions, and cultural activities. The gathering emphasized the relevance of Franciscan spirituality for today's youth.",
      image: "/api/placeholder/400/250",
      featured: false
    },
    {
      id: 5,
      title: "New Formation House Blessed",
      category: "Formation",
      date: "January 8, 2024",
      author: "Formation Office",
      location: "Minglanilla, Cebu",
      excerpt: "The newly renovated formation house in Minglanilla was blessed and officially opened, providing better facilities for young men in formation.",
      content: "The blessing ceremony was attended by local church officials, benefactors, and the Franciscan community. The renovated facility will enhance the formation experience of postulants.",
      image: "/api/placeholder/400/250",
      featured: false
    },
    {
      id: 6,
      title: "Christmas Outreach Program Success",
      category: "Social Action",
      date: "December 25, 2023",
      author: "Outreach Committee",
      location: "Various Locations",
      excerpt: "The annual Christmas outreach program reached over 1,000 families across different communities, bringing joy and hope during the holiday season.",
      content: "Friars and volunteers distributed food packages, toys for children, and essential items to families in need. The program was made possible through the generosity of donors and supporters.",
      image: "/api/placeholder/400/250",
      featured: false
    }
  ];

  const categories = ["All", "Leadership", "Ordination", "Social Action", "Youth Ministry", "Formation"];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">News & Updates</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest news, events, and activities from the Province of San Antonio de Padua
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={category === "All" ? "default" : "outline"}
              size="sm"
              className={category === "All" ? "bg-brown-600 hover:bg-brown-700" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Featured News */}
        {news.filter(item => item.featured).map((item) => (
          <Card key={item.id} className="mb-12 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="h-64 lg:h-auto bg-gray-200">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center space-x-2 mb-4">
                  <Badge className="bg-brown-600">Featured</Badge>
                  <Badge variant="outline">{item.category}</Badge>
                </div>
                <CardTitle className="text-2xl mb-4">{item.title}</CardTitle>
                <CardDescription className="flex items-center space-x-4 text-sm mb-4">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {item.date}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {item.location}
                  </div>
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {item.author}
                  </div>
                </CardDescription>
                <p className="text-gray-700 mb-6">{item.content}</p>
                <Button variant="outline">Read Full Article</Button>
              </div>
            </div>
          </Card>
        ))}

        {/* Regular News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.filter(item => !item.featured).map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-200">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{item.category}</Badge>
                  <div className="flex items-center text-xs text-gray-500">
                    <Clock className="h-3 w-3 mr-1" />
                    2 min read
                  </div>
                </div>
                <CardTitle className="text-lg leading-tight">{item.title}</CardTitle>
                <CardDescription className="flex items-center space-x-3 text-xs">
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {item.date}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    {item.location}
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-sm mb-4">{item.excerpt}</p>
                <Button variant="outline" size="sm">
                  Read More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            Load More Articles
          </Button>
        </div>

        {/* Newsletter Signup */}
        <section className="mt-16">
          <Card className="bg-brown-50 border-brown-200">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-brown-800">Stay Connected</CardTitle>
              <CardDescription className="text-brown-700">
                Subscribe to our newsletter to receive the latest updates and news
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="max-w-md mx-auto flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 border border-brown-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
                />
                <Button className="bg-brown-600 hover:bg-brown-700">
                  Subscribe
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}