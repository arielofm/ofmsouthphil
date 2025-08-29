import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Users, Heart, BookOpen, Globe, Church } from 'lucide-react';

export default function Evangelization() {
  const ministries = [
    {
      title: "Parish Ministry",
      icon: Church,
      description: "Serving in parishes across Cebu, Samar, Negros Oriental, and Zamboanga del Sur.",
      locations: [
        "San Vicente Ferrer Parish - Sambag 2, Cebu City",
        "Our Lady of Fatima Parish - Josefina, Zamboanga del Sur", 
        "Sto. Niño Parish - New Valencia, Zamboanga del Sur",
        "Parish - Mahayag, Zamboanga del Sur"
      ],
      activities: [
        "Sunday Mass and daily liturgies",
        "Sacramental preparation programs",
        "Youth and family ministries",
        "Community outreach programs"
      ]
    },
    {
      title: "Educational Ministry",
      icon: BookOpen,
      description: "Providing quality Catholic education through our schools and colleges.",
      locations: [
        "Christ the King College - Calbayog City, Samar",
        "St. Francis College - Allen, Samar",
        "St. Francis College - Guihulngan City, Negros Oriental",
        "St. Francis School - La Libertad, Negros Oriental"
      ],
      activities: [
        "Academic excellence with Christian values",
        "Student formation and spiritual guidance",
        "Faculty development and training",
        "Community service projects"
      ]
    },
    {
      title: "Mission Outreach",
      icon: Globe,
      description: "Reaching out to remote and underserved communities with the Gospel message.",
      locations: [
        "Rural communities in Zamboanga del Sur",
        "Indigenous communities in Samar",
        "Remote islands and coastal areas",
        "Urban poor communities"
      ],
      activities: [
        "Mobile ministry and evangelization",
        "Medical and social services",
        "Literacy and skills training",
        "Environmental advocacy"
      ]
    },
    {
      title: "Youth Ministry",
      icon: Users,
      description: "Nurturing the faith of young people and helping them discover their vocation.",
      locations: [
        "All parish communities",
        "Schools and colleges",
        "Youth centers and camps",
        "Franciscan Youth Fraternities"
      ],
      activities: [
        "Youth retreats and camps",
        "Vocation promotion programs",
        "Leadership formation",
        "Social action projects"
      ]
    }
  ];

  const programs = [
    {
      title: "Family Life Ministry",
      description: "Supporting families in their journey of faith and love.",
      features: [
        "Marriage preparation courses",
        "Family enrichment seminars",
        "Parenting workshops",
        "Family counseling services"
      ]
    },
    {
      title: "Social Action and Advocacy",
      description: "Working for justice, peace, and care for creation.",
      features: [
        "Environmental protection programs",
        "Human rights advocacy",
        "Disaster response and relief",
        "Community development projects"
      ]
    },
    {
      title: "Spiritual Direction and Retreats",
      description: "Guiding individuals in their spiritual journey and relationship with God.",
      features: [
        "Individual spiritual direction",
        "Group retreats and recollections",
        "Franciscan spirituality workshops",
        "Prayer and meditation groups"
      ]
    },
    {
      title: "Interfaith Dialogue",
      description: "Building bridges of understanding with other religious communities.",
      features: [
        "Interfaith prayer services",
        "Cultural exchange programs",
        "Peace and reconciliation initiatives",
        "Community collaboration projects"
      ]
    }
  ];

  const testimonials = [
    {
      name: "Maria Santos",
      location: "Cebu City",
      testimony: "The friars have been instrumental in strengthening our family's faith. Their guidance and support during difficult times showed us God's love."
    },
    {
      name: "Carlos Mendoza",
      location: "Samar",
      testimony: "Through the educational ministry at St. Francis College, I not only received quality education but also learned Christian values that guide my life."
    },
    {
      name: "Ana Reyes",
      location: "Negros Oriental",
      testimony: "The youth ministry program helped me discover my calling. The friars' example of service inspired me to dedicate my life to helping others."
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Evangelization</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Following the example of St. Francis, we proclaim the Gospel through word and deed, 
            serving the Church and reaching out to all people with Christ's love.
          </p>
        </div>

        {/* Mission Statement */}
        <section className="mb-16">
          <Card className="bg-gradient-to-r from-blue-50 to-brown-50 border-brown-200">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-brown-800 mb-4">Our Evangelization Mission</CardTitle>
              <CardDescription className="text-lg text-brown-700">
                "Go into all the world and proclaim the Gospel to the whole creation" - Mark 16:15
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-brown-800 mb-6 max-w-2xl mx-auto">
                We are called to be instruments of God's love and mercy, bringing the Good News of Jesus Christ 
                to all people, especially the poor, marginalized, and those seeking spiritual guidance. 
                Through our various ministries, we strive to build God's Kingdom on earth.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Ministry Areas */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Ministries</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {ministries.map((ministry, index) => {
              const IconComponent = ministry.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-2xl text-brown-600 flex items-center">
                      <IconComponent className="h-6 w-6 mr-3" />
                      {ministry.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {ministry.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          Locations
                        </h4>
                        <ul className="space-y-2">
                          {ministry.locations.map((location, locIndex) => (
                            <li key={locIndex} className="text-gray-700 text-sm flex items-start">
                              <span className="text-brown-500 mr-2">•</span>
                              {location}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          <Heart className="h-4 w-4 mr-2" />
                          Activities
                        </h4>
                        <ul className="space-y-2">
                          {ministry.activities.map((activity, actIndex) => (
                            <li key={actIndex} className="text-gray-700 text-sm flex items-start">
                              <span className="text-brown-500 mr-2">•</span>
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Special Programs */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Special Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map((program, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-brown-600">{program.title}</CardTitle>
                  <CardDescription>{program.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {program.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-gray-700 text-sm flex items-start">
                        <span className="text-brown-500 mr-2">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Testimonials</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gray-50">
                <CardContent className="pt-6">
                  <p className="text-gray-700 italic mb-4">"{testimonial.testimony}"</p>
                  <div className="text-right">
                    <p className="font-semibold text-brown-600">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section>
          <Card className="bg-gradient-to-r from-brown-600 to-brown-700 text-white">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl mb-4">Join Our Mission</CardTitle>
              <CardDescription className="text-brown-100 text-lg">
                Be part of our evangelization efforts and help us spread God's love
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="mb-6 text-brown-100">
                Whether through volunteering, supporting our ministries, or simply praying for our mission, 
                there are many ways to participate in our evangelization work.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary">
                  Volunteer With Us
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brown-700">
                  Support Our Mission
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}