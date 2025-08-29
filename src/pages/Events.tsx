import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';

export default function Events() {
  const upcomingEvents = [
    {
      id: 1,
      title: "Annual Provincial Chapter",
      date: "March 15, 2024",
      time: "9:00 AM - 5:00 PM",
      location: "Provincial House, Labangon, Cebu City",
      category: "Provincial",
      description: "Annual gathering of all friars to discuss provincial matters, elect leadership, and plan for the future of the province.",
      participants: "All Friars",
      registration: "Internal Event",
      image: "/api/placeholder/400/250"
    },
    {
      id: 2,
      title: "Franciscan Youth Gathering 2024",
      date: "April 22, 2024",
      time: "8:00 AM - 6:00 PM",
      location: "Ormoc City",
      category: "Youth",
      description: "Young people from different parishes come together for spiritual formation, fellowship, and cultural activities centered on Franciscan spirituality.",
      participants: "Youth (16-25 years old)",
      registration: "Open Registration",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "Mission Week 2024",
      date: "May 10-17, 2024",
      time: "All Day",
      location: "Rural Communities, Zamboanga del Sur",
      category: "Mission",
      description: "Week-long mission activities in rural communities, bringing the Gospel to remote areas through medical missions, catechesis, and community service.",
      participants: "Friars and Volunteers",
      registration: "Volunteer Application Required",
      image: "/api/placeholder/400/250"
    },
    {
      id: 4,
      title: "Ordination to the Priesthood",
      date: "June 8, 2024",
      time: "10:00 AM",
      location: "Cathedral, Calbayog City, Samar",
      category: "Ordination",
      description: "Ordination ceremony for friars completing their formation journey and receiving the sacred order of priesthood.",
      participants: "Open to Public",
      registration: "No Registration Required",
      image: "/api/placeholder/400/250"
    },
    {
      id: 5,
      title: "Environmental Awareness Seminar",
      date: "July 20, 2024",
      time: "2:00 PM - 5:00 PM",
      location: "St. Francis College, Guihulngan City",
      category: "Education",
      description: "Educational seminar on environmental protection and care for creation, aligning with Franciscan values and Pope Francis' Laudato Si'.",
      participants: "Students, Faculty, Community",
      registration: "Free Registration",
      image: "/api/placeholder/400/250"
    },
    {
      id: 6,
      title: "Feast of St. Francis of Assisi",
      date: "October 4, 2024",
      time: "6:00 AM - 8:00 PM",
      location: "All Franciscan Communities",
      category: "Liturgical",
      description: "Celebration of the feast day of our founder, St. Francis of Assisi, with special liturgies, community gatherings, and renewal of Franciscan commitments.",
      participants: "All Community Members",
      registration: "Community Events",
      image: "/api/placeholder/400/250"
    }
  ];

  const pastEvents = [
    {
      title: "Christmas Outreach Program 2023",
      date: "December 25, 2023",
      location: "Various Communities",
      summary: "Successfully distributed aid to over 1,000 families across different communities during the Christmas season."
    },
    {
      title: "Formation House Blessing",
      date: "January 8, 2024",
      location: "Minglanilla, Cebu",
      summary: "Blessed and opened the newly renovated formation house facilities for postulants."
    },
    {
      title: "Priestly Ordination",
      date: "February 28, 2024",
      location: "Ormoc City",
      summary: "Three friars were ordained to the priesthood in a beautiful ceremony attended by the community."
    }
  ];

  const eventCategories = ["All", "Provincial", "Youth", "Mission", "Ordination", "Education", "Liturgical"];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Events</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join us in our community gatherings, spiritual celebrations, and mission activities throughout the year
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {eventCategories.map((category) => (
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

        {/* Upcoming Events */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Upcoming Events</h2>
          <div className="space-y-8">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="grid grid-cols-1 lg:grid-cols-3">
                  <div className="h-64 lg:h-auto bg-gray-200">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-2 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Badge className="bg-brown-600">{event.category}</Badge>
                      <Badge variant="outline">{event.registration}</Badge>
                    </div>
                    
                    <CardTitle className="text-2xl mb-4">{event.title}</CardTitle>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        {event.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        {event.time}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        {event.location}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        {event.participants}
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-6">{event.description}</p>
                    
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button className="bg-brown-600 hover:bg-brown-700">
                        Learn More
                      </Button>
                      {event.registration === "Open Registration" && (
                        <Button variant="outline">
                          Register Now
                        </Button>
                      )}
                      {event.registration === "Volunteer Application Required" && (
                        <Button variant="outline">
                          Volunteer Application
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Past Events */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Recent Past Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pastEvents.map((event, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{event.title}</CardTitle>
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
                  <p className="text-gray-700 text-sm">{event.summary}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Event Calendar CTA */}
        <section>
          <Card className="bg-gradient-to-r from-brown-600 to-brown-700 text-white">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl mb-4">Don't Miss Our Events</CardTitle>
              <CardDescription className="text-brown-100 text-lg">
                Subscribe to our calendar to stay updated on all upcoming events and activities
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary">
                  Subscribe to Calendar
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brown-700">
                  Contact Event Coordinator
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}