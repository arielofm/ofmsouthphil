import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, BookOpen, Heart } from 'lucide-react';

export default function Home() {
  const events = [
    {
      id: 1,
      title: "Annual Provincial Chapter",
      date: "March 15, 2024",
      location: "Provincial House, Cebu City",
      description: "Annual gathering of all friars to discuss provincial matters and elect new leadership.",
      image: "/api/placeholder/300/200"
    },
    {
      id: 2,
      title: "Franciscan Youth Gathering",
      date: "April 22, 2024",
      location: "Ormoc City",
      description: "Young people from different parishes come together for spiritual formation and fellowship.",
      image: "/api/placeholder/300/200"
    },
    {
      id: 3,
      title: "Mission Week",
      date: "May 10-17, 2024",
      location: "Zamboanga del Sur",
      description: "Week-long mission activities in rural communities, bringing the Gospel to remote areas.",
      image: "/api/placeholder/300/200"
    }
  ];

  const publications = [
    {
      id: 1,
      title: "Franciscan Spirituality Today",
      author: "Various Authors",
      description: "Contemporary reflections on living the Franciscan charism in modern times.",
      image: "/api/placeholder/200/250"
    },
    {
      id: 2,
      title: "The Joy of the Gospel in Mindanao",
      author: "Br. Renee C. Dean, OFM",
      description: "Evangelization experiences and challenges in the southern Philippines.",
      image: "/api/placeholder/200/250"
    },
    {
      id: 3,
      title: "Formation for Mission",
      author: "Formation Team",
      description: "Guide for young men discerning religious vocation in the Franciscan tradition.",
      image: "/api/placeholder/200/250"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brown-800 to-brown-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Province of San Antonio de Padua
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-brown-100">
              Order of Friars Minor - Philippines
            </p>
            <p className="text-lg mb-8 max-w-3xl mx-auto text-brown-100">
              Following in the footsteps of St. Francis of Assisi, we serve the Church and the people of God 
              through fraternity, simplicity, and minority in the beautiful islands of the Philippines.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link to="/about">Learn About Us</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brown-800">
                <Link to="/formation">Join Our Mission</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Snippet */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">About Our Province</h2>
              <p className="text-lg text-gray-700 mb-6">
                The Province of San Antonio de Padua is a vibrant community of Franciscan friars 
                serving throughout the Philippines. Founded on the principles of St. Francis of Assisi, 
                we are committed to living the Gospel through fraternity, simplicity, and service to the poor.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Our friars work in parishes, schools, formation houses, and various ministries across 
                Cebu, Samar, Negros Oriental, and Zamboanga del Sur, bringing Christ's love to all people.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-brown-600">14</div>
                  <div className="text-sm text-gray-600">Presence Locations</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-brown-600">7</div>
                  <div className="text-sm text-gray-600">Council Members</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Heart className="h-5 w-5 text-brown-600 mr-2" />
                Our Mission
              </h3>
              <p className="text-gray-700 mb-6">
                To proclaim the Gospel of Jesus Christ through the Franciscan charism of fraternity, 
                simplicity, and minority, serving especially the poor and marginalized in the Philippines.
              </p>
              <Button asChild variant="outline">
                <Link to="/about">Read More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
            <p className="text-lg text-gray-600">Join us in our community gatherings and spiritual activities</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gray-200 relative">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-brown-600">
                    Event
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{event.title}</CardTitle>
                  <CardDescription className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {event.date}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {event.location}
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">{event.description}</p>
                  <Button variant="outline" size="sm">
                    Read More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link to="/events">View All Events</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Publications</h2>
            <p className="text-lg text-gray-600">Spiritual resources and theological reflections from our community</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {publications.map((publication) => (
              <Card key={publication.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-64 bg-gray-200">
                  <img 
                    src={publication.image} 
                    alt={publication.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{publication.title}</CardTitle>
                  <CardDescription>by {publication.author}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">{publication.description}</p>
                  <Button variant="outline" size="sm" className="flex items-center">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Read More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}