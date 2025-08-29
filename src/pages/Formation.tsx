import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, Users, BookOpen, Heart, Cross } from 'lucide-react';

export default function Formation() {
  const formationStages = [
    {
      stage: "Aspirancy",
      duration: "1 year",
      location: "San Damiano Aspirancy House, Christ the King College, Calbayog City, Samar",
      description: "Initial stage for young men exploring religious vocation and Franciscan spirituality.",
      requirements: [
        "College Graduate or Young Professional",
        "Age limit is 35 years old",
        "Good moral character",
        "Recommendation from parish priest",
        "Baptismal Certificate",
        "Confirmation Certificate",
        "Certificate of No Marriage",
        "Medical Certificate",
        "Transcript of Records",
      ],
      activities: [
        "Basic Franciscan formation",
        "Academic studies - Philosopy",
        "Community life experience",
        "Prayer and spiritual direction",
        "Family Dynamics",
        "Immersion"
      ]
    },
    {
      stage: "Postulancy", 
      duration: "1 year",
      location: "Our Lady of the Angels Postulancy Formation House, Franciscan Retirement Community, Sitio Nazareth, Brgy. Tungkop, Minglanilla, Cebu",
      description: "Preparation period for those seeking to enter the novitiate and religious life.",
      requirements: [
        "Completion of aspirancy or equivalent",
        "Sincere desire for religious life"
      ],
      activities: [
        "Intensive Franciscan studies",
        "Franciscanism",
        "Community living",
        "Friary and Sectoral Exposure",
        "Modular Classes",
        "Spiritual Direction and Individual Conference"
      ]
    },
    {
      stage: "Novitiate",
      duration: "1 year", 
      location: "St. Anthony of Padua Novitiate House, Purok 5, Brgy. Milagro, Ormoc City",
      description: "Canonical year of preparation for first profession of vows in religious life.",
      requirements: [
        "Successful completion of postulancy",
        "Approval of provincial council",
        "Free from canonical impediments",
        "Mature commitment to religious life",
      ],
      activities: [
        "Canonical formation program",
        "Study of religious vows",
        "Intensive prayer life",
        "Franciscan spirituality deepening",
        "Clareanism",
        "Franciscan Studies",
        "Retreat and recollections",
        "Confessions",
        "Modular Classes",
        "Spiritual Direction and Individual Conference"
      ]
    },
    {
      stage: "Temporary Profession",
      duration: "3-6 years",
      location: "St. Bonaventure House of Studies, 01A Belen Road, Pampanga Executive Homes, Lanang, Davao City",
      description: "Period of temporary vows while continuing formation and ministry preparation.",
      requirements: [
        "Successful novitiate completion",
        "First profession of vows",
        "Ongoing formation participation",
        "Ministry assignment acceptance"
      ],
      activities: [
        "Theological studies",
        "Pastoral assignments",
        "Continued formation",
        "Preparation for solemn profession"
      ]
    }
  ];

  const formationHouses = [
    {
      name: "Aspirancy Formation House",
      location: "Calbayog City, Samar",
      director: "Formation Team",
      capacity: "15 aspirants",
      description: "First step in Franciscan formation, welcoming young men to explore religious vocation."
    },
    {
      name: "Postulancy Formation House", 
      location: "Minglanilla, Cebu",
      director: "Formation Team",
      capacity: "12 postulants",
      description: "Intensive preparation for novitiate with focus on Franciscan spirituality and community life."
    },
    {
      name: "Novitiate Formation House",
      location: "Ormoc City",
      director: "Novice Master",
      capacity: "8 novices",
      description: "Canonical year of formation leading to first profession of religious vows."
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Formation</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our formation program guides young men through the stages of Franciscan religious life, 
            nurturing their vocation and preparing them for service in the Church and world.
          </p>
        </div>

        {/* Call to Vocation */}
        <section className="mb-16">
          <Card className="bg-gradient-to-r from-brown-50 to-brown-100 border-brown-200">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-brown-800 mb-4">Called to Follow Christ</CardTitle>
              <CardDescription className="text-lg text-brown-700">
                "Come and follow me" - Jesus calls young men to embrace the Franciscan way of life
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-brown-800 mb-6 max-w-2xl mx-auto">
                If you feel called to religious life and are attracted to the Franciscan charism of fraternity, 
                simplicity, and service to the poor, we invite you to explore your vocation with us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-brown-600 hover:bg-brown-700">
                  <Heart className="h-4 w-4 mr-2" />
                  Explore Your Calling
                </Button>
                <Button size="lg" variant="outline" className="border-brown-600 text-brown-600 hover:bg-brown-50">
                  Contact Formation Director
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Formation Stages */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Formation Journey</h2>
          <div className="space-y-8">
            {formationStages.map((stage, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader className="bg-gray-50">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle className="text-2xl text-brown-600 mb-2">{stage.stage}</CardTitle>
                      <CardDescription className="flex items-center space-x-4 text-base">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {stage.duration}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {stage.location}
                        </div>
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="mt-2 sm:mt-0">
                      Stage {index + 1}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-gray-700 mb-6 text-lg">{stage.description}</p>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Requirements
                      </h4>
                      <ul className="space-y-2">
                        {stage.requirements.map((req, reqIndex) => (
                          <li key={reqIndex} className="text-gray-700 text-sm flex items-start">
                            <span className="text-brown-500 mr-2">•</span>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        Formation Activities
                      </h4>
                      <ul className="space-y-2">
                        {stage.activities.map((activity, actIndex) => (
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
            ))}
          </div>
        </section>

        {/* Formation Houses */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Formation Houses</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {formationHouses.map((house, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-brown-600">{house.name}</CardTitle>
                  <CardDescription className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {house.location}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-600">Director:</span>
                      <span className="text-sm text-gray-800">{house.director}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-600">Capacity:</span>
                      <Badge variant="outline">{house.capacity}</Badge>
                    </div>
                    <p className="text-gray-700 text-sm mt-4">{house.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact Information */}
        <section>
          <Card className="bg-brown-50 border-brown-200">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-brown-800">Interested in Religious Life?</CardTitle>
              <CardDescription className="text-brown-700">
                Contact our Formation Director to learn more about joining our Franciscan community
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-center space-x-2 text-brown-800">
                  <MapPin className="h-4 w-4" />
                  <span>Provincial House, Labangon, Cebu City</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-brown-800">
                  <Cross className="h-4 w-4" />
                  <span>Come and See Weekend Programs Available</span>
                </div>
              </div>
              <Button size="lg" className="bg-brown-600 hover:bg-brown-700">
                Contact Formation Director
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}