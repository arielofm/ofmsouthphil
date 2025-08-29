import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function About() {
  const council = [
    {
      name: "Br. Renee C. Dean, OFM",
      position: "Minister Provincial",
      description: "Leading the province with pastoral care and administrative excellence."
    },
    {
      name: "Br. Neil J. Badillo, OFM", 
      position: "Vicar Provincial",
      description: "Supporting the Minister Provincial in governance and spiritual leadership."
    },
    {
      name: "Br. Prisco A. Cajes, OFM",
      position: "First Definitor",
      description: "Contributing to provincial decisions and fraternal guidance."
    },
    {
      name: "Br. Arturo C. Daquelanea, OFM",
      position: "Second Definitor", 
      description: "Serving in the provincial council with wisdom and dedication."
    },
    {
      name: "Br. Mark Joy G. Basallajes, OFM",
      position: "Third Definitor",
      description: "Providing counsel and support in provincial governance."
    },
    {
      name: "Br. Gilber G. Bagaloyos, OFM",
      position: "Fourth Definitor",
      description: "Contributing to the fraternal leadership of the province."
    },
    {
      name: "Br. Errol R. Ortiz, OFM",
      position: "Provincial Secretary",
      description: "Managing provincial communications and administrative duties."
    }
  ];

  const locations = [
    {
      name: "Provincial House",
      location: "Labangon, Cebu City",
      type: "Administration"
    },
    {
      name: "San Vicente Ferrer Parish", 
      location: "Sambag 2, Cebu City",
      type: "Parish"
    },
    {
      name: "Postulancy Formation House",
      location: "Minglanilla, Cebu",
      type: "Formation"
    },
    {
      name: "Franciscan Retirement Community",
      location: "Minglanilla, Cebu", 
      type: "Community"
    },
    {
      name: "Novitiate Formation House",
      location: "Ormoc City",
      type: "Formation"
    },
    {
      name: "Aspirancy Formation House",
      location: "Calbayog City, Samar",
      type: "Formation"
    },
    {
      name: "Christ the King College",
      location: "Calbayog City, Samar",
      type: "Education"
    },
    {
      name: "St. Francis College",
      location: "Allen, Samar",
      type: "Education"
    },
    {
      name: "St. Francis College", 
      location: "Guihulngan City, Negros Oriental",
      type: "Education"
    },
    {
      name: "St. Francis School",
      location: "La Libertad, Negros Oriental",
      type: "Education"
    },
    {
      name: "Piksalabukan House",
      location: "Josefina, Zamboanga del Sur",
      type: "Community"
    },
    {
      name: "Our Lady of Fatima Parish",
      location: "Josefina, Zamboanga del Sur", 
      type: "Parish"
    },
    {
      name: "Parish",
      location: "Mahayag, Zamboanga del Sur",
      type: "Parish"
    },
    {
      name: "Sto. Niño Parish",
      location: "New Valencia, Zamboanga del Sur",
      type: "Parish"
    }
  ];

  const memberCategories = [
    {
      title: "Solemnly Professed Friars",
      description: "Friars who have made their final vows and are fully committed to the Franciscan way of life.",
      count: "45+"
    },
    {
      title: "Temporary Professed Friars", 
      description: "Friars in their period of temporary vows, preparing for solemn profession.",
      count: "12+"
    },
    {
      title: "Novices",
      description: "Young men in their canonical year of novitiate, discerning their religious vocation.",
      count: "8+"
    },
    {
      title: "Deceased Friars",
      description: "Our beloved brothers who have gone before us marked with the sign of faith.",
      count: "In memoriam"
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The Province of San Antonio de Padua is a community of Franciscan friars committed to living 
            the Gospel through fraternity, simplicity, and service to the people of the Philippines.
          </p>
        </div>

        {/* Vision, Mission, Charism, Values */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-brown-600">Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                To be a prophetic and missionary province that witnesses to the Gospel values of fraternity, 
                simplicity, and minority, inspiring all people to encounter Christ through the Franciscan charism 
                and contributing to the building of God's Kingdom in the Philippines and beyond.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-brown-600">Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                To proclaim the Gospel of Jesus Christ following the example of St. Francis of Assisi, 
                through evangelization, formation, education, and pastoral care, with special attention 
                to the poor, marginalized, and those seeking spiritual guidance in the Philippines.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-brown-600">Charism</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                Our Franciscan charism is expressed through fraternity (living as brothers), simplicity 
                (embracing a lifestyle of gospel poverty), and minority (serving rather than being served), 
                following the footsteps of St. Francis of Assisi in radical Gospel living.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-brown-600">Values</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-gray-700 space-y-2">
                <li>• <strong>Fraternity:</strong> Living as brothers in authentic Christian community</li>
                <li>• <strong>Simplicity:</strong> Embracing evangelical poverty and simple living</li>
                <li>• <strong>Minority:</strong> Serving others with humility and lowliness</li>
                <li>• <strong>Peace:</strong> Being instruments of reconciliation and harmony</li>
                <li>• <strong>Joy:</strong> Witnessing to the joy of the Gospel in all circumstances</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Provincial Council */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Provincial Council</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {council.map((member, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <CardDescription>
                    <Badge variant="secondary">{member.position}</Badge>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Members Categories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Members</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {memberCategories.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center justify-between">
                    {category.title}
                    <Badge variant="outline">{category.count}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Friars' Presence */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Presence</h2>
          <p className="text-center text-gray-600 mb-8">
            The friars of our province serve in various locations across the Philippines
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.map((location, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg flex items-start justify-between">
                    <span>{location.name}</span>
                    <Badge 
                      variant={
                        location.type === 'Formation' ? 'default' :
                        location.type === 'Education' ? 'secondary' :
                        location.type === 'Parish' ? 'destructive' :
                        'outline'
                      }
                      className="text-xs"
                    >
                      {location.type}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span className="text-sm">{location.location}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}