import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Heart, DollarSign, Users, BookOpen, Home, Stethoscope } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function Donation() {
  const donationCategories = [
    {
      title: "Formation Support",
      icon: BookOpen,
      description: "Support the formation of young men called to religious life in our seminaries and formation houses.",
      needs: [
        "Tuition and educational expenses",
        "Books and learning materials",
        "Food and accommodation",
        "Formation activities and retreats"
      ],
      suggestedAmount: "$50-500"
    },
    {
      title: "Mission Work",
      icon: Users,
      description: "Support our missionaries working in remote communities, bringing Gospel and social services.",
      needs: [
        "Transportation to remote areas",
        "Medical supplies and equipment",
        "Educational materials",
        "Community development projects"
      ],
      suggestedAmount: "$25-250"
    },
    {
      title: "Infrastructure Projects",
      icon: Home,
      description: "Help build and maintain our churches, schools, formation houses, and community facilities.",
      needs: [
        "Church construction and renovation",
        "School building improvements",
        "Formation house maintenance",
        "Community center development"
      ],
      suggestedAmount: "$100-1000"
    },
    {
      title: "Healthcare Ministry",
      icon: Stethoscope,
      description: "Support our healthcare initiatives serving the poor and marginalized communities.",
      needs: [
        "Medical missions and clinics",
        "Medicine and medical supplies",
        "Healthcare equipment",
        "Training for healthcare volunteers"
      ],
      suggestedAmount: "$30-300"
    },
    {
      title: "Emergency Relief",
      icon: Heart,
      description: "Provide immediate assistance during natural disasters and emergency situations.",
      needs: [
        "Food and water supplies",
        "Emergency shelter materials",
        "Medical aid and first aid",
        "Rehabilitation and recovery programs"
      ],
      suggestedAmount: "$20-200"
    },
    {
      title: "General Fund",
      icon: DollarSign,
      description: "Support the overall mission and ministry of the province where the need is greatest.",
      needs: [
        "Daily operations and ministry",
        "Friar support and care",
        "Pastoral and spiritual programs",
        "Administrative expenses"
      ],
      suggestedAmount: "$10-100"
    }
  ];

  const donationAmounts = ["$25", "$50", "$100", "$250", "$500", "$1000"];

  const recentProjects = [
    {
      title: "Formation House Renovation",
      location: "Minglanilla, Cebu",
      raised: "$15,000",
      goal: "$25,000",
      progress: 60,
      description: "Renovating facilities to provide better formation environment for postulants."
    },
    {
      title: "Medical Mission Equipment",
      location: "Zamboanga del Sur",
      raised: "$8,500",
      goal: "$12,000",
      progress: 71,
      description: "Purchasing medical equipment for remote community health services."
    },
    {
      title: "Educational Scholarship Fund",
      location: "Various Schools",
      raised: "$22,000",
      goal: "$30,000",
      progress: 73,
      description: "Providing scholarships for indigent students in our educational institutions."
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Support Our Mission</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your generous donations help us continue our Franciscan mission of serving the Church, 
            the poor, and marginalized communities throughout the Philippines.
          </p>
        </div>

        {/* Impact Statement */}
        <section className="mb-16">
          <Card className="bg-gradient-to-r from-brown-50 to-brown-100 border-brown-200">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-brown-800 mb-4">Your Impact Matters</CardTitle>
              <CardDescription className="text-lg text-brown-700">
                Every donation, no matter the size, makes a real difference in the lives of those we serve
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold text-brown-600 mb-2">150+</div>
                  <div className="text-brown-800">Families supported monthly</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-brown-600 mb-2">25</div>
                  <div className="text-brown-800">Young men in formation</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-brown-600 mb-2">14</div>
                  <div className="text-brown-800">Active ministry locations</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Donation Categories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Ways to Give</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {donationCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-xl text-brown-600 flex items-center">
                      <IconComponent className="h-6 w-6 mr-3" />
                      {category.title}
                    </CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">Current Needs:</h4>
                      <ul className="space-y-1">
                        {category.needs.map((need, needIndex) => (
                          <li key={needIndex} className="text-sm text-gray-700 flex items-start">
                            <span className="text-brown-500 mr-2">•</span>
                            {need}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{category.suggestedAmount}</Badge>
                      <Button size="sm" className="bg-brown-600 hover:bg-brown-700">
                        Donate Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Donation Form */}
        <section className="mb-16">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-brown-800">Make a Donation</CardTitle>
              <CardDescription>
                Choose your donation amount and specify how you'd like your gift to be used
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Donation Category
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {donationCategories.map((category, index) => (
                      <SelectItem key={index} value={category.title.toLowerCase().replace(' ', '-')}>
                        {category.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Donation Amount
                </label>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {donationAmounts.map((amount) => (
                    <Button key={amount} variant="outline" size="sm">
                      {amount}
                    </Button>
                  ))}
                </div>
                <Input placeholder="Enter custom amount" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Personal Information
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="First Name" />
                  <Input placeholder="Last Name" />
                  <Input placeholder="Email Address" type="email" />
                  <Input placeholder="Phone Number" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Instructions (Optional)
                </label>
                <Textarea 
                  placeholder="Any special instructions or dedication for your donation"
                  rows={3}
                />
              </div>

              <Button className="w-full bg-brown-600 hover:bg-brown-700 text-lg py-3">
                <Heart className="h-5 w-5 mr-2" />
                Complete Donation
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Current Projects */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Current Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentProjects.map((project, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>{project.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700 mb-4">{project.description}</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-brown-600 h-2 rounded-full" 
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Raised: {project.raised}</span>
                      <span>Goal: {project.goal}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    Support This Project
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Alternative Ways to Give */}
        <section>
          <Card className="bg-gray-50">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-brown-800">Other Ways to Give</CardTitle>
              <CardDescription>
                There are many ways to support our mission beyond monetary donations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Volunteer Time</h4>
                  <p className="text-sm text-gray-700">Share your skills and time with our ministries</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">In-Kind Donations</h4>
                  <p className="text-sm text-gray-700">Donate goods, supplies, or equipment</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Legacy Giving</h4>
                  <p className="text-sm text-gray-700">Include us in your estate planning</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Prayer Support</h4>
                  <p className="text-sm text-gray-700">Pray for our mission and ministries</p>
                </div>
              </div>
              <div className="text-center mt-6">
                <Button variant="outline">
                  Contact Us About Other Ways to Help
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}