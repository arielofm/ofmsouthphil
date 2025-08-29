import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { FileText, Download, Calendar, Search, Filter } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function Documents() {
  const documents = [
    {
      id: 1,
      title: "Provincial Statutes 2024",
      category: "Official Documents",
      type: "PDF",
      size: "2.3 MB",
      date: "January 15, 2024",
      description: "Updated provincial statutes approved by the Provincial Chapter, containing governance guidelines and regulations.",
      downloadCount: 145,
      isPublic: true
    },
    {
      id: 2,
      title: "Formation Guidelines",
      category: "Formation",
      type: "PDF",
      size: "1.8 MB",
      date: "February 20, 2024",
      description: "Comprehensive guidelines for the formation program of candidates and young friars in the province.",
      downloadCount: 89,
      isPublic: true
    },
    {
      id: 3,
      title: "Pastoral Letter - Environmental Care",
      category: "Pastoral Letters",
      type: "PDF",
      size: "854 KB",
      date: "March 5, 2024",
      description: "Provincial Minister's pastoral letter on environmental stewardship and care for creation in the context of Laudato Si'.",
      downloadCount: 234,
      isPublic: true
    },
    {
      id: 4,
      title: "Annual Financial Report 2023",
      category: "Financial Reports",
      type: "PDF",
      size: "3.1 MB",
      date: "January 30, 2024",
      description: "Comprehensive financial report for the fiscal year 2023, including income, expenses, and project funding.",
      downloadCount: 67,
      isPublic: false
    },
    {
      id: 5,
      title: "Liturgical Guidelines for Franciscan Celebrations",
      category: "Liturgical",
      type: "PDF",
      size: "1.2 MB",
      date: "November 15, 2023",
      description: "Guidelines for celebrating Franciscan feasts and special liturgical seasons within the province.",
      downloadCount: 178,
      isPublic: true
    },
    {
      id: 6,
      title: "Mission Handbook",
      category: "Mission",
      type: "PDF",
      size: "2.7 MB",
      date: "December 10, 2023",
      description: "Practical handbook for friars engaged in mission work, including best practices and cultural considerations.",
      downloadCount: 112,
      isPublic: true
    },
    {
      id: 7,
      title: "Community Life Directory",
      category: "Community Life",
      type: "PDF",
      size: "1.5 MB",
      date: "September 20, 2023",
      description: "Directory of all friars and communities within the province, including contact information and assignments.",
      downloadCount: 203,
      isPublic: false
    },
    {
      id: 8,
      title: "Youth Ministry Program Manual",
      category: "Youth Ministry",
      type: "PDF", 
      size: "2.1 MB",
      date: "October 5, 2023",
      description: "Comprehensive manual for youth ministry coordinators and leaders working with young people.",
      downloadCount: 156,
      isPublic: true
    }
  ];

  const categories = ["All", "Official Documents", "Formation", "Pastoral Letters", "Financial Reports", "Liturgical", "Mission", "Community Life", "Youth Ministry"];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Documents</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access official documents, guidelines, reports, and resources from the Province of San Antonio de Padua
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    placeholder="Search documents..." 
                    className="pl-10"
                  />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category.toLowerCase().replace(' ', '-')}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select defaultValue="newest">
                  <SelectTrigger className="w-full md:w-32">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="oldest">Oldest</SelectItem>
                    <SelectItem value="name">Name</SelectItem>
                    <SelectItem value="downloads">Downloads</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Document Categories Quick Access */}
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

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {documents.map((doc) => (
            <Card key={doc.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{doc.category}</Badge>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">
                      {doc.type}
                    </Badge>
                    {!doc.isPublic && (
                      <Badge variant="destructive" className="text-xs">
                        Restricted
                      </Badge>
                    )}
                  </div>
                </div>
                <CardTitle className="text-lg flex items-start">
                  <FileText className="h-5 w-5 mr-2 mt-1 text-brown-600" />
                  {doc.title}
                </CardTitle>
                <CardDescription className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {doc.date}
                  </div>
                  <span>{doc.size}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-sm mb-4">{doc.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {doc.downloadCount} downloads
                  </span>
                  <Button 
                    size="sm" 
                    className="bg-brown-600 hover:bg-brown-700"
                    disabled={!doc.isPublic}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    {doc.isPublic ? 'Download' : 'Restricted'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Document Request */}
        <section className="mb-12">
          <Card className="bg-gray-50">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-brown-800">Document Request</CardTitle>
              <CardDescription className="text-brown-700">
                Can't find the document you're looking for? Submit a request and we'll help you locate it.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="max-w-md mx-auto space-y-4">
                <Input placeholder="Document title or description" />
                <Button className="w-full bg-brown-600 hover:bg-brown-700">
                  Submit Request
                </Button>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                For restricted documents, please contact the Provincial Office directly.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Access Information */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-brown-600">Public Documents</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Formation guidelines and resources</li>
                  <li>• Pastoral letters and announcements</li>
                  <li>• Liturgical guidelines and calendars</li>
                  <li>• Mission handbooks and materials</li>
                  <li>• Youth ministry resources</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-brown-600">Restricted Documents</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700 mb-3">
                  Some documents require special access permissions:
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Financial reports and budgets</li>
                  <li>• Internal community directories</li>
                  <li>• Confidential meeting minutes</li>
                  <li>• Personnel and administrative records</li>
                </ul>
                <Button variant="outline" size="sm" className="mt-4">
                  Request Access
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}