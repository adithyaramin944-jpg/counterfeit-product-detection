import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { 
  Shield, 
  QrCode, 
  Search, 
  BarChart3, 
  Lock, 
  Globe,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: 'Blockchain Verification',
      description: 'Immutable product records using simulated blockchain technology',
      color: 'text-blue-600'
    },
    {
      icon: QrCode,
      title: 'QR Code Generation',
      description: 'Generate unique QR codes for each product registration',
      color: 'text-green-600'
    },
    {
      icon: Search,
      title: 'Instant Verification',
      description: 'Quickly verify product authenticity by scanning QR codes',
      color: 'text-purple-600'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Track verification statistics and product performance',
      color: 'text-orange-600'
    },
    {
      icon: Lock,
      title: 'Secure Authentication',
      description: 'JWT-based authentication for manufacturer accounts',
      color: 'text-red-600'
    },
    {
      icon: Globe,
      title: 'Responsive Design',
      description: 'Works seamlessly on desktop and mobile devices',
      color: 'text-indigo-600'
    }
  ];

  const steps = [
    {
      number: '1',
      title: 'Register Product',
      description: 'Manufacturers register products with unique serial numbers'
    },
    {
      number: '2',
      title: 'Generate QR Code',
      description: 'System generates a unique QR code for each product'
    },
    {
      number: '3',
      title: 'Blockchain Record',
      description: 'Product data is stored in immutable blockchain simulation'
    },
    {
      number: '4',
      title: 'Customer Verification',
      description: 'Customers scan QR codes to verify product authenticity'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Counterfeit Product
              <span className="gradient-text block">Detection System</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Protect your brand and customers with our blockchain-powered product verification system. 
              Ensure authenticity with immutable records and instant verification.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/verify">
                  <Search className="mr-2 h-5 w-5" />
                  Verify Product
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/register">
                  <Shield className="mr-2 h-5 w-5" />
                  Register as Manufacturer
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to protect your products from counterfeiting
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className={`mx-auto w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4`}>
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple steps to secure your products
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Our System?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      Immutable Records
                    </h3>
                    <p className="text-gray-600">
                      Once recorded, product information cannot be altered, ensuring data integrity.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      Instant Verification
                    </h3>
                    <p className="text-gray-600">
                      Customers can verify products instantly by scanning QR codes or entering serial numbers.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      Brand Protection
                    </h3>
                    <p className="text-gray-600">
                      Protect your brand reputation by preventing counterfeit products from reaching customers.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      Analytics & Insights
                    </h3>
                    <p className="text-gray-600">
                      Track verification statistics and gain insights into product performance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Get Started Today</h3>
                <p className="text-blue-100 mb-6">
                  Join manufacturers worldwide in protecting their products from counterfeiting.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <AlertTriangle className="h-5 w-5 text-yellow-300 mr-2" />
                    <span className="text-sm">Counterfeit products cost businesses billions annually</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="h-5 w-5 text-green-300 mr-2" />
                    <span className="text-sm">Our system provides 99.9% verification accuracy</span>
                  </div>
                </div>
                <Button size="lg" variant="secondary" className="mt-6 w-full" asChild>
                  <Link to="/register">Start Protecting Your Products</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Protect Your Products?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of manufacturers who trust our system to protect their brand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/register">Register as Manufacturer</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600" asChild>
              <Link to="/verify">Verify a Product</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
